# Size-sensitive exceptional atoms, with unconstrained long atoms (Phase132)
All notation and assumptions are as in Phase131 projected-local-proof.md and multi-exception-proof.md, except the following.
In a zero-total indexed multiset B of total size N, ignore ALL atoms of actual size >N/2. Of the remaining atoms, designate an exceptional family X, each atom of actual size at least d, having |X|≤cN. Ignore all its incidences in the ordinary projected-local hypotheses. Then every parameter row of Phase131 still works for each choice (d,c)=(8,1),(12,30),(16,1000). Thus up to 1000N size≥16 exceptions are allowed instead of N/200 arbitrary exceptions, and there is no restriction at all on atoms larger than half the set. All-total strong transfer by appending and marking -t applies under the actual augmented conditions. Not an unrestricted result.

## Entropy
A proper zero cyclic interval has zero complement, so it suffices to prevent zero intervals of length ≤N/2. Every zero subset of such size has a canonical partition into minimal zero subsets, none of size >N/2. Count only those subsets, using the same weighted Shearer/Gibbs argument on ordinary atom families and disregard all constraints from X. Since each exception size≥d, their factor is at most (1+z^d)^{cN} for z∈(0,1]. For every actual rational middle-grid point z≤403/1000,
 c log(1+z^d) ≤ c z^d ≤ [z²/(1+z²)]/200 ≤ log(1+z²)/200.
The middle inequality is exactly 200c z^{d−2}(1+z²)≤1, monotone in z, verified at 403/1000. Hence the previously certified 240 exact endpoints of Phase131 with exception factor (1+z²)^{N/200} remain valid. The same convex-in-length and affine-in-region-weight argument and entropy lower bound on binomial coefficients apply. Middle sum ≤N²(N+1)R^N<1/100 at displayed N and decreasing.
## Short interval
Write m the row denominator, ρ=(m−1)/m, H the upper ordinary mean. Count at most HN/3 ordinary atoms from the projected min-size hypothesis. With r ordinary and s exceptional atoms in the canonical partition, the subset size is at least ℓ=3r+ds. For ℓ≤N/m, use the same decreasing interval bound as Phase131:
 T(r,s)=N (HN/3)^r/r! binom(|X|,s) ℓ!/(ρN)^ℓ.
For every noninitial index reduce the coordinate with larger mass, i.e. reduce r if 3r≥ds and otherwise reduce s. If r is reduced then ℓ≤6r and
 T(r,s)/T(r−1,s) ≤ (HN/3r) ℓ³/(ρN)^3 ≤ 2H/(m²ρ³)=R_short.
If s is reduced then ℓ≤2ds and
 T(r,s)/T(r,s−1) ≤ (cN/s) ℓ^d/(ρN)^d ≤ 2dc/(m^{d−1}ρ^d)=S_short.
All predecessors remain eligible; each has at most one child per direction. Sum over noninitial indices, obtaining
 ΣT ≤ [2H/(ρ³N)+c d!/(ρ^d N^{d−2})]/[1−R_short−S_short].
The missing initial terms may safely be included. Both exact rational arithmetic and an independent 10^18 directed integer rounding calculation give a positive denominator and short failure below 1/4 at the displayed N, decreasing thereafter. Worst upper .193882925 and combined bound <.26. No inference depends on number or incidence of atoms >N/2, because no canonical partition of a counted subset contains one.

## Strict parameter example
In C16 take 32 labelled copies of 1, all minimal zero subsets are 16-sets, count C(32,16)=601080390. Pad with 300992 disjoint C4 blocks each four copies of1 (independent direct summands), giving N=1204000 and zero total. Mark all 32 high component labels. Ordinary atoms are one per independent block with degree1; designate all 601080390 high-component atoms as exceptions of length16. This meets even c=500, hence c=1000. No previous four Phase131 rows with exception cap N/200 can qualify under ANY marking: at least 601080390−N/200 high atoms must remain ordinary and each needs ≥3 unmarked vertices, forcing ordinary incidence ≥1803223110 >950N=1143800000. This distinguishes the hypotheses, not novelty versus direct-sum gluing. Indexed repeats intentional. 
## Controls
Two exact arithmetic checks, 12 rows each. Numerical ratio to old exception log cap is .99590804/.78806252/.69288252 for d8/12/16. Independently generate actual indexed cyclic zero-total sets (n6..12, random marked subsets), discard large atoms and choose exceptions of min length d=2..5. Check truncated zero-subset entropy inequality at z=1/3,2/5,1. Tested 14199, eligible4672, 11057 ignored large atoms,77565 exception memberships,14016 exact Gibbs comparisons; omitting exception factor caused11035 failures. These are inequality controls, not evidence that the large-N thresholds extend down to small N. 
