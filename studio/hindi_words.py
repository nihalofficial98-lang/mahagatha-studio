#!/usr/bin/env python3
"""Word times for a Hindi reel whose script is known: python3 studio/hindi_words.py reel29
Finds sentence boundaries from the pauses in the voice (dynamic programming against the expected length of each sentence),
then spreads the words of each sentence over its voiced time by letter count. Writes reels/build/<id>/words.json and subs.srt."""
import sys,json,subprocess,re,pathlib
import numpy as np
root=pathlib.Path(__file__).resolve().parent.parent;sys.path.insert(0,str(root/'reels'));sys.path.insert(0,str(root/'studio'))
from hindi_scripts import SCRIPTS
def ts(t):
    h,r=divmod(t,3600);m,s=divmod(r,60);return f"{int(h):02}:{int(m):02}:{int(s):02},{int(round((s-int(s))*1000)):03}"
def cues(ws,maxw=6,maxc=34,maxdur=3.0):
    res,cur=[],[]
    def fl():
        if cur:res.append(list(cur));cur.clear()
    for w in ws:
        if cur:
            gap=w['start']-cur[-1]['end'];txt=' '.join(x['w'] for x in cur+[w])
            if len(cur)>=maxw or len(txt)>maxc or w['end']-cur[0]['start']>maxdur or gap>.45:fl()
        cur.append(w)
        if re.search(r'[.?!।]["”]?$',w['w']) or (re.search(r'[,;:]["”]?$',w['w']) and len(cur)>=3):fl()
    fl();return res
def main(rid):
    sents=SCRIPTS[rid];au=root/f'reels/inputs/{rid}.mp3'
    x=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(au),'-ac','1','-ar','16000','-f','f32le','-']),'<f4')
    hop=160;n=len(x)//hop;rms=np.sqrt(np.mean(x[:n*hop].reshape(n,hop)**2,1));thr=max(rms.max()*.035,0.004);sp=rms>thr
    idx=np.where(sp)[0];t0=idx[0]*hop/16000;t1=(idx[-1]+1)*hop/16000
    # silent gaps >= 90 ms inside the voiced span
    gaps=[];i=idx[0]
    while i<idx[-1]:
        if not sp[i]:
            j=i
            while not sp[j]:j+=1
            if (j-i)*hop/16000>=.09:gaps.append(((i*hop/16000),(j*hop/16000)))
            i=j
        else:i+=1
    K=len(sents);L=[sum(len(w)+2 for w in s.split()) for s in sents];tot=sum(L);voiced=sum((b-a) for a,b in gaps)
    span=t1-t0-voiced
    exp=[span*l/tot for l in L]
    G=len(gaps);INF=1e18;dp=[[INF]*(G+1) for _ in range(K)];bk=[[-1]*(G+1) for _ in range(K)]
    # dp[i][g]: sentence i ends at gap g-1 (g=0 means start); cost = squared deviation of voiced length of sentence from expected
    def voiced_len(a,b):  # voiced seconds between time a and b
        v=(b-a)
        for ga,gb in gaps:
            lo,hi=max(a,ga),min(b,gb)
            if hi>lo:v-=hi-lo
        return v
    st=[t0]+[gb for _,gb in gaps]   # candidate start times after gap g-1
    en=[ga for ga,_ in gaps]+[t1]   # candidate end times: before gap g
    for g in range(G+1):
        dp[0][g]=(voiced_len(t0,en[g])-exp[0])**2-(0.0 if g==G else (gaps[g][1]-gaps[g][0])*2)
    for i in range(1,K):
        for g in range(G+1):
            for h in range(g):
                if dp[i-1][h]>=INF:continue
                c=dp[i-1][h]+(voiced_len(st[h+1] if h+1<=G else t1,en[g])-exp[i])**2-(0 if g==G else (gaps[g][1]-gaps[g][0])*2)
                if c<dp[i][g]:dp[i][g]=c;bk[i][g]=h
    g=G;ends=[None]*K;ends[K-1]=G
    for i in range(K-1,0,-1):g=bk[i][g];ends[i-1]=g
    if ends[K-1]!=G or any(e is None or e<0 for e in ends):sys.exit('alignment failed')
    words=[];prev=-1;bounds=[]
    for i in range(K):
        a=t0 if i==0 else gaps[prev][1];b=en[ends[i]];prev=ends[i];bounds.append((a,b))
        ws=sents[i].split();wt=[len(w)+2+(3 if w.endswith((',','।')) else 0) for w in ws];tw=sum(wt);cur=a
        for w,q in zip(ws,wt):
            d=(b-a)*q/tw;words.append({'w':w,'start':round(cur,3),'end':round(cur+d*.92,3)});cur+=d
    out=root/f'reels/build/{rid}';out.mkdir(parents=True,exist_ok=True)
    json.dump(words,open(out/'words.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
    with open(out/'subs.srt','w',encoding='utf-8') as f:
        for k,c in enumerate(cues(words),1):f.write(f"{k}\n{ts(c[0]['start'])} --> {ts(c[-1]['end']+.15)}\n{' '.join(w['w'] for w in c)}\n\n")
    print(rid,'sentences',K,'span',round(t0,2),'-',round(t1,2));[print(f'  {i:2d} {bounds[i][0]:6.2f}-{bounds[i][1]:6.2f}  {sents[i][:34]}') for i in range(K)]
if __name__=='__main__':main(sys.argv[1])
