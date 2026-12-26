#!/usr/bin/env python3
"""Independent exact finite cover obstruction. Only uses necessary linear atom compatibility.
k=2..6; pure signed atoms mod full negation; signed t atoms distinct. Enumerate
all native pair orders and sign choices. Invalid orders have at least one listed
collision atom. Search exhaustively for any compatible atom family covering all paths.
Full check counts and prints surviving covers. No field enumeration or heuristic cutoff.
"""
from itertools import permutations, product, combinations

def check(k, full=True):
    T=k+1
    def canon(s):
        s=tuple(sorted(s))
        return s if T in s else min(s,tuple(sorted(-x for x in s)))
    def mask(s):
        return frozenset(abs(x) for x in s if x!=T)
    atoms=[]
    for size in (3,4):
        for classes in combinations(range(1,k+1),size):
            for signs in product((-1,1),repeat=size):
                a=tuple(sorted(x*i for x,i in zip(classes,signs)))
                if a==canon(a): atoms.append(a)
        for classes in combinations(range(1,k+1),size-1):
            for signs in product((-1,1),repeat=size-1):
                atoms.append(tuple(sorted([T]+[x*i for x,i in zip(classes,signs)])))
    atoms.sort()
    ix={a:i for i,a in enumerate(atoms)}
    n=len(atoms)
    variants=[(set(a),) if T in a else (set(a),{-x for x in a}) for a in atoms]
    supports=[mask(a) for a in atoms]
    def comp(i,j):
        a,b=atoms[i],atoms[j]
        if any(len(x&y)>1 for x in variants[i] for y in variants[j]):return False
        h=len(supports[i]&supports[j])
        if T in a and T in b:
            return h>0 and supports[i]!=supports[j]
        # Align the pure atom at a shared sign. If exactly one class intersection,
        # subtract and obtain zero subset inverse-free, every atom ≤2 by linearity.
        # If >=3 shared classes, pigeonhole sign alignment violates linearity.
        return h not in (1,) and h<3
    compat=[0]*n
    for i in range(n):
        for j in range(i+1,n):
            if comp(i,j):
                compat[i]|=1<<j
                compat[j]|=1<<i
    paths=[]
    hits=[0]*n
    for seq in permutations(range(1,k+1)):
        for sg in product((-1,1),repeat=k):
            f=[i*s for i,s in zip(seq,sg)]
            forbid=set()
            for i in range(k-1):
                for j in range(k):
                    if j not in (i,i+1):
                        forbid.add(canon([f[i],f[i+1],-f[j]]))
                for j in range(i+2,k-1):
                    forbid.add(canon([f[i],f[i+1],-f[j],-f[j+1]]))
                forbid.add(canon([-f[i],-f[i+1],T]))
            if full:
                for j in range(k-1):forbid.add(canon([f[-1],-f[j],T]))
                for i in range(k-2):forbid.add(canon([f[-1],-f[i],-f[i+1],T]))
            m=0; row=len(paths)
            for a in forbid:
                i=ix[a];m|=1<<i;hits[i]|=1<<row
            paths.append(m)
    nodes=0; leaves=[]
    def visit(remaining,available,selected):
        nonlocal nodes
        nodes+=1
        if not remaining:
            leaves.append(tuple(atoms[i] for i in selected));return
        # choose any uncovered path with minimum number of still-compatible atoms;
        # iterate set bits by integer shifting, no hash collision/pruning heuristics.
        m=remaining;best=None;pop=n+1
        while m:
            b=m&-m;m^=b
            cand=paths[b.bit_length()-1]&available
            if not cand:return
            c=cand.bit_count()
            if c<pop:best=cand;pop=c
            if c==1:break
        while best:
            b=best&-best;best^=b;i=b.bit_length()-1
            visit(remaining&~hits[i],available&compat[i],selected+[i])
    visit((1<<len(paths))-1,(1<<n)-1,[])
    print('full' if full else 'internal', 'k',k,'atoms',n,'paths',len(paths),'nodes',nodes,'covers',len(leaves),flush=True)
    for leaf in leaves:
        print('  ',leaf,flush=True)
    # classify all covers by their counts and signed supports; no ignored leaves.
    if k==3:
        for L in leaves:
            assert len(L)==4
            assert len([a for a in L if len(a)==3 and T not in a])==1
            t=[a for a in L if T in a]
            assert len(t)==3 and all(len(a)==3 for a in t)
            assert len(set.union(*(set(a)-{T} for a in t)))==6
            assert len({supports[ix[a]] for a in t})==3
    elif k==4:
        for L in leaves:
            assert len(L)==4 and all(len(a)==3 and T not in a for a in L)
            assert len(set(mask(a) for a in L))==4
    else:
        assert not leaves
    return leaves

if __name__=='__main__':
    for full in (True,False):
        for k in range(2,7):check(k,full)
