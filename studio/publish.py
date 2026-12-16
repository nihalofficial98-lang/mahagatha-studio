#!/usr/bin/env python3
"""Auto-publish a rendered episode to YouTube (stdlib only, no extra installs).

  studio.py publish-auth            one-time: log in to YouTube in your browser, saves .secrets/youtube_token.json
  studio.py publish 04              upload renders/ep04_1080p.mp4 using episodes/ep04/publish.json
  studio.py publish 04 --at 2026-12-20T18:30:00+05:30     schedule it (uploaded private, goes public at that time)
  studio.py publish 04 --dry-run    show exactly what would be uploaded, send nothing

episodes/epNN/publish.json:
  {"title": "...", "description": "...", "tags": ["..."], "thumbnail": "path/to/thumb.jpg",
   "language": "hi", "category": "24", "privacy": "private|unlisted|public", "at": "ISO time (optional)",
   "made_for_kids": false}
Setup: Google Cloud Console -> new project -> enable "YouTube Data API v3" -> OAuth consent screen (add yourself as test user)
       -> Credentials -> OAuth client ID -> "Desktop app" -> download JSON to .secrets/youtube_client.json
"""
import json, os, sys, time, datetime, urllib.request, urllib.parse, urllib.error, http.server, webbrowser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SECRETS = os.path.join(ROOT, '.secrets')
CLIENT = os.path.join(SECRETS, 'youtube_client.json')
TOKEN = os.path.join(SECRETS, 'youtube_token.json')
SCOPE = 'https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.readonly'
PORT = 8765
REDIRECT = f'http://localhost:{PORT}'


def _client():
    if not os.path.exists(CLIENT):
        sys.exit(f'Missing {CLIENT}\nSee the setup steps at the top of studio/publish.py')
    d = json.load(open(CLIENT))
    return d.get('installed') or d.get('web') or d


def _post(url, data):
    req = urllib.request.Request(url, urllib.parse.urlencode(data).encode())
    try:
        return json.load(urllib.request.urlopen(req))
    except urllib.error.HTTPError as e:
        sys.exit(f'HTTP {e.code} from {url}: {e.read().decode()[:500]}')


def auth():
    c = _client()
    code_box = {}

    class H(http.server.BaseHTTPRequestHandler):
        def do_GET(self):
            q = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
            code_box['code'] = (q.get('code') or [None])[0]
            code_box['error'] = (q.get('error') or [None])[0]
            self.send_response(200); self.send_header('Content-Type', 'text/html; charset=utf-8'); self.end_headers()
            self.wfile.write('<h2>Mahagatha Studio: login done. You can close this tab.</h2>'.encode())
        def log_message(self, *a): pass

    url = c['auth_uri'] + '?' + urllib.parse.urlencode({
        'client_id': c['client_id'], 'redirect_uri': REDIRECT, 'response_type': 'code',
        'scope': SCOPE, 'access_type': 'offline', 'prompt': 'consent'})
    print('Open this URL if the browser does not open:\n', url)
    webbrowser.open(url)
    srv = http.server.HTTPServer(('localhost', PORT), H)
    srv.handle_request()
    if not code_box.get('code'):
        sys.exit(f"Login failed: {code_box.get('error')}")
    tok = _post(c['token_uri'], {'code': code_box['code'], 'client_id': c['client_id'],
                                 'client_secret': c['client_secret'], 'redirect_uri': REDIRECT,
                                 'grant_type': 'authorization_code'})
    os.makedirs(SECRETS, exist_ok=True)
    json.dump({'refresh_token': tok['refresh_token']}, open(TOKEN, 'w'))
    os.chmod(TOKEN, 0o600)
    print('Saved', TOKEN)


def access_token():
    if not os.path.exists(TOKEN):
        sys.exit('Not logged in. Run: python3 studio/studio.py publish-auth')
    c = _client()
    r = _post(c['token_uri'], {'client_id': c['client_id'], 'client_secret': c['client_secret'],
                               'refresh_token': json.load(open(TOKEN))['refresh_token'], 'grant_type': 'refresh_token'})
    return r['access_token']


def channel_title(tok):
    """Name of the channel the login points at (needs the readonly scope; None if the old login lacks it)."""
    req = urllib.request.Request('https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true',
                                 headers={'Authorization': 'Bearer ' + tok})
    try:
        items = json.load(urllib.request.urlopen(req)).get('items') or []
        return items[0]['snippet']['title'] if items else None
    except urllib.error.HTTPError:
        return None


def _iso_utc(s):
    d = datetime.datetime.fromisoformat(s)
    if d.tzinfo is None:
        sys.exit('--at needs a timezone, e.g. 2026-12-20T18:30:00+05:30')
    if d <= datetime.datetime.now(datetime.timezone.utc):
        sys.exit('--at is in the past')
    return d.astimezone(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%S.000Z')


def build_body(meta, at):
    status = {'privacyStatus': meta.get('privacy', 'private'),
              'selfDeclaredMadeForKids': bool(meta.get('made_for_kids', False))}
    if at:  # YouTube requires private + publishAt for scheduling
        status['privacyStatus'] = 'private'
        status['publishAt'] = _iso_utc(at)
    return {'snippet': {'title': meta['title'][:100], 'description': meta.get('description', '')[:5000],
                        'tags': meta.get('tags', []), 'categoryId': str(meta.get('category', '24')),
                        'defaultLanguage': meta.get('language', 'hi'),
                        'defaultAudioLanguage': meta.get('language', 'hi')},
            'status': status}


def upload(video, body, tok):
    size = os.path.getsize(video)
    req = urllib.request.Request(
        'https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status',
        json.dumps(body).encode(), method='POST',
        headers={'Authorization': 'Bearer ' + tok, 'Content-Type': 'application/json; charset=UTF-8',
                 'X-Upload-Content-Length': str(size), 'X-Upload-Content-Type': 'video/mp4'})
    try:
        loc = urllib.request.urlopen(req).headers['Location']
    except urllib.error.HTTPError as e:
        sys.exit(f'YouTube refused the upload ({e.code}): {e.read().decode()[:600]}')
    chunk = 8 * 1024 * 1024  # multiple of 256 KiB
    sent = 0
    with open(video, 'rb') as f:
        while sent < size:
            data = f.read(chunk)
            end = sent + len(data) - 1
            for attempt in range(5):
                r = urllib.request.Request(loc, data, method='PUT', headers={
                    'Content-Length': str(len(data)), 'Content-Range': f'bytes {sent}-{end}/{size}'})
                try:
                    resp = urllib.request.urlopen(r)
                    return json.load(resp)  # 200/201: finished
                except urllib.error.HTTPError as e:
                    if e.code == 308:
                        break  # chunk accepted, more to send
                    if e.code >= 500 and attempt < 4:
                        time.sleep(2 ** attempt); continue
                    sys.exit(f'Upload failed ({e.code}): {e.read().decode()[:600]}')
            sent += len(data)
            print(f'  {sent * 100 // size}%')
    sys.exit('Upload ended without a response from YouTube')


def set_thumbnail(vid, path, tok):
    ext = os.path.splitext(path)[1].lower()
    req = urllib.request.Request(
        f'https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId={vid}',
        open(path, 'rb').read(), method='POST',
        headers={'Authorization': 'Bearer ' + tok, 'Content-Type': 'image/png' if ext == '.png' else 'image/jpeg'})
    try:
        urllib.request.urlopen(req)
        print('  thumbnail set')
    except urllib.error.HTTPError as e:
        print(f'  thumbnail NOT set ({e.code}): {e.read().decode()[:300]} (video is uploaded; channel may need phone verification)')


def publish(n, video=None, at=None, dry=False, res='1080p', force=False):
    epd = os.path.join(ROOT, 'episodes', 'ep' + n)
    mp, done = os.path.join(epd, 'publish.json'), os.path.join(epd, 'published.json')
    if not os.path.exists(mp):
        sys.exit(f'Write {mp} first (title, description, tags). Format is at the top of studio/publish.py')
    meta = json.load(open(mp, encoding='utf-8'))
    video = video or os.path.join(ROOT, 'renders', f'ep{n}_{res}.mp4')
    if not os.path.exists(video):
        sys.exit(f'No video at {video}. Render first: studio.py render {n}')
    if os.path.exists(done) and not force:
        sys.exit(f'Already published: {open(done).read()}\nUse --force to upload again.')
    at = at or meta.get('at')
    body = build_body(meta, at)
    thumb = meta.get('thumbnail')
    if thumb and not os.path.isabs(thumb):
        thumb = os.path.join(ROOT, thumb)
    print(json.dumps(body, ensure_ascii=False, indent=1))
    print(f'video: {video} ({os.path.getsize(video) / 1e6:.1f} MB)  thumbnail: {thumb or "-"}')
    if dry:
        print('DRY RUN: nothing sent'); return
    tok = access_token()
    res_ = upload(video, body, tok)
    vid = res_['id']
    if thumb:
        set_thumbnail(vid, thumb, tok)
    rec = {'video_id': vid, 'url': f'https://youtu.be/{vid}', 'scheduled_for': body['status'].get('publishAt'),
           'uploaded_at': datetime.datetime.now(datetime.timezone.utc).isoformat()}
    json.dump(rec, open(done, 'w'), indent=1)
    print('Done:', rec['url'], '(scheduled)' if rec['scheduled_for'] else '')
