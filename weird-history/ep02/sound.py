import numpy as np, wave, subprocess, json
SR=44100; OFF=4.8; DUR=48.8; N=int(SR*DUR)
rng=np.random.default_rng(7)
def env(n,a=.005,r=.2):
    e=np.ones(n);na=max(1,int(a*SR));e[:na]=np.linspace(0,1,na);nr=min(n,int(r*SR));e[-nr:]*=np.linspace(1,0,nr);return e
def tone(f,d,kind='sq',a=.004,r=.15,vol=.3):
    n=int(d*SR);t=np.arange(n)/SR
    if kind=='sq': x=np.sign(np.sin(2*np.pi*f*t))*.5+np.sin(2*np.pi*f*t)*.5
    elif kind=='tri': x=2/np.pi*np.arcsin(np.sin(2*np.pi*f*t))
    elif kind=='mar': x=np.sin(2*np.pi*f*t)*np.exp(-t*7)+.4*np.sin(2*np.pi*f*3.9*t)*np.exp(-t*18)
    else: x=np.sin(2*np.pi*f*t)
    return x*env(n,a,r)*vol
def put(buf,x,t):
    i=int(t*SR);j=min(N,i+len(x))
    if i<N and i>=0: buf[i:j]+=x[:j-i]
import json as _j
_P=_j.load(open('warp.json'));_nt=[p[0] for p in _P];_ot=[p[1] for p in _P]
def M(t):
    if t>=_ot[-1]: return _nt[-1]+(t-_ot[-1])
    return float(np.interp(t,_ot,_nt))
# ---- music (v2 funk groove)
from music_v2 import make_music
music=make_music(SR,N,t0=0.3,stabs=[M(x)+OFF for x in (4.44,12.3,27.5,36.62,40.5)],end_hit=OFF+M(42.9),intro_hits=[(0.3,True),(2.2,False),(2.88,True),(3.3,False)],story_start=OFF)
# ---- sfx
sfx=np.zeros(N)
def pop(t,f=620):put(sfx,tone(f,.12,'sin',vol=.35,r=.1)*np.concatenate([np.linspace(1.4,1,int(.12*SR))]),t);put(sfx,tone(f*1.5,.07,'sin',vol=.2,r=.06),t+.02)
def whoosh(t,d=.28):
    n=int(d*SR);x=rng.standard_normal(n);k=np.ones(60)/60;x=np.convolve(x,k,'same')*np.sin(np.linspace(0,np.pi,n))*.35;put(sfx,x,t-d*.5)
def thump(t,vol=.5):
    n=int(.25*SR);tt=np.arange(n)/SR;put(sfx,np.sin(2*np.pi*(70*np.exp(-tt*12)+35)*tt)*np.exp(-tt*10)*vol,t)
def click(t):put(sfx,tone(1800,.03,'sq',vol=.4,r=.03),t);put(sfx,tone(900,.05,'sq',vol=.3,r=.05),t+.06)
def gun(t):
    for i in range(6):
        n=int(.05*SR);put(sfx,rng.standard_normal(n)*np.linspace(1,0,n)*.35,t+i*.06)
def tick(t):put(sfx,tone(1200,.03,'sin',vol=.18,r=.03),t)
def ding(t):put(sfx,tone(1318,.5,'sin',vol=.3,r=.45),t);put(sfx,tone(1976,.4,'sin',vol=.2,r=.35),t+.05)
def trombone(t):
    for i,(f,dd) in enumerate([(311,.3),(294,.3),(277,.3),(233,.9)]):
        tt=np.arange(int(dd*SR))/SR;vib=1+ (0.02*np.sin(2*np.pi*6*tt) if i==3 else 0)
        put(sfx,np.sign(np.sin(2*np.pi*f*vib*tt))*.12*env(len(tt),.02,.1),t+sum(d for _,d in [(0,0)]+[(0,0)])+i*.3)
cuts=[0,5.64,12.24,15.7,19.0,22.0,24.8,28.6,32.8,35.3,38.5,40.4]
for c in cuts[1:]:whoosh(M(c))
for t in [.05,1.7,3.3,3.7,5.7,7.6,8.6,9.7,11.0,12.7,14.7,15.8,17.0,18.3,19.1,20.3,22.1,22.9,25.3,26.1,26.5,28.9,30.5,32.2,33.4,33.9,36.7,36.9,38.6,39.9]:pop(M(t))
for t in [15.72+i*.09 for i in range(10)]:tick(M(t))
for t in [16.3+i*.07 for i in range(21)]:tick(M(t))
for t,v in [(4.44,.9),(36.4,.9),(36.62,.6),(27.5,.7),(40.5,.7),(41.1,.7),(41.7,.8)]:thump(M(t),v)
click(M(18.4))
ding(M(15.8))
trombone(M(24.1))
sfx=np.concatenate([np.zeros(int(OFF*SR)),sfx])[:N]
for t in [.3,2.2,2.88,3.3]:pop(t,880)
thump(2.9,.7);whoosh(4.7)
n_=int(.32*SR);x_=np.convolve(rng.standard_normal(n_),np.ones(25)/25,'same')*np.linspace(0,1,n_)**2*.8;put(sfx,x_,0.0)  # suck-in riser
n2=int(.5*SR);tt=np.arange(n2)/SR;put(sfx,np.convolve(rng.standard_normal(n2),np.ones(12)/12,'same')*np.exp(-tt*7)*.7,.3)  # blast
thump(.3,.9)
# ---- voice
def rd(p):
    w=wave.open(p);x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768
    if w.getnchannels()==2:x=x.reshape(-1,2).mean(1)
    return x
vo=rd('v2/n.wav');voz=np.zeros(N);i0=int(OFF*SR);voz[i0:i0+len(vo)]=vo[:N-i0]
subprocess.check_call(['ffmpeg','-v','error','-y','-i','v2/i.wav','-ar',str(SR),'-ac','1','v2/i44.wav']);jg=rd('v2/i44.wav');j0=int(.3*SR);voz[j0:j0+len(jg)]+=jg*1.1
# duck music under voice
e=np.abs(voz);k=np.ones(int(SR*.15))/int(SR*.15);env_=np.convolve(e,k,'same');duck=1-np.clip(env_*6,0,1)*.7
duck=np.convolve(duck,np.ones(2000)/2000,'same')
mix=voz*1.0+music*.62*duck+sfx*.8
mix/= max(1,np.max(np.abs(mix))/.95)
out=(mix*32767).astype('<i2')
w=wave.open('mix.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes(out.tobytes());w.close()
print('mix ok',np.max(np.abs(mix)))
