"""Finite mixed-torsion connected examples and exact compressed atom verification."""
from itertools import combinations
from math import prod
def trial(k,j,m=101):
    assert k>=2 and j>=1 and m>2*(j+k+2)
    S=[(i,i+1) for i in range(k-1)]+[(1,)]*j
    b=len(S); mod=[3]+[m]*(k-1+b)
    def add(a,c): return tuple((x+y)%p for x,y,p in zip(a,c,mod))
    def neg(a): return tuple(-x%p for x,p in zip(a,mod))
    z=(0,)*len(mod)
    def summ(seq):
        r=z
        for a in seq:r=add(r,a)
        return r
    def unit(i):return tuple(int(t==i) for t in range(len(mod)))
    P=[unit(i) for i in range(k)]
    R=[(unit(k+i),neg(summ([unit(k+i)]+[P[s] for s in ss]))) for i,ss in enumerate(S)]
    F=[a for r in R for a in r]; A=P+[neg(a) for a in P]+F
    assert len(set(A))==len(A) and z not in A
    assert sum(neg(a) in A for a in A)==2*k
    atoms=[frozenset([a,neg(a)]) for a in P]+[frozenset([P[s] for s in ss]+list(r)) for ss,r in zip(S,R)]
    assert all(summ(a)==z for a in atoms)
    assert all(len(a&c)<=1 for a,c in combinations(atoms,2))
    # Exact compressed enumeration: each residual independent coordinate forces its two labels to appear together.
    # A zero subset containing residual doublets is possible iff their class supports don't repeat.
    # Because class 0 appears in only one support, its order 3 cannot change this condition.
    count=0
    if b<=21:
        for mask in range(1,1<<b):
            cnt=[0]*k
            for i,ss in enumerate(S):
                if mask>>i&1:
                    for s in ss:cnt[s]+=1
            ok=all(c<=1 for c in cnt)
            # independent residue condition: availability of paired label subset contributions {0,1,-1}
            possible=all(c%p in (0,1,p-1) for c,p in zip(cnt,mod))
            assert ok==possible
            count+=possible
    # Positive signed path and fixed residual order; perform adjacent boundary swaps as in theorem.
    order=[x for a in P for x in (a,neg(a))]+F
    for i in range(k):
        x=2*i+1;order[x],order[x+1]=order[x+1],order[x]
    v=z;seen={v}
    for a in order:
        v=add(v,a);assert v not in seen;seen.add(v)
    assert set(order)==set(A)
    assert summ(F)!=z and all(len(atom)>=2 for atom in atoms)
    # Native pairs all hit positive class, so matching cardinality is k; choose one singleton-class residual atom to improve coverage.
    assert len(atoms)==k+b and j+2<=max(sum(a in s for s in atoms) for a in A)
    print(f"k={k} j={j} |A|={len(A)} atoms={len(atoms)} exact-compressed-nonempty-admissible={count if b<=21 else 'symbolic-only'} direct-strong=PASS")
for k in range(2,8):
    for j in (1,5,12,40):trial(k,j)
