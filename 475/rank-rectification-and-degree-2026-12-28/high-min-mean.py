# independent exact checker for short partition weighted cap + position likelihood.
# Does not import any producer. Computes positions directly rather than seam classes.
from fractions import Fraction as F
from math import comb,prod,isqrt
from datetime import datetime,timezone
import sys
def rt(v,k):
 a=0;b=1<<((v.bit_length()+k-1)//k)
 while b-a>1:
  m=(a+b)//2
  if m**k<=v:a=m
  else:b=m
 return b if b**k<=v else a
def cap(n,l,k,d):
 x=F(n**n,l**l*(n-l)**(n-l))*d**l
 return rt(x.numerator//x.denominator,k)
def actual_caps(n,k0,R,fixed):
 d0=R.numerator**k0//R.denominator**k0 if fixed else R**k0
 global_cap=rt(((1+d0)**n).numerator//((1+d0)**n).denominator,k0) if isinstance(d0,F) else rt((1+d0)**n,k0)
 A=[]
 for l in range(k0,n):
  mass=F(min(cap(n,l,k0,d0),comb(n,l-1)//l,comb(n,n-l-1)//(n-l)))
  if l<=32:
   best=F(0)
   for k in ([k0] if fixed else range(k0,l+1)):
    d=R.numerator**k//R.denominator**k
    M=n*d//k
    v=F(n*d//l)
    for t in range(2,min(l//k,M)+1):
     j=l//t
     v+=F(comb(M,t)*(comb(l,j)-(l-j+1)),comb(l,j))
    # producer used real R^k not floor for uniform GF; our stronger floor d is legitimate, but
    # reproduce identical envelope by retaining R^k, bounds arithmetic independent.
    best=max(best,min(v,cap(n,l,k,d if fixed else R**k)))
   mass=min(mass,best)
  A.append((l,mass))
 return A,global_cap
def weights(n,J,k0):
 m=n-2*J;draw=[]
 for j in range(J):
  draw.append((j,n-2*j,min(j,J-j-1)+1))
  draw.append((n-1-j,n-2*j-1,min(j+1,J-j-1)+1))
 G=prod(F(a,a-e) for pos,a,e in draw)
 for l in range(k0,n-J):
  W=G
  # all possible specified positions: ratio <= universal survival times top-l extra factors
  if l<=J//2+2:
   Q=prod(F(a,a-min(e,l)) for pos,a,e in draw)
   extra=sorted([F(a-l,a-e) for pos,a,e in draw if e>l],reverse=True)
   W=min(W,Q*prod(extra[:l]))
  W*=F(n-l+1,comb(n,l))
  if l<=J+1 and l<=m:W=min(W,F(n-l+1,comb(m,l)))
  if n<=85 and l<=min(J,m,32):
   V=F(0)
   for start in range(n-l+1):
    r=l;w=F(1)
    for pos,a,e in draw:
     if start<=pos<start+l:
      w*=F(a,a-e);r-=1
     else:w*=F(a,a-min(e,r))
    V+=w
   W=min(W,V/comb(n,l))
  yield (l,W)

from math import factorial
from functools import lru_cache
@lru_cache(None)
def valid(l,t,k):
 values=[]
 def gen(left,parts,lower,profile):
  if not parts:
   if not left:
    result=F(0)
    for mask in range(1<<t):
     contracted=l;mult=1;num=0
     for i,z in enumerate(profile):
      if mask>>i&1:contracted-=z-1;mult*=factorial(z);num+=1
     result+=(-1)**num*F(factorial(contracted)*mult,factorial(l))
    values.append(result)
   return
  for x in range(lower,left-(parts-1)*lower+1):
   if left-x<(parts-1)*x:break
   gen(left-x,parts-1,x,profile+[x])
 gen(l,t,k,[])
 return max(values)
def wcap(n,l,k,d):
 M=int(n*d//k);answer=F(n*d//l)
 for t in range(2,min(l//k,M)+1):
  den=factorial(t)*(l-(t-1)*k)*k**(t-1);num=prod(n*d-j*k for j in range(t))
  answer+=min(F(comb(M,t)),F(num//den))*valid(l,t,k)
 return answer
def capacities(n,k0,R,fixed):
 d0=R.numerator**k0//R.denominator**k0 if fixed else R**k0
 e=F((1+d0)**n);U=rt(e.numerator//e.denominator,k0);A=[]
 for l in range(k0,n):
  base=F(min(cap(n,l,k0,d0),comb(n,l-1)//l,comb(n,n-l-1)//(n-l)))
  if l<=32:
   v=F(0)
   for k in ([k0] if fixed else range(k0,l+1)):
    d=R**k;v=max(v,min(cap(n,l,k,d),wcap(n,l,k,d)))
   base=min(base,v)
  A.append((l,base))
 return A,U

for k0,lo in [(4,54),(5,32)]:
 for n in range(lo,500):
  A,U=capacities(n,k0,F(3,2),False)
  for J in sorted(range(n//5,n//3+1),key=lambda j:abs(j-.32*n)):
   if n-2*J<J+1:continue
   W=dict(weights(n,J,k0));T=F(0);rem=F(U)
   for l,x in sorted(A,key=lambda row:W.get(row[0],F(0)),reverse=True):
    if l not in W:continue
    c=min(x,rem);T+=c*W[l];rem-=c
    if rem<=0:break
   if T<1:
    print(k0,n,J,(T.numerator*10**14+T.denominator-1)//T.denominator,flush=True);break
  else:raise Exception((k0,n))

