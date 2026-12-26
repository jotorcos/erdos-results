# Zero-total sequenceability with bounded atom intersections and matching
**Josep Tormo Costa (MathMining; AI-assisted research), 26 December 2026, v1.0**

Let A be a finite set of distinct nonzero labels in an abelian group, total zero, n=|A|. An atom is an inclusion-minimal nonempty zero-sum subset. Write r for the maximum number of disjoint atoms. Assume distinct atoms meet in at most d labels and every atom has size at least 2d, d≥2.

**Theorem.** A admits a cyclic ordering whose nonempty partial sums are all distinct under any of the following conditions:
- r≤2, any d≥2;
- d=2, r≤3, n≥14 (all sizes in prime fields by the known small cases); or d=2, r≤5, n≥107;
- the following hierarchy, without a cardinality restriction, in any abelian group:

| d at least | r at most |
|---:|---:|
|3|5|
|4|7|
|5|9|
|7|11|
|12|13|
|28|15|

These conditions allow nonlinear intersections. They are distinct from the earlier criterion requiring minimum atom size 2d+1. This is not a proof of unrestricted #475.

## 1. Disjoint-union packing
In a uniform circular order a fixed proper l-subset is an arc with probability n/C(n,l), where C denotes the binomial coefficient. Every proper zero arc and its complement are zero, hence partition into atoms, with total number at most r. If n<4d no proper zero arc exists. For a selected split choose the side having fewer atoms, j≤floor(r/2); both sides contain at least j atoms, so n≥4dj and its length l lies in [2dj,n−2dj]. A (d+1)-subset belongs to at most one atom. The number of atoms available after removing i disjoint atoms is at most C(n−2di,d+1)/C(2d,d+1). Thus the number of unordered j-tuples of disjoint atoms is bounded by the product of those bounds divided by j!. Union-bounding their contiguity events proves that the following strict inequality suffices:
$$
\sum_{1\le j\le \lfloor r/2\rfloor,\;4dj\le n} f_j(d,n)<1,\quad
 f_j(d,n)=\frac{n\prod_{i=0}^{j-1}\binom{n-2di}{d+1}}{j!\binom n{2dj}\binom{2d}{d+1}^{j}}.
$$
Only tuples whose complement contains ≥j atoms need be counted; the count above overcounts harmlessly, and for those tuples C(n,l)≥C(n,2dj). For fixed d,j the ratio f_j(d,n+1)/f_j(d,n) is
$$
\frac{n+1}{n}\prod_{i=1}^{j}\frac{n+1-2di}{n+1-2di+d-1}<1.
$$
The first factor times the i=1 factor is already <1 for d≥2,n≥4dj.

If r≤2, each proper zero partition consists of two complementary atoms. Such atom pairs are disjoint as a family of atom instances (an atom has a unique complement), so spend their joint packing costs C(l,d+1)+C(n−l,d+1). Their total expected contiguity is at most the maximum, over possible l, of
$$
 n/[\binom{n-d-1}{l-d-1}+\binom{n-d-1}{l}].
$$
Both binomial coefficients are at least n−d−1, since both indices lie strictly between 0 and n−d−1. For n≥4d this gives a strict bound below one. This proves r≤2.

For r≤3 at least one side is one atom, and direct packing of proper atoms gives mass at most n/C(n−d−1,d−1). For d≥3,n≥4d this is <1: the denominator is at least C(n−d−1,2)>n.

## 2. Arbitrary groups: larger bounded matching
Induct on J=floor(r/2), using the r≤3 result for J=1. For J=2,...,7, the d thresholds in the table are increasing. If n<4dJ use the previous result, since a split cannot have J atoms on both sides. Otherwise f_j decreases in n, so it suffices to check n=4dJ.

For high d, bound the single term at its own worst n=4dj. Pair denominators in the product d(d+1)...(2d): their geometric mean is at least sqrt(2)d, because (d+t)(2d−t)≥2d² for 0≤t≤d. Hence
$$
\binom{4dj-2di}{d+1}/\binom{2d}{d+1}\le ((4j-2i)/\sqrt{2})^{d+1}.
$$
Using the central binomial lower bound 2^{4dj}/(4dj+1), define Q_j as the ceiling of the product of (4j−2i)/sqrt(2) for 0≤i<j. Then
$$
 f_j(d,4dj)\le (4dj)(4dj+1)Q_j^{d+1}/(j!2^{4dj}).
$$
The integer upper bounds Q_1,...,Q_7 used in the checker are 3,24,340,6720,171064,5322240,195696384. It checks Q_j²·2^j≥(product(4j−2i))². The ratio of successive d terms in the crude bound is at most ((d+1)/d)^2 Q_j/2^{4j}, decreasing in d. Thus checking that ratio <1 and the sum <1 at a tail start certifies the entire tail.

The supplied exact rational checker verifies the following finite ranges at n=4dJ and tail starts with the crude formula. Numbers are floors in parts per million; every underlying comparison is strict by exact integer arithmetic.

| J | d range | worst ppm | tail start | tail ppm |
|---:|---|---:|---:|---:|
|2|3–6|767611|7|22284|
|3|4–10|328228|11|61|
|4|5–20|500125|21|0|
|5|7–10|622840|11|151162|
|6|12–19|315653|20|181819|
|7|28–84|500988|85|473845|

This proves the hierarchy by induction.

## 3. The d=2 endpoint
Write M for the number of quartet atoms. With r≤3 a proper zero split has an atom side. Distinct atoms consume distinct triples. Proper atoms larger than four have lengths in [5,n−4]. Counting packing costs of the quartets and all other proper atoms yields
$$
 M n/\binom n4+(1-4M/\binom n3)n/\binom{n-3}2.
$$
This bound increases in M for n≥14.

If two disjoint quartets B,C exist, their complement R is itself an atom (n≥14 and r≤3). A quartet consisting of two labels of R and two of B is impossible: the zero complement in B∪R decomposes into atoms with at most two labels from either component, each necessarily 2+2, yet only two labels of B and more than two of R remain. The same applies with C. A quartet meeting R therefore contains labels in B,C,R and consumes at least two distinct triples with one label in each; all such triples are unique across quartet atoms, bounding their number by 8(n−8). Quartets contained in B∪C consist of B,C or 2+2, and each 2+2 atom uses at least two distinct triples with a fixed pair from B and one from C; in fact four cross triples (two of each type) are unique, yielding at most 12. Thus M≤8(n−8)+14.

If no two quartets are disjoint, fix one quartet B. Other quartet atoms meet B in one or two labels. The residual triples through a fixed singleton of B meet pairwise at most one; if more than one such family is nonempty they cross-intersect, so the count in each is ≤3 floor((n−5)/2), by taking a fixed triple of another family and counting through its three labels. If only one family exists, pack residual pairs, giving floor(C(n−4,2)/3). For each complementary pair of B-pairs, residual pair families are disjoint internally and cross-intersect; if both nonempty each has at most two pairs, otherwise one has at most floor((n−4)/2). Thus M≤1+max(floor(C(n−4,2)/3),12 floor((n−5)/2))+3 max(4,floor((n−4)/2)). Together with packing M≤floor(C(n,3)/4), the independent exact check at n=14..19 yields M bounds 64,76,79,91,94,106 and total ppm 970629,910589,783882,736813,645378,608660.

For n≥20, if no disjoint pair exists, each quartet has at least three triples meeting B, so the quartet mass is at most 16/(n−1) by counting C(n,3)−C(n−4,3). With two disjoint quartets its mass is ≤192/[(n−1)(n−2)]. Add n/C(n−3,2) for larger atoms; both bounds are <1 at 20 and decrease. Hence the d=2,r≤3 case. In prime fields sizes≤12 are known by Costa et al. (2022, Thm 3.1), and zero-total size 13 follows by removing a label, strongly sequencing the twelve remaining and appending the removed label.

For d=2,r≤5,n≥107, a maximum matching of quartets has at most four, since five disjoint quartets leave a nonempty zero complement. Its union covers every quartet and has at most sixteen labels. Count the at least three triples per quartet meeting the cover to get M≤16 C(n−1,2)/3. The singleton-side mass is ≤64/(n−3)+n/C(n−3,2). The possible two-atom side has mass ≤f_2(2,n), which decreases. At n=107 the sum is <0.996 by exact arithmetic; every larger n follows. ∎

## Literature, scope and disclosure
The criterion is for arbitrary abelian groups and zero total only, under explicitly bounded matching and intersections; it makes no unrestricted or unqualified asymptotic claim. See [Costa et al. 2022](https://arxiv.org/abs/2203.16658v2), [Costa et al. 2026](https://arxiv.org/abs/2603.20961), [Bedert–Kravitz](https://arxiv.org/abs/2409.07403), [Pham–Sauermann](https://arxiv.org/abs/2602.15797), and the earlier [minimum 2d+1 theorem](https://github.com/jotorcos/erdos-results/tree/dae53399fa1594d7ba5f40cd7915104ff4c0a6e8/475/atom-criteria-2026-12-26). Targeted search has not established absolute priority. Josep Tormo Costa directs this AI-assisted research. Independent mathematical agents and ChatGPT independently derived/replayed bounds; no external verdict claimed.
