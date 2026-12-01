import numpy as np, wave, subprocess, json
SR=44100; OFF=4.8; DUR=51.2; N=int(SR*DUR)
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
music=make_music(SR,N,t0=0.3,stabs=[M(x)+OFF for x in (4.78,9.8,16.58,29.85,37.1,42.46)],end_hit=OFF+M(44.45),intro_hits=[(0.3,True),(2.2,False),(2.88,True),(3.3,False)],story_start=OFF)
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
def oink(t,v=.5):
    n=int(.28*SR);tt=np.arange(n)/SR;f=300+120*np.sin(np.pi*tt/.28);ph=2*np.pi*np.cumsum(f)/SR
    x=(np.sign(np.sin(ph))*.4+np.sin(ph*2)*.3)*np.exp(-((tt-.12)/.09)**2)+rng.standard_normal(n)*.08*np.exp(-((tt-.12)/.09)**2);put(sfx,x*v,t)
def bang(t):
    n=int(.6*SR);tt=np.arange(n)/SR;put(sfx,rng.standard_normal(n)*np.exp(-tt*9)*.9,t);thump(t,1.0)
def horn(t):
    n=int(1.0*SR);tt=np.arange(n)/SR;x=(np.sin(2*np.pi*98*tt)+.5*np.sin(2*np.pi*196*tt)+.3*np.sign(np.sin(2*np.pi*98*tt)))*np.minimum(1,tt/.08)*np.minimum(1,(1-tt)/.2);put(sfx,x*.35,t)
cuts=[0,2.36,5.48,6.46,8.5,9.56,10.44,11.18,14.28,17.76,20.76,22.5,25.5,29.8,31.24,35.28,38.88,40.6,43.4]
for c in cuts[1:]:whoosh(M(c),.22)
for t in [.05,.6,2.45,2.95,3.1,6.7,7.6,8.6,10.45,11.9,13.2,15.5,17.8,19.2,19.8,20.8,21.6,22.6,24.1,26.1,33.0,34.1,36.4,37.7,39.2,39.94,40.62,40.8,40.9,41.6,42.5]:pop(M(t))
for t in [19.0+i*.04 for i in range(30)]:tick(M(t))
for t in [26.8+i*.05 for i in range(50)]:tick(M(t))
for t in [32.9+i*.09 for i in range(12)]:tick(M(t))
oink(M(4.9));oink(M(5.55),.7);oink(M(6.9),.35);oink(M(16.7),.6);oink(M(24.2),.4)
bang(M(9.8));click(M(15.4));horn(M(21.4))
for t,v in [(4.78,.6),(14.88,.6),(16.58,.7),(37.1,.9),(39.2,.5),(43.42,.7),(43.95,.7),(44.2,.8)]:thump(M(t),v)
ding(M(13.2));ding(M(37.75))
trombone(M(40.0))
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
