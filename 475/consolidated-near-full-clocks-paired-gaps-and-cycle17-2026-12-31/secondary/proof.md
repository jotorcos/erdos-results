# Fiber-isolated sum-closed cycles: exact all-prime exclusion through odd length 15

31 December 2026 UTC. Josep Tormo Costa and ChatGPT native agent. no claim that #475 is solved and no absolute novelty claim. Prior Phase155 safe simultaneous contraction and Phase156 compatible inverse-pair elimination/closed odd cycles are mathematical inputs.

## 1. Combinatorial matching filter

Let A be a finite distinct nonzero zero-total set, C⊂A. Two distinct labels x,y are compatible if no zero-total E,H⊂A have E∩H={x} and y∉E∪H, or the reverse. Equivalence with atom wedges: take the atom through the common x in each zero set. Assume A is a cardinality-minimal counterexample in an odd prime field to the existence of a proper cyclic ordering. A noninverse compatibility edge is a pair {x,y} of compatible labels with x+y≠0; its color is x+y.

Safe simultaneous contraction (Phase155) implies that there cannot exist a nonempty matching of compatible noninverse edges whose colors are all contained in the vertices covered by the matching. Indeed choose for each edge a directed arrow to the unique edge containing its color. A directed dependency cycle exists in the finite functional graph. Contract just its edges; their colors are distinct (each belongs to a distinct next edge), nonzero, and absent from untouched labels. Smaller distinct-letter zero-total set is proper by minimality and the prior safe expansion lifts. Conversely a directed cycle of pairwise disjoint noninverse edges is such a closed matching. A single legal contraction can be handled by the same prior theorem.

A sum-closed compatible noninverse cycle C=(a_0,...,a_{m−1}) has all edges {a_i,a_{i+1}} compatible, noninverse, and colors a_i+a_{i+1} lying in C. If m even, alternating edges give a closed matching, impossible. If m odd, for each vertex a_j, the cyclic path avoiding it has an alternating perfect matching on C minus a_j. At least one edge in that matching has color a_j, for otherwise it is a closed matching. There are exactly m edges, so colors permute C and each edge color a_{pi(i)} occurs in the matching exposing that color:
  a_i+a_{i+1}=a_{pi(i)},    i−pi(i) mod m ∈ {1,3,...,m−2}.
Consequently ΣC=0. This reproduces the Phase156 reduction.

**New stronger filter:** for every allowed permutation pi, enumerate independent sets of edge indices on the cycle (no consecutive cyclic indices). For each matching with index set M, covered vertices are M∪(M+1). If pi(M)⊂M∪(M+1), the previous dependency-cycle contradiction excludes the pattern before arithmetic. This condition includes matchings that do not extend to an alternating near-perfect matching, so is stronger than the exposure condition. In the independent audit, equivalently search directed cycles via arcs i→pi(i) and i→pi(i)−1, forbidding consecutive edge indices and taking the smallest index as starting point. Rotation symmetry is exact: rotate both vertex and edge indices, giving pi_r(i)=pi(i+r)−r mod m. The primary lex-compares displacement words; the audit lex-compares transformed permutations directly and sums orbit sizes to recover total permutation count.

## 2. Equal-sum fiber isolation lemma

Let C be any subset of A with total zero, with known compatibility edges (no cycle assumption for this lemma). Suppose for every **represented nonzero** s∈Σ(C) there are subsets S,T⊂C of equal sum s with S\T={x}, and some y∈T\S compatible with x in A.

Then every zero-total E⊂A has Σ(E∩C)=0. Proof: if Σ(E∩C)=s≠0, both E_1=(E\C)∪S and E_2=(E\C)∪T are zero. E_1 and A\E_2 are zero; intersect exactly at x, and their union omits y, contradicting compatibility. No assumption on atoms outside C or on the sizes of S,T is needed. It follows that every atom meeting C lies in C or in A\C (if its nonempty intersection C were proper, it would be a proper zero subset). This is a sufficient certificate, not a necessary assertion for every C.

The primary fiber algorithm enumerates, for each x∈C, all D⊂C\{x} with ΣD=x and a known compatible neighbor y∈D. For each Z⊂C\({x}∪D), it certifies s=x+ΣZ forbidden as a nonzero projection by S={x}∪Z and T=D∪Z. This is equivalent to enumerating same-sum witness pairs: D=T\S and Z=S∩T. The independent audit instead groups literal masks by sum and searches ordered pairs S,T within each nonzero fiber, checking the singleton difference and presence of an actual compatible cycle neighbor. It does not use exchange relations.

### Gluing proof and the case C=A

If C and R=A\C are nonempty with proper cyclic orders c_1,...,c_m and r_1,...,r_k, then under fiber isolation the order
  c_1, r_1, c_2,...,c_m, r_2,...,r_k
is proper. Both m,k≥2 because all labels nonzero and both blocks zero-total. Every cyclic interval of the combined order projects to a cyclic interval (possibly empty/full) in the order of each block. If the combined interval sums to zero, its projection to C must sum to zero by the fiber certificate, and so its projection to R also sums to zero; hence each projection is empty or full by properness of the respective cyclic order. Full C and empty R is impossible because the two nonempty C runs are separated on both sides by the two nonempty R runs. Likewise full R and empty C is impossible. The remaining possibilities are the empty interval and the entire cycle only. Thus in a cardinality-minimal counterexample any proper nonempty fiber-isolated C is impossible by minimality. If A=C, we need a proper order of C itself; the independent audit explicitly produces one and checks all proper prefix residues for every surviving arithmetic vector below. Rotation and dilation preserve properness.

## 3. Exact classification through m=15, all odd primes

For each remaining permutation, form the m×m matrix B with row i equal to e_i+e_{i+1}−e_{pi(i)}. Its rows each have three distinct nonzero entries, so |det B|≤3^(m/2) by Hadamard. After the new matching filter **every surviving representative for m=3,5,7,9,11,13,15 is nonsingular over Q**. Thus a field solution can exist only at a prime divisor p of det B; distinct nonzero labels require p≥m+2 (m odd, p odd). Exact Bareiss elimination computes det, with exact division and safe integer assertions. An independent algorithm computes determinant mod 65521 (trial-division primality verified in code), which is uniquely signed because 2·3^(15/2)<65521. All tested prime kernels are rank one, independently Gaussian-eliminated/backsubstituted; a single representative with the free coordinate 1 suffices for all nonzero vectors up to dilation. Discard zero/repeated coordinates, then independently check compatibility in C itself (necessary since any internal zero-set wedge persists in A). In the primary code atom extraction is used; in the audit all literal zero sets and their intersections are used, not atom masks.

Results (rotational classes, not distinct unoriented cycles; each column is exactly counted):
|m|permutations|rotation reps|matching-rejected reps|arithmetical reps|max abs det|prime tests|distinct vectors up to dilation|local compatible vectors|
|--:|--:|--:|--:|--:|--:|--:|--:|--:|
|3|1|1|0|1|4|0|0|0|
|5|2|2|0|2|11|2|2|2|
|7|31|7|4|3|29|2|2|2|
|9|484|60|52|8|76|6|4|0|
|11|13909|1269|1227|42|199|24|10|6|
|13|528950|40694|40378|316|521|188|66|10|
|15|27888139|1859327|1856495|2832|1364|2001|698|18|

At m5 the remaining prime is 11 (2 canonical vectors); m7 p29 (2); m11 p107,113,199 (2 each); m13 p227,337,521 (2 each), p281 (4); m15 p409,499,547,599 (4 each) and p661 (2). **All 38 local-compatible canonical vectors satisfy fiber isolation**: in fact every residue is represented and every nonzero represented residue has a certificate. No vector remains. Independent literal checker verified 20+56+832+3284+9520=13712 nonzero residue fibers, 165195 ordered-pair comparisons (51+162+5122+25402+134458), and constructed one proper C order for each of the 38 surviving vectors. The m15 arithmetic census covers 2,832 nonsingular reps exactly, not a bounded heuristic.

**Conclusion:** In a cardinality-minimal zero-total prime-field counterexample, no sum-closed compatible noninverse cycle of length at most 15 can exist, for **every** prime. In fact no even-length such cycle can exist by closed matching. This eliminates the earlier m≤11 exception primes of Phase156; it is a necessary structural exclusion, not proof that such a cycle must occur.

## 4. Infinite analytic subclass, no census

Suppose m≥5 odd and every edge color is one of its two neighboring outer vertices: a_i+a_{i+1}∈{a_{i−1},a_{i+2}}. If both choices occur, along cyclic indices stepped by 2 (one orbit since m odd) there is a +2 to −1 transition at i,i+2. Then the two disjoint compatible edges i and i+2 have their colors a_{i+2} and a_{i+1} in each other's endpoints. Closed matching contradiction. Thus in minimal A the choice must be constant. Even m already forbidden; for m=3 the two outer vertices coincide and the same constant-case argument applies.

For constant preceding choice, a_j=a_{j+1}+a_{j+2}, and a_j compatible with a_{j+1}. Let E be any global zero set and let binary b_j record membership in E∩C. Patterns 100 and 011 on (j,j+1,j+2) are forbidden: swapping a_j with a_{j+1},a_{j+2} yields two zero sets with same outside and singleton directed difference involving the compatible neighboring label (equivalently use the proof of §2 on this exchange). Thus b_{j+1}=b_{j+2} forces b_j equal to them. Some adjacent bits must coincide because m odd; propagating backwards forces every bit equal. Constant following choice is the reversed cycle. Therefore each zero set meets C in all or none, C itself is a zero atom, any cyclic ordering of C is proper, and the same isolation/gluing proof rules out C for all primes and all odd lengths. This includes the Fibonacci-type constant-displacement patterns but does not classify arbitrary color permutations of larger odd cycles.

## 5. Reproduction and bounded work record

Run Node >=18: node cycle-census.js and node cycle-audit.js (optionally give a single odd size as argument). They emit one exact JSON record per size; compare included logs. Primary enumeration m15 and independent m15 both completed uncapped in hosted JS; no sampling in arithmetic or fiber counts. Smaller sizes run rapidly. All selected prime tests are exact, no larger-prime gap because determinants are nonsingular and every divisor is enumerated. Primary and audit use distinct enumeration order, matching filter, determinant evaluation, modular elimination, zero-set compatibility and isolation checks; the audit counts rotation orbit weights independently. The independent construction of proper C orders uses literal sums. Analytic-audit.js enumerates all binary words for both pure constant directions at odd sizes 3...21 and checks mixed local permutation directions have 2-edge dependency (where the two colors differ). It also independently checks 73,132 literal cyclic intervals in 2,353 actual seeded proper component weaves in cyclic direct-product groups. These are sanity controls for the proved infinite subclass and gluing, not extrapolated tests. All programs and logs in this private evidence package. No references changed, no external communications or spending. Research iterations: secondary status check; matching structural reduction; exact arithmetic census; independent fiber gluing theorem and all-survivor proof; independent verification; infinite analytic subclass. 
