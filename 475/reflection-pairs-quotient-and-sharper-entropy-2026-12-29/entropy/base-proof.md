# Stronger mixed exceptional budgets by mass-weighted recurrence
Josep Tormo Costa, MathMining, AI-assisted; 29 Dec 2026.

**Theorem.** Let B be a zero-total indexed multiset of nonzero labels in an arbitrary abelian group, size N. Ignore minimal nonempty zero subsets (atoms) longer than N/2. Of others, designate disjoint exceptional types i=2,8,12,16, with actual size at least i, and counts at most c_i N. Select arbitrary marked labels W. All ordinary (nonexceptional/nonignored) atoms must retain at least three unmarked labels; partition unmarked labels into L and H, requiring each ordinary atom retaining fewer than k unmarked labels to retain only L labels. Mean ordinary incidence degrees at L,H are at most d,D respectively; |L|/|L∪H|≤θ (if U empty, no ordinary atoms; take projected contribution zero). If one row holds, there exists a cyclic labelled order with no proper nonempty zero interval.

| k | d | D | θ | N≥ | c2 | c8 | c12 | c16 |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|4|10|60|1/5|6200|.01|2.5|80|4000|
|4|8|55|1/2|2900|.006|1.5|48|2400|
|5|10|230|1/2|10900|.002|.5|16|800|
|6|12|950|1/5|7900|.01|2.5|80|4000|

Both the N threshold and exceptional-count budgets improve Phase132's simultaneous caps (.001,.25,8,400), in every row. The same all-total transfer by appending and marking −t applies if the actual augmented indexed multiset satisfies the hypotheses. No arbitrary #475 resolution is claimed.

## Projected entropy
As in Phase131, count only zero subsets of size ≤N/2 via their canonical disjoint atom partitions, each of actual size ≤N/2. Ignore marked-label energy for ordinary atoms and separate exceptional family choices to upper-bound their contribution by ∏(1+z^i)^(c_i N), z∈(0,1]. Weighted Shearer at unmarked vertices (weight 1/3 on L, 1/k on H) covers every ordinary atom, and local Gibbs maximization gives ∏(1+degree(v) z^{k_v})^{1/k_v}. Jensen gives normalized log generating function bound
 θ' log(1+d z³)/3 + (1−θ') log(1+D z^k)/k + ∑c_i log(1+z^i),
where θ'=|L|/|U|∈[0,θ]; replacing |U| by N is conservative, all terms positive. This is Phase132's bound with larger caps; rather than dominate by (1+z²)^(N/200), now certify each exact grid point directly.

For middle interval length aN, a∈[1/m,1/2], the negative binomial entropy bound and coefficient evaluation at z give exponent
 E(a,θ',z)=θ' log(1+d z³)/3 + (1−θ') log(1+D z^k)/k + ∑c_i log(1+z^i) − a log z + a log a+(1−a)log(1−a).
For fixed z this is convex in a and affine in θ', so checking grid cell endpoints and θ'=0,θ suffices. Use same exact rational z grid as Phase131 (specified in each checker), m=16,16,32,64 by row and R=.995,.990,.997,.996. Independent directed computations certify E<log R at 28,28,60,124 endpoints. Primary uses log x=2∑_{i≥0}((x−1)/(x+1))^{2i+1}/(2i+1) after reducing to [1,2), 60 terms and geometric tail. Secondary uses log x=∑_{i≥1}(1−1/x)^i/i, 100 terms on [1,2), directed rounded separate terms and upper tail. Both implement log 2 similarly and restore integral powers of 2. All intervals rational integer bounds, no floating-point comparison affects certification. Then as before middle union failure ≤N²(N+1)R^N<.01 at the displayed N, decreasing thereafter (R(N+1)^3<N³).

## Short interval: improved general recurrence
For r ordinary and s_i exceptional atoms in a canonical partition, put ℓ=3r+∑i s_i, where the sum is over i=2,8,12,16 and the summand means i times s_i. Set ρ=1−1/m, and E_i the actual count of type i. If ℓ≤N/m, the short union contribution over that index vector is upper-bounded by
 T(r,s)=N (DN/3)^r/r! ∏binom(E_i,s_i) ℓ!/(ρN)^ℓ.
Indeed ordinary atom count ≤DN/3, and for actual size l in [ℓ,N/m], Nl!/(ρN)^l is decreasing, giving an upper bound on N/binom(N,l) ≤ Nl!/(ρN)^l. These expressions and canonical partitions apply in all groups with indexed repeats. Ignore impossible indices and include every feasible nonzero vector, initial vectors having exactly one atom.

For each positive coordinate j, define mass h_j=3r for j=0, h_i=i s_i for i exceptional. Let β0=D/(m²ρ³), β_i=i c_i/(m^{i−1}ρ^i). Reduce the corresponding coordinate by one to reach predecessor v−e_j. For ordinary j=0,
 (h_0/ℓ) T(v)/T(v−e_0)
 = (3r/ℓ) (DN/3r) ℓ(ℓ−1)(ℓ−2)/(ρN)^3
 ≤ DN ℓ²/(ρN)^3 ≤ β0.
For exceptional type i,
 (h_i/ℓ) T(v)/T(v−e_i)
 ≤ (i s_i/ℓ) (c_iN/s_i) ℓ^i/(ρN)^i
 ≤ i c_i/(m^{i−1}ρ^i)=β_i.
When T(v)=0, write the multiplicative inequality without division and it still holds. Unlike the prior choice of a single direction with h_j≥α_j ℓ, *sum with mass weights*: ∑h_j/ℓ=1, whence T(v)≤∑_{positive j} β_j T(v−e_j). Each predecessor has at most one child per direction, and reducing a noninitial vector stays nonzero and feasible. Sum all noninitial indices (count≥2), write S for total nonzero upper bound, I for one-atom contribution. Then S−I≤(∑β_j)S, hence
 S ≤ [2D/(ρ³N)+∑ c_i i!/(ρ^i N^{i−2})]/[1−β0−∑β_i].
This theorem works for any finite disjoint types of minimum lengths ≥2, not just the four displayed. Both checkers certify denominator positive and short bound below .4 in every row, monotonic in N. Largest short .360572838; largest tail .008743993. Total <.41 implies existence.

## Distinct hypotheses example
In C16 take 32 labelled copies of 1, all minimal zero subsets are 16-sets, count C(32,16)=601080390. Pad with 2000 independent C2 blocks each two copies1, and 48992 independent C4 blocks each four copies1; total N=200000, zero total. Mark 32 C16 labels and classify the high-component size16 atoms and C2 atoms as exceptions of corresponding sizes. Ordinary C4 labels degree1. Row1 applies: e2=2000=.01N, e16=601080390<4000N. Under any marking, the old Phase132 simultaneous caps cannot handle these high atoms: total prior cap <409N even allowing all types to be used on size16 atoms (actual .001+.25+8+400=408.251); ordinary incidence then ≥3(601080390−409N)>950N, violating every old row. The less restrictive earlier single-long-type d16,c=1000 also leaves ≥3(601080390−1000N)>950N. This only distinguishes parameter hypotheses, not novelty versus direct-sum gluing. Indexed repeats deliberate.

## Reproducibility
Run `node primary.js`, `node independent.js`, `node controls.js`. Primary rational short + directed atanh checks; independent fixed-scale directed −log(1−y) and short check. 240 endpoints each. The actual controls examine 5,114 zero-total modular indexed sets, including 3,934 with multiple atom types; 9,566 pointwise weighted-predecessor comparisons and 13,538 direction comparisons; 5,114 union bounds against exact subsets, 861 summed bounds where denominator positive, 9,365 mutated RHS reductions rejected. Controls use small sample only; not extrapolated to arbitrary sizes. One initial attempt via giant exact powers was stopped after 31s (exponent coefficients up to 4000×L made unsuitable); directed logarithms replace it rigorously. No external priority or verification asserted; prior projected entropy from Phase131, multitype from Phase132, classical Shearer/Gibbs.
