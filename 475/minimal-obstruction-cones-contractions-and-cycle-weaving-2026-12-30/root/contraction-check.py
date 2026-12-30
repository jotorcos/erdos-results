from itertools import permutations
import random,json
M=lambda x,p:x%p
def groups(A,p):
 n=len(A); z=[0]*(1<<n); sig=[0]*n; idx=0
 for s in range(1,1<<n):
  bit=s&-s;i=bit.bit_length()-1;z[s]=(z[s^bit]+A[i])%p
  if z[s]==0:
   for j in range(n):
    if s>>j&1:sig[j]|=1<<idx
   idx+=1
 d={}
 for a,s in zip(A,sig):d.setdefault(s,[]).append(a)
 return list(d.values())
def good(B,p):
 v=0;seen={v}
 for i,b in enumerate(B):
  v=(v+sum(b))%p
  if i==len(B)-1:return v==0
  if v in seen:return False
  seen.add(v)
def order(B,p):
 for o in permutations(B):
  if good(o,p):return list(o)
def expand(o,p):
 dup=both=steps=0
 while any(len(b)>1 for b in o):
  i=next(i for i,b in enumerate(o) if len(b)>1)
  b=o[i];variants=[o[:i]+[(x,) for x in v]+o[i+1:] for v in permutations(b)] if len(b)<=2 else [o[:i]+[(x,) for x in b]+o[i+1:]]
  val=[v for v in variants if good(v,p)];assert val
  if len(val)>1:both+=1
  o=val[0];steps+=1;sums=[sum(b)%p for b in o];dup+=len(set(sums))<len(sums)
 return o,steps,both,dup
p=31;A=[23,4,3,29,1,13,9,11];P=[(4,9),(13,29),(11,23),(3,1)]
assert all(sum(b)%p in A and sum(b)%p not in b for b in P)
assert all(sum(c)%p for c in groups(A,p));seen=[]
for o in permutations(P):
 if good(o,p):
  w,s,b,d=expand(list(o),p);assert good(w,p);assert sorted(x[0] for x in w)==sorted(A);seen.append((s,b,d))
print('F31 classes',groups(A,p),'contracted orders',len(seen),'steps/both/duplicate',list(map(sum,zip(*seen))))
# Independent randomized legal compressed partitions: not forced cycles, choose randomly among safe block shapes.
rng=random.Random(150);tot=[0]*6
for rep in range(3000):
 p=rng.choice([13,17,19,23,29,43,61,101,251]);n=rng.randint(4,min(11,p-1))
 A=rng.sample(range(1,p),n-1);last=-sum(A)%p
 if not last or last in A:continue
 A+=[last];G=groups(A,p);E={x for c in G if len(c)>1 for x in c};tot[0]+=1
 B=[]
 for C in G:
  if len(C)>=2 and rng.randrange(2):B.append(tuple(C))
  else:B.extend((x,) for x in C)
 rest=[b for b in B if len(b)==1 and b[0] in E];rng.shuffle(rest)
 while len(rest)>=2:
  a,b=rest.pop(),rest.pop()
  if rng.randrange(2): B.remove(a);B.remove(b);B.append(a+b)
 S=[sum(x)%p for x in B]
 if not all(S) or len(set(S))!=len(S) or len(B)==len(A):continue
 tot[1]+=1; o=None
 for _ in range(128):
  rng.shuffle(B)
  if good(B,p):o=B[:];break
 if o is None:continue
 w,s,b,d=expand(o,p);assert good(w,p) and sorted(x[0] for x in w)==sorted(A)
 tot[2]+=1;tot[3]+=s;tot[4]+=b;tot[5]+=d
print('random valid, legal compressions, expanded, steps, both, duplicate',tot)
