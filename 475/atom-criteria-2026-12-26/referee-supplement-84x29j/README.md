# Referee supplement for the structural atom criteria (84X29J)
**Josep Tormo Costa (MathMining; AI-assisted research), 26 December 2026.**

The [submitted manuscript](https://github.com/jotorcos/erdos-results/blob/dae53399fa1594d7ba5f40cd7915104ff4c0a6e8/475/atom-criteria-2026-12-26/proof.md) proves three sufficient structural conditions, not unrestricted Erdős #475. The [26 December review](https://erdosproblemaday.com/submission/84x29j) reports PARTIAL: no error found in the parts checked, but the case analysis in §4 and counts in §6 were not fully independently re-derived. This supplement supplies worked examples, an independent re-derivation of the probability bounds, and exact small combinatorial checks. It does not replace the submitted manuscript, whose commit is immutable.

## A. Worked examples and §4 collision cases

Here an atom is a minimal nonempty zero-sum subset. A native block is a member of the chosen zero-atom partition. For ordered native zero blocks X,Y, denote first/last labels by f_X,e_X. Swap the last label of X with the first of Y at each successive boundary. The internal old proper prefixes are unchanged; the bridge is β_XY=f_Y−e_X. The computations below use the additive group of integers; thus doubling is injective. The attached `check-collisions.js` enumerates all nonempty subsets, checks the complete atom list and linearity, applies the actual boundary swaps, and directly checks the prefix lists.

### A1. Foreign prefix collision, pure pair

Native blocks (1,−1), (2,−2), (3,−3). Besides the three pairs, the atoms are {1,2,−3} and its negative, hence the family is linear. The internal bridges are 3 and 5, and the first label of the third pair is 3.

Swapped sequence: (1,2,−1,3,−2,−3). Prefixes: (1,3,2,5,3,0). The duplicate 3 exactly corresponds to the foreign triple.

Rechoose first labels f=(1,−2,−3). On edge 1–2, the relative sign differs from the signed triple; on edge 2–3 it also differs. Swapped prefixes are (1,−1,−2,−5,−3,0), all distinct.

### A2. Adjacent bridges, nonpair blocks

Native triples X=(10,−11,1), Y=(1000,100,−1100), Z=(−101,−1010,1111). The atom family consists of these rows and the three columns {1,100,−101}, {10,1000,−1010}, {−11,−1100,1111}. Every pair of distinct atoms intersects in at most one label. Here e_X=1, f_Y=1000, e_Y=−1100, f_Z=−101; both bridges equal 999. The crossing triple is {e_X,100,f_Z}={1,100,−101}.

Swapped prefixes: (10,−1,999,1000,1100,999,−101,−1111,0).

Reorder Y to (1000,−1100,100); swapped prefixes become (10,−1,999,1000,−100,−201,−101,−1111,0), all distinct. If a middle block were an inverse pair instead, its two endpoints sum to zero and bridge equality would imply e_X=−f_Z, an inverse pair in distinct native blocks, excluded by the choice of partition.

### A3. Disjoint bridges, pure pairs

Native pairs (1,−1), (100,−100), (40,−40), (61,−61). The only other atoms are {1,100,−40,−61} and its negative. They are linear with the native pairs. The bridges are (101,140,101); the first and last bridge collide. Swapped prefixes: (1,101,100,140,40,101,61,0). The quartet imposes a binary clause on the two disjoint path edges: at least one relative sign must differ from its required sign. Flip the last pair orientation, giving f=(1,100,40,−61) and prefixes (1,101,100,140,40,−21,−61,0), all distinct.

### A4. Why the nonpair disjoint-bridge pattern has no realized example in §4

The manuscript counts a potential collision involving two heavy triples and two singleton pieces, overestimating the bad events. In fact this case is impossible under *injective doubling* and linearity. Below is a short argument; the original upper bound is still valid, and Theorem 3 in arbitrary abelian groups does not need this extra observation.

Recall why the mix of sizes is ruled out. Any crossing triple meeting a native pair has complement zero within the three native blocks. That complement has a singleton from the pair; every crossing constituent must meet all three blocks, so just one constituent, which meets each block once. Thus all three native blocks are pairs. A crossing quartet meeting at least two native pairs has zero complement in the four blocks. With exactly two pairs a constituent triple meeting them would have to be all pairs, impossible, and any quartet needs both pair singleton pieces, leaving room for only one atom. With three pairs a pure pair triple in the complement would leave a proper nonempty zero subset of the fourth block, impossible. Therefore the complement is a single crossing atom, forcing all native blocks to be pairs. These facts exclude mixed foreign, adjacent and disjoint collisions: the foreign case forces a singleton predecessor and a three-block atom; a middle pair in adjacent case is impossible (A2); disjoint heavy blocks of sizes 2 and 3 would yield a five-label zero subset with either one atom meeting a block twice or two atoms of total size at least six. Two heavy pairs require an all-pair quartet, as in A3. Two heavy triples require two crossing triples, each using one label from both heavy blocks and one distinct singleton piece; those singleton blocks are nonpairs.

To analyze this last pattern, write the four native blocks in bridge order as X,Y,Z,W with X=(a,b,−a−b) and W=(−c−d,c,d). The two crossing triples dictated by the collision are E={a,c,−a−c} and F={b,d,−b−d}; relabel the two heavy blocks if necessary. Thus f_Y=−a−c, e_Z=−b−d. The complement of E∪F within the union of the four native blocks sums to zero. The remaining labels from X,W are singletons; every constituent atom must use one, because two proper blocks Y,Z alone cannot contain an atom. Since each of Y,Z has at least two remaining labels, linearity forces exactly two constituents, each a triple, and both Y,Z must also be triples. There is a labeling with

- Y=(−a−c,y,a+c−y);
- Z=(a+b−y,d−a+y,−b−d);
- crossing triples G={−a−b,y,a+b−y} and H={−c−d,a+c−y,d−a+y}.

(The internal order notation of Y,Z here specifies their boundary labels; no other choice is needed.)

Now the following two six-label subsets have zero sums by addition:

S1={a,b,−a−c,a+c−y,−b−d,d−a+y} (two labels in each of X,Y,Z);

S2={a,−a−b,a+b−y,d−a+y,−c−d,c} (two labels in each of X,Z,W).

By linearity and the native atoms, each must decompose into two transversal triples. In S1, a cannot be in a triple with −a−c (already in E), and b cannot be with −b−d (already in F); hence the first forced triple is {a,a+c−y,−b−d}. In S2, a cannot share c (E), −a−b cannot share a+b−y (G), and d−a+y cannot share −c−d (H); the forced triple containing a is {a,a+b−y,−c−d}. Their zero sums give
`y=2a+c−b−d` and `y=2a+b−c−d`.
Subtracting gives 2(b−c)=0, impossible since doubling is injective and b,c are distinct labels. QED.

The attached checker separately enumerates the two possible-transversal partition problems in these formal six-label patterns, using the forbidden overlaps with E,F,G,H, and obtains exactly the forced partitions. This is supplementary reasoning, not an assumption that a nonpair disjoint collision is realizable. The previously submitted probability bound 7/9 remains a conservative bound.

### A5. Small pair paths, Hall clauses and 3-torsion

For pure pair atoms, an inverse-class support overlap of exactly one is impossible: align the sign of that class by negating one atom if needed, subtract their sums and remove the common label. The remaining two pieces are disjoint, contain no opposing pair, and every constituent atom meets each piece in at most one label by linearity. Such a constituent could only be a pair, contradiction. An overlap of three or more classes between distinct atoms modulo negation is also impossible: one choice of global sign aligns at least two labels. Triple supports thus meet in zero or two classes. If overlapping triples are ABC and ABD, a new support meeting their union and introducing a new class must meet both in at least two classes when it intersects them; the only possible two old classes are AB. Both relative signs of AB are already occupied by the two original triples. Hence triple components have at most four classes, and a component is an isolated class, one triple, or a four-class component with 2–4 triples.

A path edge for two classes has a binary relative-sign variable. For each of its two values at most one signed crossing atom using that pair and value exists modulo negation; otherwise two atoms align and share two labels. This yields at most two clause incidences per variable, since a quartet fixes the other edge, and we count a clause once for that atom/edge-pair. If a family of q clauses has at most one unary clause, it uses at least 2q−1 incidences, hence at least ceil((2q−1)/2)=q variables. Ordinary Hall assigns distinct variables to clauses. Assign each its required satisfying value; since each clause needs just one satisfying literal, all clauses hold simultaneously. Relative signs on a path realize freely from the first sign. If no binary clauses exist, one unary per edge is also sufficient.

For overlapping triple supports ABC, ABD their class pair AB has both relative signs saturated. As an explicit two-triangle case in the integers use representatives A=1,B=100,C=101,D=99. The atom census is the four pairs plus the signed triangles on ABC and ABD. Path C,A,D,B with f=(101,1,99,−100) has prefixes (101,102,1,100,99,−1,−100,0). No opposite relative-sign unary conflict occurs. In general the exceptional paths listed in §4.2 (C,A,D,B; C,A,E,B,D; C,A,E,B,F,D) avoid AB. In the first two any two disjoint path edges' union contains one of ABC, ABD, so no binary quartet can occur (it would share three inverse classes with a triple; one negation aligns two labels). Each edge has at most one unary. In the third only CA is a unary edge, so Hall applies. For k≤2 there is no collision; k=3 can only have a single triple support, at most one unary per edge, no binaries. For k=4 with one triple and a singleton put the singleton between two triple classes so at most one unary occurs; a quartet would share three classes with that triple. For larger paths interleave triple components of size ≤4 so that no two consecutive classes belong to one component. The ordinary multiset ordering condition is max component size ≤ceil(k/2): arrange component labels in decreasing multiplicity into odd positions then even positions. This holds automatically for k≥7.

With overlapping supports ABC, ABD choose c=−a−b and d=a−b after sign normalization (the two relative signs on AB differ). For a third support ACD orient c positively. If d is positive then c+d=−2b implies a=±2b, duplicating an inverse class; if d is negative then c−d=−2a implies a=0 or 3a=0. Thus 3a=0. Likewise BCD forces 3b=0. Exactly three triangles allow relabeling to make 3a=0,3b≠0; four give both 3a=3b=0, and distinct inverse classes make a,b independent over F3.

For precisely three triangle supports use G=Z/3 × Z and a=(1,0), b=(0,1), c=−a−b=(2,−1), d=a−b=(1,−1). Here the exhaustive atom census gives four pairs and the six signed triples on ABC, ABD, ACD; linearity holds. For f=(−a,−b,a+b,b−a), the retained first labels are (2,0),(0,−1),(1,1),(2,1) and the bridges (2,−1),(1,0),(0,2). All seven values are distinct. The second choice f' stated in the paper also works for this example. In the general three-triangle argument, 3a=0 but 3b≠0; the first two bridges in either listed choice are negatives of distinct retained first labels. For 2b to equal one of the retained first labels requires b=0, b=±a, or 3b=0 (2b=±a would give 6b=0 and injective doubling). The only disjoint bridge collisions would require 3b=−a and 3b=a respectively in the two choices, which cannot both hold. Thus at least one works. For k=5, A,E,B,C,D has the specified BC,CD unary edges and at most one possible binary on EB,CD; CD is saturated on one relative sign, so EB satisfies it. For k=6 A,E,B,F,C,D has only the unary on CD.

For four triangles use G=F3², a=(1,0), b=(0,1). The eight-label order (a,b,a+b,a−b,−a,−b,−a−b,−a+b) has prefixes a,a+b,−a−b,b,b−a,−a,a−b,0, all distinct. This is a separated component: a signed atom touching two classes already meets a saturated pair in two labels, hence is the known triple or native pair; an atom touching just one class can be subtracted from an aligned component triple, leaving two disjoint pieces with no inverse pair. Every resulting atom would have at most one label per piece (linearity), hence size≤2, contradiction. To glue separated cyclic zero orders, a boundary swap gives bridge = a proper prefix of one block plus the first label of another. Both local sums are nonzero. Its equality with any old prefix forces a zero union with a nonzero component-local sum, impossible since every atom is wholly within one component. The same separation excludes collisions of old proper prefixes. This supplies the component argument directly.

## B. Independent probability count for §6, including 161/162

All probabilities are for the uniform block order and independent internal label permutations in the manuscript. We count possible bad events, not assume their independence.

### B1. Adjacent bridges with d=1

For a fixed native middle triple B and a specified remaining middle label b, a crossing triple through b uses two outside labels in native blocks of sizes x,y≥3. Because intersections are at most one, no two of these triples use the same outside label. Conditional on the specified directed adjacency pattern, its endpoints are chosen with probability 1/(3xy). The two orientations of the three-block pattern each occur with probability 1/[k(k−1)], by treating a directed three-block chain as one superblock. Since 1/(xy)≤(1/x+1/y)/6, and the sum of those reciprocal weights over triples through b is ≤k−1 (each outside block's labels contribute ≤1 altogether), the total over all three middle choices is ≤1/(3k) for B. Summing over at most k middle triples gives ≤1/3.

If the final bridge into residual R is involved, the last two native blocks must be in the specified order. There are at most 3 k_3 r choices of middle label and residual singleton (k_3 native triples, r=|R|); their third labels are uniquely determined by the zero relation. For each event, block probability 1/[k(k−1)] and endpoint probability ≤1/(3·3·r)=1/(9r), since the middle triple has three positions, the other native block size≥3, and the residual first label is uniform. Summing gives ≤1/[3(k−1)].

### B2. d=1 disjoint bridges: the 3×3 grid

Fix the two heavy native triples B,C. A crossing triple is specified by one label of B and one of C; at most one possible triple per cell of the 3×3 grid (two given labels determine the third). A disjoint partner must lie in a different row and a different column. Each cell has four such partners; hence ≤9·4/2=18 unordered pairs. Some may fail other conditions; we deliberately overcount. For a regular pair there are at most four adjacency configurations, because one chooses which heavy block is outgoing and which singleton belongs to it; probability 4/[k(k−1)]. The four endpoints have probability ≤1/3⁴, since every native block contributing a singleton or heavy endpoint has size≥3. Therefore across C(k,2) heavy pairs of blocks, each with at most eighteen possibilities, the bound is 2·18/3⁴=4/9.

A final-disjoint configuration includes a residual singleton as the first label of R. There are at most two configurations, according to which heavy block is last and with the other direction forced; the probability is 2/[k(k−1)]. There are three specified native endpoints and one residual first label, so conditional probability ≤1/(3³r). Thus relative weight to a regular pair is 3/(2r). If r≥2 it is at most one, so ordinary and final-disjoint pairs together still give the bound 4/9.

For r=1, let q be the number of grid cells whose crossing triple contains the residual label. The cells form a matching (distinct row and column), so 0≤q≤3. All q choose 2 mutual cell pairs were counted in the upper bound of eighteen but cannot yield a collision (shared residual label). A marked cell has at most four high-disjoint partners, including q−1 other marked cells; hence at most 5−q unmarked partners. Every remaining pair with one marked cell has weight 3/2 rather than 1. The weighted total is at most
`18 − q(q−1)/2 + q(5−q)/2`.
The four exact values are:

| q | removed pairs | maximum extra half-weights | weighted upper bound |
|---:|---:|---:|---:|
|0|0|0|18|
|1|0|2|20|
|2|1|3|20|
|3|3|3|18|

Thus for r=1 or any r the disjoint probability bound is ≤2·20/3⁴=40/81. For k≥3 the full d=1 residual bound is
`1/3 + 1/[3(k−1)] + 40/81 ≤ 1/3+1/6+40/81 = 54/162+27/162+80/162 = 161/162 < 1`.
At k=2 the regular and final-disjoint events need respectively four or three native blocks, and an internal adjacent event needs three, so only final adjacency may remain, with bound 1/3. At k=0,1 no collision type remains. No group-torsion assumption enters this count, in accordance with Theorem 3.

The independent checker `check-residual.js` enumerates the complete grid's 18 disjoint pairs, all 34 ways of marking a matching of cells (1,9,18,6 for q=0,1,2,3) and counts weighted pairs exactly without relying on the displayed formula. `independent-grid.js` additionally enumerates every subgraph of the nine-cell grid and every possible marked matching within it, 5504 cases, verifying the same doubled maxima 36,40,40,36. The finite permutation checks for k=2,…,8 confirm each prescribed admissible order pattern has (k−2)! permutations. In general this follows directly by fusing the directed adjacency chain or the two directed edges; for final-disjoint fix the last native block then fuse the other directed edge. These are independent checks of the combinatorial constants, not finite-size extrapolation.

### B3. d≥2: orthogonal halves and residual weights

Let m=2d+1. A disjoint collision's zero set contains two singleton pieces and two heavy proper native complements, each of size ≥2d. Every constituent zero atom must contain a singleton: without one it would lie in two proper native blocks, at most d labels from each, fewer than m. Hence there are at most two crossing atoms. Each heavy block supplies ≥2d labels, at most d to each atom, forcing both heavy blocks size exactly m and precisely two atoms each with d labels from each heavy block plus one singleton.

Fix the unordered pair of heavy blocks. Each collision specifies one omitted label in each; ≤m² omission groups. Within a group a pair partitions the same 4d high labels into two halves of size 2d. Distinct pairs cannot share an atom: its two potential partners have the same 2d high labels, exceeding the d-intersection bound. For two distinct pairs, let their halves be U,U^c and V,V^c. Their four intersections have size ≤d (different atoms), and each half's size is 2d, so all four intersections equal d. Encode each pair by an arbitrary orientation of a ±1 vector on 4d labels, one sign on each half. The dot product of two such vectors is d+d−d−d=0. The sign sum on the 2d high labels from each heavy block is zero, giving two independent linear constraints; dimension 4d−2. There are at most 4d−2 nonzero pairwise orthogonal vectors per group.

Regular disjoint pairs have at most four prescribed configurations, each with adjacency probability 1/[k(k−1)], and endpoints probability ≤1/m⁴. Summing gives
`C(k,2) · m² · (4d−2) · 4/[k(k−1)m⁴] = (8d−4)/m²`.
For a final-disjoint event the two possible configurations have endpoint probability ≤1/(m³ r), so the relative weight is m/(2r). In one omission group, at most r pairs may contain a residual singleton: if two distinct pairs used the same residual label, their residual-containing atoms would share exactly d high labels and that singleton, contradiction. The weighted number per group is at most
`4d−2+r max(0,m/(2r)−1) ≤ 4d−3+m/2`,
since r≥1,m≥5. Thus the sum is ≤2(4d−3+m/2)/m²=(10d−5)/m². Both inequalities are strict below one because m²−(8d−4)=4d²−4d+5>0 and m²−(10d−5)=4d²−6d+6>0 for d≥2.

## C. Reproduction and status

Run Node.js 18+:
- `node check-collisions.js` (complete atom census, actual prefix examples and symbolic partition check)
- `node check-residual.js` (exact grid and permutations)
- `node independent-grid.js` (independent enumeration of all allowed subgrids and marked matchings).

The analytic argument gives the unbounded guarantees. These additional exact checks are small and independently implemented. The original source and its regression checker are unchanged. The newly noted impossibility of a nonpair disjoint collision under injective doubling only tightens a previous upper estimate; no claim in the submitted theorem needs correction. No new external verdict or priority claim is made. Josep Tormo Costa directed and authorized this AI-assisted work; independent agents and ChatGPT checked the examples, new observation and counts.
