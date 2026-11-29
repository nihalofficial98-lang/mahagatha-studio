import sys,os,re,csv,datetime,shutil
sys.path.insert(0,'/home/user/mahagatha-studio/tools')
import library_data as L
R0='/home/user/mahagatha-studio';OUT=R0+'/Library'
def day(d):return datetime.date.fromisoformat(d).strftime('%A')
def read(p):return open(p,encoding='utf-8').read()
def voice(n):
    try:
        if n in(17,8,16):
            t=read(R0+'/deliverables/reels/Reels_17_08_16_Voiceover_Plain.txt');key={17:'REEL 17',8:'REEL 8',16:'REEL 16'}[n]
        elif n>=18:
            t=read(R0+'/deliverables/reels/Reels_New11_Voiceover_Plain.txt');key='REEL N%d'%(n-17)
        else:
            t=read(R0+'/deliverables/reels/Reels_Voiceover_Plain.txt')
            parts=re.split(r'^=== .*? ===\n',t,flags=re.M)[1:];return parts[n-1].strip()
        blocks=re.split(r'\n(?=REEL )',t);b=[x for x in blocks if x.startswith(key+':') or x.startswith(key+' ')]
        return b[0].split('\n',1)[1].strip() if b else ''
    except Exception as e:return ''
rows=[]
for r in L.R:
    fn=re.sub(r'[?:*"<>|/\\]','','Reel %d - %s'%(r['n'],r['title'].replace("'","")));
    folder=f"{OUT}/{r['date']} ({day(r['date'])})/{fn}";os.makedirs(folder,exist_ok=True)
    cap=f"""REEL {r['n']}: {r['title']}
Post date: {r['date']} ({day(r['date'])})

===== YOUTUBE SHORTS =====
Title:
{r['yt']}

Description:
{r['d']}
🔔 Subscribe to The Mystery Puraan.
💬 Tell us what you think in the comments.
{r['hs']} #Shorts

Tags:
{r['tags']}

===== INSTAGRAM =====
{r['ig']} {L.H} {r['hs']}

===== FACEBOOK =====
{r['fb']} The Mystery Puraan
"""
    open(folder+'/captions.txt','w',encoding='utf-8').write(cap)
    a,b,k=r['th']
    open(folder+'/thumbnail_prompt.txt','w',encoding='utf-8').write(L.STYLE%(a,b,k,r['sc'])+"\n\nIf the image tool misplaces the title, generate the picture without text and add the title yourself inside the middle 3:4 area.\n")
    v=voice(r['n'])
    if v:open(folder+'/voiceover_script.txt','w',encoding='utf-8').write(v+'\n')
    rows.append([r['date'],day(r['date']),'Short',fn,r['yt'],r['d'],r['tags'],r['ig'],r['fb'],f"{r['date']} ({day(r['date'])})/{fn}/{fn} (with music).mp4"])
for d,ep,t in (("2026-11-30","EP03","The Destroyer Who Made Humans"),("2026-12-04","EP04","Shiva Cut Off Brahma's Head"),("2026-12-08","EP05","They Chose to Hate Vishnu"),("2026-12-11","EP06","Why No One Worships Brahma")):
    folder=f"{OUT}/{d} ({day(d)})/{ep} - {t.replace(chr(39),'')} (LONG VIDEO)";os.makedirs(folder,exist_ok=True)
    open(folder+'/README.txt','w').write(f"{ep}: {t}\nLong video scheduled for {d}. The video file is not on the assistant's machine: use your own copy.\nThumbnail prompts: see Thumbnail_Prompts_Long_Form_IG-FB_and_YouTube.md in the repo (deliverables).\nTitle/captions for this episode have not been written yet: ask the assistant.\n")
    rows.append([d,day(d),'Long video',f"{ep} - {t}",'','','','','',''])
rows.sort(key=lambda x:(x[0],x[2]!='Long video'))
with open(OUT+'/Upload_Schedule.csv','w',newline='',encoding='utf-8-sig') as f:
    w=csv.writer(f);w.writerow(['Date','Day','Type','Video','YouTube title','YouTube description','YouTube tags','Instagram caption','Facebook caption','File']);w.writerows(rows)
md=['# Upload schedule (date wise)','Each date has its own folder. Every short has its own folder with the video (with music), captions.txt (YouTube, Instagram, Facebook), thumbnail_prompt.txt and voiceover_script.txt.','','| Date | Day | Type | Video |','|---|---|---|---|']
for x in rows:md.append(f"| {x[0]} | {x[1]} | {x[2]} | {x[3]} |")
open(OUT+'/Upload_Schedule.md','w',encoding='utf-8').write('\n'.join(md)+'\n')
open(OUT+'/README.md','w',encoding='utf-8').write("""# Library: finished videos, arranged by posting date
How to get it on your PC: install GitHub Desktop, clone this repository, switch to the branch `claude/amazing-heisenberg-cs6b4t`, and click Fetch / Pull whenever I tell you there are new files. The `Library` folder is the one you use.

- One folder per posting date, for example `2026-12-01 (Tuesday)`.
- Inside it, one folder per video: the finished video, `captions.txt`, `thumbnail_prompt.txt`, `voiceover_script.txt`.
- `Upload_Schedule.csv` opens in Excel and lists every title, caption and file for all dates.
- Videos already posted are not repeated here.
""")
print(len(rows),'items')
