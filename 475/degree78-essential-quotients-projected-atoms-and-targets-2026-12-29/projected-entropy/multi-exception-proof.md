# Stronger theorem: many exceptional atoms (supersedes unique-pair hypothesis)
Phase131, 29 Dec 2026. All notation and parameter rows from projected-local-proof.md.

Replace the unique exceptional pair condition by a designated exceptional atom family X of size e≤N/200. Exceptional atoms may have ANY size ≥2, arbitrary intersections, and arbitrarily high incidence; ignore them when computing unmarked incidence degrees and projected-minimum conditions. Every remaining atom must have at least three unmarked labels; if fewer than k unmarked, all those labels are L. Same four parameter rows and arbitrary marked vertices imply a cyclic proper-interval-free order. Includes all-total augmentation with −t marked, allowing up to N/200 bad atoms (e.g. original inverse pairs or short target atoms involving −t), provided remaining atoms and actual augmented means qualify. Strong nonzero-total conclusion by deleting marked −t from cyclic order. No unconditional #475 claim.

Proof: split disjoint atom families into ordinary and exceptional, ignore all exceptional incompatibility conditions. Since z≤1 and every exceptional atom has actual size≥2, their weighted sum factor ≤(1+z²)^e. The projected ordinary entropy argument remains identical. The middle exponent adds (1/200) log(1+z²), and both integer-power and independent directed-log arithmetic validate 240 exact endpoints at the SAME previous rational z and R grids. Thus middle failure <1/100 as before. Pilot e≤N/100 with same z and R failed one exact endpoint for row k5; not a mathematical counterexample and not claimed.

Short intervals: for s exceptional atoms and r ordinary atoms, canonical partition subset length l≥2s+3r, requiring 2s+3r≤N/m. Use bound
T(r,s)=N binom(e,s)(DN/3)^r/r! ×(2s+3r)!/(ρN)^{2s+3r}.
Only indices r,s≥0, r+s≥1, 2s+3r≤N/m, s≤e. For each noninitial index choose predecessor reducing largest coordinate (tie to r). If r≥s, r>0 and l=3r+2s≤5r, then
T(r,s)/T(r−1,s) = (DN/(3r)) l(l−1)(l−2)/(ρN)^3 ≤ (5/3)D/(m²ρ³)=R_short.
If s>r, l≤5s, then
T(r,s)/T(r,s−1) = ((e−s+1)/s) l(l−1)/(ρN)^2 ≤5e/(mρ²N) ≤ 1/(40mρ²)=S_short.
This includes either pure axis. All predecessors eligible; for noninitial indices predecessor is nonzero. Any predecessor receives at most one r-child and one s-child. Sum these inequalities over noninitial indices, yielding total T_sum ≤ T(1,0)+T(0,1)+(R_short+S_short)T_sum. Missing initial terms harmlessly upper bounded by 2D/(ρ³N), 1/(100ρ²) respectively. Therefore
short failure ≤ [2D/(ρ³N)+1/(100ρ²)]/[1−(5/3)D/(m²ρ³)−1/(40mρ²)] .
Corrected exact arithmetic (largest-coordinate predecessor) in multi-primary-corrected.js and multi-independent-corrected.js verifies each denominator positive and bound <1/4 at displayed N; monotonic in N. Approximate bounds .049493,.067555,.061208,.184938. This corrects the invalid attempt to use separate geometric sums for fixed s>1; The failed version is not used in the theorem. Combined total failure <.26.

Independent experimental Gibbs controls for general exceptional family: 22,244 actual random indexed cyclic zero-total sets, 316,199 exceptions selected (all insufficient projected atoms plus random other atoms), 106,745 marked labels, 77,646 ordinary atoms, 66,732 exact comparisons, no failures. Omitting exceptional factor rejected 57,293 inequalities; omitting L lower weight rejected 3,456. These check Gibbs inequality (valid with arbitrary e), not small-N sequencing nor e-budget. Prior example in unique-pair proof still qualifies without any exceptions. No external priority claim.
