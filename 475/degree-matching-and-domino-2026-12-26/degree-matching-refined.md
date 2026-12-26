# Refined degree–matching criteria for Graham orderings
**Josep Tormo Costa (MathMining; AI-assisted research), 26 December 2026, v1.0**

Let A be a finite set of n distinct nonzero elements of an arbitrary abelian group. An atom is a minimal nonempty zero-sum subset; let d≥2 upper-bound the number of atoms containing a single label, and let r≥1 be the maximum number of pairwise disjoint atoms. If r=0, any order works.

**Theorem 1 (arbitrary total).** Each of the following is sufficient for an ordering with no proper nonempty zero-sum interval:
- r=1 and n≥2d+2;
- d≥4, r≥4 and n≥4dr, improved to n≥3dr for d≥6;
- d=3, r≥152 and n≥7r; for 58≤r<152, n≥ceil(15r/2); for 34≤r<58, n≥8r; for 18≤r<34, n≥9r;
- the finite-parameter thresholds in the tables below.

In particular for nonzero total this is strong sequenceability; for zero total only the full interval has sum zero. No linearity, torsion, native atom size, or inverse-free assumption. This refines our [earlier n≥8dr sufficient bound](https://github.com/jotorcos/erdos-results/tree/96112fa1107ab6ed9352dba27601f68dc08b4620/475/linear-and-degree-2026-12-26). It is not a solution of unrestricted #475, nor an optimal threshold claim.

## 1. Uniform permutation: finite table and matching one

For a fixed l-subset the probability of being a contiguous interval of a uniform permutation is w(l)=(n-l+1)/binom(n,l)=(n+1)/binom(n+1,l). In particular w(2)=w(n-1)=2/n and w(l)≤6/[n(n-1)] for 3≤l≤n−2. Every proper zero subset is a disjoint union of ≤r atoms.

For r=1 the atoms are pairwise intersecting. There is at most one (n−1)-atom (its omitted label must equal the total s). If a pair atom exists there are at most 2d−1 atoms overall, including this pair. If an (n−1)-atom also exists, the expectation is ≤4/n+6(2d−3)/[n(n−1)]; otherwise it is ≤2/n+6(2d−2)/[n(n−1)]. Both are strictly below 1 at n≥2d+2 (substitute n=2d+2 and clear denominators). If no pair exists and no (n−1)-atom, there are ≤dn/3 atoms, so the bound is 2d/(n−1)<1. If an (n−1)-atom exists the remaining atoms use at most dn−(n−1) incidences, so the bound is 2/n+2((d−1)n+1)/[n(n−1)]<1 at n≥2d+2. An atom equal to A, if present, is not a proper interval and precludes any other atom.

For r≥2 let p≤r be the actual number of two-element atoms (the inverse pairs), disjoint by distinctness. Choose a of these pairs and b disjoint nonpair atoms, with a+b≤r. The number of resulting unions is bounded by

    binom(p,a) floor( product_{j=0}^{b−1} max(0,floor((dn−2p−2a(d−1)−3j(d−1))/3)) / b! ).

Indeed each paired label has capacity d−1 for nonpair incidences and each other label capacity d. After deleting a selected full pairs the total available upper capacity decreases by 2a(d−1). Each chosen nonpair atom uses at least 3 distinct labels, each carrying capacity at least d−1, so the remaining capacity upper bound decreases at least 3(d−1) per selection. Divide ordered b-tuples by b!. This is a count by allowed capacity, not a lower bound on actual degrees. Different partitions of a union may be counted repeatedly, which is safe.

Choose a cutoff h≥1. For a proper zero subset of size n−k with k<h, the complement is a k-subset of sum s. There are at most floor(binom(n,k−1)/k) such subsets, since each (k−1)-subset determines at most one remaining label and every solution is counted k times. Their expected interval mass is at most sum over 1≤k<h of this count times w(n−k). All other zero unions have l≤n−h and l≥L=2a+3b; discard types L>n−h. If b=0 use w(L) exactly, otherwise use max(w(L),w(n−h)), by log convexity of w. Sum over the preceding counts. The minimum over cutoffs h is a valid bound for each actual p. Take the maximum over p≤r.

The exact finite checker uses n!, integer weights (n−l+1)l!(n−l)!, and h up to min(n−2,2r+4). For every (d,r) row it checks each n below 8dr and at least the displayed threshold, so the preceding n≥8dr theorem takes over above that range. A second implementation recomputes the d=3 rows. The table gives sufficient n; an estimate failing below a threshold is not a counterexample.

| d \ r | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---:|---:|---:|---:|---:|---:|---:|---:|
|2|19|28|35|44|52|62|73|
|3|23|33|43|53|65|78|92|
|4|27|38|49|61|74|89|105|
|5|30|42|53|68|83|98|115|
|6|33|45|59|73|88|107|127|
|7|36|49|63|77|96|114|133|
|8|38|52|66|83|101|119|142|

The next section improves the d=3 row at r=8 and reaches all larger matching numbers; Section 4 gives additional all-ranges improvements.

## 2. Biased endpoints

We recall the earlier endpoint sampler and give precise sharper bounds. Fix J with n>3J, J+2≤(n+1)/2, J+1≥r. Take J initial labels, each new prefix chosen uniformly from remaining labels excluding the unique increment (if present) that would make its sum s. Next take J final labels in reverse order, excluding at most J+1 increments which would make the growing suffix sum s−P_i for 0≤i≤J, where P_i are the initial prefix sums. Fill the unassigned middle uniformly. Thus no proper zero interval with complement length ≤J exists: its complement is a prefix and suffix with total s. The density relative to uniform permutations is at most

    L(n,J) = n/(n−J) product_{i=0}^{J−1} (n−J−i)/(n−2J−i−1)
           ≤ exp(J/(n−J)+J(J+1)/(n−3J)).

Set D=n−3J. For l≤J+1, the probability of a specified assignment of l distinct labels to specified positions is at most D^(−l): sample ends in their specified order, then reveal any designated middle positions first. After exclusions every designated revelation has ≥D allowed choices (at the last designated middle revelation there are ≥n−2J−l+1≥D labels). Unspecified earlier revelations do not change this upper bound. So a fixed l-set is an interval with probability ≤(n−l+1)l!/D^l, or ≤n l!/D^l if convenient. Both bounds decrease with l in this short range.

There are at most M=floor((dn+r)/3) atoms, and ≤r inverse pairs. All-pair unions of t atoms have length 2t; other unions length ≥2t+1. Thus the short expectation is bounded by the sum of

    A_t = n binom(r,t)(2t)!/D^(2t)               (2t≤J+1),
    B_t = n binom(M,t)(2t+1)!/D^(2t+1)          (2t+1≤J+1),

for t≤r; counting extra all-pair unions in B is safe. Alternatively split a pairs and b other atoms with length minimum l0=2a+3b, using count binom(r,a)(dn/3)^b/b!, or for known actual p use binom(p,a)binom(floor((dn−2p)/3),b). Bound by the short interval probability at l0. Middle intervals have length between J+2 and n−J−1. Their uniform interval probability is at most (n+1)/binom(n+1,J+2). The number of distinct unions of at most r atoms is ≤r binom(M,r) (when M≥2r, as in all uses). The middle mass is therefore at most

    L(n,J) (n+1) r binom(M,r)/binom(n+1,J+2).

## 3. Degree three: exact finite and infinite ranges

For d=3, M=n+floor(r/3). The following bounds for fixed r and J decrease as n increases. For the middle mass this follows factor by factor for L; the remaining ratio under n↦n+1 equals (M+1)(n−J)/((M+1−r)(n+1))≤1 since (M+1)(J+1)≥r(n+1). For A_t and B_t, n and each binomial factor increase by ratios at most (1+1/D) and (1+1/D)^t, respectively, whereas the denominator increases by (1+1/D)^(2t) or ^(2t+1); the A binomial is constant. The same argument applies to the split bound when m=n−ceil(2p/3) (ratio of binomial factor with top m is bounded by (1+1/D)^b because m−b+1≥D in the checked ranges). With l0≥2a+3b, l0≥b+1 for any nonempty union, so the shorter numerator n−l0+1 also gives the monotone bound. For the split n^b/b! bound the monotonicity is immediate from n^{b+1}/(n−3J)^l0. Consequently each exact row need only check the smallest n.

For pair atoms we can do better than A1 by distinguishing their two consecutive positions. The initial J positions permit at most J such choices of starting position and each specified label has conditional probability ≤1/(n−J); the final J positions and at most two seams contribute at most J+2 positions with denominator D; inside the middle, expose the two labels first with denominator ≥n−2J−1. This gives the replacement

    A1' = 2r [J/(n−J)^2 + (J+2)/D² +(n−2J)/(n−2J−1)^2].

At fixed J each term decreases with n. All other A/B and middle bounds are unchanged.

The exact finite checks give:
- r=8,…,17: n≥88,97,105,113,122,129,137,146,153,161 respectively. For 18≤r≤33 use n=9r. The split bound binom(r,a)n^b/b! and the sharper A1' checks (in overlapping ranges) suffice.
- r=34,…,57: n=8r, using A1'. The checker also verifies overlapping r up to79; together with smaller rows it verifies 74 exact rows, worst floor ppm998396 at r34,J48.
- r=58,…,151: n=ceil(15r/2), using A1'. 942-row check of r58..999 (including overlapping weaker bounds above 151), worst floor ppm998283 at r58,J81.
- r=152,…,999: n=7r, using A1'. 848 rows, worst floor ppm998945 at r179,J238.

All exact J choices appear in the checkers; monotonicity means these are full all-n results, not just verified individual cardinalities.

For r≥1000 choose J=floor(4r/3). By monotonicity it suffices to take n=7r, D≥3r and M≤22r/3. Then A1'<.842, by bounding J≤4r/3 and 1/r≤.001 in its three summands. A2≤1.038/r and for t≥2 the ratio A_{t+1}/A_t=2(r−t)(2t+1)/D²≤(r+1/2)^2/D²<.112. Thus the remaining sum A<.002.

B1≤308/(27r)<11.408/r. The ratio B_{t+1}/B_t=2(M−t)(2t+3)/D² is <.413 for t≤r/8. Hence the early sum through floor(r/8)+1 is <.020. For the later tail use binom(M,t)≤M^t/t! and AM–GM on (2t+1)!/t!: the t+1 factors are t+1,…,2t+1 with mean 1.5t+1. Therefore

    B_t ≤ n(1.5t+1)/D · [M(1.5t+1)/D²]^t ≤ 3r (.816)^t

throughout t≤J/2, since 1.5t+1≤r+1. Summing t≥floor(r/8)+1 gives at most 3r(.816)^(floor(r/8)+1)/.184 <.001. Check the first block r=1000..1007 at its last value, then each block decreases by a factor at most (1015/1007)·.816<1. Overlap of early and late ranges only enlarges the bound.

For the middle, use the same exact density product L, but telescope its suffix denominator:
    
    L = n/(n−J) · (n−2J)/(n−3J) · product_{i=0}^{J−1}(n−J−i)/(n−2J−i).

The first two factors together are <2. The logarithm of the last product is bounded by the integral from 0 to J of log((n−J−x)/(n−2J−x)), since the integrand increases in x. Increasing J to 4r/3 only increases this bound. With F(x)=x(log x−1), the integral at n=7r is r[F(17/3)−2F(13/3)+F(9/3)]. Use the binomial entropy inequalities exp(N H(k/N))/(N+1)≤binom(N,k)≤exp(N H(k/N)), with H(x)=−x log x−(1−x)log(1−x). They follow by evaluating the binomial distribution at its mode k with parameter k/N (maximum term ≥1/(N+1)). The numerator ≤exp((22/3)r H(3/22)), since M≤22r/3 and x H(r/x) increases in x. The denominator ≥exp(7r H(4/21))/(7r+2) since J+2≥4r/3+1 and below half. Combining the entropy and integral gives an exponential base c satisfying

    c³ = 17^34·9^9·22^22·4^4/(13^26·3^3·19^19·21^21) < (.94)^3.

The exact integer inequality is checked explicitly. Thus the middle mass is at most 4(8r+2)^2 r(.94)^r <.001 at r=1000, and decreases, with consecutive ratio ≤.94(1001/1000)^3<1. The total is <.842+.002+.020+.001+.001=.866, as required.

## 4. General degree d≥4, n≥4dr, r≥4

Take J=2r, D=n−6r and K=n/r. We use the earlier middle calculation, recalled here to fix the constants. Since M≤(dn+r)/3≤.344dn for d≥4 and K≥16, bound binom(M,r)≤M^r/r!, binom(n+1,2r+2)≥(n−2r)^(2r+2)/(2r+2)!, and L≤exp((4r+4)/(K−6)). Let c=2+2/r. The middle mass is at most

    c² (K+1)r²/(K−2)^2 · [ .344 c d K/(K−2)^2 · exp((4+4/r)/(K−6)) ]^r.

If desired multiply by (2r+2)!/[r!(2r+2)^(r+2)] (the foregoing expression used the cruder factorial ratio (2r+2)^(r+2)). The prefactor and base decrease with increasing K at fixed d, and replacing d by K/v when K≥vd (v=3 or 4) only enlarges the base, which then still decreases with K. The lower endpoints are K=16 for v=4,d≥4 and K=18 for v=3,d≥6.

For 4≤r≤9 bound short mass using the split count:

    S = sum_{0<a+b≤r, l0=2a+3b≤2r+1} n binom(r,a)(dn/3)^b l0!/[b! D^l0].

Replacing d by K/v gives terms proportional to K^(1+2b)/(K−6)^l0, decreasing in K since l0≥1+2b. Evaluate at K=16,d=4 or K=18,d=6. With the exact factorial-ratio improvement for the middle, the rational upper-rounding checker gives the following ceil parts per million.

| r | 4dr short | 4dr middle | 4dr total | 3dr short | 3dr middle | 3dr total |
|---:|---:|---:|---:|---:|---:|---:|
|4|918154|60260|978413|892378|102949|995326|
|5|776818|21839|798656|742448|45095|787542|
|6|690782|7435|698217|650902|18557|669458|
|7|632592|2420|635012|588650|7301|595951|
|8|590545|762|591306|543505|2777|546281|
|9|558663|234|558896|509181|1029|510209|

The total columns use a single upward rounding of the exact rational sum. The exponential bounds use the Taylor polynomial through degree 8 plus (x^9/9!)/(1−x/10) for x≥0 in these ranges.

For r≥10 and K≥4d, K≥16, A1≤.32 and ratios ≤(r+1/2)^2/(100r²)≤.011025, so sum A<.324. B1≤2.08/r: substitute M≤r(K²/4+1)/3 into 6nM/D³ and evaluate at K=16. The same monotonic expression gives the B ratio ≤(2/3)(K²/4+1)(2t+3)/(r(K−6)^2)≤.996667<1 for t≤r−1 and r≥10 (even using 2t+3≤2r+3). The first two ratio bounds are 13/(6r),91/(30r). Thus sum B≤(2.08/r)[1+13/(6r)+(r−2)(13/6)(91/30)/r²]<.4. The middle base upper bound .344·2.2/4·(16/14)^2 exp(.44)<.39, prefactor <.42r², gives middle <.01 at r10 and decreasing. Total <.734.

For K≥3d, d≥6, K≥18, use M≤r(K²/3+1)/3 instead. A1≤.25 and ratios <.008, so sum A<.253. B1≤2.271/r, ratio upper sequence R_t=109(2t+3)/(216r). The first two ratios ≤2.524/r,3.533/r. For t≥3..r−1, the product of R_t is at most [109(r+5)/(216r)]^(r−3)<1 by AM–GM. Because R_t increases, each partial product is bounded by the maximum of the two endpoints (1 and this full product). Hence every B_t for t≥3 is at most B3's upper bound. Sum B≤(2.271/r)[1+2.524/r+(r−2)·2.524·3.533/r²]<.45. Middle base .344·2.2/3·(18/16)^2 exp(4.4/12)<.47 and prefactor <.36r², giving <.019 at r10 and decreasing. Total <.722. This completes the proof.



## 5. Scope and attribution

Prior sequenceability work includes [Costa et al. (2022)](https://arxiv.org/abs/2203.16658), [Costa et al. (2026)](https://arxiv.org/abs/2603.20961), [Pham–Sauermann](https://arxiv.org/abs/2602.15797), [New bounds](https://arxiv.org/abs/2602.19989), and [Kuang–Wang](https://arxiv.org/abs/2612.02209). The 2026 Costa et al. preprint claims unconditional small-cardinality results, so our small sufficient thresholds alone are not new existence claims for those cardinalities. The contributions are the structural bounds at arbitrary size and degree, not unconditional asymptotics. Targeted searches did not locate these exact bounds; no absolute priority claim. Josep Tormo Costa directs and authorizes MathMining; developed and internally audited by ChatGPT and independent AI mathematical agents. No external referee verdict claimed.

