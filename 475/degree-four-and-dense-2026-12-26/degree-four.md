# Degree-four and opposite-free bounded-degree zero-sum sequenceability
**Josep Tormo Costa (MathMining; AI-assisted research), 26 December 2026, v1.0**

An atom of a finite set A of distinct nonzero elements of an abelian group is an inclusion-minimal nonempty zero-sum subset. Write Δ for maximum atom degree. All sets in this note have total zero.

**Theorem A.** If Δ≤4 and n=|A|≥20, A admits a cyclic order with distinct nonempty partial sums, in any abelian group. No linearity, size of atom, or matching-number hypothesis is imposed. The proof uses exact integer arithmetic over finite cardinality ranges and an analytic tail. Smaller cases are not claimed here.

**Theorem B.** If A is purely symmetric, a union of k distinct-label inverse pairs, then k≥2Δ−1 guarantees such an order. The group may contain torsion, but the paired labels must be distinct from their own negatives. In particular for Δ≤4, k≥7 suffices. This improves the earlier 4(Δ−1)+1 threshold.

**Theorem C.** If there is no distinct-label inverse pair and Δ≤d, the following explicit thresholds suffice in any abelian group:
    
| d | n at least |
|---:|---:|
|4|20|
|5|26|
|6|37|
|7|49|
|8|67|
|9|103|
|10|175|
|11|421|
|12|131072|

These are sufficient thresholds, not optimality claims. In particular we do not claim a new unconditional asymptotic sequenceability result, or solve unrestricted #475.

## 1. Signed-edge improvement for symmetric sets (Theorem B)

The case k=1 is immediate. Otherwise choose one sign f_i of each inverse class in a class order, and use the standard adjacent-pair swap order. Its nonempty partial sums are all singleton values f_i, internal bridges f_i+f_{i+1}, and the final zero. The only possible collisions are a bridge with a foreign singleton (a signed pure triangle atom), or two nonadjacent bridges (a signed pure quartet atom). In either case the zero set on three or four distinct classes is an atom, since it has no inverse pair.

Each pure atom modulo simultaneous negation supplies relative signs on its class pairs. For each triangle impose its specified relative sign as a forbidden value on all three edges. For each quartet choose any three of its four classes and impose its specified relative sign on the three edges among them. Every partition of that quartet support into two disjoint edges contains at least one of these three edges. Class v belongs to at most Δ−1 antipodal nonpair atom instances, since the native pair consumes one incidence of each sign and each antipodal instance consumes one more. Thus the number of forbidden edge-sign incidences at v is at most 2(Δ−1). An edge is incompatible only if BOTH relative signs have been forbidden: each such edge consumes at least two incidences, so the incompatible graph has max degree≤Δ−1. Its complement has min degree≥k−Δ≥(k−1)/2 for k≥2Δ−1. Adding a universal dummy vertex gives a graph satisfying Dirac's Hamilton cycle condition; remove the dummy to get a Hamilton path. On each path edge avoid its single forbidden value, or choose either if none. These relative signs are independent along a path. Thus each collision is blocked by its designated edge, proving the claim.

The earlier [balanced quartet omission](https://github.com/jotorcos/erdos-results/tree/34b5117c2322b1fc1d8643cd1cc914a8174829fa/475/strong-and-nonlinear-2026-12-26) can be combined with this argument: if t_v,q_v count pure triangle/quartet antipodal instances at class v, assign omitted classes by Hall so v is omitted at least floor(q_v/4) times. The incompatible degree bound improves to D=max_v(t_v+q_v−floor(q_v/4)), hence k≥2D+1 suffices. A diagnostic symmetric star with center 1, classes b_i=100^i and 1+b_i (i=1,…,Δ−1) has precisely native pairs, triangle instances {1,b_i,−(1+b_i)}, and quartet instances {b_i,−(1+b_i),−b_j,1+b_j}, with their negatives. Indeed no other minimal signed zero subset survives: each b_i coefficient must cancel within its two classes, leaving contributions ±1, and minimality requires one such contribution opposite a signed center or two opposite contributions. Radix dominance excludes other relations. The checker exhausts atoms for Δ≤5 and directly constructs paths with valid prefixes across 1500 instances of Δ=3,…,12 with k≥2Δ−1, no failures. The proof is analytic regardless of controls.

## 2. Degree four (Theorem A): inverse-pair conditioned counting

We adapt the [degree-three argument](https://github.com/jotorcos/erdos-results/blob/c86b329d6384d3f976603f264575733d223e3b89/475/degree-three-and-mixed-pairs-2026-12-26/degree-three.md), whose combinatorial definitions and proofs are recalled as needed. Let p count distinct-label inverse pairs, R=n−2p. Their removal leaves a zero-total set without inverse pairs; R=0 or R≥3. R=0 is Theorem B. A proper zero arc has zero complement, so count only lengths l≤n/2, at half weight when l=n/2. Count circles avoiding every adjacent inverse pair, with probability q=C(n,p)/(n−1)! where
P(m,j)=∑_{i=0}^j(−2)^i binom(j,i)(m−i)! and
C(m,j)=∑_{i=0}^j(−2)^i binom(j,i)(m−1−i)! are inclusion-exclusion counts for paths and circular orders, respectively.

For an arc S of size l containing a full pairs and T pair classes once, its complement contains c=p−a−T full pairs. Conditional on contiguity, internal and external linear orders are independent uniform. To count configurations avoiding adjacent pairs, including the two seams, the exact product count is
`V=P(l,a)P(n−l,c)−2T P(l−1,a)P(n−l−1,c)+T(T−1)P(l−2,a)P(n−l−2,c)`.
Include the second term only when T≥1, the third only when T≥2. Each seam may be occupied by one of T crossing pairs; if both are occupied they must be different pairs, giving T(T−1), and the fixed endpoints are not members of the full internal/external pairs. The factorial formula is valid in these ranges (a nonpair arc containing T crossing labels has l≥2a+T, and likewise outside). Cancel factors against contiguity n/binom(n,l), as in the earlier proof, to compare the sum of weights w_l V with 2C(n,p), where w_l=1 for 2l=n and 2 otherwise.

Remove all complete pairs from S, then partition its remaining zero labels into disjoint nonpair atoms using at most one label from any inverse class. For each native paired label at most 3 nonpair incidences remain, each residual label at most 4.

For n=20,…,27 use the recursive two-resource knapsack described precisely in §2.2 of the linked degree-three paper, now with paired-class capacity 6x and residual-label capacity 4y (3y if one native residual incidence reserved). At a state x,y, count possible atom types (t,u) by the same two independent deletion bounds: for t>0, at most floor(binom(x,t−1)2^(t−1)binom(y,u)/t); for u>0, at most floor(binom(x,t)2^t binom(y,u−1)/u). Pure pair atoms are antipodal, hence group in doubles. The recurrence permits only t+u≥3, discards impossible full residual types t>0,u=R and t=1,u=R−1, and uses the stated reserved native-atom rules for R=3,…,5 (one atom), and R=6 (partition 6 or 3+3). For a state after b ordered choices, let L=p−x+R−y and add any a full pairs from the x surviving classes. Here T=p−x,c=x−a,l=L+2a. The end weight now sums binom(x,a) w_l V with *exact seam conditioning*. Divide ordered-choice counts by b!, since every family has b! orders. Standard bounded knapsack maximizes total over all feasible atom counts, an overcount. The alterations to the earlier recurrence are the incidence capacities, seam formula and finite range (including both R6 partitions throughout); the script includes the complete recurrence. For all 92 feasible nonsymmetric rows including both R=6 partitions, strict inequality verified: worst ratio floor ppm 971947 (n=20,p=7, partition [3,3]).

For n=28,…,56 a simpler bound suffices. Select a full pairs; remaining nonpair capacity ≤4n−2p−6a. Each chosen nonpair atom deletes at least twelve incidence units, because it removes each residual label of capacity 4 or both signs of each pair class capacity 6. Thus number of unordered choices of b disjoint nonpair atoms is at most floor(prod_{j=0}^{b−1} max(0,M_a−4j)/b!), M_a=floor((4n−2p−6a)/3). Use the same maximization of w_l P(l,a)P(n−l,max(0,p+a−l)) as in earlier §2.1 (discard the seam constraints, which gives an upper bound). All 587 feasible nonsymmetric rows pass, worst floor ppm 910447 (n=28,p=12).

For n=57,…,479 ignore conditioning within other zero arcs. The lone nonpair-atom mass is ≤8n/[(n−1)(n−2)]. For unions of a pair atoms and b other atoms with a+b≥2 use n binom(p,a) binom(M,b)/binom(n,2a+3b), where M=floor((4n−2p)/3). Sum only 2a+3b≤n/2. This weighted mass is monotone in p: increasing p by one adds a size-two item and either removes no size-three item or replaces one size-three item by size two. Every old subset of items with total minimum length ≤n/2 injects into a new one of no greater minimum length, and its weight does not decrease. Thus p=floor(n/2) suffices. Use q0 as in earlier §4, the three-term Bonferroni lower bound for inverse-pair avoidance; q0 is minimized at p=floor(n/2) and is >1/4 there (formulas and monotonicity in cited proof). Exact arithmetic with upper rounding to 10^-9 certifies all 423 n rows, worst B/q0 floor ppm941525 at n58.

For n=480,…,2047 use all-atom count p+M≤floor(3n/2). Single nonpair mass as before, and for unions of j≥2 atoms use f_j=n binom(floor(3n/2),j)/binom(n,2j), j≤floor(n/4). Exact upper-rounding checks give max bound 0.238651189 at n480 across 1568 n, strictly below 1/4≤q0. This proves these ranges.

For n≥2048, the ratio f_{j+1}/f_j increases, by the formula in earlier degree-three §4 with m'=floor(3n/2). For j≤n/16 it is bounded by 3n(n/8+1)/[(7n/8)(7n/8−1)]<1/2. Direct f2≤28/n and single mass≤9/n. Sum early side ≤56/n. Log convexity bounds every late term by the sum of its endpoints, the first ≤(28/n)2^{−(floor(n/16)−2)}. The last is ≤2n(n+1)(63/64)^n: use central binomial lower bound binom(n,2floor(n/4))≥2^n/[2(n+1)] and generating function at x=1/5, so exponential base ((6/5)^{3/2}5^{1/4}/2)^4=46656/50000<(63/64)^4. Thus total mass is at most
`65/n+7·2^{−(floor(n/16)−2)}+n²(n+1)/2·(63/64)^n`.
It is <1/4 at n=2048 (exact endpoint check floor ppm31780), decreases thereafter, and is <q0. Hence some circle avoids all proper zero arcs. This proves Theorem A.

## 3. Opposite-free degree bound (Theorem C)

No distinct inverse pairs implies each atom has size≥3. There are at most m=floor(dn/3) atoms. Any short proper zero arc of length l≤n/2 decomposes into j≥1 disjoint atoms, with l≥3j. Union-bounding contributes at most n binom(m,j)/binom(n,3j), since binomial coefficients increase in this range. Sum these f_j over j≤floor(n/6); if the sum is <1, some circle has no proper zero arc. Exact integer arithmetic bounds the sum, using individual upward rounding at 10^-9; a separate implementation encloses at 10^-12 and verifies the same thresholds. For n below 2048 and d=4,…,11 the last failures of the bound are n=19,25,36,48,66,102,174,420 respectively. This is a failure of a sufficient estimate, not a counterexample.

For the analytic tail, f_{j+1}/f_j is
`3(m−j)(3j+1)(3j+2)/[(n−3j)(n−3j−1)(n−3j−2)]`.
It increases for j in its range: the denominator decreases, and the factor (m−j−1)/(m−j)≥(j+1)/(j+2) when m≥2j+2, while (3j+4)(3j+5)/[(3j+1)(3j+2)]>(j+2)/(j+1). For n≥2048 and j≤n/32, use m≤4n to bound this ratio <1/2 (3j+2≤n/10, n−3j−2≥9n/10); also f1≤24n/[(n−1)(n−2)]≤25/n. Sum the early terms ≤50/n. By log convexity bound the remaining at most n/6 terms by the sum of first and last endpoints. First ≤(25/n)2^{−(floor(n/32)−1)}. For last j=floor(n/6), use binom(n,3j)≥2^n/[8(n+1)] (within two indices of central coefficient), and binom(m,j)≤(1+x)^m x^(−j) at x=1/(2d−1). The resulting exponential base has sixth power (2d)^(2d)/[64(2d−1)^(2d−1)]. Bound it by c=.986 for d≤11 (use d=11 in m bound), or c=.9997 for d=12; both inequalities check with exact integer powers. Thus total ≤
`50/n+(25/6)·2^{−(floor(n/32)−1)}+(4/3)n²(n+1)c^n`.
For d≤11 evaluate at 2048, using (.986)^256<1/32, gives exact upper bound <.035; for d12 evaluate at 131072, (.9997)^4096<3/10, gives <.057. All terms decrease thereafter, the last because c(n+1)(n+2)/n²<1 at the endpoints. This proves the theorem.

The diagnostic hypercube family in a free abelian group uses coordinates indexed by vertices x∈{0,1}^d, with label v_u=n e_u−2∑_j 1_{u_j=x_j}+d−1 (n=2^d, constants interpreted coordinatewise). Its zero subsets are exactly binary indicators that are additive in the d coordinates, by substituting the displayed relation. Such a binary function varies along at most one coordinate (two independently nonconstant terms would yield at least three values). The atoms are precisely coordinate half-cubes, no inverse pairs, degree d and nonlinear. Radix encoding preserves all relevant integer sums; 700 directly checked random orders of d4..10 include 699 cyclic witnesses (one failed heuristic trial is not a counterexample).

## 4. Reproduction, relative claims and disclosure
The two exact scripts for Theorem A and the two exact scripts for Theorem C, along with two diagnostic scripts and logs, are included. Run with Node.js 18+, no dependencies. The finite arithmetic covers all n,p in specified ranges, not random group-element trials. Prior work includes [Costa et al. 2022](https://arxiv.org/abs/2203.16658v2), [Costa et al. 2026](https://arxiv.org/abs/2603.20961), [Pham–Sauermann](https://arxiv.org/abs/2602.15797), [Kuang–Wang](https://arxiv.org/abs/2610.34424), and [Kuang–Wang finite groups](https://arxiv.org/abs/2612.02209). Existence for sufficiently large sizes/primes is already known; the contributions here are explicit finite structural thresholds and constructions, with no absolute priority claim. Josep Tormo Costa directs and authorizes this AI-assisted research. Independent agents and ChatGPT independently derived and audited bounds, code and exact controls. No external verdict or unrestricted #475 solution is claimed.
