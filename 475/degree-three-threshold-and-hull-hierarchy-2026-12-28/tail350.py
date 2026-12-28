#!/usr/bin/env python3
"""Independent stronger no-r degree-three threshold n>=350 (exact rational proof)."""
from fractions import Fraction as Q
from math import lcm,factorial
from datetime import datetime,timezone
stamp=lambda:datetime.now(timezone.utc).isoformat()
print('start',stamp())
N=350;T=Q(127,500); M=1-2*T-Q(1,N);q0=Q(389,500);H=T+Q(1,N)
cut=Q(7,200);D=M-cut; C=Q(311,100);cm=Q(9531,10000)
def exp_bounds(x):
    low=sum((x**j/Q(factorial(j)) for j in range(19)),Q(0))
    return low,low+x**19/Q(factorial(19))/(1-x/20)
def check_product(factors,cap):
    n=lcm(*(e.denominator for _,e in factors));num=den=1
    for v,e in factors:
        e*=n;assert e.denominator==1;e=int(e)
        if e<0:v=1/v;e=-e
        num*=v.numerator**e;den*=v.denominator**e
    assert num*cap.denominator**n<den*cap.numerator**n
assert M>H and D>0 and (1-2*T)*N>=24
m=(1-2*T)*N
assert 3*m/(m-6)<C
assert q0*exp_bounds(T-Q(1,N))[0]>1
# Exact pair-class Finner GF, cube powers of degree ≤4 and zero-choice factor (1+z²)^3.
ends=[cut,Q(7,100),Q(12,100),Q(17,100),Q(22,100),H]
zs=[Q(167,1000),Q(233,1000),Q(327,1000),Q(442,1000),Q(494,1000)]
caps=[Q(946,1000),Q(921,1000),Q(904,1000),Q(912,1000),Q(928,1000)]
for (lo,hi),z,cs in zip(zip(ends,ends[1:]),zs,caps):
    for t in (lo,hi):
        ent=[(q0/z,t),(t/M,t),(1-t/M,M-t)]
        check_product(ent+[(1+3*z**3,Q(1,3))],cs)
        check_product(ent+[((1+z*z)**3+4*z**3,Q(1,6))],cs)
    print('slab',lo,hi,'z',z,'passes')
# Short small terms: keep q0 powers in initial values and ratios; special first nonpair count n.
ra=(cut+Q(1,N))*q0*q0/D**2; rb=Q(7,3)*(cut+Q(3,N))*q0*q0/D**2
# For exactly two inverse pairs, only eight of 24 assignments avoid
# adjacent opposite labels, so the first all-pair term has factor 1/3.
# Use original all-pair bound for subsequent terms, giving ra/(1-ra).
small=(3*C*q0*q0/(D**4*N))*(Q(1,3)+ra/(1-ra))+6*C*q0/(D**3*N)+7*C*q0/(D**3*N)*rb/(1-rb)
# Endpoint extra term included in n+1 count.
# Per-slab length counts ≤(hi-lo)n+1, plus one endpoint term (bound +2).
short=C*q0**-2*N*(N+1)*sum(((hi-lo)*N+2)*c**N for (lo,hi),c in zip(zip(ends,ends[1:]),caps))
assert all(c*Q(N+1,N)**3<1 for c in caps)
# Improved uniform density bound directly multiply rational prefix factor, exp correction and endpoint factor.
density=(Q(N*(N-1),1)/((1-T)*N*((1-T)*N-1)))*exp_bounds(T/(1-2*T-Q(1,N)))[1]*(1+T/(1-2*T))
assert density<Q(459,100)
# At z=1 exact max(4^(1/3),12^(1/6))=4^(1/3), since 16>12.
common=[((1-T)/(1-2*T),1-T),(exp_bounds(T)[0],Q(-1)),(T,T),(1-T,1-T)]
check_product(common+[(Q(4),Q(1,3))],cm)
check_product(common+[(Q(12),Q(1,6))],cm)
assert cm*Q(N+3,N+1)<1
middle=Q(459,100)*C*(N+1)*(N+2)*cm**N
total=small+short+middle
assert total<1
print('n>=',N,'q0',q0,'C',C,'M',M,'D',D,'H',H,'cut',cut)
print('small',float(small),'short',float(short),'middle',float(middle),'total',float(total))
print('end',stamp())
