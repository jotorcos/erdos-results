# Erdős #475: short replacement argument for HX29XM

Josep Tormo Costa (project direction); OpenAI ChatGPT/Dot (AI-assisted mathematical exploration, writing and computational checks). 22 December 2026.

**Scope and review status.** The [original HX29XM submission](https://erdosproblemaday.com/submission/hx29xm) received PARTIAL: the reduction in Section 1 was independently re-derived and finite checks passed, but the interval case analysis was not reviewed in full. This follow-up gives a shorter standalone argument for the same two claims, without the interval insertion or bridge-exception case analysis. It is awaiting external review; no claim of novelty or resolution of the full conjecture. The independent computation [Z66CVQ](https://erdosproblemaday.com/submission/z66cvq) is separate and unchanged.

**Theorem.** For prime p≥5, every subset A of the nonzero residues of size p−4 has an ordering with distinct nonempty partial sums. For prime p≥7, the same holds for size p−5. The empty partial sum is excluded from the comparison, as in Graham's question.

## 1. Fixed-cardinality reduction

Suppose A has k elements and nonzero sum s. If some x∈A has y=x−s nonzero and outside A, replace x with y. The resulting set B has total zero. A valid ordering of B is a simple directed cycle of cumulative vertices. Rotate this cycle to start with step y and replace that step by x; all nonempty partial sums are thereby translated by s. This orders A.

If no such x exists, scale by s⁻¹. Every element of the scaled set other than 1 has its ordinary predecessor in the set. Hence the scaled set is {1,...,k}, whose sum is 1 modulo p. This gives (k−1)(k+2)=0 modulo p, and thus k=1 or k=p−2. The singleton case is trivial; k=p−2 is outside the present claims. Accordingly it suffices to treat the zero-sum cases. This reduction was already reviewed in HX29XM.

## 2. Symmetric cycle and adjacency

Write p=2m+1. For a nonempty symmetric set D=−D, let d be its largest positive signed magnitude (signed representatives in [−m,m]). Starting at 0, form W by using the other magnitudes in strictly decreasing order with alternating signs, starting positive. After the first step, each endpoint lies strictly between the preceding two endpoints, since the sign switches and the length decreases. The intervals nest with the newly visited endpoint strictly interior to the previous interval. Thus W has distinct vertices in [0,d−1]; this includes the one-vertex path when there are no other magnitudes.

Follow W by step d, then the path W in reverse with signs negated in its translate W+d, then −d. This is a simple directed cycle whose two vertex copies lie in the disjoint intervals [0,d−1] and [d,2d−1], within [0,p−1].

Consider two consecutive positive magnitudes r,r+1 in D.

* If r+1<d, these magnitudes are consecutive in W; one sign pattern is present there and the opposite in the reversed, sign-negated copy. Hence both unordered signed edge pairs {r,−(r+1)} and {−r,r+1} occur as neighboring edges somewhere in the cycle.
* If r+1=d, the first step of W is +r and the cyclic last step is −d, giving an adjacent pair. Negating the entire cycle gives the opposite signed pair. All non-bridge magnitude pairs retain both sign possibilities under this negation.

Merging adjacent edges replaces each block by its sum and deletes its intermediate vertex, retaining the simple cycle. Two disjoint blocks of directed edges can both be merged in this way.

## 3. Three omitted residues

The p=5 instance has size 1. For p≥7 let C=F_p*\A={x,y,z} with x+y+z=0. No two of C are opposite. Scale so z=−1, thus x+y=1. In signed representatives their integer sum is exactly 1: the only alternative −2m would require equal terms −m. Two different nonzero terms summing to 1 have opposite signs and consecutive magnitudes. Neither equals ±1 (since z=−1 is distinct and C contains no opposite pair).

The symmetric set D=F_p*\{±1} contains the two steps x,y. Choose the overall sign of the symmetric cycle to obtain adjacency even when the maximum magnitude is involved. Merge x,y into +1. The resulting edge set is exactly F_p*\{x,y,−1}=A, with a simple cycle. Undo scaling.

## 4. Four omitted residues

The p=7 instance has size 2 and is immediate, as the second element is nonzero. Assume p≥11. If the zero-sum complement C contains an opposite pair, its remaining two elements are also opposite, so A is symmetric and Section 2 applies.

Otherwise C consists of four distinct nonzero elements with no opposites and sum zero. A partition into pairs has nonzero sums s and −s; call it admissible if ±s are absent from C. An admissible partition always exists:

* If a partition is inadmissible, scale and orient it to C={1,−2,−b,b+1}, 3≤b≤m−1. Indeed, the element +1 cannot be paired to sum +1 (would require zero), hence is paired to −2; the other pair sums to +1. The signed-sum argument of Section 3 gives its consecutive magnitudes, and distinctness and absence of opposite pairs give b≥3.
* For b≥4, pair 1 with −b (sum 1−b), which is admissible since b−1 differs from 1,2,b,b+1.
* For b≤m−2, pair 1 with b+1 (sum b+2), which is admissible since b+2≤m and differs from those magnitudes.

Since m≥5, at least one of the last two conditions holds.

Scale an admissible partition so its pair sums are −1 and +1. Its signed forms are {r,−(r+1)} and {−b,b+1}, with 2≤r,b≤m−1, by the same signed-sum argument (for −1, the only other possible integer sum is 2m, which would require equal terms). The magnitude blocks {r,r+1}, {b,b+1} are disjoint, since C contains neither repeated nor opposite elements.

Both blocks are in D=F_p*\{±1}. At most one uses d=m. If one does, choose the overall sign of the symmetric cycle to make that signed pair adjacent; the other is adjacent in one of W or its reverse regardless. Without a bridge, both pairs are adjacent in their respective copies. Merge both disjoint edge blocks into −1 and +1. The new edge set is exactly A, with distinct cumulative vertices.

Undo scaling and apply Section 1. This completes the two claims.

## 5. Supplementary checks and context

Run the separate check with Node.js:

    node followup-hx29xm/check-short-proof.mjs

Observed output:

    {"primes":44,"triples":716,"quartets":24332}

The script visits normalized zero-sum complements for the primes 7 through 211, selects one representative per scalar orbit, and validates each constructed ordering for exact membership, distinct partial sums and zero total. The checks are supplemental; the mathematical argument above does not depend on them.

The nearby cases and stronger conventions were discussed by Hicks, Ollis and Schmitt, https://arxiv.org/abs/1809.02684. The sufficiently-large-prime result is discussed in https://arxiv.org/abs/2602.15797. These works provide context, not a lemma invoked in this proof. No priority claim or independent human mathematical review is asserted.
