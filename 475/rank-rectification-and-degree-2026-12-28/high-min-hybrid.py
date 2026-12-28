#!/usr/bin/env python3
"""Exact uniform high-minimum nonpair/no-pair bound using shortest zero intervals."""
from math import comb,prod,isqrt
from fractions import Fraction as F
from functools import lru_cache
from datetime import datetime,timezone
import sys
stamp=lambda:datetime.now(timezone.utc).isoformat()
@lru_cache(None)
def power(n):return n**n if n else 1
def iroot(x,k):
 if k==4:return isqrt(isqrt(x))
 if x==0:return 0
 a=1<<((x.bit_length()+k-1)//k)
 while True:
  b=((k-1)*a+x//a**(k-1))//k
  if b>=a:break
  a=b
 assert a**k<=x<(a+1)**k
 return a
def cap(n,l,k,R):
 # n^n * R^(k*l)/(l^l*(n-l)^(n-l)), kth root
 return iroot((power(n)*R.numerator**(k*l))//(power(l)*power(n-l)*R.denominator**(k*l)),k)
def calc_caps(n,k0,R,c=32):
 A={}
 U=iroot((R.denominator**k0+R.numerator**k0)**n//R.denominator**(k0*n),k0)
 for l in range(k0,n):
  base=min(cap(n,l,k0,R),comb(n,l-1)//l,comb(n,n-l-1)//(n-l))
  if l<=c:
   # if k>l the count vanishes; otherwise maximize over all possible min lower bound k.
   short=F(0)
   for k in range(k0,l+1):
    d=R.numerator**k//R.denominator**k
    M=n*d//k
    # one atom of actual size l: at most n*d/l; multiple: t unordered atoms
    f=F(n*d//l)
    for t in range(2,min(l//k,M)+1):
     s=l//t
     f+=comb(M,t)*(1-F(l-s+1,comb(l,s)))
    short=max(short,min(F(cap(n,l,k,R)),f))
   base=min(F(base),short)
  A[l]=base
 return A,U
def prob_seq(n,J,k0):
 m=n-2*J;D=F(n,n-J)*F(prod(range(m+1,m+J+1)),m**J)
 for l in range(k0,n-J):
  w=D*F(n-l+1,comb(n,l))
  if l<=J+1 and l<=m:w=min(w,F((n-l+1)*comb(n-J-1,l-1),comb(n-1,l-1)*comb(m,l)))
  yield w,l
def prob_bal(n,J,k0):
 m=n-2*J;draw=[]
 for i in range(1,J+1):
  draw.append((n-2*i+2,min(i-1,J-i)+1));draw.append((n-2*i+1,min(i,J-i)+1))
 N=prod(x for x,e in draw);G=F(N,prod(x-e for x,e in draw))
 for l in range(k0,n-J):
  w=G
  if l<=J//2+2:
   D=prod(x-min(e,l) for x,e in draw);extras=sorted((F(x-l,x-e) for x,e in draw if e>l),reverse=True)
   w=min(w,F(N,D)*prod(extras[:l]))
  w*=F(n-l+1,comb(n,l))
  if l<=J+1 and l<=m:w=min(w,F(n-l+1,comb(m,l)))
  yield w,l
def total(A,U,weights):
 r=F(0)
 for w,l in sorted(weights,reverse=True):
  c=min(U,A[l]);r+=w*c;U-=c
  if not U:break
 return r

def hybrid_caps(n,s=10):
 q=1000; A={}; U=iroot(2**(4*s)*97**n//16**n,4)
 for l in range(2,n):
  lo,hi=0.,1.
  for _ in range(32):
   z=(lo+hi)/2; v=(1.5*z)**4; slope=n*v/(1+v)+2*s*z*z/(1+z*z)
   if slope<l: lo=z
   else: hi=z
  x=min(q,max(1,int((lo+hi)*500+.5)))
  c=iroot((q*q+x*x)**(4*s)*(16*q**4+81*x**4)**n//(q**(8*s)*16**n*q**(4*(n-l))*x**(4*l)),4)
  A[l]=F(min(c,comb(n,l-1)//l,comb(n,n-l-1)//(n-l), s if l<4 else c))
 return A,U
for n in range(155,641):
 A,U=hybrid_caps(n)
 for J in sorted(range(n//5,n//3+1),key=lambda j:abs(j-.32*n)):
  if n-2*J<J+1:continue
  val=total(A,U,prob_bal(n,J,2))
  if val<1:
   print(n,J,(val.numerator*10**14+val.denominator-1)//val.denominator,flush=True);break
 else:raise Exception(n)

