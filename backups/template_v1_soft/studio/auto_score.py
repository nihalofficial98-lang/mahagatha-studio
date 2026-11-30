#!/usr/bin/env python3
"""Auto score for the new reels: python3 studio/auto_score.py reel17 [...]
1) generates the mood tracks (studio/ep_score_gen.py) 2) writes reels/<reel>/score.json from each shot's emotion/place
3) mixes with studio/reel_score.py (music master 0.5 = louder than the old 0.22, voice +10 dB, ducked under the voice)."""
import sys,json,subprocess,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GOOD={'anger':'tense','rage':'tense','fury':'tense','fear':'tense','horror':'tense','shock':'tense','scheme':'dark','coldsmile':'dark','sad':'lament','pain':'lament','grief':'lament','shame':'lament','devotion':'bgm','joy':'bgm','calm':'bgm','pride':'bgm','love':'bgm','surprise':'cosmic','doubt':'dark'}
KIND={'battle_fire':'war','cosmos':'cosmic','heaven':'bgm','temple_dawn':'bgm','kailash':'cosmic','sea_night':'cosmic','palace_night':'dark','forest_dusk':'dark','village_dusk':'lament','hills_night':'dark'}
def mood(shot):
    kind=None
    for e in shot['effects']:
        if e.get('k')=='scene_kit':kind=e.get('kind')
    emo=shot['mood'].get('emotion','calm') if isinstance(shot.get('mood'),dict) else 'calm'
    cam=shot['camera'].get('move')
    if cam=='handheld':return 'tense'                      # impact beats
    if kind=='battle_fire':return 'war'
    m=GOOD.get(emo)
    if emo in ('calm','devotion','joy','pride','love') and kind in KIND:return KIND[kind]
    return m or KIND.get(kind,'dark')
def main(reel):
    b=json.load(open(f'{R}/reels/{reel}/briefs.json'));S=b['shots']
    vid=f'renders/{reel}_1080x1920.mp4'
    dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{R}/{vid}']))
    subprocess.check_call(['python3',f'{R}/studio/ep_score_gen.py',reel,str(round(dur+1,1))])
    runs=[]
    for s in S:
        m=mood(s);st=s['start']['t'];en=st+s['duration']
        if runs and runs[-1][0]==m:runs[-1][2]=en
        else:runs.append([m,st,en])
    # merge runs shorter than 5 s into the previous one so the music does not flip every few seconds
    out=[]
    for m,st,en in runs:
        if out and (en-st<5.0):out[-1][2]=en
        elif out and out[-1][0]==m:out[-1][2]=en
        else:out.append([m,st,en])
    cues=[]
    for i,(m,st,en) in enumerate(out):
        a=max(0,st-1.2) if i else 0;z=min(dur,en+1.2) if i<len(out)-1 else dur
        cues.append({"track":f"renders/bgm/{reel}_{m}.mp3","start":round(a,2),"end":round(z,2),"in":1.6 if i else 2.0,"out":1.6 if i<len(out)-1 else 3.0,"g":1.0,"why":f"{m} mood for this part of the story"})
    sc={"video":vid,"out":f"renders/{reel}_scored_1080x1920.mp4","master":0.5,"voice_db":10,"ratio":4,"cues":cues}
    json.dump(sc,open(f'{R}/reels/{reel}/score.json','w'),indent=1)
    subprocess.check_call(['python3',f'{R}/studio/reel_score.py',reel])
    print(reel,'scored',[(c['track'].split('_')[-1][:-4],c['start'],c['end']) for c in cues])
if __name__=='__main__':
    for r in sys.argv[1:]:main(r)
