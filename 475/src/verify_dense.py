"""Independent witness and orbit-coverage verifier for dense complement layers.

Checks every concrete ordering. Distinct orbit representatives are identified
by enumerating their full scalar orbits; orbit sizes must sum to the binomial
number of possible complements, separately in every requested layer.
"""
import argparse
import gzip
import json
import math
from collections import Counter
from pathlib import Path
from verify import prime, valid_witness, expected_count


def verify_dense(lines, expected_p=47, expected_lo=0, expected_hi=6):
    it = iter(lines)
    header = next(it).split()
    if len(header) != 6 or header[0] != "#" or header[3] != "dense":
        raise ValueError("invalid dense header")
    info = dict(item.split("=") for item in (header[1],header[2],*header[4:]))
    p,g,lo,hi = (int(info[k]) for k in ("p","g","lo","hi"))
    if (p,lo,hi) != (expected_p,expected_lo,expected_hi):
        raise ValueError("unexpected layer range")
    if not prime(p) or not 1 < g < p or not 0 <= lo <= hi < p-1:
        raise ValueError("bad parameters")
    n=p-1
    powers=[pow(g,i,p) for i in range(n)]
    nonzero=set(range(1,p))
    if set(powers)!=nonzero:
        raise ValueError("nonprimitive generator")
    # Check scalar multiplication maps each exponent index to the next.
    if [g*x%p for x in powers] != powers[1:]+powers[:1]:
        raise ValueError("incorrect scalar action")
    base=1<<n
    representatives=set()
    by_size=Counter()
    covered=Counter()
    for line in it:
        mask,*seq=map(int,line.split())
        if not 0 <= mask < base:
            raise ValueError("bad complement mask")
        k=mask.bit_count()
        if not lo <= k <= hi:
            raise ValueError("unexpected complement size")
        missing=set()
        m=mask
        while m:
            low=m&-m
            missing.add(powers[low.bit_length()-1])
            m-=low
        if not valid_witness(nonzero-missing,seq,p):
            raise ValueError(f"invalid ordering: complement {mask}")
        # Enumerate this orbit explicitly, independently of solver's
        # canonical pruning. Arithmetic quotient handles wrap-around.
        orbit_min=mask
        weight=1
        m=(2*mask)%base+(2*mask)//base
        while m!=mask:
            orbit_min=min(orbit_min,m)
            weight+=1
            if weight>n:
                raise ValueError("orbit failed to close")
            m=(2*m)%base+(2*m)//base
        if orbit_min in representatives:
            raise ValueError(f"duplicate orbit: {mask}")
        representatives.add(orbit_min)
        by_size[n-k]+=1
        covered[n-k]+=weight
    for k in range(lo,hi+1):
        size=n-k
        if covered[size]!=math.comb(n,k):
            raise ValueError(f"incomplete layer {size}: {covered[size]}")
        if by_size[size]!=expected_count(n,k):
            raise ValueError(f"Burnside discrepancy at size {size}")
    return {"prime":p,"min_size":n-hi,"max_size":n-lo,
            "verified_witnesses":len(representatives),
            "covered_sets":sum(covered.values()),
            "by_size":{str(size):{"sets":covered[size],"orbits":by_size[size]}
                       for size in sorted(covered)}}


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("certificate",type=Path)
    parser.add_argument("--prime",type=int,default=47)
    parser.add_argument("--lo",type=int,default=0)
    parser.add_argument("--hi",type=int,default=6)
    args=parser.parse_args()
    opener=gzip.open if args.certificate.suffix==".gz" else open
    with opener(args.certificate,"rt",encoding="ascii") as fp:
        print(json.dumps(verify_dense(fp,args.prime,args.lo,args.hi),indent=2))


if __name__=="__main__":
    main()
