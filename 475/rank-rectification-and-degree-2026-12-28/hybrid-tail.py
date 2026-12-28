# Refined exact n>=500 uniform tail: short geometric ratio on l<=n/25.
from fractions import Fraction as F
from math import lcm,factorial,ceil
from datetime import datetime,timezone
N=641;C=F(43,10);r=F(17,20);cut=F(1,25);c=F(19,20)
def expb(x):
 E=sum(x**j/F(factorial(j)) for j in range(19));return E,E+x**19/F(factorial(19))/(1-x/20)
E,EU=expb(F(1,4));assert F(10,3)*EU<C
# short probability n l!/(m-l+1)^l≤n*(l/(.45n))^l still valid l<=n/25.
# ratio of n [C*(l/n)^(3/4)]^l bounded by C exp(.75)*((l+1)/n)^(3/4).
_,G=expb(F(3,4));assert (C*G)**4*(cut+F(1,N))**3<r**4
small=C**4*64/(N*N)/(1-r)*F(109,100)**10;
assert F(1,25)/F(3,2)**4 < F(9,100)**2
short=F(20,1)/(F(45,100)**2*N)
for alpha in [cut,F(3,4)]:
 k=lcm(4,alpha.denominator,(3*alpha/4).denominator,(3*(1-alpha)/4).denominator)
 value=F(3,2)**int(k*(F(3,4)+alpha))*alpha**int(k*3*alpha/4)*(1-alpha)**int(k*3*(1-alpha)/4)/E**k
 assert value<c**k
 print('endpoint',alpha,'exact PASS')
large=2**11*N*N*(N+1)*c**N; assert c*F((N+1)*(N+2),N*N)<1
assert short+small+large<1
print('n>=',N,'length2_3',float(short),'small',float(small),'middle',float(large),'total ceil ppm',ceil((short+small+large)*10**6),'UTC',datetime.now(timezone.utc).isoformat())

