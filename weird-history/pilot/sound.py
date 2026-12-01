import numpy as np, wave, subprocess, json
SR=44100; OFF=5.0; DUR=42.0; N=int(SR*DUR)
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
# ---- music: playful 112 bpm, minor-ish groove with marimba melody
bpm=112;beat=60/bpm;music=np.zeros(N)
chords=[(57,'A'),(53,'F'),(48,'C'),(55,'G')]  # roots in midi
def mf(m):return 440*2**((m-69)/12)
mel=[0,3,7,3,5,3,0,-2]  # relative steps, minor pentatonic-ish
for bar in range(int(DUR/(beat*4))+1):
    root=[45,41,48,43][bar%4]
    for b in range(4):
        t0=(bar*4+b)*beat
        put(music,tone(mf(root),beat*.9,'tri',vol=.34,r=.1),t0)            # bass
        if b%2==1: put(music,tone(mf(root+12+7),beat*.4,'sq',vol=.05,r=.05),t0+beat*.5)  # offbeat chirp
        # marimba melody on 8ths
        for h in range(2):
            idx=(bar*8+b*2+h)
            if (idx%8) in (0,2,3,5,6):
                note=root+24+mel[idx%8]
                put(music,tone(mf(note),beat*.5,'mar',vol=.20),t0+h*beat/2)
        # light hat
        n=int(.04*SR);hat=rng.standard_normal(n)*np.linspace(1,0,n)*.05
        put(music,hat,t0);put(music,hat*.6,t0+beat/2)
        if b in (0,2):
            k=np.sin(2*np.pi*(90*np.exp(-np.arange(int(.18*SR))/SR*18))*np.arange(int(.18*SR))/SR)*np.linspace(1,0,int(.18*SR))*.4
            put(music,k,t0)
# fade in/out
music*=np.minimum(1,np.arange(N)/SR/.6)*np.minimum(1,(DUR-np.arange(N)/SR)/1.2)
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
cuts=[0,5.9,9.9,12.9,17.5,20.8,23.4,26.9,28.6,30.9]
for c in cuts[1:]:whoosh(c)
for t in [.05,.6,4.7,6.0,8.9,10.1,12.95,13.1,14.4,15.1,16.0,17.6,21.3,23.5,24.2,27.0,29.0,31.1]:pop(t)
for t in [24.7+i*.06 for i in range(14)]:tick(t)
for t in [16.0+i*.05 for i in range(10)]:tick(t)
thump(.1,.6);thump(5.05);thump(31.15,.6);thump(34.8,.7);thump(24.9,.4)
click(21.3);gun(18.0);gun(18.9)
ding(26.0);ding(35.35)
trombone(33.2)
sfx=np.concatenate([np.zeros(int(OFF*SR)),sfx])[:N]
for t in [.3,1.16,2.44]:pop(t,880); 
thump(3.6,.5);whoosh(3.6)
# ---- voice
def rd(p):
    w=wave.open(p);x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768
    if w.getnchannels()==2:x=x.reshape(-1,2).mean(1)
    return x
vo=rd('vo.wav');voz=np.zeros(N);i0=int(OFF*SR);voz[i0:i0+len(vo)]=vo[:N-i0]
subprocess.check_call(['ffmpeg','-v','error','-y','-i','jingle/b.mp3','-ar',str(SR),'-ac','1','jingle/b44.wav']);jg=rd('jingle/b44.wav');j0=int(.3*SR);voz[j0:j0+len(jg)]+=jg*1.1
# duck music under voice
e=np.abs(voz);k=np.ones(int(SR*.15))/int(SR*.15);env_=np.convolve(e,k,'same');duck=1-np.clip(env_*6,0,1)*.7
duck=np.convolve(duck,np.ones(2000)/2000,'same')
mix=voz*1.0+music*.55*duck+sfx*.8
mix/= max(1,np.max(np.abs(mix))/.95)
out=(mix*32767).astype('<i2')
w=wave.open('mix.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes(out.tobytes());w.close()
print('mix ok',np.max(np.abs(mix)))
