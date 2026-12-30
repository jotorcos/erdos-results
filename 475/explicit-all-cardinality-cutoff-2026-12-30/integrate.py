import math
L=5*10**18
# Sufficient upper bound ln L < 44, derivative monotonic on [L,inf) for each linear-minus-log expression.
assert math.log(L)<44
rows=[
 ('surplus edit vs original',9e-8,0,math.log(6)),
 ('surplus reserve augment',7.5e-9,21,math.log(2*10**5*4096/.6)),
 ('surplus budget vs exact HP',1.25e-9-1e-10,0,math.log(24)),
 ('HP W reserve vs H',1e-11,42021,math.log(100000)),
 ('HP rho log bound',0,2,-12),
]
for name,a,b,c in rows:
 if name=='HP rho log bound':
  assert 2*math.log(L)>12
  print(name,'strict increasing');continue
 margin=a*L-b*44-c
 assert margin>0 and a>b/L
 print(name,margin)
# Actual cutoff 10^19*ln 2 > 5e18.
# q_sort>=L^-9 because q>=1/(4 L^7) and L^2>=4.
assert L**2>4
print('all numerical sufficient inequalities at lower log endpoint')
