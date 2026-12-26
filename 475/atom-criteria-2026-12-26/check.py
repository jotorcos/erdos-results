#!/usr/bin/env python3
"""Independent finite regression tests; not a proof of the unbounded theorems.
No dependencies; Python 3. Run: python3 check.py
"""
from itertools import combinations
from random import Random

def bits(m):
    while m:
        b = m & -m
        yield b
        m ^= b

def values(m):
    return [b.bit_length() for b in bits(m)]

def valid(order, mod, strong=False):
    s = 0
    seen = {0} if strong else set()
    for a in order:
        s = (s + a) % mod
        if s in seen:
            return False
        seen.add(s)
    return True

def witness(A, mod, strong=False):
    # Deterministic randomized prefix search, with exact backtracking fallback.
    rng = Random(9973 * mod + A + strong)
    v = values(A)
    for _ in range(120):
        rng.shuffle(v)
        if valid(v, mod, strong):
            return v[:]
    def dfs(todo, s, seen):
        if not todo:
            return []
        for b in bits(todo):
            a = b.bit_length()
            t = (s + a) % mod
            if (seen >> t) & 1:
                continue
            tail = dfs(todo ^ b, t, seen | (1 << t))
            if tail is not None:
                return [a] + tail
        return None
    return dfs(A, 0, int(strong))

def scan(mod):
    n = 1 << (mod-1)
    sums = [0]*n
    contains_zero = bytearray(n)
    atom = bytearray(n)
    for m in range(1,n):
        b = m & -m
        sums[m] = (sums[m ^ b] + b.bit_length()) % mod
        # A nonempty proper zero subset is contained in some single-deletion.
        proper = any(contains_zero[m ^ c] for c in bits(m))
        atom[m] = (not proper and sums[m] == 0)
        contains_zero[m] = proper or sums[m] == 0
    atoms = [a for a in range(1,n) if atom[a]]
    counts = dict(deg2=0, linear_zero=0, mixed_linear=0, bounded_zero=0,
                  residual_d1=0, residual_d2=0)
    for A in range(1,n):
        fam = [a for a in atoms if a & A == a]
        deg = [0]*mod
        for a in fam:
            for x in values(a): deg[x] += 1
        dmax = max((x.bit_count() for a,b in combinations(fam,2)
                    for x in [a & b]), default=0)
        minimum = min((a.bit_count() for a in fam), default=mod)
        tests = []
        if max(deg)<=2:
            counts['deg2']+=1
            tests.append(False)
        if sums[A]==0 and dmax<=1:
            counts['linear_zero']+=1
            if any(a.bit_count()==2 for a in fam) and any(a.bit_count()>2 for a in fam):
                counts['mixed_linear']+=1
            tests.append(False)
        if sums[A]==0 and minimum>=2*max(1,dmax)+1:
            counts['bounded_zero']+=1
            tests.append(False)
        # Singleton residual: total s belongs to A. Its complement sums to zero.
        # This is a true instance of the residual hypothesis whenever min atom
        # size and max atom intersection hold, not a reconstruction assumption.
        t=sums[A]
        if t and A & (1 << (t-1)):
            for d in (1,2):
                if minimum>=2*d+1 and dmax<=d:
                    counts['residual_d'+str(d)]+=1
                    tests.append(True)
        for strong in sorted(set(tests)):
            w=witness(A,mod,strong)
            assert w is not None and sorted(w)==values(A) and valid(w,mod,strong), (mod,A,strong)
    print(mod, 'global_atoms',len(atoms),counts,flush=True)

if __name__=='__main__':
    for mod in (3,5,7,9,11,13,15,17):
        scan(mod)
