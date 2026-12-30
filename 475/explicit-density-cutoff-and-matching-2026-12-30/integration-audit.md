# Independent sparse/midrange and rank-transfer integration audit
30 December 2026. Checked the local-repair and core-transfer companion proofs. Primary Pham–Sauermann arXiv:2602.15797v1 §3 explicitly sets C=2^24, as needed; theorem 1.3 is the quoted anticoncentration statement, not independently reproven here.

## Proof checks
Local repair B: one-element bound handles small draws and small set sizes. If s≥4000 C eps^-1 (ln s)^2, last-draw floor and m2 range are valid. Else let u=C/eps; contradiction t=ln s≥u follows from e^u/u²≥u²/24>4000u and monotonicity. Largest gap retained in chain exposure ensures remaining size≥s/(k+1), exposed fraction≤k/(k+1); each exposed sum specified by target chain. Sum over positive gaps independent upper bound, omitted largest gap determined uniquely. C_k and factor k+1 correct. B1: endpoints bad only after position ≥3; chain size bounds are proper. B0: relation window conditioning leaves b fixed and a variable earlier prefix, all proper as b≤n−6R; individual relation probability ≤1/(n−4R), product bound 2lambda valid uniformly. B2: zero-sum intervals cannot start within long window or share start (contradicts absence of ordinary interval zero in window). Proper chain length and endpoint count hold. B3: right blocked witnesses must end beyond c=b+R, because local window dissociation rules out internal zeros; reflected case analogous. Distinct local subsets for y_i<y_j witnessed by y_j membership on one side only. Remote prefix image determined by displacement cut signature; local map restriction bound follows from earlier images occupying nested allowed ranges. Fixed representatives do not depend on sampled labels; chain anti-concentration uniform even when tuple changes representative. No gap found. Descending repair only uses disjoint admissible swaps with endpoints left fixed through current b; R=4D−2 > (D−1)+(D−1)+(2D−1). New zero intervals containing exactly one swapped position excluded by blocking event; all others unchanged. Every ending-at-b zero interval contains b but not partner y, removed. Singletons nonzero throughout. Hence weak sequencing.

Core transfer: fixed-target signed-list induction valid including all-equal case (at each early draw at least 2 distinct choices, only one forbidden); weak seam with R total weight nonzero has no zero interval in R or its nonempty prefix. Balanced case t≠c forces both entire sign lists on any offending cross interval, contradicting t≠c; t=c permits only prefix ending before final x or whole order. Tail X' itself is zero-interval-free by weak order. Zero-coordinate core proper if rational kernel nonzero. Empty X: signed lemma with target 0 directly applies. This suffices for full-column-rank necessary condition of cardinality-minimal counterexample within fixed p and any downward-closed cardinality family. Every zero subset atom partition is recursive, so rational kernel vector scaled integral annihilates it. No proof gap found in weak transfer.

## Exact cutoff computation
For D=6,R=22, CD=368293445632, K=5908625413101667413570,
L=7088911868375214639775592773824938654616047286547041244668956643263103780240012619654698836433636673890266966673878183936.
At n0=2^335 with n/p≤n^-1/2, use ln2<1, sqrt335<19, sqrt2>7/5:
lambda≤a/b=5(1+4CD·19)/(7·2^167).
BigInt calculation gives ceil(10^6 · (K*a*b^5 + L*2^335*a^6)/b^6) =739350 (<10^6). Reproducible code below, no floating point. For n≥n0, monotone upper lambda=(1+4CD sqrt(ln n))/sqrt n: derivative of log of the upper bound wrt log n is ≤1/(2 ln n)−1/2; derivative for n times upper bound^6 ≤3/ln n−2. Both negative. Thus one proof for any n0≤n≤p^(2/3).

If p≥2^(2^343), choose smallest weak counterexample size n in family n≤p−p^(1−1/1000000). All proper subsets are also in family. Full Q rank implies n×n nonzero integer minor with mod-p kernel nonzero (vector of residues), so p≤|det|≤n^(n/2). If n<2^335, then log2 p≤(n/2)log2 n<335·2^334<2^343, contradiction. Handle n1 trivial. This exclusion does not assume every single set has full rank.

If p^(2/3)<n≤p^(29999/30000), apply Local repair subpower density. Set t=log2 n>(2/3)2^343 > (8·29999)^2=57,596,160,064. Then n/p≤n^-1/29999≤2^(-8 sqrt t). Reviewed section G: D≥15sqrt t/64 and ≤sqrt t/4, K≤2^(16D+4), Mminus≤2^(2D²), Mplus≤2^(10D²), R^(2D)≤2^(D²), L≤2^(12D²), lambda≤2^(1−8sqrt t); both terms <1/2 by bounds there. At t≥4096 n≥10R automatic. Thus sparse/intermediate fully excluded at specified p. The moderate density theorem, established in absorption.md and matching.md, applies to remaining p^(29999/30000)≤n≤p−p^(1−1/1000000) since p≥2^3500000. This does not cover the extreme near-full window or smaller p.

Exact replay (Node JS):
```js
let D=6n,R=22n,C=2n**24n,CD=64n*C*7n**3n;
function choose(n,k){let r=1n;for(let i=1n;i<=k;i++)r=r*(n-i+1n)/i;return r}
let K=2n*(6n*R+1n)+2n*(3n**(2n*R+1n)-1n)+2n*(4n*R+1n)*(4n*R+2n);
let mm=(R+1n)**R,mp=mm*choose(2n*R,R)**D;
let L=(D+1n)*((4n*R)**D+R**(2n*D)*(mp+mm));
let a=5n*(1n+4n*CD*19n),b=7n*(2n**167n),n=2n**335n,den=b**6n,num=K*a*b**5n+L*n*a**6n;
if(num>=den || (num*1000000n+den-1n)/den!==739350n)throw Error('threshold');
console.log((num*1000000n+den-1n)/den, (8n*29999n)**2n);
```

