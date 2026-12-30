# Effective sparse and intermediate-density threshold via shorter local repair and cut signatures (Phase 144)

Date: 30 December 2026. Josep Tormo Costa (MathMining), with ChatGPT Dot and independent native research/checking agents (exact model versions not exposed). AI-assisted mathematical research; not independently reviewed by human referees. The unrestricted Erdős #475 remains open.

## A. Quantitative theorem

Let $S\subseteq\mathbf F_p^\times$, $n=|S|$, $D\ge1$ an integer, $R=4D-2$, $n\ge10R$. Define
```
C = 2^24
C_D = 64 C (D+1)^3
lambda = n/p + 4 C_D sqrt(ln(n)/n)
K = 2(6R+1) + 2(3^(2R+1)-1) + 2(4R+1)(4R+2)
M_minus = (R+1)^R
M_plus = M_minus binom(2R,R)^D
L = (D+1) [(4R)^D + R^(2D)(M_plus+M_minus)].
```
If $K\lambda+Ln\lambda^D<1$, then $S$ admits a valid Graham ordering (distinct nonempty partial sums). No condition on total sum. In the zero-total case this also yields a cyclic proper ordering, because the final sum is zero, every other nonempty prefix differs from it, and every proper wrapping interval is complementary to a proper nonwrapping interval. For nonzero total this establishes weak Graham ordering only, not the stronger condition forbidding initial zero visits.

The result modifies the local-repair proof in Pham–Sauermann, *On Graham's rearrangement conjecture*, arXiv:2602.15797v1, §§3–5, https://arxiv.org/html/2602.15797v1. We do not claim independent priority over possible future revisions. The new ingredients here are a shorter repair radius, a reduced two-part local obstruction event, and counting cut images instead of irrelevant swaps. The original paper proves the result asymptotically; this is a directly numerical sufficient criterion for the method. It depends only on their Theorem 1.3, explicit constant in §3, and elementary arguments given here.

## B. All-n anticorrelation bound

Write $C=2^{24}$ as in Pham–Sauermann §3. Their Theorem 1.3 states that if $C\ln s\le m\le10^{-3}s/\ln s$, then a uniform $m$-subset of an $s$-set in $\mathbf F_p$ has any prescribed sum with probability at most $1/p+C/(s\sqrt m)$. We use it without independently re-proving the Fourier part. We now make their Cor.1.4 effective for ALL $s\ge2$: for $0<\varepsilon<1$ and $1\le m\le(1-\varepsilon)s$, one may take
\[
\Pr[\Sigma(A)=z]\le 1/p + \frac{64 C\varepsilon^{-2}\sqrt{\ln s}}{s\sqrt m}.
\]

Proof: the elementary one-unexposed-element estimate is $1/(s-m+1)\le1/(\varepsilon s)$. Assume first $s\ge10$ and $s\ge4000C\varepsilon^{-1}(\ln s)^2$. If $m\le C\ln s$, the one-element bound is $2/s$ (as $m\le s/2$) and fits because $2\sqrt{C\ln s}/(s\sqrt m)\ge2/s$. For $m$ in the quoted range use Theorem 1.3. Otherwise $m\ge10^{-3}s/\ln s$. Expose $m-m_2$ elements first where $m_2=\lfloor\varepsilon10^{-3}s/\ln s\rfloor\ge(\varepsilon/2)10^{-3}s/\ln s$. The remaining universe size $s'\ge\varepsilon s$, and $m_2\le10^{-3}s'/\ln s'$, $m_2\ge C\ln s'$. Apply the theorem to this last draw conditional on the first. Since $s'\sqrt{m_2}\ge \varepsilon^{3/2}s^{3/2}/\sqrt{2000\ln s}$, the resulting coefficient is at most $50C\varepsilon^{-3/2}\le64C\varepsilon^{-2}$.

For $s<10$, $\sqrt{s/\ln s}<4$; the trivial one-element bound fits. In the remaining excluded range $s<4000C\varepsilon^{-1}(\ln s)^2$, put $u=C/\varepsilon$ and $t=\ln s$. If $t\ge u$, monotonicity of $e^t/t^2$ for $t>2$ and $e^u\ge u^4/24>4000u^3$ (since $u\ge2^{24}$) give a contradiction. Thus $s/\ln s<4000ut<4000u^2$, implying $\sqrt{m/\ln s}\le\sqrt{s/\ln s}<64C/\varepsilon$. This exactly makes the trivial one-element bound fit the claimed coefficient. No hidden small-$s$ exception.

For a uniform chain of proper subset prefixes of sizes $0<m_1<\cdots<m_k<s$, set $m_0=0,m_{k+1}=s$, gaps $g_i=m_{i+1}-m_i$, $C_k=64 C(k+1)^3$. Fix a largest gap, of size $\ge s/(k+1)$. Expose the other gap blocks from both ends of a uniformly shuffled set. Before each exposure at least a $1/(k+1)$ fraction of the current remaining universe stays unexposed and its size is at least $s/(k+1)$. The prescribed chain sums specify every exposed block sum. Multiplying the previous inequality gives the chain probability bound
\[
\sum_{j=0}^k\prod_{i\ne j}\left(1/p+C_k\sqrt{\ln s}/(s\sqrt{g_i})\right).
\]
For fixed $j$, the $k$ other positive gaps determine the omitted one, and summing over all possible sizes can be bounded by summing independently over each gap 1 through $s$. Thus the total over all chain size tuples, for arbitrary target sums depending on that tuple but fixed before exposure, is at most
\[
(k+1)(s/p+2C_k\sqrt{\ln s/s})^k.
\]
This proves the version of Pham–Sauermann Cor.4.2 and Lemma4.3 used below, including explicit constants.

## C. Deterministic repair

Take a random bijection $\sigma:[n]\to S$; let $B$ be the set of endpoints $b$ of any zero-sum interval $[a,b]$ with $2\le a<b\le n$. Let admissible permutations be products of disjoint transpositions $(q,r)$ with $q<r\le q+R$. Define events:

- B1: some $b\in B$ satisfies $b\ge n-6R$.
- B2: more than $D$ members of $B$ in a radius-$2R$ window about some position.
- B0: some $b\in B$, $b\le n-6R$, has either (i) nondissociated length-$2R+1$ block $[b,b+2R]$ or (ii) an ordinary nonempty zero-sum subinterval of $[b,b+4R]$. Dissociation means all subset sums distinct. These are weaker than requiring the full length-$4R+1$ window dissociated.
- B3: some $b\in B$, $b<n-6R$, and an admissible permutation $\pi$ fixing all indices $\le b$ has at least $2D$ blocked partners $y\in[b+1,b+R]$. A partner is blocked if after applying $\pi(b,y)$ to the initial order there is a zero-sum interval $[a,t]$ with $2\le a<t\le n$ and either $b<a\le y$ or $b\le t<y$.

Absence of B1,B2,B3 suffices. Process the original bad endpoints in descending order. After fixing all later endpoints, the swaps used form an admissible $\pi$ fixing everything through the current $b$. There are at most $D-1$ other original endpoints in $[b+1,b+R]$ (radius $2R$ about $b$ contains $b$ itself), and at most $D-1$ prior partners in that window (their originating endpoints are within radius $2R$ and greater than $b$). At most $2D-1$ partners are blocked. Since $R=4D-2$, at least one of the $R$ candidates survives. Do the swap with such a partner, distinct from all endpoints and previously used partners. Any surviving zero-sum interval either contains both swapped positions or neither (if it contains exactly one it would be blocked). Therefore its value had already been zero before the swap; no old interval ending at $b$ survives, because such an interval contains $b$ but no $y>b$. Induction leaves no bad endpoints. This argument works even for $D=1$ ($R=2$); no large-$D$ step is being assumed.

## D. Probability of B1 and B0

For any $b$, union over lengths $2\ldots b-1$ and the $k=1$ chain bound gives $\Pr[b\in B]\le 2n/p+4C_1\sqrt{\ln n/n}\le2\lambda$. Thus $\Pr[B1]\le 2(6R+1)\lambda$.

For B0 expose the whole long window $W=[b,b+4R]$. A particular signed relation on its first $2R+1$ spots (at least one coefficient $\pm1$) or ordinary interval relation in $W$ has probability $\le1/(n-4R)\le2/n$ by leaving a nonzero-coefficient spot till last. Conditional on ANY outcome of $W$, a zero-sum interval ending at $b$ requires a prescribed sum in the remaining uniform set of size $s=n-4R-1\ge n/2$. All possible earlier lengths are proper: $b\le n-6R$ and $a\ge2$. The $k=1$ chain union bound yields $\Pr[b\in B\mid W]\le2s/p+4C_1\sqrt{\ln s/s}\le2\lambda$. There are $(3^{2R+1}-1)/2$ signed vectors modulo global sign and $(4R+1)(4R+2)/2$ ordinary intervals. Union over $b$ and relations gives
\[
\Pr[B0]\le [2(3^{2R+1}-1)+2(4R+1)(4R+2)]\lambda.
\]

## E. B2 absent B0 and B1

If B2 occurs, choose $D+1$ endpoints from its clustered window, beginning at $b_0$ with the other $D$ endpoints in $[b_0+1,b_0+4R]$. Choose zero-sum interval starts for the $D$ later endpoints. No two starts agree, since subtraction would produce a zero-sum interval inside the long window at $b_0$. Every start is strictly before $b_0$, since otherwise a zero-sum interval lies wholly inside the same window. These facts use only B0(ii). Order the starts, retaining the bijection to the chosen endpoints. Conditional on the long window, each start specifies a target sum for its suffix up to $b_0-1$. These suffixes form a nested chain of $D$ proper nonempty subsets of the unexposed $s=n-4R-1$ elements. Their sizes vary but are unique per choice of starts. Sum the chain probability bounds as in B above to obtain $(D+1)\lambda^D$, since $s\ge n/2$. Union over $b_0$ and ordered endpoint choices gives
\[
\Pr[B2\setminus(B0\cup B1)]\le n(4R)^D(D+1)\lambda^D.
\]

## F. B3 absent B0 and B1; shorter exact signatures

Fix $b$, $c=b+R$. For every admissible $\pi$ fixing through $b$, the image of $W_0=[b,c]$ lies in $[b,b+2R]$. Absence of B0(i) guarantees all subset sums on $\sigma(\pi(W_0))$ distinct. In particular there are no zero-sum intervals wholly in $W_0$, even after a candidate local swap $(b,y)$.

If at least $2D$ distinct $y$ are blocked, at least $D$ have witnesses on one side:
- right: $b<s_i\le y_i\le c<t_i$;
- left: $s_i<b\le t_i<y_i\le c$.
Here $s_i,t_i$ are witness interval endpoints after swapping $b,y_i$.
For right witnesses, the $t_i$ are all distinct: if two were equal, subtraction of their common external tails would equate the sums of two distinct local subsets. For $y_i<y_j$, the local subset from $[s_i,c]$ after swapping contains $y_j$ and the one from $[s_j,c]$ after swapping $b,y_j$ does not. This contradicts dissociation after applying the injective $\pi$. For left witnesses, the $s_i$ are distinct by the reflected argument: the swapped image of $[b,t_j]$ contains $y_j$, that of $[b,t_i]$ does not when $y_i<y_j$. Order these remote endpoints, and union over the $R^{2D}$ local choices of ordered $y_i,s_i$ (right) or $y_i,t_i$ (left).

**Cut signature counting lemma.** For any permutation of displacement $\le R$, the image of prefix $[1,x]$ contains every index $\le x-R$ and none $>x+R$. Among its at most $2R$ uncertain indices, exactly $\min(x,R)$ are included when the lower endpoint truncates; more generally the possibilities are $\binom{a+b'}a\le\binom{2R}R$ where $a=\min(x,R), b'=\min(n-x,R)$. This follows from preservation of prefix cardinality. A permutation fixing through $b$ has at most $(R+1)^R$ distinct restrictions to $W_0$: for each $b+k$ in ascending $k=1,\ldots,R$, allowable image lies between $b+1$ and $b+k+R$; the $k-1$ earlier distinct images already lie in that range, leaving at most $R+1$. The image of prefix $[1,c]$ is determined by this local map. Fix the remote right endpoints $x_i=t_i$. The images of all witness intervals after swapping and applying $\pi$ are determined by the local map and prefix images $\pi([1,x_i])$: each witness is the union of a specified local subset image and $\pi([c+1,x_i])=\pi([1,x_i])\setminus\pi([1,c])$. Thus at most $M_+$ signatures need be considered, irrespective of how many disjoint transpositions realize them. Take one deterministic representative permutation per realizable signature; this representative depends only on position choices, not on $\sigma$. For left witnesses, prefix positions before $b$ are all fixed and their images need no choices; only the local map matters, at most $M_-$ possibilities. This avoids counting irrelevant swap pairings and works for any $R,D$.

For each fixed signature on the right, conditional on its representative's $\sigma\circ\pi$ values in $W_0$, the external tails form a uniformly sampled proper nested chain in the remaining $s=n-R-1\ge n/2$ elements, with targets specified by the conditioned local subset sums. For each fixed remote endpoint tuple the chain bound applies. Even if signatures or representative permutations vary with the remote endpoints, the bound is uniform and summing over ordered endpoints gives $(D+1)\lambda^D$. Multiply by $M_+$. The left case has the nested chain of prefixes ending at $b-1$ instead; sum over ordered sizes and multiply by $M_-$. All chain lengths are proper since $b\ge3$ (it is a bad endpoint) and $b<n-6R$. One may enlarge the existential event by allowing any representative satisfying fixed-prefix/displacement constraints, without the requirement that $b$ be bad. Finally union over $n$ positions and $R^{2D}$ local choices on each side:
\[
\Pr[B3\setminus(B0\cup B1)]\le nR^{2D}(M_++M_-)(D+1)\lambda^D.
\]

Sections D–F prove the claimed union bound (B0,B1 counted only once). As it is strictly below one, the deterministic repair applies to at least one permutation. QED.

## G. Exact quantitative examples

For rational density exponent $\alpha=a/b<1/2$, restrict to $n\le p^{1-\alpha}$ so $n/p\le n^{-\alpha}$. At threshold $n=2^T$ with even $T$ divisible by $b$,
\[
\lambda\le u/d,\quad u=2^{T/2-\alpha T}+4C_D\lceil\sqrt T\rceil,\quad d=2^{T/2}.
\]
This follows from $\ln2<1$. Check the integer inequality $Ku d^{D-1}+L2^T u^D<d^D$. For any larger $n$ satisfying the same density bound, both terms decrease if $\alpha D>1$ and $\ln n>1/(1-2\alpha)$: write the second as $L n^{1-\alpha D}(1+4C_D\sqrt{\ln n}n^{\alpha-1/2})^D$. The first is decreasing by the same reasoning. These conditions hold for every row below. Numerical optimization over D from floor(1/alpha)+1 to ceil(3/alpha)+3 suggests these choices; the certificate inequality uses exact integers, not floating logs.

| alpha | D | R | threshold T (n≥2^T) | old §5 stipulated lower bound on log2(C_alpha) |
|---|---:|---:|---:|---:|
| 2/5 | 5 | 18 | 340 | 2699 |
| 1/3 | 6 | 22 | 402 | 3607 |
| 1/4 | 9 | 34 | 684 | 7242 |
| 1/5 | 11 | 42 | 1030 | 12325 |
| 1/10 | 21 | 82 | 3780 | 61861 |
| 1/20 | 41 | 162 | 14200 | 297773 |
 
The last column is a floor of the mandatory second/first lower bounds in the paper with $D_0=\lceil3/\alpha\rceil$, not a lower bound on the actual truth or an optimized theorem. The new constants remain impractical for brute-force policy.

A stronger subpower-density corollary (all inequalities analytical): let $t=\log_2 n\ge4096$, $D=\lfloor\sqrt t/4\rfloor\ge16$, and $n/p\le 2^{-8\sqrt t}$. We have $15\sqrt t/64\le D\le\sqrt t/4$. For $R=4D-2$, $K<2^{4R+4}\le2^{16D+4}$. To check the former bound, $3^{2R+1}<2^{4R+2}$ and the remaining quadratic terms are at most $2^{4R+3}$ for $R\ge2$ (check at 2 then each increment doubles the quadratic bound at most), so their sum fits. For $D\ge16$ we have $\log_2(R+1)\le D/2$ and $\log_2(4R)\le D$. These follow at 16 and persist since the powers of two grow faster. Consequently $M_-\le2^{2D^2}$, $M_+\le2^{10D^2}$, $R^{2D}\le2^{D^2}$ and $L\le2^{12D^2}$ (use $3(D+1)\le2^{D^2}$). Also $4C_D\sqrt{\ln n/n}\le2^{32+2\log_2 t-t/2}\le2^{-8\sqrt t}$, checking at 4096 and differentiating the exponents thereafter. Thus $\lambda\le2^{1-8\sqrt t}$. The first term $K\lambda\le2^{5-4\sqrt t}<1/2$; the second has log2 at most $t+12D^2+D(1-8\sqrt t)\le-t/8+\sqrt t/4<-1$. This gives a fully explicit intermediate-density theorem with a density threshold tending to zero more slowly than any power of $n$ (the large-prime conclusion itself is already known using dense-range literature).

## H. The actual asymptotic chain and bottleneck

Read primary Bedert–Bucić–Kravitz–Montgomery–Müyesser, arXiv:2508.18254v1, §9, https://arxiv.org/html/2508.18254v1. Theorem 9.11 gives a **specific exponent** $\gamma=2^{-20}$ but a merely sufficiently large group-order threshold. It implies all $n\ge p^{1-\gamma}$ for sufficiently large $p$. Their §9.10 invokes Theorem 7.1 (derived from Müyesser–Pokrovskiy random Hall–Paige), itself quantitative in density exponent but with unspecified sufficiently-large order; other high-probability regularity and absorption parameters remain to be made effective. Therefore a fully numerical global P0 is not established by this note.

For sparse/intermediate only, take $T_0=2^{46}$, $N_0=2^{T_0}$. For $n\ge N_0$ with $n\le p^{1-\gamma}$, $n/p\le n^{-\gamma}\le2^{-8\sqrt{\log_2 n}}$ because $\log_2 n\ge (8/\gamma)^2=T_0$. For smaller $n$, if $p>N_0^{N_0}=2^{T_0 2^{T_0}}$, the elementary simultaneous pigeonhole rectification (partition each coordinate of residues scaled by $0,1,\ldots,p-1$ into $n$ intervals; two vectors share one of at most $n^n$ boxes) supplies a nonzero multiplier taking every residue to an integer of absolute value $<p/n$. Every subset sum has absolute value $<p$; an integer ordering with no proper zero interval thus transfers. The needed integer-order theorem is Kravitz, arXiv:2407.01835v2 Theorem 1.3, https://arxiv.org/html/2407.01835v2 (its proof even gives two-sided ordering). Handle $n=1$ trivially. This is a conservative explicit sparse+middle threshold ONLY. For p above it we still require the dense theorem's unspecified group-order threshold. Even the explicit number is far beyond feasible checking. Efficient next path: specialize BBKMM 9.11 to prime group (its subgroup H must be the whole group for nonempty S) and replace the near-full-order Hall–Paige step by direct constructions, or develop a genuinely much stronger quantitative local repair (e.g. cut-specific anti-concentration replacing worst-case constants). More brute-force prime layers will not bridge this gap.

## I. Reproducible checks

`threshold-check.js`, `signature-check.js`, `controls.json` are companion files. Hosted JS V8 tests, bounded, no computer spending:
- 36 independent signature enumeration configurations, 1,923,468 exact admissible disjoint-transposition permutations, check literal queried interval sets against signature classes, separate count of local and cut options. Both directions and general R,D. Some configurations use small n unrelated to theorem thresholds because they test only the combinatorial lemma. 
- 6,732 literal local subset comparisons verify distinctness for two different partners on either side.
- 3000 seeded shuffled sets with $D=1,2$ and $n=10R$, test B0/B1/B2 then actual eligible repair swaps; 2736 successful checked orders, including 28 actual repair steps (most controls had no B). Zero invariant or literal final witness errors. These finite controls are not substitutes for the analytic proof.
- Six exact-integer threshold certificates. Numeric logs only used for search/reporting. 
No claim of solving unrestricted #475, no proof of strong case when total nonzero, no global explicit P0. 
