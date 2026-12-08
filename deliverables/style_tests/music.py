import numpy as np,json,sys,wave
SR=44100
def tt(d):return np.arange(int(d*SR))/SR
def sine(f,d,ph=0):return np.sin(2*np.pi*f*tt(d)+ph)
def env(n,a,r):
    e=np.ones(n);na=int(a*SR);nr=int(r*SR)
    if na>0:e[:na]=np.linspace(0,1,na)
    if nr>0:e[-nr:]=np.linspace(1,0,nr)
    return e
def put(buf,x,t0,amp=1.0):
    i=int(t0*SR)
    if i>=len(buf):return
    j=min(len(buf),i+len(x));buf[i:j]+=x[:j-i]*amp
def boom(f0=70,d=1.6):
    t=tt(d);fr=f0*(1+2.5*np.exp(-t*9));ph=2*np.pi*np.cumsum(fr)/SR
    return np.sin(ph)*np.exp(-t*3.2)+0.25*np.random.randn(len(t))*np.exp(-t*14)
def drum(f0=95,d=.5):
    t=tt(d);fr=f0*(1+1.2*np.exp(-t*20));ph=2*np.pi*np.cumsum(fr)/SR
    return np.sin(ph)*np.exp(-t*9)+.15*np.random.randn(len(t))*np.exp(-t*30)
def riser(d,lo=200,hi=3000):
    n=int(d*SR);x=np.random.randn(n);k=np.linspace(0,1,n)
    # crude band-limited: moving average length shrinks with k
    y=np.convolve(x,np.ones(40)/40,mode='same')*k**2;return y*.5
def bell(f,d=2.5):
    t=tt(d);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.76*t)+.3*np.sin(2*np.pi*f*5.4*t))*np.exp(-t*2.2)
def pluck(f,d=3.2):
    t=tt(d);x=sum((1/h)*np.sin(2*np.pi*f*h*t+h)*np.exp(-t*(.9+.45*h)) for h in range(1,9));return x
def save(path,buf):
    buf=buf/np.max(np.abs(buf))*.9
    st=np.stack([buf,buf*.97],1);pcm=(st*32767).astype('<i2')
    with wave.open(path,'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(pcm.tobytes())
def mystery(D,path):
    dur=D['dur']+D['tail'];buf=np.zeros(int(dur*SR));S=D['sents']
    for f,a in [(73.4,.5),(110,.3),(146.8,.25),(220.5,.08)]:
        x=sine(f,dur)*(1+.15*np.sin(2*np.pi*.12*tt(dur)+f));buf+=x*a*env(len(x),2,2)
    # pulse
    t=0.5
    while t<dur-.5:put(buf,drum(60,.6),t,.35);put(buf,drum(55,.5),t+.28,.2);t+=1.15
    # attack: riser + war drums
    a0=S[5]['s'];put(buf,riser(a0+.0 and (S[7]['s']-a0)),a0,.9)
    t=a0+.1
    while t<S[7]['s']:put(buf,drum(80,.5),t,.9);t+=.5
    # Mahakal reveal
    m0=S[7]['s'];put(buf,boom(60,2.6),m0,1.6);put(buf,boom(45,3.2),m0+.05,1.2)
    for k in (.3,1.0,1.9):put(buf,np.random.randn(int(.25*SR))*np.exp(-tt(.25)*16),m0+k,.5)
    # warm ending: bell + major chord swell
    e0=S[8]['s']
    for f,a in [(146.8,.25),(185,.18),(220,.2),(293.7,.1)]:
        x=sine(f,dur-e0);put(buf,x*env(len(x),1.2,1.5),e0,a)
    put(buf,bell(587,3.5),e0+.2,.35);put(buf,bell(440,3.5),e0+1.6,.25)
    save(path,buf)
def dada(D,path):
    dur=D['dur']+D['tail'];buf=np.zeros(int(dur*SR));S=D['sents']
    sa=130.8;pa=196.0;t=.2;k=0
    pat=[pa,sa*2,sa*2,sa]
    while t<dur-1:put(buf,pluck(pat[k%4]),t,.5);k+=1;t+=1.35
    for f,a in [(65.4,.25),(98,.12)]:
        x=sine(f,dur);buf+=x*a*env(len(x),2,2)
    # bells at panel changes
    for i in range(1,len(S)):put(buf,bell(880 if i%2 else 660,2.2),S[i]['s']-.12,.12)
    # ending shimmer
    e0=S[8]['s'];x=bell(1175,3)+bell(1568,3)*.6;put(buf,x,e0,.18);put(buf,bell(784,4),D['dur']+.3,.2)
    save(path,buf)
if __name__=='__main__':
    which,dj,out=sys.argv[1:4];D=json.load(open(dj));np.random.seed(3)
    (mystery if which=='mystery' else dada)(D,out)
