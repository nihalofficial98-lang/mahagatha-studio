"""python3 sound_tpl.py NN : builds NN/mix.wav from hook.wav, intro44.wav, story.wav + music + sfx derived from shots.js"""
import numpy as np, wave, subprocess, json, re, sys, os
D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D);os.chdir(os.path.join(D,'..',sys.argv[1]))
from music_v2 import make_music
M=json.load(open('meta.json'));HD=M['HD'];DUR=M['DUR'];OFF=4.8;SR=44100;N=int(SR*DUR);ST=HD+OFF
rng=np.random.default_rng(7)
def env(n,a=.005,r=.2):
    e=np.ones(n);na=max(1,int(a*SR));e[:na]=np.linspace(0,1,na);nr=min(n,int(r*SR));e[-nr:]*=np.linspace(1,0,nr);return e
def tone(f,d,kind='sq',a=.004,r=.15,vol=.3):
    n=int(d*SR);t=np.arange(n)/SR
    x=(np.sign(np.sin(2*np.pi*f*t))*.5+np.sin(2*np.pi*f*t)*.5) if kind=='sq' else np.sin(2*np.pi*f*t)
    return x*env(n,a,r)*vol
def put(buf,x,t):
    i=int(t*SR);j=min(N,i+len(x))
    if 0<=i<N: buf[i:j]+=x[:j-i]
sfx=np.zeros(N)
def pop(t,f=620):put(sfx,tone(f,.12,'sin',vol=.35,r=.1),t);put(sfx,tone(f*1.5,.07,'sin',vol=.2,r=.06),t+.02)
def whoosh(t,d=.25):
    n=int(d*SR);x=np.convolve(rng.standard_normal(n),np.ones(60)/60,'same')*np.sin(np.linspace(0,np.pi,n))*.35;put(sfx,x,t-d*.5)
def thump(t,vol=.5):
    n=int(.25*SR);tt=np.arange(n)/SR;put(sfx,np.sin(2*np.pi*(70*np.exp(-tt*12)+35)*tt)*np.exp(-tt*10)*vol,t)
S=open('shots.js').read()
hk,st=(S.split('/*STORY*/')+[''])[:2]
def cuts(txt,name):
    m=re.search(r'const '+name+r'=\[(.*?)\];',txt,re.S);return [float(a) for a in re.findall(r'\[([\d.]+),[\d.]+,[A-Za-z_]\w*\]',m.group(1))] if m else []
def hits(txt,fn):return sorted(set(float(a) for a in re.findall(fn+r'\([^;]*?eb\(seg\(t,([\d.]+),',txt)))
for base,txt,nm in ((0,hk,'HSH'),(ST,st,'SH')):
    for c in cuts(txt,nm)[1:]:whoosh(base+c,.22)
    for t in hits(txt,'card'):pop(base+t)
    for t in hits(txt,'stamp'):pop(base+t,440)
    for t in hits(txt,'gold'):thump(base+t,.6)
sfx[:]=sfx
for t in [HD+.3,HD+2.2,HD+2.88,HD+3.3]:pop(t,880)
thump(HD+2.9,.7);whoosh(HD+4.7);thump(HD+.3,.9)
music=make_music(SR,N,t0=0.3,stabs=[],end_hit=DUR-1.4,intro_hits=[(HD+.3,True),(HD+2.2,False),(HD+2.88,True),(HD+3.3,False)],story_start=ST)
def rd(p):
    w=wave.open(p);x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768
    if w.getnchannels()==2:x=x.reshape(-1,2).mean(1)
    return x
voz=np.zeros(N)
a=rd('hook.wav');voz[:len(a)]+=a[:N]
i0=int(ST*SR);b=rd('story.wav');voz[i0:i0+len(b)]+=b[:N-i0]
j=rd(os.path.join(D,'intro44.wav'));j0=int((HD+.3)*SR);voz[j0:j0+len(j)]+=j[:N-j0]*1.1
e=np.abs(voz);k=int(SR*.15);env_=np.convolve(e,np.ones(k)/k,'same');duck=1-np.clip(env_*6,0,1)*.7;duck=np.convolve(duck,np.ones(2000)/2000,'same')
mix=voz*1.0+music*.62*duck+sfx*.8
mix/=max(1,np.max(np.abs(mix))/.95)
w=wave.open('mix.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes());w.close();print('mix ok',DUR)
