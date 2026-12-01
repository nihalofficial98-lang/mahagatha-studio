---
name: yt-script
description: >-
  Write a 50-60 second sarcastic, swearing "How the Fuck Did This Happen?"
  weird-history script (Reels/Shorts) from a true, absurd story. Five hook
  options off 21 formulas, scored, then the full narration with on-screen beats,
  a looped ending and (check) marks on shaky facts. Use for "write a script",
  "next story", "another episode", "hook for this", for the weird-history channel.
---

# yt-script (weird-history edition)

Adapted for the owner's channel "How the Fuck Did This Happen?" (working name). It is NOT for the
mythology channel. Read `weird-history/VOICE.md` first, every time. The house rules there beat any
generic YouTube advice in this file.

```bash
python3 hookscore.py --hook "one line"      # sanity score, see note below
python3 hookscore.py hooks.txt              # rank several
```

## Before you write
1. Read `weird-history/VOICE.md` (voice, words, format) and `weird-history/STYLE_BIBLE.md` (pace, structure).
2. Verify the facts with web search. Name the sources. Never invent a number, quote or source.
   Mark shaky facts `(check)`; call legends legends; say "by his own report", "some say".
3. Choose ONE stand-up joke structure for this script and say which (misdirect / observational /
   rant / deadpan / storytelling / Indian conversational). Borrow the structure only, never the jokes.

## The shape (50-60 s total, 125-140 spoken words)
1. **Hook (first sentence).** Names the main subject and the absurd claim in one line
   ("In 1932, Australia sent the army, with machine guns, to fight fucking emus. And the emus won.").
   Write FIVE against [the 21 formulas](hooks.json), score them, show the best two, recommend one.
2. **The setup** (2-3 sentences). Date, place, who, why. One fact per sentence.
3. **The escalation.** The absurd details, real numbers doing the comedy, one sarcastic aside per beat.
4. **The turn / payoff.** The dumbest or darkest fact, stated plainly.
5. **The loop (last lines).** Repeat the hook's claim in a new light, then
   "How the fuck did this happen?". No call to action. No "follow / like / comment".

Marking: after every beat add `[ON SCREEN: ...]` (map, counter, prop close-up, character action, gold
text card) and the stand-up structure used. Intro is fixed (whoosh drop-in, "Welcome to a new episode
of... HOW THE FUCK DID THIS HAPPEN?", then straight into the story, no title card).

## Rules that override generic advice
- Swearing and sarcasm are the brand. Idioms and political jokes are allowed.
- The hook scorer rewards "you/stakes" hooks. Our hooks are story claims, so a "WEAK" score on a
  clean claim hook is not a reason to rewrite. Use the score to catch vague or buried hooks only.
- No subscribe pitch, no "before we get started" (agrees with the generic advice).
- Runtime: owner wants 50-60 s total. ElevenLabs v4 with tags reads about 2.6 words/s, so write 125-140 words; add the ~5 s intro on top.
- Do NOT generate ElevenLabs audio until the owner approves the script (credits). Reuse saved audio.

## What to hand back
- the two best hooks with scores, and which one you recommend
- the full script with `[ON SCREEN: ...]`, the joke structure named, word count and estimated runtime
- a `Facts to check` list with the source links
- the last line is always: **approve, or change it?**
