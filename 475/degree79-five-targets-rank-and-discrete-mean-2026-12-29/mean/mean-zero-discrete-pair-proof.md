# Phase129 — discrete inverse-pair means, zero total
AI-assisted; 29 Dec 2026. Scope: finite set A of n distinct nonzero group elements in any abelian group, total zero. Let D be average incidence of minimal nonempty zero-sum atoms, and theta=2p/n where p is the number of opposite pairs of distinct elements. A cyclic order with no proper nonempty zero interval exists under any row:
|D at most|theta at least|n at least|
|---:|---:|---:|
|15.99|0|20,000,000|
|16.8|.5|100,000|
|19.2|.75|200,000|
|22.7|.9|100,000|
|25|.95|100,000|
|26|.97|100,000|
|27|.99|50,000|
|28|.999|50,000|
This strengthens Phase128 pair-proportion zero-total thresholds, not a resolution of #475. Prior smaller-n thresholds are retained. θ=1 is included but does not assert novelty for symmetric sets. No nonzero total or multiset extension here.

Proof. Follow the zero-total sampler and canonical short interval counting of Phase128, pinned public package bf6d22f9a52c86649ac03314a8e305b8558b6d00, mean-zero-pair-proof.md, and its Gibbs local factor proof in mean-pair-proof.md. Uniform cyclic order conditioned on no adjacent opposite pair has acceptance >1/4 by the same cubic Bonferroni bound. Complement symmetry reduces lengths to 3..floor(n/2). Sum of short l≤.01n bounds is unchanged, with d=.99, B=D/3+1/6, r_p=(.01+1/n)/d², r_m=2B(.01+2/n)/d²:
8D/(d³n)+12/((1-r_p)d⁴n)+240B²/((1-r_m)d⁵n²).
Each is <.01 at the displayed n0, decreasing thereafter.

For .01≤α≤.5, the phase128 Gibbs upper function is
  log F(z)/n ≤ ((1−θ)U+θP+sD)/3
where U maximizes log(1+d z³)−sd over nonnegative singleton-label integer d, and P maximizes (1/2)log((1+z²)^3+2(d−1)z³)−sd over paired-label per-label average d. The new observation is that each inverse class contains exactly two distinct labels, each with integer atom incidence. Their average d=(d1+d2)/2 necessarily belongs to {1,1.5,2,...}, since both have their opposite pair as an atom. This is the per-class average before summing the logarithms, not a statement about global average. Strict concavity in d implies the maximum is attained by the two neighboring grid points around the continuous maximizer, after clamping the latter to the lower admissible endpoint. Thus for U use floor/ceil of max(0,1/s−1/z³), for P use floor(2d*)/2 or ceil(2d*)/2, d*=max(1,1+1/(2s)−(1+z²)^3/(2z³)). Testing floor+1 at an exact integer is a harmless extra candidate. Both discrete tangents upper-bound every actual label or pair. No fractional simplification of global D.

On each of the 49 slabs i/100≤α≤(i+1)/100, i=1..49, choose rational z,s as listed in both script configurations. Exponent E=((1−θ)U+θP+sD)/3−α ln z + α ln α+(1−α)ln(1−α) is convex in α and affine in θ once the upper functions are fixed. Check 2 α endpoints, 2 θ endpoints and all combinations of 2 integer singleton ×2 half-integer paired candidates. Directed exact rational log computations certify 16 endpoints per slab (784 per row), every E<ln R. R=.999995 for D15.99; R=.9997 for D19.2; R=.998 for D27/28; R=.9995 otherwise. Union over lengths ≤4 n²(n+1) R^n <.01 at n0 and decreasing thereafter (check R((n+1)/n)^3<1). Total failure probability <.02. All eight rows have short failure bound <.005. This proves positive chance and hence existence. Endpoint rounding and tail monotonicity included in scripts.

Two separately encoded directed rational log evaluators (atanh series fixed-point 1e-20, reciprocal geometric series 1e-18) certify all 6272 endpoints each. Both inherited from Phase128's two separate exact encodings and changed for half-integer maximization. Optimization used floating-point to discover rational parameters only, not for acceptance. Independent direct numerical enumeration of all integer/half-integer candidates from 0 to 50 beyond stationarity (122043 comparisons) agrees with maxima; this is a lightweight control, not the proof. Primary mutation increasing D16.8 to 17.8 at unchanged parameters fails (error row 48, positive 0.00003048071406281268); this is rejection of certificate, not a counterexample to the theorem. No external novelty or verdict claim. Cost0.
