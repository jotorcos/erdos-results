import json
from pathlib import Path
U=10**14
files=[('degree79-partial-check.js.log','base'),('degree79-triangle-check.js.log','tri'),('degree79-long-check.js.log','long'),('degree79-pair-split-k2.log','long'),('degree79-pure-long-p15.log','pure15'),('d79long-telescope-check.log','long'),('d79triangle-telescope-check.log','def')]
base={};tri={};long={}
def put(D,k,v,fn):
 if v<U and (k not in D or v<D[k][0]):D[k]=(v,fn)
for fn,kind in files:
 d=json.load(open(fn))
 if kind in ('base','tri'):
  for a,b in zip(d['primary'],d['independent'],strict=True):
   assert a[:3]==b[:3] and a[4:6]==b[4:6]
   put(base if kind=='base' else tri,(a[1],a[5]),max(int(a[6]),int(b[6])),fn)
 elif kind=='def':
  for a,b in zip(d['deficitPrimary'],d['deficitIndependent'],strict=True):
   assert a[:7]==b[:7]
   assert a[6]==(237-2*a[1])%3
   put(tri,(a[1],a[5]),max(int(a[7]),int(b[7])),fn)
 else:
  for a,b in zip(d['longPrimary'],d['longIndependent'],strict=True):
   assert a[:6]==b[:6] and len(a[6])==len(b[6])
   for u,(x,y) in enumerate(zip(a[6],b[6],strict=True)):
    put(long,(a[1],a[5],u),max(int(x[0]),int(y[0])),fn)
rows=[]
for p in range(40):
 for b in range(3):
  if (p,-1) in base or (p,b) in base:
   v,fn=base.get((p,-1),base.get((p,b)))
   rows.append((p,b,'all',v,fn))
  else:
   assert (p,b) in tri,(p,b,'tri')
   v,fn=tri[p,b];rows.append((p,b,'tri',v,fn))
   for u in range(5):
    assert (p,b,u) in long,(p,b,u,'long')
    v,fn=long[p,b,u];rows.append((p,b,f'long{u}',v,fn))
# Pure p15 closure requires all mixed alternatives already independently strict.
assert all((15,1,u) in long for u in range(1,5))
assert all(r[3]<U for r in rows)
print(json.dumps({'bins':40,'branches':120,'records':len(rows),'worst':max(rows,key=lambda a:a[3]),'recordsList':rows},indent=2))
