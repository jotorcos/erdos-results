# Erdős problem #475: reproducible verification at p=47 for |A| = 38–46

**Computed and independently checked partial result.** Josep Tormo Costa
(project direction; AI-assisted computation and write-up). 21 December 2026.

## Statement and scope

Graham's rearrangement question, Erdős problem #475, asks whether every
set A of nonzero residues in a prime field can be ordered so that its
nonempty partial sums are all distinct. We computationally establish this
for p=47 and every cardinality 38 through 46, including zero-total-sum
sets. The empty partial sum is excluded from the comparison. We do not
claim the full case p=47, a solution for all primes, or established novelty.

The tracker records the general problem as open but decidable
(https://erdosproblemaday.com/problem/475). Small and sufficiently dense
cardinalities and sufficiently large primes have been treated in the
literature; the tracker records earlier full-run claims through p=43.
Some of the layers here overlap previously known results. This submission
is an independently reproducible computational check of the specified
layers; whether any layer advances the published frontier is for external
review. See also Pham and Sauermann, *On Graham's rearrangement
conjecture*, https://arxiv.org/abs/2602.15797.

## Reduction and exact coverage

Let p=47 and n=46. The complement C=F_47* minus A has k=n-|A| elements.
Identify each nonzero residue with its exponent of the primitive root 5,
which is checked by computing all 46 distinct powers modulo 47. Scalar
multiplication by 5 cyclically shifts the 46 exponent positions. Such
scaling preserves validity since it multiplies all partial sums by a
nonzero field element. Therefore only one C per cyclic-rotation orbit of
its exponent mask needs an ordering for A.

The solver enumerates fixed-weight masks, keeps the least numerical mask
in each rotation orbit, and uses bounded deterministic depth-first search
to find a concrete witness. This heuristic alone is not a proof; its
output is independently checked. The verifier checks the actual
permutation and all nonempty prefix sums modulo 47. It verifies
canonicality and orbit sizes using reverse rotations and checks strict
ordering of masks (no overlap). It sums the orbit sizes separately for
each weight, requiring equality to the exact binomial coefficient C(46,k).
Since every verified mask represents a distinct orbit, these checks give
complete coverage. Burnside's formula supplies a separate count:
for rotation j, the permutation has d=gcd(46,j) cycles each of length
46/d; a fixed weight-k mask is a union of k/(46/d) cycles if that is an
integer. The average of the fixed-mask counts is the number of orbits.

| Size | Raw sets | Witnessed orbits |
|---:|---:|---:|
| 38 | 260,932,815 | 5,672,645 |
| 39 | 53,524,680 | 1,163,580 |
| 40 | 9,366,819 | 203,665 |
| 41 | 1,370,754 | 29,799 |
| 42 | 163,185 | 3,553 |
| 43 | 15,180 | 330 |
| 44 | 1,035 | 23 |
| 45 | 46 | 1 |
| 46 | 1 | 1 |
| **Total** | **325,374,515** | **7,073,597** |

No unresolved candidate in these layers. Search and independent verifier
both completed. The compressed complete witness archive for 40–46 is
provided; for 38–39 the entire 809,642,440-byte concrete witness stream
was generated and independently checked, but is deliberately not stored
in Git. Its deterministic reconstruction and SHA256 are provided.
The hash by itself is not a proof; reviewers should run the verifier
on the generated witness stream.

## How to reproduce

Requires C++20, Python 3, gzip and standard shell tools. No paid services.

```sh
g++ -std=c++20 -O3 -Wall -Wextra -Wpedantic src/dense.cpp -o /tmp/p47dense
g++ -std=c++20 -O3 -Wall -Wextra -Wpedantic src/verify_dense_stream.cpp -o /tmp/p47verify
set -o pipefail
gzip -dc results/p47-dense.tsv.gz | /tmp/p47verify 0 6
python src/verify_dense.py results/p47-dense.tsv.gz
/tmp/p47dense 7 8 | /tmp/p47verify 7 8
```

The last pipeline regenerates 6,836,225 concrete witness records and
checks every one without storing the large file to disk. To compare the
exact large stream digest instead, run:

```sh
/tmp/p47dense 7 8 > /tmp/p47-dense-38-39.tsv
/tmp/p47verify 7 8 < /tmp/p47-dense-38-39.tsv
sha256sum /tmp/p47-dense-38-39.tsv
cat results/replay-SHA256SUMS
```

The two new dense layers took 29.54 and 70.73 seconds to generate in
the local cloud runtime; verification took 9.46 seconds after generation.
Times depend on hardware. The verifier is also tested against valid,
corrupt, duplicate, incomplete, and incorrectly scoped inputs. A Python
verifier independently checked 40–46 and agrees with the C++ verifier.

## AI use and limitations

OpenAI ChatGPT GPT-6.2 wrote the search, independent checking
implementations, tests, and draft; it executed the computation and
checked the outputs. Josep Tormo Costa directed the research, selected
the problem and budget, and authorized submission. No human mathematical
proof review or assessment by a different model family has been performed.
This is submitted for independent review, not as a priority claim or
assertion that the general conjecture is settled. No personal email is
included in this public material.

PARTIAL: Exhaustive constructive computational verification for p=47,
38 <= |A| <= 46, with independently checkable full coverage.


## Structural criteria (26 December 2026)

[Analytic proof and checks: minimal zero-sum atom criteria](atom-criteria-2026-12-26/README.md). Arbitrary cardinality under stated structural hypotheses; independent internal AI-assisted review, external review pending. Not the unrestricted conjecture.


## Linear-atom residual attachment (26 December 2026)
[Strong residual theorem, arbitrary native atom sizes and exact symbolic certificate](atom-residual-2026-12-26/README.md). Extension of the structural criteria above, with relaxed residual occupancy; independent internal review, external verdict pending.
