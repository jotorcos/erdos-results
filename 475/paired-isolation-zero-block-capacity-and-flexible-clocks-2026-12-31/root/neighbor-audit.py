from itertools import combinations
from random import Random
r=Random(157202)
sets=pairs=edges=checks=distinct=closures=conditionally=forbid=0
maxd=0
paired_subsum=0
colorcheck=0
def check(A,p):
 global sets,pairs,edges,checks,distinct,closures,conditionally,maxd,forbid,paired_subsum,colorcheck
 n=len(A)
 if not n or sum(A)%p:return
 vals=[sum(A[i] for i in range(n) if (m>>i)&1)%p for m in range(1<<n)]
 zero=[m for m in range(1,1<<n) if vals[m]==0]
 U={i for i,a in enumerate(A) if p-a not in A}; P=set(range(n))-U
 inv={i:A.index(p-A[i]) for i in P}
 # Direct disjoint zero-set witness (not atom-pair enumeration).
 bad=[0]*n
 for a,b in combinations(zero,2):
  t=a&b
  if t and t.bit_count()==1:bad[t.bit_length()-1] |= ((1<<n)-1) ^ (a|b)
 def e(i,j):return i!=j and not (bad[i]>>j&1 or bad[j]>>i&1)
 sets+=1
 for i in P:
  for j in P:
   if i>=j or j==inv[i]:continue
   pairs+=1
   assert e(i,j)==e(inv[i],inv[j])
 if all(not e(i,inv[i]) for i in P):
  conditionally+=1
  assert all(not e(i,j) for i in P for j in P if i<j)
 for z in U:
  C=[i for i in sorted(P) if e(i,z)]
  if not C: continue
  for i in C:
   if inv[i] in C:assert e(i,inv[i])
  C=[i for i in C if inv[i] not in C or i<inv[i]]
  maxd=max(maxd,len(C))
  edges+=len(C)
  S=[]
  for k in range(1<<len(C)):
   m=sum(1<<C[j] for j in range(len(C)) if k>>j&1)
   t=vals[m]
   assert t not in S
   S.append(t);distinct+=1
   if k.bit_count()>=2 and t in A and A.index(t) in P:
    paired_subsum+=1
    assert p-t in [A[C[j]] for j in range(len(C)) if k>>j&1]
   if k and t in A and A.index(t) in U:
    j=A.index(t)
    for Z in zero:
     if (Z>>j)&1 and all(not(Z>>i&1) for i in P):
      closures+=1
      assert Z>>z&1
  for i in C:
   if (A[i]+A[z])%p in A:
    colorcheck+=1
    assert (A[i]+A[z])%p not in [A[j] for j in C]
  for Z in zero:
   f=[((Z>>i)&1)-((Z>>inv[i])&1) for i in C]
   for v in f:
    if v:
     checks+=1
     assert (Z>>z)&1 == int(v==1)
   assert not (1 in f and -1 in f)
   forbid+=1
for p in (5,7,11,13):
 for k in range(1,p):
  for A in combinations(range(1,p),k):check(list(A),p)
for p in (17,23,37,61,101,257):
 for _ in range(500):
  k=r.randrange(2,5);xs=r.sample(range(1,(p+1)//2),k)
  A=xs+[p-x for x in xs]
  U=r.sample([x for x in range(1,p) if x not in A],r.randrange(2,5))
  t=-sum(U)%p
  if not t or t in A+U:continue
  check(A+U+[t],p)
print(dict(sets=sets,pairs=pairs,edges=edges,sign_checks=checks,subset_sums=distinct,residual_zero_set_checks=closures,no_inverse_compatible=conditionally,forbid=forbid,maxd=maxd,paired_subsum=paired_subsum,colorcheck=colorcheck))
