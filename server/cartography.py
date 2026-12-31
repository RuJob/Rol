"""Build the shared province boundaries. Offline only, standard Python."""
from math import hypot,cos,sin,atan2
from random import Random
from pathlib import Path
import json
rng=Random(721091)
W,H=720,560
def cells(points):
 for j,(x,y) in enumerate(points):
  p=[(0,0),(W,0),(W,H),(0,H)]
  for k,(u,v) in enumerate(points):
   if k==j:continue
   def d(t):return (t[0]-(x+u)/2)*(u-x)+(t[1]-(v+y)/2)*(v-y)
   q=[]
   for a,b in zip(p,p[1:]+p[:1]):
    da,db=d(a),d(b)
    if da<=0:q.append(a)
    if (da<=0)!=(db<=0):
     t=da/(da-db);q.append((a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t))
   p=q
  yield p
def mean(p):return tuple(sum(v)/len(p) for v in zip(*p))
def dist(a,b):return hypot(a[0]-b[0],a[1]-b[1])
points=[(x,y) for x in range(36,720,72) for y in (12,548)]+[(x,y) for x in (12,708) for y in range(35,560,70)]
while len(points)<210:
 pt=(rng.uniform(52,W-52),rng.uniform(52,H-52))
 if all(dist(pt,o)>27 for o in points):points.append(pt)
for _ in range(2):points=points[:36]+list(map(mean,cells(points)))[36:]
def rank(p):
 x,y=(p[0]-355)/343,(p[1]-278)/264
 t=atan2(y,x)
 return (abs(x)**2.5+abs(y)**2.5)**.4+.073*sin(5*t)+.06*cos(8*t)+.036*sin(13*t)
rim={p for p,c in zip(points,cells(points)) if any(x==0 or y==0 or x==W or y==H for x,y in c)};print(len(rim))
lakes={min(points,key=lambda p:dist(p,o)) for o in [(226,208),(252,222),(497,306),(356,367),(395,155)]}
order=sorted([p for p in points if p not in lakes],key=lambda p:(p in rim,rank(p)))
points=[order[-1]]+sorted(order[:150],key=lambda p:(int(p[1]/44),p[0]))+order[150:-1]+sorted(lakes)
P=list(cells(points));edges={};V=[];B=[]
for j,poly in enumerate(P):
 poly=[tuple(round(x,2) for x in pt) for pt in poly]
 refs=[]
 for a,b in zip(poly,poly[1:]+poly[:1]):
  key=tuple(sorted((a,b)))
  if key not in edges:edges[key]=[len(edges)+1,[]]
  n,own=edges[key];own.append(j);refs.append(n if a<=b else -n)
 B.append(refs)
N=[[] for _ in P]
for (a,b),(n,own) in edges.items():
 if len(own)==2:
  j,k=own;N[j].append(k);N[k].append(j)
 V.append([*a,*b])
def flood(S):
 T={min(S)}
 for k in range(len(S)):T|=set(i for j in T for i in N[j])&S
 return T
for n in range(11,16):
 land=set(points.index(p) for p in order[:10*n])
 print(n,'land',len(flood(land)),'sea',len(flood(set(range(210))-land)))
 assert flood(land)==land
def js(x):return json.dumps(x,separators=(',',':'))
Path('public/provinces.js').write_text('const provinces='+js(dict(vertices=V,loops=B,centers=[[round(x,1),round(y,1)] for x,y in points]))+';\n')
f=Path('server/engine.cjs')
src=f.read_text().splitlines()
for i,s in enumerate(src):
 if s.startswith('const borders='):src[i]='const borders='+js(N)+';'
 if s.startswith('const priority='):src[i]='const priority='+js([points.index(p) for p in order[:150]])+';'
f.write_text('\n'.join(src)+'\n')
