# EXP01: current look (A) vs new look (B), 10 reels

Why this test exists: Instagram reach fell from about 7,000 per reel (25-29 Nov) to a median of about 1,180 (1-18 Dec). Five reels from 25-29 Nov produced 62% of all reach. The drop matches a change of topic (famous curiosity questions -> deep, little-known stories). It may also be the look of the videos. This test separates the two: **topic strength is held equal inside each pair; only the look changes.**

Tracker: `experiments/EXP01_tracker.csv` (one row per reel, A/B and slot already assigned).

## Baseline to beat (Instagram, Dec 1-18, 26 videos)
- Median reach **1,177**, best **2,900**, none above 3,000.
- Average 3-second skip rate **39.6%** (best reels were 22-31%).
- Shares per reel **about 2**.
- **Target for either style: median reach above 2,500 and skip rate below 33%.**

## The two looks
- **A, current:** the Mahagatha engine as it is today. Same voice, same captions.
- **B, new look:** AI-generated still illustrations in one fixed style per character (keep a prompt sheet so faces stay consistent), 6-10 images per reel, animated with slow push-ins and parallax in the existing engine. Strongest image plus the hook line as bold text in the first 3 seconds. Same voiceover pipeline, same subtitles.
- **Step 0, pilot (before the other 4 B reels):** make the Ganesha Comes to Life B reel first. It is a real test reel, but if it does not look clearly better it is not published and we rethink B. Check (1) does it look clearly better than A, (2) minutes of work, (3) cost. Choose the image tool at this step: try the free options first and write the cost in the tracker. If the pilot does not look better, stop and rethink B before spending more.

## What is held equal (do not change these)
- 5 pairs. Inside a pair both topics are similarly famous; which one gets A or B was drawn at random (fixed seed 20261220).
- Same day for both reels of a pair. A and B swap between 11:00 and 19:30 across pairs, so time of day cancels out.
- Same length (35-55 s), same caption format, same hashtag set, same account, same voice.
- Script rules from CLAUDE.md apply to both: a famous name or familiar thing in the first five words (unknown names after the hook), simple words, close the loop to the hook, no invented calls to action.
- All 10 stories come from `source/` and are not yet used. Hooks in the tracker were **checked against the story text on 20 Dec** (see the `hook_check` column; three claims that the text did not support were removed). Hook rule: a famous name or familiar thing in the first five words; unknown names come after the hook.

## Schedule (adjust if production runs late; keep the pair order)
| Date | 11:00 | 19:30 |
|---|---|---|
| Mon 28 Dec | A: Churning of the Ocean | B: Ganesha Comes to Life |
| Tue 29 Dec | B: Bhagirath Brings Down Ganga | A: Durga Slays Mahishasura |
| Wed 30 Dec | A: The Vamana Avatar | B: Krishna Lifts Govardhan |
| Thu 31 Dec | B: Harishchandra Is Tested | A: Nachiketa Travels to Hell |
| Fri 1 Jan | A: Narasimha Faces Shiva | B: Ganesha and Kartikeya Race |

Read the results 72 hours after each post. Final read on **Mon 4 Jan**.

## What to record (tracker columns)
Instagram: reach, views, 3-second skip rate, average watch time, shares, saves, followers gained (Instagram Insights, or Metricool if still readable). YouTube Short: views and "swiped away" percentage in YouTube Studio. Also write down **production minutes and cost** for every reel, because a better look that takes 5x longer may not be worth it.

## How to decide
- **B wins** if it beats A on reach AND skip rate in at least **4 of the 5 pairs**, and the extra time and cost are acceptable.
- **A wins** if B wins 1 or fewer pairs.
- **No clear winner** (2-3 pairs): the look is not the problem. Keep A and spend the effort on topics and hooks.
- **Separate check, topic:** if most of the 10 reels beat the 2,500 median regardless of style, the topic fix worked, and that is the bigger win.

## Limits of this test
Five pairs is a directional signal, not proof. Instagram reach also moves with things outside our control (the algorithm, holidays: 31 Dec and 1 Jan are unusual days). If a reel is clearly distorted, note it in `notes` instead of deleting it.
