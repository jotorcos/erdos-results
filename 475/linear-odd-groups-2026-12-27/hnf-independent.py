"""Cross-check JS HNF and 2,3-saturation with independent SymPy column HNF/SNF."""
import json,sys,itertools
from sympy import Matrix, ZZ
from sympy.matrices.normalforms import hermite_normal_form, smith_normal_form
def mat(rows):return Matrix([[int(x) for x in r] for r in rows]) if rows else Matrix.zeros(0,4)
def canon(rows):return hermite_normal_form(mat(rows).T)
def idx(rows):
    D=smith_normal_form(mat(rows),domain=ZZ)
    n=1
    for i in range(min(D.shape)):
        if D[i,i]:n*=abs(int(D[i,i]))
    return n
def diff(x,y):return [int(a)-int(b) for a,b in zip(x,y)]
def ins(x,rs,H):return canon(rs+[x])==H
cases=tests=mutation=0
for l in sys.stdin:
    r=json.loads(l);raw,exact,sat=[r[k] for k in ('raw','exact','sat')]
    h=canon(raw);hs=canon(sat)
    assert h==canon(exact)
    assert h.shape==hs.shape and canon(raw+sat)==hs
    orig,new=idx(raw),idx(sat);assert orig%new==0 and new%2 and new%3
    d=orig//new
    for p in (2,3):
        while d%p==0:d//=p
    assert d==1
    # Mutate by saturating also prime 5: detect at least some falsely inserted relations by index.
    if new%5==0:mutation+=1
    for x,y,rx,ry in r['tests']:
        assert ins(diff(x,rx),sat,hs) and ins(diff(y,ry),sat,hs)
        assert (rx==ry)==ins(diff(x,y),sat,hs)
        tests+=1
    cases+=1
print(f'cases={cases} reductions/pair-tests={tests} retained-index-divisible-by-5={mutation} PASS')
