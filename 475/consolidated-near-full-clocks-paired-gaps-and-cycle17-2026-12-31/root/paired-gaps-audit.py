import json
from itertools import combinations
from random import Random
r=Random(2034);stats=dict(sets=0,eligible=0,orders=0,cert=0,all_incompatible=0,multiple=0)
def proper(W,p):
 s=0;ss={0}
 for i,v in enumerate(W):
  s=(s+v)%p
  if s in ss and not(i==len(W)-1 and s==0):return False
  ss.add(s)
 return not s
def check(A,p,Q=None):
 if not A or len(A)!=len(set(A)) or sum(A)%p or 0 in A:return
 P={v for v in A if (-v)%p in A};U=set(A)-P
 if not U or not P:return
 xs=[v for v in P if v<p-v]
 Z=[frozenset(A[i] for i in range(len(A)) if m>>i&1) for m in range(1,1<<len(A)) if sum(A[i] for i in range(len(A)) if m>>i&1)%p==0]
 bad={v:set() for v in A}
 for E,F in combinations(Z,2):
  it=E&F
  if len(it)==1:bad[next(iter(it))]|=set(A)-(E|F)
 def e(x,y):return y not in bad[x] and x not in bad[y]
 J={x:{z for z in U if e(x,z)} for x in P};stats['sets']+=1
 if any(len(J[x])<2 and len(J[p-x])<2 for x in xs):return
 stats['eligible']+=1
 if Q is not None:orders=[Q]
 else:
  orders=[]
  for _ in range(200):
   W=list(U);r.shuffle(W)
   if proper(W,p):orders.append(W)
   if len(orders)>=15:break
 for Q in orders:
  stats['orders']+=1;m=len(Q)
  opts={x:[(y,j) for y in [x,p-x] for j in range(m) if Q[j] in J[y] and Q[(j+1)%m] in J[y]] for x in xs}
  for spare in range(m):
   take=[next((q for q in opts[x] if q[1]!=spare),None) for x in xs]
   if any(x is None for x in take):continue
   B=[[] for _ in Q]
   for y,j in take:B[j].append(p-y);B[spare].append(y)
   for L in B:r.shuffle(L)
   W=[v for j,u in enumerate(Q) for v in [u]+B[j]]
   assert set(W)==set(A) and proper(W,p)
   stats['cert']+=1
   if len(xs)>1:stats['multiple']+=1
   if all(not e(x,p-x) for x in xs):stats['all_incompatible']+=1
   break
for p in (7,11,13,17,23,37,61,101,251):
 for _ in range(400):
  k=r.randint(1,min(3,(p-1)//2-1));x=r.sample(range(1,(p+1)//2),k)
  A=x+[p-v for v in x]
  for j in range(r.randint(1,2)):
   a,b=r.sample(range(1,p),2);c=(-a-b)%p
   if not c or len({a,b,c})!=3 or any(v in A or p-v in A for v in [a,b,c]):continue
   A+= [a,b,c]
  if len(A)<=13:check(A,p)
c=json.load(open('/tmp/math-extra-root/paired-gaps.log'))['planted']
check(c['A'],c['p'],c['U'])
assert proper(c['W'],c['p'])
print(stats)
