"""Funky comedic-documentary groove, synthesised in numpy. make_music(SR,N,t0,stabs,end_hit,intro_hits)"""
import numpy as np
def mf(m): return 440*2**((m-69)/12)
def lp(x,k):
    return np.convolve(x,np.ones(k)/k,'same') if k>1 else x
def make_music(SR,N,t0=0.3,bpm=108,stabs=(),end_hit=None,intro_hits=(),story_start=4.8):
    rng=np.random.default_rng(11); out=np.zeros(N); beat=60/bpm; step=beat/4
    def put(x,t,g=1.0):
        i=int(t*SR)
        if i<0 or i>=N: return
        j=min(N,i+len(x)); out[i:j]+=x[:j-i]*g
    def T(d): return np.arange(int(d*SR))/SR
    def kick(g=1):
        t=T(.28); f=45+110*np.exp(-t*28); ph=2*np.pi*np.cumsum(f)/SR; return (np.sin(ph)*np.exp(-t*11)+0.25*np.sin(ph*2)*np.exp(-t*30))*g
    def snare(g=1):
        t=T(.22); n=rng.standard_normal(len(t)); return (n*np.exp(-t*24)*.55+np.sin(2*np.pi*190*t)*np.exp(-t*30)*.45)*g
    def hat(open_=False,g=1):
        t=T(.16 if open_ else .05); n=np.diff(rng.standard_normal(len(t)+1)); return n*np.exp(-t*(16 if open_ else 90))*.35*g
    def bass(m,d,g=1):
        t=T(d+.05); f=mf(m); x=sum(np.sin(2*np.pi*k*f*t)/k**1.1 for k in range(1,7)); e=np.minimum(1,t/.004)*np.exp(-t*7)
        return lp(x*e,3)*g*.55
    def clav(notes,g=1):
        t=T(.14); x=np.zeros(len(t))
        for m in notes: x+=np.sign(np.sin(2*np.pi*mf(m)*t))*.5+np.sin(2*np.pi*mf(m)*t)*.5
        return lp(x/len(notes)*np.exp(-t*32),2)*g*.55
    def brass(notes,d=.25,g=1):
        t=T(d+.12); x=np.zeros(len(t))
        for m in notes:
            f=mf(m)
            for k in range(1,9): x+=np.sin(2*np.pi*k*f*t*(1+.002*np.sin(2*np.pi*5*t)))/k
        e=np.minimum(1,t/.015)*np.where(t<d,1,np.exp(-(t-d)*40)); return lp(x/len(notes)*e,2)*g*.5
    def vibe(m,g=1):
        t=T(.7); f=mf(m); return (np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*f*3.99*t)*np.exp(-t*10))*np.exp(-t*5)*g*.35
    roots=[45,45,50,52]; chords={45:[57,60,64,67],50:[62,65,69,72],52:[64,68,71,74]}
    bass_pat=[(0,0,2),(3,0,1),(4,12,1),(6,0,1),(8,0,2),(10,3,1),(12,5,1),(14,7,1)]
    mel={45:[(2,0),(6,3),(10,7),(14,5)],50:[(2,5),(6,7),(10,9),(14,7)],52:[(2,4),(6,7),(10,11),(14,12)]}
    nbars=int((N/SR-t0)/(beat*4))+1
    for bar in range(nbars):
        r=roots[bar%4]; bt=t0+bar*beat*4
        for s in range(16):
            ts=bt+s*step+(0.16*step if s%2 else 0)
            intro = ts<story_start
            tm=ts-story_start; sec = 0 if intro else (1 if tm<9 else 2 if tm<30 else 3)  # 1 light, 2 mid, 3 full
            full = intro or sec==3
            if s in (0,10) or (s==7 and full): put(kick(),ts,1.0 if s==0 else .8)
            if s in (4,12): put(snare(),ts,.9 if full else .65)
            if s in (3,11) and full and bar%2: put(snare(),ts,.25)
            put(hat(s%4==2 and full),ts,(.9 if s%4==0 else .55) if (full or sec==2) else .35 if s%2==0 else 0)
        # bass every bar
        for (s,off,d) in bass_pat:
            ts=bt+s*step+(0.16*step if s%2 else 0); put(bass(r+off-12*(off>=12 and 0),d*step),ts,.9)
        # clav from mid section
        for s in (3,7,10,11,15):
            ts=bt+s*step+(0.16*step if s%2 else 0)
            if ts>=story_start+9 or ts<story_start: put(clav(chords[r]),ts,.7 if s in (3,10) else .5)
        # melody hook in sec>=2
        for (s,off) in mel[r]:
            ts=bt+s*step+(0.16*step if s%2 else 0)
            if ts<story_start or ts>story_start+9: put(vibe(r+24+off),ts,.55)
        # brass stab end of every 4th bar
        if bar%4==3:
            put(brass(chords[r],.18),bt+12*step,.5); put(brass(chords[r],.18),bt+14*step,.45)
    # cue stabs (story beats) and intro hits
    for t in stabs: put(brass([57,64,69],.22),t,.9); put(kick(),t,1.0)
    for t,big in intro_hits:
        put(brass([57,60,64,69,72],.45 if big else .22),t,1.0 if big else .8); put(kick(),t,1.1)
        if big: put(snare(),t,1.0)
    if end_hit:
        put(brass([45,57,60,64,69,72],.7),end_hit,1.0); put(kick(),end_hit,1.2); put(snare(),end_hit,1.0)
    # soft echo for glue
    d=int(beat*.75*SR); e=np.zeros(N); e[d:]=out[:-d]*.22; out+=e
    out=np.tanh(out*1.1)
    # fade
    sec=np.arange(N)/SR; out*=np.minimum(1,(N/SR-sec)/1.5)
    return out
