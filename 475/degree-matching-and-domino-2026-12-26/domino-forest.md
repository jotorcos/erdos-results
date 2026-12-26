# Antipodal domino forests for even-cardinality Graham orders
**Josep Tormo Costa (MathMining; AI-assisted research), 26 December 2026, v1.0**

Let A be n=2h≥6 distinct nonzero elements of an arbitrary abelian group, s=sum A. A short atom is an inclusion-minimal nonempty zero subset of size at most h; if s≠0 also include separately inclusion-minimal subsets of sum s of size at most h (target atoms). For s≠0 suppose s∉A, so there are no singleton target atoms. For s=0 omit the target family. Write P for the graph whose edges are all two-label atoms. The earlier [long-edge criterion](https://github.com/jotorcos/erdos-results/tree/d51c0c09f236faae06b7113d2612748f525b3f8d/475/degree-four-and-dense-2026-12-26) uses two disjoint long edges inside every half-size atom in the even case. We relax this via a perfect matching.

**Theorem.** Suppose a perfect matching M of A and a linear forest G containing M and P (a graph whose components are paths) satisfy:
1. Every short atom of size <h contains an edge of G.
2. For every complementary pair E,A\E of h-sets that are BOTH minimal short atoms, at least one of the two contains an M edge.

Then A has a cyclic simple ordering if s=0, or a strong ordering if s≠0. There is no bound on atom degree, no linearity, and no restriction on the group's torsion.

**Proof.** Each path component of G is covered by M, so has an even number of vertices. Its edges alternate M,non-M, ending in M. Concatenate oriented components into a Hamilton path and map the ith label (i=0,…,2h−1) to the circular position floor(i/2)+(i mod 2)h. Each M edge is antipodal, of circular distance h. Every G edge has circular distance at least h−1. A consecutive arc of fewer than h labels contains no G edge. An arc of h labels contains no M edge and at most one G edge (the only possible edge joins its extreme labels at separation h−1).

Any nonempty zero subset partitions into minimal zero atoms. Any target subset has a minimal target atom within it, and its remaining labels if any sum to zero and partition into zero atoms. Thus a bad arc of length <h contains an atom of length <h and hence a G edge, impossible. A bad arc of length h that is not minimal contains ≥2 disjoint smaller atoms, hence ≥2 distinct G edges, also impossible. The complementary h-arc has sum zero if total zero, and opposite type (zero↔target) if total nonzero. It cannot be nonminimal for the same reason. If both halves are minimal, assumption 2 puts an antipodal M edge in a half, impossible. Any proper longer zero arc has a shorter complement which is zero or target. The order produced by reading around the circle therefore has no proper zero interval. For nonzero total the whole interval is not zero, so the empty partial sum and all other partial sums are distinct; for total zero the only repetition including the empty sum is the final zero. □

## 1. How to construct a suitable forest

Start with M∪P a linear forest. For any short <h atom not already hit, one may add an edge joining two available endpoints of different components. A sufficient local condition is that the atom has ≥3 labels not incident to an existing connector (an edge outside M). They each have degree one; any three such endpoints cannot all lie in the same path. This preserves a linear forest and yields the theorem when done for every required atom. Half atoms do not require two edges; only the complementary pair condition on M is needed.

If P itself is a linear forest, a compatible M always exists without the supplementary atom conditions: match alternating consecutive vertices from one end of each component, leaving a single endpoint in each odd-size component (isolated vertices included). The unmatched count u is even as n is even. Match these endpoints across distinct components. Each previous component has ≤1 unmatched endpoint, so these edges merely join pairs of components, preserving a forest. In a prime field the graph of zero-pairs and target-pairs is automatically a forest when s≠0: each of the two edge types is a matching, and an alternating cycle would repeatedly translate by s (composition of x↦−x and x↦s−x), taking p such steps in F_p, more distinct vertices than A⊆F_p\{0}. For s=0 P is only a matching. This observation does not assert the remaining atom conditions automatically.

## 2. Automatic matching via exact probabilities

For an even N and a fixed k-set E in N labels, let q(N,k) be the probability that a uniformly random perfect matching has no internal edge in E. For 0≤k≤N/2,

    q(N,k) = product_{i=0}^{k−1} (N−k−i)/(N−2i−1)
           = (N−k)!/(N−2k)! · (N−2k−1)!!/(N−1)!!,

with empty products and (−1)!! equal 1; q(N,k)=0 if k>N/2. To derive the product, expose matches for the k specified vertices one at a time; when all earlier partners were outside E, there are N−k−i eligible partners out of N−2i−1. The function decreases with k up to N/2 (successive ratio (N−2k)/(N−k)); also q(N,k)≤exp(−k(k−1)/(2(N−1))) since each ratio is ≤1 and the equivalent successive ratio is 1−k/(N−k) for k≥1. For a balanced cut, q(2h,h)=2^h/binom(2h,h); failure to hit either half is exactly the event all matched edges cross the cut.

If P is empty (no forced pair), use a uniform M and G=M. If every short <h atom has size≥g≥3, their number is m, and there are b unordered complementary pairs of minimal half atoms, it suffices that

    m q(n,g) + b q(n,h) < 1

(by a union bound, with m=0 interpreted as zero). In particular for half-only atoms, if δ bounds the combined short-atom degree, then b≤δ by incidence counting (each complementary pair contributes n incidences), and δ·2^h/binom(2h,h)<1 suffices. For all atom sizes≥g one can bound m≤nδ/g. This is a genuine infinite family criterion, and not a cardinality-only assertion.

More generally if P is a linear forest, fix the alternating partial matching M0 described in Section 1, leaving the endpoint set U of even size u. Complete it with a uniform matching on U. For a short <h atom E not already hit by M0∪P, its residual probability of not being hit is q(u,|E∩U|). For a minimal complementary half-pair not hit by M0, every M0 edge crosses the cut, so each half has exactly u/2 unmatched labels and failure probability q(u,u/2). Therefore summing these respective probabilities and obtaining <1 suffices for M and G=M∪P. If u=0, no random completion is needed; test deterministic conditions. This bound allows arbitrary degrees and both zero and nonzero totals.

## 3. Reproducible examples

The checker enumerates all short atoms modulo 59 and verifies M, G, both structural conditions, the exact circular separation and all partial sums. Two examples:
- A=(10,24,8,9,52,51,55,22,39,25), total zero, with 13 short zero atoms and 1 forced pair. M=((25,52),(9,51),(39,10),(55,8),(22,24)), extra connectors ((10,24),(55,39)). Order (9,8,39,24,52,51,55,10,22,25).
- A=(2,58,1,4,7,39,31,32,10,37), total 44; 7 short zero and 14 short target atoms, 2 forced pairs. M=((7,4),(37,58),(39,32),(2,1),(10,31)), extra connectors ((4,39),(2,10)). Order (31,2,58,7,39,10,1,37,4,32).
In each case the older sufficient peeling rule cannot remove any of the nonpair atoms (12 and 19 respectively); these examples demonstrate strict applicability relative to that peeling rule, though the cardinalities themselves may be covered by prior theorems. Two more exact examples modulo 509 have six short atoms all of half-size, combined degree3. The random matching corollary passes (3·32/252<1) and explicit orders are checked.

An infinite strict family relative to the old peeling rule is the coordinate half-cube family (from earlier Phase98): for d≥3, n=2^d, use elements indexed by u∈{0,1}^d in the integer vector group with coordinates x∈{0,1}^d, v_u(x)=n·1_{u=x}−2 sum_j 1_{u_j=x_j}+d−1. They are distinct nonzero by their distinguished diagonal coordinate. The binary indicator of a zero subset must be additive in its coordinates (rearrange the displayed equation), and an additive binary function varies along at most one coordinate: variation in two independent coordinates produces at least three distinct sums. Conversely a coordinate half, the full cube and the empty set all sum to zero by substitution. Thus the atoms are exactly the coordinate halves, each label in d≥3 atoms, all of size h. The older peeling rule is stuck at every atom. An explicit M pairs along coordinate 1 for vertices with coordinate 3 equal to 0, and along coordinate 2 for vertices with coordinate 3 equal to 1. Every half-cube contains an M edge, hence the theorem applies. Direct integer vector prefix tests for d3..8 pass. These families may also meet other existing criteria; we claim the construction, not priority for their sequenceability.

Exact perfect matching counts for N even≤12, all k (48 rows), agree with the probability formula. The checks are diagnostics; the theorem is analytic.

## 4. Scope and attribution
Related work: [Graham problem](https://www.erdosproblems.com/475), [Costa et al. 2022](https://arxiv.org/abs/2203.16658), [Costa et al. 2026](https://arxiv.org/abs/2603.20961), [Pham–Sauermann](https://arxiv.org/abs/2602.15797), [Kuang–Wang](https://arxiv.org/abs/2610.34424), and earlier MathMining forest criterion linked above. We do not claim new unconditional asymptotics, small-cardinality existence, or absolute priority. Josep Tormo Costa directs and authorizes MathMining research; developed and internally audited with ChatGPT and independent AI mathematical agents. No external referee verdict claimed.
