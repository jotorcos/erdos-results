from fractions import Fraction as Q
def bound(n,s):
 return Q(2*s*10000,2025*n)+Q(109,100)**s*Q(43,10)**4*64/(Q(15,100)*n*n)+2**(s+1)*n*n*(n+1)*Q(19,20)**n
for s,n in [(0,500),(1,500),(2,500),(3,500),(5,510),(10,641),(15,807),(20,1009),(30,1548),(40,2348),(50,3550),(100,28898)]:
 b=bound(n,s); assert b<1
 if n>500: assert bound(n-1,s)>=1
 print(s,n,(b.numerator*10**12+b.denominator-1)//b.denominator)
