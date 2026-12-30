# An explicit finite cutoff for all cardinalities in Graham's prime-field rearrangement conjecture

Josep Tormo Costa (MathMining), with ChatGPT Dot and independent native AI research agents, 30 December 2026.

**Quantitative partial result, not a resolution of Erdős #475.** Pham–Sauermann and earlier work already establish the qualitative assertion for sufficiently large primes. We make an intentionally enormous numerical cutoff explicit in the prime field. No claim of priority for the qualitative theorem or of optimality.

## Statements

**Theorem 1.** If the prime $p$ is at least $2^{2^{343}}$, every subset $S\subseteq\mathbb F_p\setminus\{0\}$ admits an ordering whose nonempty partial sums are all distinct. This is the original weak formulation; if the total is zero, the order corresponds to a simple cycle. This result does not settle all primes below the cutoff.

**Theorem 2 (effective near-full range).** For odd prime $N\ge 2^{10^{19}}$, every $S\subseteq\mathbb F_N^*$ with $|S|\ge N-N^{1-10^{-6}}$ has such an ordering. For nonzero total the outer construction gives a path including its initial vertex.

Use the random path-factor lemma described below, established using the explicit low-density robust exact matching in [hall-paige.md](hall-paige.md), surplus-colour matching in [surplus.md](surplus.md), fixed permutation routing and layer assembly in [routing.md](routing.md), and additive path stitching in [outer.md](outer.md).

## Quantitative path-factor lemma

Let $L=\ln N$, $t=2\lfloor L^7\rfloor$, $q=1/(2t)$, $r=(t-1)q$, $e=N^{1-10^{-7}}$. Independently at each vertex choose a categorical part $V_0,V_t,M,\text{other}$ with densities $q,q,r,1-2q-r$. Independently sample $C$ of density $tq=1/2$ in the separate colour role. With probability at least $3/4$, the following holds simultaneously for all edited, pairwise disjoint vertex parts $V'_0,V'_t,M'$ and colour set $C'\subseteq\mathbb F_N^*$, each part within symmetric difference $e$ of the corresponding sample, and satisfying
$$
 |V'_0|=|V'_t|=k,\quad |M'|=(t-1)k,\quad |C'|=tk,\quad \sum C'=\sum V'_t-\sum V'_0.
$$
Every prescribed bijection $V'_0\to V'_t$ is realized by disjoint length-$t$ paths using precisely the designated interior vertices and all colours $C'$ as successive differences.

The random original endpoint roles are categorical, not independent; their marginal Bernoulli laws and the independent colour roles are exactly the hypotheses of our two matching lemmas. We do not union-bound over possible edited subsets or permutations. The auxiliary random thinnings and routing pools are good simultaneously for all edits. Projection of the good event onto the original sampling space preserves the lower probability bound.

### Numerical verification for the layer assembly

Put $F=N^{.6}$, $E=e+F+1\le2N e^{-10^{-7}L}$, $d=2\lceil\log_2N\rceil\le4L+2$, $m=5d+2$, $a=t-m$. The elementary routing hypotheses in routing.md hold at $L\ge5\cdot10^{18}$ (already at $5\cdot10^{11}$ apart from the surplus and exact-matching bounds). All original parts are within $F$ of expected size by Hoeffding; there are fewer than $3t+10<N$ parts. Hence any allowed $k$ has $|k-qN|\le E$. In particular $.9qN\le k\le1.1qN$, so $k>0$. The density correction is essential: original colour density is $tq$, not $r$; ordinary vertex density is $(r-\delta-4q)/(a-4)$, ordinary colour density $(tq-\delta-3q)/(a-3)$ with $\delta=1/32$. Both lie in $[.9q,q-\delta q]$.

Set $\gamma=10^{-8}$, $E_s=\lceil N^{1-\gamma}\rceil$, $J=\lceil k\exp(-\gamma L/8)\rceil$. Use $b=J$ in routing.md and $\zeta=J/(k+J)$. For every one of the $a-1$ ordinary matching triples, set the upper-density parameter of surplus.md to $q$, even if none of its densities equals q. Then $E_s\ge3E$ since $9\cdot10^{-8}L>\ln 6$. We have $t\le2L^7$, $q\ge1/(4L^7)\ge L^{-9}$, $J/k\le e^{-\gamma L/8}+1/k\le.1$, and $(a-1)J<k$ since $2L^7(e^{-\gamma L/8}+1/k)<1$. With the definitions of surplus.md,
$$
 \beta\ge.7q,\quad \alpha=\beta-qJ/k\ge.6q\ge N^{-1/600},\quad r_s=qJ/(8k).
$$
The lower bound on $\alpha$ follows from $L/600>7\ln L+\ln(4/.6)$. Also
$$
 r_s^2\alpha N\ge (.6/4096)L^{-21}N e^{-\gamma L/4}\ge10^5 E_s
$$
because $E_s\le2Ne^{-\gamma L}$ and $3\gamma L/4>21\ln L+\ln(2\cdot10^5\cdot4096/.6)$. Uniform one-sided losses are at most $3E$; union bound for at most $Nt$ choices of k and layer triple gives total failure at most $100 N^3 t \exp(-N^{.2}/8)<1/8$. The original colour set is independent of the joint endpoints, so the lemma's sampling conditions hold.

The exact matching uses one fixed original q-random triple $(V_2,V_3,C_2)$. The total symmetric difference after redistribution is at most
$$9E+2(a-1)J\le24Ne^{-\gamma L/8}< H=N^{1-10^{-10}}.$$
The first inequality uses $J\le1.1qN e^{-\gamma L/8}+1$, $2tq=1$, and $9E\le18Ne^{-10^{-7}L}$; the final inequality follows from $(\gamma/8-10^{-10})L>\ln 24$. The actual directed matching uses the sign convention $(-V'_2,V'_3,-C''_2)$; its colour role is zero-free. This matters: an exact difference matching between disjoint endpoints cannot use zero. No assertion is made for edited sets with zero difference colour. The hypothesis $s=q\ge L^{-9}$ in hall-paige.md holds. Its event is uniform in all edits, so it need only be imposed ONCE, not once per k. Failure is $<20/N<1/8$. More precisely, the sum of the surplus bound, routing pool failure, size failures and $20/N$ is $<1/4$: at the stated cutoff each exponential union is $<1/N$, even after its indicated polynomial prefactor. For example $e^{.2L}/8>5L+100$ follows from $e^x\ge x^2/2$ at $L\ge5\cdot10^{18}$; the cubic estimate $e^L\ge L^3/6$ covers routing pool exponents $2^{-79}N$. Thus routing.md supplies the lemma with no asymptotic probability constants.

All comparisons involving $uL-v\ln L-w$ are strict at $L=5\cdot10^{18}$ (use $\ln L<44$ there) and increase thereafter by differentiation, as $u>v/(5\cdot10^{18})$. The additional inner HP bound is $42021\ln L+\ln100000<10^{-11}L$; at the left endpoint the left side is below 1.85 million and the right side is 50 million. No numerical experiment with such astronomically large fields is intended.

## Joining all cardinalities

The elementary construction in outer.md uses the lemma twice with the same four-way vertex distribution and independent fair split of the colour role (each call has the stipulated marginal law; no independence between the calls is needed). Together with elementary concentration and a colour swap, there is a good realization. The reverse factor uses $k=\ell-1$; the forward factor uses $k=\ell$. Their union is a single rainbow path. For zero total remove one colour and restore it as the final edge, as detailed in outer.md. This gives Theorem 2.

For smaller cardinalities we rely on our previously released complete proof of the explicit below-thin-top range: [An explicit range of Graham sequenceability for very large primes, immutable version](https://github.com/jotorcos/erdos-results/tree/712ed8e1ea1a896d134016cbe215637a7efd760e/475/explicit-density-cutoff-and-matching-2026-12-30), Theorem B. That package proves (1) small-cardinality signed-core transfer and full-rank/Hadamard obstruction up to $n<2^{335}$; (2) explicit Pham–Sauermann local repair in $2^{335}\le n\le p^{2/3}$; (3) the cut-signature subpower criterion up to $p^{1-1/30000}$; and (4) the moderate-dense explicit balanced-deletion matching and absorption chain for $p^{1-1/30000}\le n\le p-p^{1-10^{-6}}$. Its proof and all companions are publicly accessible at that exact commit. Since $2^{343}>10^{19}$, the two intervals overlap at $p-p^{1-10^{-6}}$ for every $p\ge2^{2^{343}}$. Theorem 1 follows.

## Scope, prior work and validation

Pham–Sauermann [arXiv:2602.15797v1](https://arxiv.org/abs/2602.15797) combined with prior work already proves the qualitative sufficiently-large-prime statement. The contribution considered here is only the explicit numerical replacement of the remaining qualitative cutoffs, using prime-specific matching gadgets and the adapted layer parameters; we do not claim first proof of the asymptotic theorem. The exact random matching and sorting strategy originate in Müyesser–Pokrovskiy [arXiv:2204.09666v3](https://arxiv.org/abs/2204.09666) and the large-set argument in Bedert–Bucić–Kravitz–Montgomery–Müyesser [arXiv:2508.18254v1](https://arxiv.org/abs/2508.18254). The recent Lu–Wang–Zhang [arXiv:2612.44549v1](https://arxiv.org/abs/2612.44549) proves a different asymptotic dense complete-mapping theorem for arbitrary large-density sets; it does not supply the low-density random layer thresholds used here. Targeted searches do not establish exhaustive priority.

The mathematical proof establishes the threshold, while the provided checkers verify small finite algebraic identities, routing, exact-cover combinatorics and numerical constants. The actual field sizes are far beyond simulated sizes. The manuscript was internally independently audited by multiple AI reviewers; no external verdict yet. The conjecture for all primes remains open. This is not a claim of practical tractability or an estimate of the percentage of the conjecture solved.
