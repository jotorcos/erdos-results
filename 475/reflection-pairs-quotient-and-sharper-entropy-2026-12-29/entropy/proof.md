# Splitting the ordinary atoms and cell-specific binomial estimates
Josep Tormo Costa, MathMining, AI-assisted; version 29 Dec 2026, 29 Dec 2026.

**Theorem.** Under exactly the hypotheses of the earlier mixed exceptional budgets theorem (see `base-proof.md`) (zero-total indexed multiset B of N nonzero labels in any abelian group; disregard atoms larger than N/2; disjoint exceptional types i=2,8,12,16, actual size ≥i and count ≤c_i N; ordinary atoms retain ≥3 unmarked labels; partition unmarked labels U into L,H so ordinary atoms retaining <k unmarked labels retain only L labels; mean ordinary incidence at L,H ≤d,D and |L|≤θ|U|), the following bounds suffice for a cyclic ordering without proper nonempty zero interval. Empty U implies no ordinary atoms. The all-total transfer by appending and marking −t applies if the augmented indexed multiset satisfies the hypotheses.

| k | d | D | θ | N≥ | c2 | c8 | c12 | c16 |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|4|10|60|1/5|3125|.01|2.5|80|4000|
|4|8|55|1/2|850|.006|1.5|48|2400|
|5|10|230|1/2|1525|.002|.5|16|800|
|6|12|950|1/5|3675|.01|2.5|80|4000|

Previous same-cap N thresholds were 6200,2900,10900,7900 respectively. These are sufficient conditions only.

## Short intervals (length ≤N/16)
Split ordinary atoms into two types: projected size <k and ≥k. First type has actual size ≥3 and only L labels in its projection; thus its count is ≤d|L|/3≤dθN/3. Second type has actual size ≥k and count ≤(d|L|+D|H|)/k≤DN/k because d≤D. Treat these two types and four exception types independently, as disjoint types with size minima j and count bounds c_jN (the first two c are dθ/3 and D/k). Distinct types can share size minima, e.g. k=4; index by type, not size. Apply Phase133's mass-weighted recurrence to all six types. Put m=16,ρ=15/16, β=Σ j c_j/(m^(j−1)ρ^j), I=Σ c_j j!/(ρ^j N^(j−2)). Canonical disjoint atom partitions of each zero subset admit upper count ∏binom(E_j,s_j), and ℓ=Σ j s_j≤actual length≤N/m. The terms N∏binom(E_j,s_j)ℓ!/(ρN)^ℓ dominate the corresponding short interval union probabilities; for noninitial profile, multiply each predecessor ratio by j s_j/ℓ, giving ≤β_j. Sum yields S≤I/(1−β) exactly as Phase133. If a type cap is zero, use multiplicative inequality without division. β constant and I nonincreasing in N. The use of both upper type counts simultaneously is conservative.

## Middle intervals
Use Phase133's projected entropy bound E(a,θ',z) with θ'=|L|/|U| in [0,θ]; ordinary degree estimates unchanged. For zero subset cardinality l, a=l/N, the generating function coefficient bound is ≤exp(N(E(a,θ',z)+H(a))) where H(a)=−a log a−(1−a)log(1−a).

**Elementary binomial coefficient bound.** For X~Bin(N,a), a=l/N and 0<l<N, the ratio of successive masses proves l is a mode: P(X=l)/P(X=l−1)=(N−l+1)/(N−l)>1 and P(X=l+1)/P(X=l)=l/(l+1)<1. Var(X)=Na(1−a)≤N/4. Chebyshev gives P(|X−l|<√N)≥3/4. That interval contains at most 2√N+1 integers, so P(X=l)≥3/[4(2√N+1)]≥1/(4√N) for N≥1. Therefore binom(N,l)≥exp(N H(a))/(4√N). A fixed subset occupies a cyclic length-l interval in at most N starting positions, so its bad probability is bounded by N/binom(N,l). The total union bound for that length is at most 4N√N exp(N E).

Use M=64, cells [i/64,(i+1)/64], i=4,...,31. The exact rational z_i (denominator 10000) and R_i (denominator 10^6) are listed in the scripts in row order, j=0,...,27 corresponds to i=4+j. Every cell checks both endpoint a and both θ'=0,θ using directed rational logarithms. Because E convex in a for fixed z and affine in θ', E<log R_i throughout each cell. At most N/64+1 integer lengths lie in a cell, and overlaps only overcount; all N/16<l≤N/2 covered. Complements handle longer zero intervals, since total is zero.
Fix initial threshold N0, s=floor√N0. For every integer N≥N0, √N≤N/s. Hence middle union ≤ F(N)=(N/64+1)4N²/s Σ_i R_i^N. Every cell is verified R_i<1 and R_i(N0+1)^3<N0^3. Since ((N+1)/N)^3 decreases in N and (N+65)/(N+64) ≤ (N+1)/N, each summand decreases under N→N+1. Thus F(N)≤F(N0) for all N≥N0; no interpolation or probabilistic numerical assumption. Primary and independent exact directed arithmetic both give S+F<1 at every N0 (and consequently every larger integer):
- row 1 S<.025107, F<.872985;
- row 2 S<.026659, F<.630009;
- row 3 S<.012884, F<.820513;
- row 4 S<.024690, F<.825094.

Thus positive probability of an order avoiding all proper zero intervals.

## Reproduction
`node primary.js` uses atanh directed interval logs with exact tails and common rational denominator for E. `node independent.js` uses the independently formulated −log(1−y) directed series and separate rounded terms; both evaluate 448 endpoints (112/row), check each monotonic ratio by exact integer arithmetic, and calculate S+F with upward rounding. The second rounds probabilities before multipliers as additional conservative rounding. The candidate z/R values were selected numerically, not used as evidence; rigorous acceptance only through exact checks. See `checks.log`. `node controls.js` enumerates 3305 seeded actual indexed zero-total modular sets with marked labels, 34862 projected-short ordinary atoms,5448 projected-long,754 mixed sets,6610 count checks and 8100 binomial mode-bound exact checks (all N≤180 and l≤N/2). No numerical extrapolation. Prior bounds credited to Phase133 and standard Chebyshev/Shearer; no absolute novelty or external verification asserted.