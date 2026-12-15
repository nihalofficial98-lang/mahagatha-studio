#!/usr/bin/env python3
"""YouTube auto-publisher for the Library/ folders.  You add thumbnail.jpg; this does the rest.

For every Library/<date>/<item>/ folder it reads captions.txt (YouTube title, description, tags, post date and
time), finds the video (.mp4) and thumbnail.jpg/.png, checks the rule book (studio/publish_rules.json), uploads
the video as private, sets the thumbnail and schedules it for the date/time written in captions.txt.

  python studio/yt_publish.py auth                 one-time YouTube login (setup steps: studio/publish.py header)
  python studio/yt_publish.py plan                 show what is ready / waiting / missed / broken. Sends nothing.
  python studio/yt_publish.py run                  upload + schedule everything that is READY (max per run: see rules)
  python studio/yt_publish.py run --only 37        only Reel 37 (match on the item name)
  python studio/yt_publish.py run --catch-up       items whose slot already passed go to the next free 11:00/19:30 slot
  options: --library PATH  --from YYYY-MM-DD  --limit N
"""
import os, re, sys, json, argparse, datetime
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import publish as P

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RULES = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'publish_rules.json'), encoding='utf-8'))
DATE_DIR = re.compile(r'^(\d{4}-\d\d-\d\d) \(')


def tz():
    m = re.fullmatch(r'([+-])(\d\d):(\d\d)', RULES['timezone_offset'])
    d = datetime.timedelta(hours=int(m[2]), minutes=int(m[3]))
    return datetime.timezone(d if m[1] == '+' else -d)


def read(path):
    return open(path, encoding='utf-8-sig').read().replace('\r\n', '\n')


def parse_captions(path):
    """-> dict(date, time, title, description, tags[list], is_short) or raises ValueError."""
    txt = read(path)
    head = re.search(r'(\d{4}-\d\d-\d\d)[^\n]*?(\d{1,2}:\d\d)', txt)
    if not head:
        raise ValueError('no post date/time line near the top of captions.txt')
    sec = re.search(r'={3,}\s*YOUTUBE([^\n]*?)={3,}\n(.*?)(?=\n={3,}|\Z)', txt, re.S)
    if not sec:
        raise ValueError('no "===== YOUTUBE ... =====" section')
    kind, body = sec.group(1), sec.group(2)

    def block(label_re, stop_re):
        m = re.search(label_re + r'[^\n]*:\s*\n(.*?)(?=\n(?:' + stop_re + r')[^\n]*:\s*\n|\Z)', body, re.S | re.M)
        return m.group(1).strip() if m else ''
    title = block(r'^Title(?: \(main\))?', r'Other title options|Description|Tags').split('\n')[0].strip()
    desc = block(r'^Description', r'Tags|Title')
    tags = [t.strip() for t in block(r'^Tags', r'Title|Description').replace('\n', ' ').split(',') if t.strip()]
    return {'date': head.group(1), 'time': head.group(2).zfill(5), 'title': title, 'description': desc,
            'tags': tags, 'is_short': 'SHORT' in kind.upper()}


def find_items(lib, start):
    items = []
    for d in sorted(os.listdir(lib)):
        m = DATE_DIR.match(d)
        if not m or m.group(1) < start or not os.path.isdir(os.path.join(lib, d)):
            continue
        for it in sorted(os.listdir(os.path.join(lib, d))):
            folder = os.path.join(lib, d, it)
            if os.path.isfile(os.path.join(folder, 'captions.txt')):
                items.append((d, it, folder))
    return items


def find_video(folder):
    vids = [f for f in os.listdir(folder) if f.lower().endswith(('.mp4', '.mov', '.mkv'))]
    if not vids:
        return None
    pref = [f for f in vids if 'with music' in f.lower()]
    return os.path.join(folder, (pref or vids)[0])


def find_thumb(folder):
    for name in RULES['thumbnail']['names']:
        for ext in RULES['thumbnail']['extensions']:
            p = os.path.join(folder, name + ext)
            if os.path.exists(p):
                return p
    return None


def check_rules(c, thumb):
    """Returns a list of rule violations (empty = OK)."""
    bad = []
    if not c['title']:
        bad.append('title is empty')
    if len(c['title']) > RULES['title_max_chars']:
        bad.append(f"title is {len(c['title'])} chars (max {RULES['title_max_chars']})")
    if c['is_short'] and RULES['short_title_must_contain'].lower() not in c['title'].lower():
        bad.append(f"Short title must contain {RULES['short_title_must_contain']}")
    if not c['description']:
        bad.append('description is empty')
    elif not any(h.lower() in c['description'].lower() for h in RULES['description_must_contain_any']):
        bad.append('description must contain ' + ' or '.join(RULES['description_must_contain_any']))
    if len(', '.join(c['tags'])) > RULES['tags_max_chars']:
        bad.append(f"tags are longer than {RULES['tags_max_chars']} characters")
    if thumb and os.path.getsize(thumb) > RULES['thumbnail']['max_mb'] * 1024 * 1024:
        bad.append(f"thumbnail is {os.path.getsize(thumb) / 1e6:.1f} MB (YouTube max {RULES['thumbnail']['max_mb']} MB)")
    return bad


def slot_of(c):
    h, m = map(int, c['time'].split(':'))
    d = datetime.date.fromisoformat(c['date'])
    return datetime.datetime(d.year, d.month, d.day, h, m, tzinfo=tz())


def next_free_slot(taken):
    now = datetime.datetime.now(tz()) + datetime.timedelta(minutes=RULES['min_lead_minutes'])
    day = now.date()
    while True:
        for hm in RULES['catch_up_slots']:
            h, m = map(int, hm.split(':'))
            s = datetime.datetime(day.year, day.month, day.day, h, m, tzinfo=tz())
            if s > now and s not in taken:
                return s
        day += datetime.timedelta(days=1)


def build_plan(lib, start, only=None, catch_up=False):
    now = datetime.datetime.now(tz()) + datetime.timedelta(minutes=RULES['min_lead_minutes'])
    plan, taken = [], set()
    raw = []
    for d, it, folder in find_items(lib, start):
        if only and only.lower() not in it.lower():
            continue
        r = {'name': it, 'folder': folder, 'status': '', 'note': ''}
        try:
            c = parse_captions(os.path.join(folder, 'captions.txt'))
        except ValueError as e:
            r.update(status='PROBLEM', note=str(e)); raw.append(r); continue
        r.update(c=c, video=find_video(folder), thumb=find_thumb(folder), slot=slot_of(c))
        raw.append(r)
        if r['slot'] > now:
            taken.add(r['slot'])
    for r in raw:
        if r['status']:
            plan.append(r); continue
        c = r['c']
        if os.path.exists(os.path.join(r['folder'], 'published.json')):
            r.update(status='DONE', note=json.load(open(os.path.join(r['folder'], 'published.json')))['url'])
        elif not r['video']:
            r.update(status='PROBLEM', note='no video file in the folder')
        elif RULES['require_thumbnail'] and not r['thumb']:
            r.update(status='NO THUMBNAIL', note='add thumbnail.jpg to this folder')
        elif check_rules(c, r['thumb']):
            r.update(status='PROBLEM', note='; '.join(check_rules(c, r['thumb'])))
        elif r['slot'] <= now:
            if catch_up:
                r['slot'] = next_free_slot(taken); taken.add(r['slot'])
                r.update(status='READY', note='catch-up slot')
            else:
                r.update(status='MISSED', note='slot already passed (use --catch-up to move it to the next free slot)')
        else:
            r.update(status='READY')
        plan.append(r)
    return plan


def show(plan):
    for r in plan:
        s = r['slot'].strftime('%a %d %b %H:%M') if 'slot' in r else '-' * 14
        print(f"{s:15} {r['status']:13} {r['name']}" + (f"   <- {r['note']}" if r['note'] else ''))
    n = {}
    for r in plan:
        n[r['status']] = n.get(r['status'], 0) + 1
    print('\n' + ', '.join(f'{v} {k}' for k, v in sorted(n.items())) if n else 'Nothing found.')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('cmd', choices=['auth', 'plan', 'run'])
    ap.add_argument('--library', default=os.path.join(ROOT, 'Library'))
    ap.add_argument('--from', dest='start', default=RULES['start_date'])
    ap.add_argument('--only')
    ap.add_argument('--limit', type=int, default=RULES['max_uploads_per_run'])
    ap.add_argument('--catch-up', action='store_true')
    a = ap.parse_args()
    if a.cmd == 'auth':
        return P.auth()
    if not os.path.isdir(a.library):
        sys.exit(f'Library folder not found: {a.library}')
    plan = build_plan(a.library, a.start, a.only, a.catch_up)
    show(plan)
    if a.cmd == 'plan':
        return
    ready = [r for r in plan if r['status'] == 'READY'][:a.limit]
    if not ready:
        print('\nNothing ready to upload.'); return
    tok = P.access_token()
    ch = P.channel_title(tok)
    for bad in RULES['channel']['must_not_be']:
        if ch and bad.lower() in ch.lower():
            sys.exit(f'\nSTOP: you are logged in to the channel "{ch}", which the rule book forbids. '
                     f'Delete .secrets/youtube_token.json and run auth again with the right channel.')
    print(f"\nChannel: {ch or '(unknown: run auth again to enable the channel check)'}   expected: {RULES['channel']['expected_hint']}")
    yt = RULES['youtube']
    for r in ready:
        c = r['c']
        meta = {'title': c['title'], 'description': c['description'], 'tags': c['tags'], 'language': yt['language'],
                'category': yt['category'], 'made_for_kids': yt['made_for_kids'], 'privacy': 'private'}
        body = P.build_body(meta, r['slot'].isoformat())
        print(f"\nUploading {r['name']}  ->  {r['slot'].strftime('%a %d %b %H:%M')}")
        vid = P.upload(r['video'], body, tok)['id']
        P.set_thumbnail(vid, r['thumb'], tok)
        json.dump({'video_id': vid, 'url': f'https://youtu.be/{vid}', 'scheduled_for': r['slot'].isoformat(),
                   'channel': ch, 'uploaded_at': datetime.datetime.now(datetime.timezone.utc).isoformat()},
                  open(os.path.join(r['folder'], 'published.json'), 'w'), indent=1)
        print('  done:', f'https://youtu.be/{vid}')
    left = len([r for r in plan if r['status'] == 'READY']) - len(ready)
    if left > 0:
        print(f'\n{left} more READY. YouTube limits uploads per day; run again tomorrow.')


if __name__ == '__main__':
    main()
