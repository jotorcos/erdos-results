"""Exact local graph on arbitrary coset t+F3^2, c=3t in its direction group."""
from itertools import combinations,permutations
from collections import Counter
H=tuple(range(9))
def add(x,y):return (x%3+y%3)%3+3*((x//3+y//3)%3)
def neg(x):return add(x,x)
def sub(x,y):return add(x,neg(y))
def cover(E,k):
    if not E:return True
    if not k:return False
    x,y=E[0]
    return cover(tuple(e for e in E if x not in e),k-1) or cover(tuple(e for e in E if y not in e),k-1)
for c in H:
    Ts=[s for s in combinations(H,3) if add(add(*s[:2]),s[2])==neg(c)]
    cnt=Counter()
    for A,B in permutations(Ts,2):
        if set(A)&set(B):continue
        C=tuple(x for x in H if x not in A+B)
        assert C in Ts
        for u,v in permutations(C,2):
            E=set()
            for X,Y in [(A,B),(B,A)]:
                for e in Y:
                    for f in (u,v):
                        for fY in Y:
                            if fY==e:continue
                            for eX in X:
                                g,h=sub(f,e),sub(fY,eX)
                                if g!=h:E.add(tuple(sorted((g,h))))
            mn=next(k for k in range(9) if cover(tuple(E),k))
            cnt[mn]+=1
    print(c,dict(cnt))
