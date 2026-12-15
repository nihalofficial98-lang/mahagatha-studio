# YouTube login: one-time setup (about 10 minutes, on your PC)

This lets `studio/yt_publish.py` upload to **The Mystery Puraan** channel. You do it once. The login files stay on your PC in the `.secrets` folder; they are never pushed to GitHub (`.secrets/` is in `.gitignore`).

## Part 1: Google Cloud (makes the "key" file)
1. Open https://console.cloud.google.com and sign in with the Google account that owns **The Mystery Puraan** channel.
2. At the top, click the project picker, then **New project**. Name it `Mystery Puraan Uploader`, then **Create**, and select it.
3. Search bar: type **YouTube Data API v3**, open it, click **Enable**.
4. Left menu: **APIs & Services > OAuth consent screen** (may be called **Google Auth Platform**).
   - User type: **External**. App name: `Mystery Puraan Uploader`. Support email and developer email: your email.
   - Under **Audience / Test users**, click **Add users** and add your own Gmail. Save.
5. Left menu: **Credentials > Create credentials > OAuth client ID**.
   - Application type: **Desktop app**. Name: `uploader`. Click **Create**.
   - Click **Download JSON**.
6. In the repo folder on your PC, make a folder named `.secrets` (next to `studio` and `Library`).
   Move the downloaded file there and rename it to exactly `youtube_client.json`.

## Part 2: Log in once
Open a terminal in the repo folder (in GitHub Desktop: **Repository > Open in Command Prompt**) and run:

```
python studio/yt_publish.py auth
```

A browser opens. Choose the Google account, then pick **The Mystery Puraan** channel (NOT History WTF) if it asks which channel.
Google will warn "Google hasn't verified this app": click **Continue** (it is your own app). Allow the permissions.
The terminal prints `Saved .secrets/youtube_token.json`. Done.

## Part 3: Schedule the videos
```
python studio/yt_publish.py plan
```
Check that it prints the channel name **The Mystery Puraan** and that 19-24 Dec show `READY`. Then:
```
python studio/yt_publish.py run
```
It uploads at most 6 a day (YouTube's daily quota): run `run` again the next day for the rest. Each video is uploaded **private** and goes public by itself at its time (11:00 / 19:30 IST).

## If something goes wrong
- `Missing .secrets/youtube_client.json`: the file is not in the right folder or has a different name.
- It says the channel is **History WTF**: stop. Delete `.secrets/youtube_token.json`, run `auth` again and pick The Mystery Puraan.
- `thumbnail NOT set`: the video is still uploaded; YouTube may need the channel phone-verified (youtube.com/verify) for custom thumbnails.
- A scheduled video stays private after its time: Google keeps uploads from unverified apps private. Apply for the free YouTube API audit, or set the video public by hand in YouTube Studio.
