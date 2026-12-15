# YouTube publishing rule book

Read by the owner, by Claude, and (the numbers part) enforced by `studio/yt_publish.py` from `studio/publish_rules.json`.
Change a number in the JSON file, not in the code.

## What you do / what the automation does
| Step | Who |
|---|---|
| Finished video + `captions.txt` land in `Library/<date>/<item>/` | Claude |
| Put `thumbnail.jpg` (or `.png`) in the same item folder | **Owner** |
| `python studio/yt_publish.py plan` (see what is ready) | Owner |
| `python studio/yt_publish.py run` (upload + schedule) | Owner, or a daily Windows Task Scheduler job |

An item is uploaded only when it has a video, a thumbnail, valid captions, and its slot is still in the future.

## Where every field comes from
Nothing is typed again. The publisher reads `captions.txt` in the item folder:
- **Post date and time**: the line at the top (`Post date: 2026-12-19 (Saturday), suggested time 11:00 IST`).
- **Title, Description, Tags**: the `===== YOUTUBE ... =====` section. Copied exactly, never reworded.
- **Instagram / Facebook caption**: not used here (YouTube only).

## Hard rules (the publisher refuses the item if one fails)
1. **Right channel only.** Mystery Puraan videos never go to the History WTF channel. The publisher prints the channel name before every run and stops if it matches `channel.must_not_be`.
2. **Thumbnail required.** No `thumbnail.jpg`/`.png` in the item folder = not uploaded (status `NO THUMBNAIL`). Max 2 MB.
3. **Title** is at most 100 characters. A Short's title must contain `#Shorts`.
4. **Description** must contain the channel hashtag `#TheMysteryPuraan`.
5. **Tags** total at most 480 characters.
6. **Upload as private + scheduled.** Nothing is ever uploaded public. YouTube makes it public at the slot time.
7. **Slot = the time in captions.txt (IST).** A slot that has already passed is reported as `MISSED` and is NOT uploaded. Use `--catch-up` to move missed items to the next free 11:00 / 19:30 slot.
8. **Never twice.** A finished item gets `published.json` in its folder and is skipped from then on.
9. **Never touches Instagram or Facebook.** Those are posted separately.
10. **Order:** by slot time. **Limit:** 6 uploads per run (YouTube API daily quota); run again the next day for the rest.

## Content rules (already followed when scripts and captions are written)
These live in `CLAUDE.md` and are not re-checked by the publisher: name the character in the hook, simple narration, end by closing the loop to the hook, no invented calls to action, file name = video title.

## Known risks
- **Unverified API project:** Google can force videos uploaded by an unaudited API project to stay private. If a scheduled video is still private after its slot, apply for the free YouTube API compliance audit.
- **Shorts thumbnails:** YouTube may ignore a custom thumbnail on a Short. The video is still uploaded; the script prints "thumbnail NOT set".
- **Two PCs:** `published.json` is saved only on the PC that ran the upload (it is git-ignored). Publish from one PC only.

## Statuses in `plan`
`READY` can be uploaded. `NO THUMBNAIL` waiting for you. `MISSED` slot passed. `PROBLEM` a rule failed (the reason is printed). `DONE` already scheduled (link printed).

## One-time setup
1. Google Cloud: enable YouTube Data API v3, create a Desktop OAuth client, save as `.secrets/youtube_client.json` (details in the header of `studio/publish.py`).
2. `python studio/yt_publish.py auth` and log in with the **Mystery Puraan** channel's Google account. Re-run `auth` once after updating, so the channel-name check works.
