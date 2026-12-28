# Phase128 — pair-proportion-sensitive all-total mean degree criterion
AI-assisted; 29 December 2026 (CET).
## Statement
Let A be a finite distinct nonzero set in any abelian group, n=|A|, D=n^{-1}sum_v d(v) the actual mean incidence in the hypergraph of minimal nonempty zero-sum subsets, p the number of opposite pairs of distinct labels, and θ=2p/n. A has a strong order for nonzero total and cyclic order for zero total if any row of the following table holds. This is a refinement of Phase127, not a resolution of #475. A itself is allowed as an atom if minimal; including it can only increase the counted D.
|D at most|θ range|n at least|
|---:|:---:|---:|
|6.9|[.9,1]|50000|
|5.8|[.75,1]|50000|
|4.5|[.5,1]|50000|
|4.4|[0,.01]|100000|
|4.294|[0,1]|3000000|
The large θ rows are relevant to strong nonzero-total orders; for zero-total sets the earlier larger zero-only mean bounds may dominate. No multiplicity or fractional effective degree extrapolation. Pure Θ=1 is zero total, so its inclusion is harmless.
## Proof
Use the Phase123 §4 sampler precisely as in Phase127 mean-discrete-proof.md, with J=floor(T n), m=n-2J, endpoint exclusion of proper complementary zero intervals, middle pair-free conditioning (≤4 density correction, m≥24). Its fixed l-set probability is at most 4n/binom(m−1,l) for l≤m−1 or C exp(n I)n/binom(n,l) for arbitrary l, with
I=(1−2T)ln(1−2T)−(4/3)(1−1.5T)ln(1−1.5T).
For all parameter rows take C=200000: endpoint likelihood perturb ≤8T/(1−2T−4/n); quadrature penalty ≤4ln((1−T)/(1−1.5T)), hence ln C > ln4+perturb+penalty. C and short bound decrease or improve as n grows. Excludes singleton/pair and all proper l≥n−J, no new sampling assumptions.
Canonical decomposition removes every full inverse pair then partitions into nonpair atoms. For z≤1 the simple GF bound, now retaining θ rather than maximizing over all θ, is
log F(z)/n ≤ (θ/2)ln(1+z²)+((D−θ)/3)ln(1+z³).
For middle use Phase123 true-size Gibbs/Shearer bound in inverse-class space. Before /3, singleton label degree d contributes ln(1+d z³); paired per-label mean contributes 1/2 ln((1+z²)^3+2(d−1)z³). For fixed slope s>0 these concave functions minus sd have respective maxima
U=max_{d=floor(d_u),ceil(d_u)} ln(1+d z³)−sd, d_u=1/s−1/z³ (all chosen rows d_u>0),
P=1/2 ln((1+z²)^3+2(d_p−1)z³)−s d_p, d_p=max(1,1+1/(2s)−(1+z²)^3/(2z³)).
Using a continuous upper bound for paired average is valid even if half-integer average. Exactly θn labels in pairs; hence log F(z)/n ≤ ((1−θ)U+θP+sD)/3. This is the key change: no unnecessary maximum over both classes unless θ unknown. Every affine dependence on θ is checked at the two interval endpoints. All degrees of unpaired labels are integers, so floor/ceil exact.
Middle J+2≤l<n−J implies α=l/n∈[T,1−T] without rounding issue. Entropy exponent logGF−α ln z + α ln α +(1−α)ln(1−α)+I is convex in α, so both endpoints suffice. Upper bound medium first slab uses M lower bound for (m−1)/n, replacing entropy by α ln(α/M)+(M−α)ln((M−α)/M), without I. Subsequent slabs use M=1 and I, each affine θ, convex α. With T and z below, choose rational slab z values and both endpoints; a conservative last endpoint T+.001 covers J+1. The checks use maximum of both singleton tangent possibilities, both θ endpoints, and both endpoint lengths; no floating certification.
## Parameters and exact checks
Columns T, middle z, slope s, short denominator d, short cutoff α0, uniform R.
|D|T|z|s|d|α0|R|
|---|---|---|---|---|---|---|
|6.9|.322|1|.08|.330|.020|.998|
|5.8|.322|1|.08|.330|.020|.998|
|4.5|.328|.945|.115|.323|.020|.9985|
|4.4|.348|.755|.147|.283|.020|.9993|
|4.294|.342|.814|.136222|.290|.025|.999977|
For first 4 use slabs in thousandths [20,75,160,999−2*1000T], [75,100,220,1000], [100,160,280,1000], [160,220,330,1000], [220,1000T+1,390,1000], ordered lo,hi,z,M. Last row uses earlier [25,65,150,315],[65,100,200,1000],[100,160,260,1000],[160,220,310,1000],[220,343,380,1000].
All entropy bases < R. Sum medium+middle ≤400000 n(n+1)^2 R^n <.01 at listed n and decreasing because R((n+1)/n)^3<1. The short alternative denominator m−1−l≥dn, atom count ≤Bn with B=D/3+1/6. Pure and mixed geometric ratios respectively r_p≤(α0+1/n)/d², r_m≤2B(α0+2/n)/d², <1. From Phase123 grouping, short probability upper ≤8D/(d³n)+12/((1−r_p)d⁴n)+240B²/((1−r_m)d⁵n²). At n0 the exact upper is <.9 (numerically ≤.05714 in the five rows), monotonically decreasing. Hence overall bad-event probability <.91 (in fact below .068).
Primary JS uses directed integer atanh intervals in 10^-20 units, exact 5×8 middle +5×20 medium endpoints, density/tail/short. Independent JS uses a reciprocal-log series with different truncation, 10^-18 units, independent explicit stationarity and endpoint arithmetic; all exact. Largest middle log uppers for rows in order −.002933999848735, −.002163081416698, −.001980730570544, −.000787408997944, −.000024773334061. In each row, all medium endpoints are strictly more negative. Run using node mean-pair-primary.js and node mean-pair-independent.js. The first uses exact rational short arithmetic; floating output of short term for readability is not used for acceptance. Both normalize log arguments into [1,2], rational series bound proven by geometric tails, and no rounding towards favorable direction. Earlier grid optimization still finds D4.30 with positive bound; not a counterexample nor proof of impossibility.
