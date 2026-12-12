"""Parse deliverables/reels/Batch2_Hindi_Scripts.md -> {reelNN: [sentences]} (one spoken sentence per line)."""
import re
def parse(p='/home/user/mahagatha-studio/deliverables/reels/Batch2_Hindi_Scripts.md'):
    out={};cur=None
    for l in open(p,encoding='utf-8').read().split('\n'):
        m=re.match(r'## (reel\d+)',l)
        if m:cur=m.group(1);out[cur]=[];continue
        if not cur or not l.strip() or l.startswith(('स्रोत','नोट्स','---','#'))  :continue
        out[cur].append(l.strip())
    return out
if __name__=='__main__':
    S=parse()
    for k,v in S.items():print(k,len(v),sum(len(x) for x in v))
