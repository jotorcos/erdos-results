"""Exact finite controls for the q=8 H=11 all-first-label reflection contradiction."""
from itertools import product
from collections import Counter
def run(mod):
    Z=tuple(0 for _ in mod); G=list(product(*map(range,mod)))
    def a(x,y):return tuple((u+v)%m for u,v,m in zip(x,y,mod))
    def sc(n,x):return tuple(n*u%m for u,m in zip(x,mod))
    def s(xs):
        z=Z
        for x in xs:z=a(z,x)
        return z
    tors=[x for x in G if x!=Z and sc(3,x)==Z]
    c=Counter()
    for t in G:
        if t==Z:continue
        for h in tors:
            for g in tors:
                if h==g:continue
                R=(t,a(t,h),a(t,g))
                if Z in R or any(s(xs)==Z for xs in (R,(R[0],R[1]),(R[0],R[2]),(R[1],R[2]))):continue
                Q=s(R)
                if any(Q!=sc(-12,r) for r in R):continue
                c['identity']+=1
                b={(i,j):sc(-1,a(R[i],R[j])) for i,j in [(0,1),(0,2),(1,2)]}
                force=set(b.values()); exc=[{v for ij,v in b.items() if i in ij} for i in range(3)]
                if len(force)!=3 or force.intersection(R) or Z in force or any(sc(-1,x) in force or sc(-1,x) in R for x in force):
                    c['bad-initial']+=1;continue
                # Independently saturate all forced native membership equations, not prescribed 5-step chain.
                for _ in range(100):
                    old=force.copy()
                    bad=False
                    for i,r in enumerate(R):
                        for x in old-exc[i]:
                            y=sc(-1,a(r,x))
                            if y==x or y in exc[i] or y in R or Z==y or sc(-1,y) in R or sc(-1,y) in force:
                                bad=True;break
                            force.add(y)
                        if bad:break
                    if bad or len(force)>24:
                        c['closed']+=1;break
                    if force==old:
                        raise AssertionError((mod,R,force))
                else:raise AssertionError('cap')
    assert c['identity']==c['bad-initial']+c['closed']
    print(mod,dict(c),flush=True)
for mod in [(3,3),(3,3,3),(3,3,5),(3,3,9),(3,3,15),(3,3,3,5),(3,9,5),(9,9,5),(3,3,7),(3,3,25)]:run(mod)
