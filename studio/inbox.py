#!/usr/bin/env python3
"""Drop-folder auto-publisher.  Put a video and its thumbnail in the inbox folder, run `studio.py publish-inbox`.

  Inbox/
    EP7 - Kacha Steals the Secret.mp4      <- video
    EP7 - Kacha Steals the Secret.jpg      <- thumbnail, SAME NAME (.jpg/.jpeg/.png)
    EP7 - Kacha Steals the Secret.txt      <- optional: line 1 = title, rest = description

A video is picked up only when its thumbnail is present. Title defaults to the file name (text after "EP7 - ").
Each video is uploaded private and scheduled for the next free daily slot (default 18:30 India time),
then moved to Inbox/Done/. A slot list is kept in Inbox/Done/schedule.json so slots never collide.

  studio.py publish-inbox --inbox D:\\Mahagatha\\Publish [--time 18:30] [--tz +05:30] [--dry-run] [--limit N]
"""
import os, re, sys, json, shutil, subprocess, datetime
import publish as P

VIDEO = ('.mp4', '.mov', '.mkv')
THUMB = ('.jpg', '.jpeg', '.png')
DEFAULT_DESC = '\n\nMahagatha Studio\n#Mahagatha #Puran #HinduMythology'


def duration(path):
    try:
        out = subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                       '-of', 'csv=p=0', path], text=True, stderr=subprocess.DEVNULL)
        return float(out.strip())
    except Exception:
        return None


def sort_key(name):
    m = re.search(r'(\d+)', name)
    return (int(m.group(1)) if m else 10 ** 9, name.lower())


def title_from(base):
    t = re.sub(r'^(ep|episode|reel)\s*\d+\s*[-–—:]\s*', '', base, flags=re.I).strip()
    return t or base


def find_jobs(inbox):
    jobs = []
    for f in sorted(os.listdir(inbox), key=sort_key):
        base, ext = os.path.splitext(f)
        if ext.lower() not in VIDEO or not os.path.isfile(os.path.join(inbox, f)):
            continue
        thumb = next((base + e for e in THUMB + tuple(x.upper() for x in THUMB)
                      if os.path.exists(os.path.join(inbox, base + e))), None)
        jobs.append({'video': f, 'base': base, 'thumb': thumb,
                     'txt': base + '.txt' if os.path.exists(os.path.join(inbox, base + '.txt')) else None})
    return jobs


def parse_tz(s):
    m = re.fullmatch(r'([+-])(\d\d):(\d\d)', s)
    if not m:
        sys.exit('--tz must look like +05:30')
    d = datetime.timedelta(hours=int(m[2]), minutes=int(m[3]))
    return datetime.timezone(d if m[1] == '+' else -d)


def next_slot(taken, hhmm, tz):
    h, m = map(int, hhmm.split(':'))
    now = datetime.datetime.now(tz)
    day = now.replace(hour=h, minute=m, second=0, microsecond=0)
    if day <= now + datetime.timedelta(minutes=15):
        day += datetime.timedelta(days=1)
    while day.isoformat() in taken:
        day += datetime.timedelta(days=1)
    return day


def run(inbox, hhmm='18:30', tzs='+05:30', dry=False, limit=None):
    if not os.path.isdir(inbox):
        sys.exit(f'Inbox folder not found: {inbox}')
    tz = parse_tz(tzs)
    done_dir = os.path.join(inbox, 'Done')
    log_path = os.path.join(done_dir, 'schedule.json')
    log = json.load(open(log_path, encoding='utf-8')) if os.path.exists(log_path) else []
    taken = {r['scheduled_for'] for r in log}
    # slots already in the past no longer block anything; next_slot skips past times itself
    jobs = find_jobs(inbox)
    if not jobs:
        print('Inbox is empty.'); return
    ready = [j for j in jobs if j['thumb']]
    for j in jobs:
        if not j['thumb']:
            print(f"WAITING (no thumbnail yet): {j['video']}")
    if limit:
        ready = ready[:limit]
    tok = None if dry else P.access_token()
    for j in ready:
        vpath = os.path.join(inbox, j['video'])
        title, desc = title_from(j['base']), ''
        if j['txt']:
            lines = open(os.path.join(inbox, j['txt']), encoding='utf-8-sig').read().strip().splitlines()
            if lines:
                title, desc = lines[0].strip(), '\n'.join(lines[1:]).strip()
        dur = duration(vpath)
        short = (dur is not None and dur <= 60) or (dur is None and j['base'].lower().startswith('reel'))
        desc = (desc or title) + DEFAULT_DESC + ('\n#Shorts' if short else '')
        meta = {'title': title, 'description': desc, 'tags': ['Mahagatha', 'Puran', 'Hindu mythology'],
                'language': 'hi', 'category': '24', 'privacy': 'private'}
        slot = next_slot(taken, hhmm, tz)
        body = P.build_body(meta, slot.isoformat())
        print(f"\n{'[DRY] ' if dry else ''}{j['video']}\n  title: {title}\n  type: {'Short' if short else 'video'}"
              f"  publish: {slot.strftime('%a %d %b %Y %H:%M')} ({tzs})  thumb: {j['thumb']}")
        taken.add(slot.isoformat())
        if dry:
            continue
        vid = P.upload(vpath, body, tok)['id']
        P.set_thumbnail(vid, os.path.join(inbox, j['thumb']), tok)
        os.makedirs(done_dir, exist_ok=True)
        for f in (j['video'], j['thumb'], j['txt']):
            if f:
                shutil.move(os.path.join(inbox, f), os.path.join(done_dir, f))
        log.append({'file': j['video'], 'video_id': vid, 'url': f'https://youtu.be/{vid}',
                    'scheduled_for': slot.isoformat()})
        json.dump(log, open(log_path, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
        print('  done:', f'https://youtu.be/{vid}')
