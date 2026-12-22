"""Independent, standard-library verifier for complete symmetric-set certificates.

Checks every ordering and marks all scalar multiples in the pair-mask space.
No witness-search code is imported or invoked.
"""
import argparse
import gzip
import math
from collections import Counter
from pathlib import Path


def prime(n):
    return n >= 2 and all(n % d for d in range(2, math.isqrt(n) + 1))


def pair_representatives(p, g):
    if not prime(p) or p == 2 or not (1 < g < p):
        raise ValueError("need odd prime p and candidate primitive root")
    powers = [pow(g, i, p) for i in range(p - 1)]
    if set(powers) != set(range(1, p)):
        raise ValueError("g is not primitive")
    reps = [min(x, p - x) for x in powers[:(p - 1) // 2]]
    if set(reps) != set(range(1, (p + 1) // 2)):
        raise ValueError("pair representatives do not cover the field")
    return reps


def full_set(mask, p, reps):
    a = set()
    for i, x in enumerate(reps):
        if (mask >> i) & 1:
            a.update((x, p - x))
    return a


def valid_witness(a, order, p):
    if len(order) != len(a) or set(order) != a:
        return False
    s = 0
    visited = set()
    for x in order:
        s = (s + x) % p
        if s in visited:
            return False
        visited.add(s)
    return True


def expected_count(n, k):
    # Burnside on rotation of n positions. gcd(n,j) equal cycles of length d.
    s = 0
    for j in range(n):
        cycles = math.gcd(n, j)
        d = n // cycles
        if k % d == 0:
            s += math.comb(cycles, k // d)
    if s % n:
        raise ValueError("nonintegral orbit count")
    return s // n


def verify(lines, expected_p=47):
    it = iter(lines)
    header = next(it).strip().split()
    if not header or header[0] != "#":
        raise ValueError("bad header")
    info = dict(part.split("=", 1) for part in header[1:])
    p, g, lo, hi = (int(info[key]) for key in ("p", "g", "lo", "hi"))
    if p != expected_p:
        raise ValueError("unexpected prime")
    reps = pair_representatives(p, g)
    n = len(reps)
    total = 1 << n
    if (lo, hi) != (1, total):
        raise ValueError("not a full-range certificate")
    # Verify the scalar action on pair indices directly using field arithmetic.
    index = {x: i for i, x in enumerate(reps)}
    permutation = [index[min(g*x % p, p - g*x % p)] for x in reps]
    if permutation != list(range(1, n)) + [0]:
        raise ValueError("multiplication does not induce the expected rotation")
    covered = bytearray(total)
    counts = Counter()
    witnesses = 0
    for row in it:
        fields = [int(x) for x in row.split()]
        if not fields:
            raise ValueError("empty record")
        mask, order = fields[0], fields[1:]
        if not 1 <= mask < total:
            raise ValueError("invalid mask")
        if covered[mask]:
            raise ValueError(f"duplicate orbit at mask {mask}")
        a = full_set(mask, p, reps)
        if not valid_witness(a, order, p):
            raise ValueError(f"invalid witness at mask {mask}")
        # Enumerate its entire orbit explicitly. The period is detected by
        # returning to the initial mask; every member is marked exactly once.
        m = mask
        while True:
            if covered[m]:
                raise ValueError(f"overlapping orbit at mask {m}")
            covered[m] = 1
            m = ((m * 2) % total) + (m // (total // 2))
            if m == mask:
                break
        counts[len(a)] += 1
        witnesses += 1
    if covered[0] or covered.count(1) != total - 1:
        raise ValueError(f"incomplete coverage: {covered.count(1)} of {total - 1}")
    for k in range(1, n + 1):
        if counts[2*k] != expected_count(n, k):
            raise ValueError(f"Burnside discrepancy at size {2*k}")
    return {"prime":p, "generator":g, "verified_witnesses":witnesses,
            "covered_nonempty_symmetric_sets":total-1, "by_size":dict(sorted(counts.items()))}


if __name__ == "__main__":
    import json
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("certificate", type=Path)
    parser.add_argument("--prime", type=int, default=47)
    args = parser.parse_args()
    opener = gzip.open if args.certificate.suffix == ".gz" else open
    with opener(args.certificate, "rt", encoding="ascii") as fp:
        print(json.dumps(verify(fp, args.prime), indent=2))
