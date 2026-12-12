# Episode shots guide (batch3 engine)

You write ONE file: `batch3/NN/shots.js`. The build joins it into `engine/template.html` (a canvas 720x1280, deterministic `draw(t)`), renders JPG frames at 30 fps, and mixes audio. Do NOT edit template.html or other episodes' files.

## Timeline of every video
`[0, HD]` the HOOK (spoken, with captions) -> `[HD, HD+4.8]` fixed intro (anchor + "Welcome to a new episode of... HOW THE FUCK DID THIS HAPPEN?", do not touch) -> then the STORY. In shots.js all times are RELATIVE to the start of their own section: hook shots use hook time (0 = start of video), story shots use story time (0 = first story word). `batch3/NN/hook.json` and `words.json` are lists of `[word,start,end]` in those same relative times; `meta.json` has HD (hook length) and SD (story length). Story shots must cover 0..SD+1.2 (last shot end can be 99).

## File format (exact)
```js
const HSH=[[0,99,h1]];                 // hook: one or two shots [start,end,fn]; last end 99
function h1(u,d,t){ ... }               // u = time since shot start, d = shot length, t = section time
/*STORY*/                              // this exact marker line is REQUIRED (sound cues are derived from it)
const SH=[[0,4.2,s1],[4.2,9.0,s2], ... ,[41,99,sN]];
function s1(u,d,t){ ... }
// optional: const OUTFIT_NAME='myfit'; function EXTRA_OUTFIT(){ OUTFITS.myfit={label:'..',arm:'#..',legs:'#..',shoe:'#..',hat:'news'|'cowboy'|..|undefined,torso(){torsoBase('#..'); ...}} }
```
Rules: one picture change every ~2.5 to 4 s (a new shot per story beat, cut on the first word of the beat); every shot has a clear subject drawn with code (props, animals, people), a bold gold() headline or card() label that names the thing, and some motion (use t for bobbing, sliding, shaking, growing). Pops/thumps are generated automatically from `card(...eb(seg(t,A,B)))`, `gold(...)`, `stamp(...)` calls: write the start time A as a literal number so the sound script can find it, exactly like `eb(seg(t,5.8,6.1))` in ep11. Keep all text inside x 14..706 (gold/card auto-fit but check). No text bigger than needed; captions already draw at y=1000, so keep key art above y=930 and do not put text near y 960..1040.
Tone: flat cartoon style like ep11 (thick INK outlines, bright backgrounds). Dark jokes may be shown (skulls, gravestones, 'X' eyes) but nothing gory. No real-person likeness beyond simple generic cartoon faces; label names with card().

## Helpers available (see /home/user/mahagatha-studio/weird-history/batch3/engine/template.html, lines 1-300)
gold(txt,x,y,size,scale,rot) big 3D gold word; card(txt,sub,x,y,scale,fill) label; stamp(txt,x,y,scale,rot); blobBG(c0,c1), grad(); blob, rrect, poly, line; person(x,y,s,{hair,glasses,coat,pants,mouth,hat,armUp,bob}); face(); hat kinds; pig, rat, horse, dog, emu, tank, skeleton, throne, castle, bucket, indexFund, suitGuy, monitor, coinS, heart, armchair, skyline, flagUS/flagUK, gavel, calendar, bill, cuffs, palace, train, river, bars(a) etc. Easing: eo(x) eb(x) seg(t,a,b) cl lerp rnd(seed).
Write NEW prop functions in your shots.js for anything missing (hippo, bear, tarantula, fridge, robot, crown, rabbit, cat, etc.). Study 3 or 4 existing helpers first so new ones match the style.

## Commands (run from /home/user/mahagatha-studio/weird-history/batch3)
python3 engine/build.py NN            # builds NN/scene.html
node engine/check_tpl.js NN           # must print overflow 0 and no PAGEERR
python3 engine/sound_tpl.py NN        # builds NN/mix.wav
node engine/render_tpl.js NN          # renders NN/frames/*.jpg (resumable, takes several minutes: run it in the background and wait)
engine/assemble.sh NN "Title"         # makes the titled mp4 in renders/titled/

## Owner rules
Do NOT open or look at rendered frames, do not review images (saves usage): the owner checks them. Do not generate any voice or call ElevenLabs. Narration is already done. Commit nothing (the lead will commit). Report in 3 lines: the final mp4 path, duration, and anything unsure.
