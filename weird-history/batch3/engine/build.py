"""python3 build.py NN : scene.html = template with NN/shots.js"""
import sys,os
D=os.path.dirname(os.path.abspath(__file__));nn=sys.argv[1]
t=open(os.path.join(D,'template.html')).read();s=open(os.path.join(D,'..',nn,'shots.js')).read()
open(os.path.join(D,'..',nn,'scene.html'),'w').write(t.replace('/*SHOTS*/',s))
print('built',nn)
