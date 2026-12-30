import json
from itertools import combinations
def geom():
 tot=0; mx=[0,0,0,0]; n6=0
 for n in range(5,14):
  A=set(range(n)); windows={k:[{(j+i)%n for i in range(k)} for j in range(n)] for k in range(2,n-1)}
  for r in range(2,n-1):
   D=set(range(r));B=A-D
   for k in range(2,n-1):
    for ss in combinations(range(1,n),k-1):
     S={0,*ss}; C=A-S
     if S==D or C==D:continue
     # Distinct group labels rule out two zero subsets differing in one replacement.
     if any(len(x^y)==2 and len(x)==len(y) for x in (D,B) for y in (S,C)):continue
     # pure size-two arc end pair cannot be zero if proper simple cyclic arc.
     if any(x<y and len(x)==2 and x=={min(y),max(y)} for x in (S,C) for y in (D,B)):continue
     pure=(S<=D or C<=D or S<=B or C<=B)
     cand=set();inner=set()
     for I in windows[k]:
      t=S^I
      if len(t)==2 and len(t&D)==1:
       cand.add(tuple(sorted(t)))
       if (t&D)<=(D-{0,r-1}) and (t&B)<=(B-{r,n-1}):inner.add(tuple(sorted(t)))
     i=(0 if pure else 2)+(min(k,n-k)>2)
     mx[i]=max(mx[i],len(cand))
     assert len(cand)<=(1 if pure else (4 if min(k,n-k)==2 else 2)),(n,r,S,cand)
     if pure:assert not inner
     tot+=1
 return dict(profiles=tot,maxima=mx)
def family():
 out=[]
 for r,p in zip(range(3,9),(401,1213,3643,10937,32801,98411)):
  G=[3**i for i in range(r)];T=sum(G);L=3*T+1;D=[L,-L+T,3*L,-3*L-T]
  B=[G[0]]
  for i in range(1,r):B.extend((G[i],-G[i-1]))
  B.append(-G[-1]); A=D+B
  def C(W):
   s=0;v=[]
   for x in W:v.append(s%p);s+=x
   return len(v)-len(set(v))
  assert C(A)==1
  ok=0
  for i in (1,2):
   for j in range(4,len(A)):
    Z=A[:];Z[i],Z[j]=Z[j],Z[i];ok+=C(Z)==0
  assert ok>=4*r-2
  out.append([r,p,ok])
 return out
print(json.dumps({'geometry':geom(),'family':family()}))
