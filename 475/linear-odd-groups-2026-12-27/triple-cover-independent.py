"""Independent exact column-HNF obstruction search. Any subset of allowable paths suffices."""
import itertools,sys,random
from functools import lru_cache
from sympy import Matrix
from sympy.matrices.normalforms import hermite_normal_form
def solve(q,sep,sample=None,cap=200000):
    D=2*q+2;Z=(0,)*D
    def add(x,y):return tuple(a+b for a,b in zip(x,y))
    def sc(k,x):return tuple(k*a for a in x)
    def sub(x,y):return add(x,sc(-1,y))
    E=[tuple(int(i==j) for j in range(D)) for i in range(D)]
    B=[[E[2*i],E[2*i+1],sc(-1,add(E[2*i],E[2*i+1]))] for i in range(q)]
    t,Q=E[-2:];L=sum(B,[])+[t];bans={0,3} if sep else {0,1}
    bad=L+[Q]+[f for x,y in itertools.combinations(L,2) for f in (add(x,y),sub(x,y))]
    allowed=[[j for j in range(3) if 3*i+j not in bans] for i in range(q)]
    bad += [sub(sub(t,B[i][e]),Q) for i in range(q) for e in allowed[i]]
    def events(order,last,first):
        beta=[sub(B[order[i+1]][first[i+1]],B[order[i]][last[i]]) for i in range(q-1)]+[sub(t,B[order[-1]][last[-1]])]
        return tuple(sorted(set([sub(x,Q) for x in beta[:-1]]+[sub(x,y) for x,y in itertools.combinations(beta,2)])))
    P=set()
    if sample is None:
        for order in itertools.permutations(range(q)):
            for last in itertools.product(*(allowed[i] for i in order)):
                for first in itertools.product(*[[(e+1)%3] if j==0 else [f for f in range(3) if f!=e] for j,e in enumerate(last)]):
                    P.add(events(order,last,first))
    else:
        rng=random.Random(475+10*q+sep)
        while len(P)<sample:
            order=rng.sample(range(q),q)
            last=[rng.choice(allowed[i]) for i in order]
            first=[rng.choice([f for f in range(3) if f!=e]) for e in last]
            P.add(events(order,last,first))
    P=tuple(sorted(P));seen=set();nodes=0
    @lru_cache(maxsize=200000)
    def norm(rows):
        if not rows:return ()
        h=hermite_normal_form(Matrix(rows).T)
        return tuple(tuple(map(int,h[:,j])) for j in range(h.cols))
    def red(x,H):
        for r in reversed(H):
            i=max(j for j,v in enumerate(r) if v);x=sub(x,sc(x[i]//r[i],r))
        return x
    @lru_cache(maxsize=200000)
    def extend(H,w):
        H=norm(H+(w,))
        while True:
            found=None
            for mask in range(1,1<<len(H)):
                t=tuple(sum(r[i] for j,r in enumerate(H) if mask>>j&1) for i in range(D))
                if all(v%2==0 for v in t):
                    u=tuple(v//2 for v in t)
                    if red(u,H)!=Z:found=u;break
            if found is None:return H
            H=norm(H+(found,))
    def dfs(H):
        nonlocal nodes
        nodes+=1
        if nodes>cap:raise RuntimeError('CAP')
        if H in seen:return
        seen.add(H)
        if any(red(w,H)==Z for w in bad):return
        best=None
        for p in P:
            r=tuple(red(w,H) for w in p)
            if Z in r:continue
            cand=tuple(sorted(set(min(x,sc(-1,x)) for x in r)))
            if best is None or len(cand)<len(best):best=cand
            if len(best)==1:break
        if best is None:raise RuntimeError('OPEN '+str(H))
        for w in best:dfs(extend(H,w))
    try:dfs(());status='CLOSED'
    except RuntimeError as e:status=str(e)
    print(f'q={q} sep={sep} paths={len(P)} nodes={nodes} lattices={len(seen)} {status}',flush=True)
for q in map(int,sys.argv[1:] or ['3']):
    for sep in (False,True):solve(q,sep,None if q==3 else 350 if q==4 else 500,200000)
