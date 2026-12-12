"""python3 prep_audio.py NN : raw.mp3 -> hook.wav, story.wav, words.json (story), hook.json, meta.json"""
import sys,os,json,re,subprocess,wave,numpy as np
from faster_whisper import WhisperModel
D=os.path.dirname(os.path.abspath(__file__));nn=sys.argv[1];d=os.path.join(D,'..',nn);os.chdir(d)
T=json.load(open(os.path.join(D,'..','texts.json')))[nn]
subprocess.check_call(['ffmpeg','-v','error','-y','-i','raw.mp3','-af','silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.5:stop_threshold=-45dB,atempo=1.2','-ar','44100','-ac','1','n.wav'])
x16=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i','n.wav','-ac','1','-ar','16000','-f','f32le','-']),'<f4')
m=WhisperModel('small',device='cpu',compute_type='int8')
seg,info=m.transcribe(x16,language='en',word_timestamps=True,vad_filter=True)
words=[(w.word.strip(),round(w.start,2),round(w.end,2)) for s in seg for w in s.words]
norm=lambda s:re.sub(r'[^a-z0-9]','',s.lower())
L=len(norm(T['hook']));cum=0;k=None
for i,w in enumerate(words):
    cum+=len(norm(w[0]))
    if cum>=L-1: k=i;break
hw=words[:k+1];sw=words[k+1:]
sr=44100;w=wave.open('n.wav');x=np.frombuffer(w.readframes(w.getnframes()),'<i2');w.close()
he=hw[-1][2];ss=sw[0][1]
hs=0;a=x[:int((he+.12)*sr)];b0=max(he+.12,ss-.08);b=x[int(b0*sr):]
def wr(p,y):
    f=wave.open(p,'wb');f.setnchannels(1);f.setsampwidth(2);f.setframerate(sr);f.writeframes(y.astype('<i2').tobytes());f.close()
wr('hook.wav',a);wr('story.wav',b)
json.dump([[w_[0],round(w_[1],2),round(w_[2],2)] for w_ in hw],open('hook.json','w'))
json.dump([[w_[0],round(w_[1]-b0,2),round(w_[2]-b0,2)] for w_ in sw],open('words.json','w'))
HD=round(len(a)/sr+.25,2);SD=round(len(b)/sr,2)
json.dump(dict(HD=HD,SD=SD,DUR=round(HD+4.8+SD+1.2,2),hook=T['hook'],hook_words=len(hw),story_words=len(sw)),open('meta.json','w'))
print(nn,'hook',round(len(a)/sr,1),'story',SD,'total',round(HD+4.8+SD+1.2,1),'| last hook word:',hw[-1][0],'| first story word:',sw[0][0])
