# Erdős #475 — p53 dense layers 44–52 (computer-assisted partial result)

22 December 2026. Project direction: Josep Tormo Costa. OpenAI ChatGPT/Dot (AI-assisted mathematics, search, code, internal verification). No independent external or human review of this new result; no priority claim. Prior public submissions Z66CVQ and HX29XM remain unchanged.

## Claim

Every nonempty subset of nonzero residues modulo 53 of size 44 through 52 has an ordering with pairwise distinct nonempty partial sums. Zero may occur as a nonempty prefix, including the total. No claim for sizes below 44 or the full conjecture.

## Method and coverage

The [generator](dense53.cpp) enumerates missing residues via binary exponent masks in the cyclic multiplicative group of order 52, generator 2 (verified primitive by the checker). Every scalar orbit has exactly one least cyclic-rotation mask, since scaling permutes exponent positions; multiplying a valid ordering by any nonzero scalar preserves distinct sums. For each canonical mask the search finds an explicit ordering and checks its length, exact membership and distinct sums. Budgets are bounded; failure aborts claim, not a counterexample. 

A [separate streaming verifier](verify_dense53_stream.cpp), sharing no search routine, reconstructs actual residue membership using Boolean arrays, checks every length, permutation and distinct cumulative sums, confirms primitive-root enumeration and inverse rotations, enforces sorted strictly increasing canonical masks per layer, and checks both raw orbit-size sums and independent Burnside orbit counts. Thus neither omitted canonical representatives nor duplicate witnesses can pass. For fixed missing weight k, the number of raw complements is C(52,k); the expected orbit count is (1/52)Σ_{j=0}^{51} C(gcd(52,j),k/(52/gcd(52,j))) with the term zero unless divisible.

| size | raw sets | verified scalar orbits |
|---:|---:|---:|
|44|752,538,150|14,472,178|
|45|133,784,560|2,572,780|
|46|20,358,520|391,560|
|47|2,598,960|49,980|
|48|270,725|5,213|
|49|22,100|425|
|50|1,326|26|
|51|52|1|
|52|1|1|
|Total|909,574,394|17,492,164|

Every orbit received and passed a concrete witness. Generator layers 0–6 took ~4 s, layer7 ~23 s, layer8 ~103 s. No unresolved cases. SHA256 digests of the actual streams:
- weights 0–6: `61523ab1f163755d0bf82dc64e0a15fd61d437d72a6a2d5cd9907d210b9cd6ed`
- weight7: `e8588d929a6d6280cd0c46a69891d15a97f3e67e2d753e1f853377ec0d98aeb3`
- weight8: `fbe0ec84044be45f13603e330d833ae791599e195806ae2af735228a3962db5a`

To reproduce: from this directory,

```bash
g++ -std=c++20 -O3 dense53.cpp -o /tmp/dense53
g++ -std=c++20 -O3 verify_dense53_stream.cpp -o /tmp/verify53
set -o pipefail
/tmp/dense53 0 6 | /tmp/verify53 0 6
/tmp/dense53 7 7 | /tmp/verify53 7 7
/tmp/dense53 8 8 | /tmp/verify53 8 8
```

The streams are deterministic and fully produced and checked, intentionally not all archived in Git due to size; SHA alone is not evidence or substitute for replay.

## Context and limitations

The all-prime p−4/p−5 theorem in our earlier [HX29XM review](https://erdosproblemaday.com/submission/hx29xm) already covers sizes49 and48; known p−3..p−1 results cover 50–52. The main additional finite scope of this submission is sizes44–47 at p=53. Our earlier [Z66CVQ review](https://erdosproblemaday.com/submission/z66cvq) covers nine layers at p=47. [Prior computational work](https://fabianarevalo.com/graham-rearrangement) and the [public problem board](https://erdosproblemaday.com/problem/475) record smaller-prime computations; a bounded check on 22 December did not find overlapping coverage of these p=53 layers. No claim of priority or a complete solution is made. Neither the general sufficiently-large-prime proof nor the earlier bounded searches are required for verification of this finite claim.

[Replay counts and negative controls](replay-0-7.txt) and [size44 replay results](replay-8.txt) record the actual verified runs. The verifier accepts a correct size-52 certificate (one complement orbit) and rejects missing, repeated-element and duplicate records. The user authorized publication and submission for review.
