import re,sys,json
src=open('/home/user/mahagatha-studio/weird-history/scripts/batch3_15_v2.md').read()
parts=re.split(r'\n## (\d\d) ([^\n]+)\n',src)
eps={}
for i in range(1,len(parts),3):
    n,title,body=parts[i],parts[i+1].replace(' (APPROVED by reviewer 1, unchanged)',''),parts[i+2]
    hook=re.search(r'HOOK: (.+)',body).group(1)
    story=body.split('STORY:\n',1)[1]
    clean=lambda s:re.sub(r'\s*\(check\)','',s).strip()
    hook=clean(hook); story=' '.join(clean(l) for l in story.strip().split('\n') if l.strip())
    eps[n]={'title':title,'hook':hook,'story':story,'words':len((hook+' '+story).split())}
json.dump(eps,open('/home/user/mahagatha-studio/weird-history/batch3/texts.json','w'),indent=1,ensure_ascii=False)
for n,e in eps.items():print(n,e['title'],e['words'],len(e['hook']+' '+e['story']))
