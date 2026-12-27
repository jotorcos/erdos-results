"""Independent column-HNF certificate. Retain all torsion except factors 2,3."""
import itertools,sys
from functools import lru_cache
from sympy import Matrix
from sympy.matrices.normalforms import hermite_normal_form
def add(x,y):return tuple(a+b for a,b in zip(x,y))
def sc(k,x):return tuple(k*a for a in x)
def sub(x,y):return add(x,sc(-1,y))
Z=(0,)*4
E=[tuple(int(i==j) for j in range(4)) for i in range(4)]
@lru_cache(maxsize=200000)
def canon(rows):
    if not rows:return ()
    h=hermite_normal_form(Matrix(rows).T)
    return tuple(tuple(map(int,h[:,j])) for j in range(h.cols))
def red(x,H):
    # Column HNF pivots are last nonzero coordinates. Reduce from right.
    for r in reversed(H):
        i=max(j for j,v in enumerate(r) if v)
        assert r[i]>0
        x=sub(x,sc(x[i]//r[i],r))
    return x
@lru_cache(maxsize=200000)
def ext(H,w):
    H=canon(H+(w,))
    while True:
        found=None
        for p in (2,3):
            for coeff in itertools.product(range(p),repeat=len(H)):
                if not any(coeff):continue
                t=tuple(sum(a*r[i] for a,r in zip(coeff,H)) for i in range(4))
                if all(v%p==0 for v in t):
                    u=tuple(v//p for v in t)
                    if red(u,H)!=Z:found=u;break
            if found is not None:break
        if found is None:return H
        H=canon(H+(found,))
def matching(edges,n):
    if not n:return ()
    if len(edges)<n or len(set(itertools.chain.from_iterable(edges)))<2*n:return None
    # Greedy deterministic orientation reversed from JS before exact fallback.
    got=[];used=set()
    for a,b in edges:
        if a not in used and b not in used:
            got.extend((a,b));used.update((a,b))
            if len(got)==2*n:return tuple(got)
    for i,(a,b) in enumerate(edges):
        ans=matching(tuple((c,d) for c,d in edges[i+1:] if c not in (a,b) and d not in (a,b)),n-1)
        if ans is not None:return (a,b)+ans
    return None
def cover(edges,n):
    if not edges:return True
    if n==0:return False
    a,b=edges[0]
    return cover(tuple(e for e in edges if a not in e),n-1) or cover(tuple(e for e in edges if b not in e),n-1)
def run(kind,cap):
    a,b,u,v=E
    if kind==0:A=[a,b,sc(-1,add(a,b))];B=[sc(-2,x) for x in A]
    elif kind==1:A=[a,sc(4,a),sc(-5,a)];B=[sc(-2,a),b,sub(sc(2,a),b)]
    else:A=[a,sc(-2,b),sub(sc(2,b),a)];B=[sc(-2,a),b,sub(sc(2,a),b)]
    labels=A+B+[u,v,sc(-1,add(u,v))]
    bad=labels+[t for x,y in itertools.combinations(labels,2) for t in (add(x,y),sub(x,y))]
    options=[(sub(f,Y[i]),sub(Y[j],e)) for X,Y in [(A,B),(B,A)] for i,j in itertools.permutations(range(3),2) for f in (u,v) for e in X]
    seen=set();nodes=0
    def dfs(H):
        nonlocal nodes
        nodes+=1
        if nodes>cap:raise RuntimeError('CAP')
        if any(red(w,H)==Z for w in bad):return
        if H in seen:return
        seen.add(H)
        edges=tuple(sorted({tuple(sorted((x,y))) for X,Y in options if (x:=red(X,H))!=(y:=red(Y,H))}))
        m=matching(edges,6)
        if m is None:
            if cover(edges,5):raise RuntimeError('OPEN '+str(H))
            m=tuple(sorted(set(itertools.chain.from_iterable(edges))))
        # All actual covers of <=5 now require at least two of these distinct vertices to identify.
        for x,y in itertools.combinations(m,2):
            w=sub(x,y);assert red(w,H)!=Z
            if w<Z:w=sc(-1,w)
            dfs(ext(H,w))
    dfs(())
    print(f'case={kind} nodes={nodes} lattices={len(seen)} CLOSED',flush=True)
for k in map(int,sys.argv[1:] or ['0','1','2']):
    run(k,500000)
