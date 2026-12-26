# Zero-total sets of atom degree at most three are sequenceable
**Josep Tormo Costa (MathMining; AI-assisted research), 26 December 2026, version 1.0**

Let \(A\) be a finite set of distinct nonzero elements of an abelian group. An atom is a minimal nonempty zero-sum subset, and the atom degree of a label is the number of atoms containing it.

**Theorem.** Suppose \(\sum A=0\) and every atom degree is at most three. If \(|A|\ge14\), there is an ordering with distinct nonempty partial sums. This holds in **any abelian group**, with no linearity, intersection, atom-size or matching-number restriction. In a prime field the same conclusion holds for every cardinality, by the known small-size result of Costa–Della Fiore–Ollis–Rovner-Frydman for sizes through 12 (and its zero-total size-13 corollary). In particular, in prime fields every set whose atom degrees are all exactly three has a valid order: for \(p\ne3\), summing all atom equations gives \(3\sum A=0\); the remaining small fields are immediate.

This is a computer-assisted structural theorem: the large-cardinality argument below is analytic, and the finite part is an integer-arithmetic check of probability bounds, not an enumeration of group elements. It extends our earlier degree-two and degree/matching criteria, but does not settle the unrestricted problem or all mixed-degree nonzero-total sets.

## 1. Circular permutations and inverse pairs

Write \(n=|A|\), and let \(p\) denote the number of **distinct-label** inverse pairs \(\{a,-a\}\) contained in \(A\) (here \(p\) is a pair count, not the field characteristic). They are disjoint. Let \(R=n-2p\) be the number of remaining labels. These remaining labels have zero total and no inverse pair, hence \(R=0\) or \(R\ge3\).

For a circular random permutation, failure means that a proper nonempty consecutive circular interval has zero total. Its complementary interval is also zero-total, so it suffices to rule out lengths \(\ell\le n/2\). At length \(n/2\), count such intervals with weight \(1/2\), because a zero interval and its complementary interval both occur. At other lengths use weight one. Thus any failure contributes at least one to the weighted count. Single labels cannot be zero.

Let \(P(m,j)\) count linear permutations of \(m\) labels in which none of \(j\) specified disjoint inverse pairs is adjacent. Let \(C(m,j)\) count the analogous oriented cyclic permutations modulo rotation. By inclusion-exclusion and contracting \(i\) specified adjacencies, for the ranges used here
\[
 P(m,j)=\sum_{i=0}^j(-2)^i\binom ji(m-i)!,\qquad
 C(m,j)=\sum_{i=0}^j(-2)^i\binom ji(m-1-i)!.
\]
We apply the cycle formula only to \(m=n\ge14\); the path formula permits \(m=0\). The probability \(q\) that no native inverse pair is adjacent in the circle is \(C(n,p)/(n-1)!\).

For a fixed label set \(S\) of size \(\ell\le n/2\), the probability that it is contiguous in the circle is \(n/\binom n\ell\). Conditional on this event the linear orders inside and outside are independent uniform orders. If \(S\) contains \(a\) full inverse pairs and its remaining labels meet \(T\) other pair classes once each, its complement contains \(p-a-T\) full inverse pairs. Ignoring adjacency restrictions across the two endpoints can only increase the probability that no inverse pair is adjacent. Thus the probability that \(S\) is contiguous AND the circle has no adjacent inverse pairs is at most
\[
 \frac{n\,P(\ell,a)P(n-\ell,p-a-T)}{n!}.
\]
This follows after cancelling the factorials of the inside and outside orders. In the sums below multiply by \(w_\ell=1\) if \(2\ell=n\), and \(2\) otherwise. With common denominator \(2n!\), the factor \(n\) cancels from the comparison with \(q=nC(n,p)/n!\). We must bound the sum of the remaining integer weights by \(2 C(n,p)\).

## 2. Canonical inverse-pair removal and finite bounds

Every zero set \(S\) contains some complete inverse pairs. Remove **all** of these, then decompose the zero-sum remainder into disjoint nonpair atoms. Each remaining atom uses at most one label of any pair class, and jointly they never use both signs in any class. Let the number of complete pairs be \(a\) and the number of nonpair atoms in such a decomposition be \(b\). We may overcount different decompositions. Exclude \((a,b)=(0,0),(1,0)\), since empty sets do not matter and single adjacent pairs are already excluded by conditioning on the event of probability \(q\).

### 2.1 Sizes 20–40

Fix the \(a\) selected inverse pairs. The nonpair-atom incidence capacity on all remaining labels is at most \(3n-2p-4a\): each paired label has at most two nonpair incidences and each other label at most three. Set \(M_a=\lfloor(3n-2p-4a)/3\rfloor\). Every nonpair atom has at least three labels. In an ordered choice of \(b\) nonpair atoms, after choosing an atom delete all its labels and the opposites of any paired labels used. This loses at least nine units of incidence capacity, since each residual label removes capacity three and each paired class capacity four. Thus the number of unordered choices of \(b\) atoms is bounded by
\[
 D_b(a)=\left\lfloor\frac{\prod_{j=0}^{b-1}\max(0,M_a-3j)}{b!}\right\rfloor.
\]
This bound concerns the number of atom choices, not actual realized equations. With \(\ell\ge2a+3b\), the outside contains at least \(\max(0,p+a-\ell)\) full pairs. The probability of avoiding adjacent pairs in a linear permutation decreases as the specified number of disjoint pairs increases. Use the maximum of
\[
 w_\ell P(\ell,a)P(n-\ell,\max(0,p+a-\ell))
\]
over \(2a+3b\le\ell\le\lfloor n/2\rfloor\), taking only \(\ell=2a\) if \(b=0\). Multiplying by \(\binom paD_b(a)\) and summing gives an upper bound on the integer weight in §1. The accompanying exact checker verifies the strict inequality for all 310 feasible \((n,p)\) in \(20\le n\le40\) (worst ratio, rounded down to six decimals, 0.984209 at \(n=20,p=10\)). No test case with \(R=1,2\) is needed.

### 2.2 Sizes 14–19: recursive incidence bound

Here a slightly stronger finite check is needed. Fix the original \(n,p,R\). During an ordered choice of nonpair atoms, suppose \(x\) paired classes and \(y\) residual labels remain available. On using a paired label, both signs of its class cease to be available for subsequent atom choices. The number of selected nonpair labels is \(L=p-x+R-y\).

At the end, one can add \(a\) full pairs from the \(x\) unused classes. Define the integer weight
\[
 W(x,y)=\sum_{a:\ 2(L+2a)\le n} w_{L+2a}\binom xa
 P(L+2a,a)P(n-L-2a,x-a),
\]
where \(0\le a\le x\), and if \(L=0\) take \(a\ge2\). This is the weight in §1 summed over all choices of remaining full pairs. Define \(F_0=W\); if \(L+3b>n/2\), set \(F_b=0\). Otherwise bound the total over all possible ordered choices of \(b\) further atoms by the following dynamic program.

A nonpair atom type \((t,u)\) uses \(t\) distinct pair classes and \(u\) residual labels; \(t+u\ge3,\ t\le x,\ u\le y\). Its weight is \(F_{b-1}(x-t,y-u)\). The number of each type has the following upper bounds:
\[
 U_{t,u}\le
 \begin{cases}
 \left\lfloor\binom{x}{t-1}2^{t-1}\binom yu/t\right\rfloor&t>0,\\
 +\infty&t=0,
 \end{cases}
\qquad
 U_{t,u}\le
 \begin{cases}
 \left\lfloor\binom xt2^t\binom{y}{u-1}/u\right\rfloor&u>0,\\
 +\infty&u=0.
 \end{cases}
\]
Indeed, deleting one of the \(t\) paired labels (or one of the \(u\) residual labels) leaves a subset whose missing label is uniquely determined by the zero-sum equation. Counting the deletion choices gives these bounds. When \(u=0\), the atoms come in distinct antipodal pairs: in the available pair classes all signs remain, and the two atoms are different since they cannot themselves contain opposite pairs. Hence the count of this type is even. We can combine two such atoms into one item of cost \(2t\) and double weight, with item count at most \(\lfloor U_{t,0}/2\rfloor\).

The available paired-label incidence capacity is \(4x\), and ordinarily residual capacity is \(3y\). Thus a bounded two-resource knapsack on these types, with resource costs \((t,u)\), upper-bounds the sum of each type count times its weight, and defines \(F_b(x,y)\). No particular choice of atoms is required; all admissible counts are contained in this relaxation. The standard descending-resource bounded-knapsack recurrence is implemented in the checker (binary decomposition of multiplicities preserves every feasible integer multiplicity).

We can discard types with \(t>0,u=R>0\): an atom could not contain the whole zero-total residual as a proper subset. Also \(t=1,u=R-1\) is impossible: the single paired label would equal the omitted residual label. These restrictions use the original \(R\), not the number \(y\) still available.

If \(3\le R\le5\), the whole residual is a single atom, with no other residual-only atom: any proper zero subset and its complement would each have size at least three. Reserve one incidence of every residual label for this atom and reduce the residual capacity of all other types to \(2y\); allow the reserved atom separately only if \(y=R\). For the additional case \(n=14,p=4,R=6\), take a partition of the residual into native atoms, of sizes either \((6)\) or \((3,3)\). Again reserve one incidence in each original residual label. All nonnative residual-only atoms in the \((3,3)\) case must have size three since the residual has zero total, no pairs, and the full set is not minimal. There are none in the single-atom case. A reserved native of size \(u\) may contribute at most \(\min(m_u,\lfloor y/u\rfloor)\) copies of the weight \(F_{b-1}(x,y-u)\), where \(m_u\) is its multiplicity in the original partition. This is added to the knapsack bound and does not consume any of the unreserved incidence capacity. It remains an upper bound even when some reserved atoms have been destroyed by previous removals.

Now \(\lfloor F_b(p,R)/b!\rfloor\) bounds the integer weight of unordered choices: every actual family of disjoint nonpair atoms meeting each inverse class at most once is counted in all \(b!\) orders with identical final weight. Summing this from \(b=0\) to \(\lfloor n/6\rfloor\) yields the full bound. Exact arithmetic shows it is strictly less than \(2C(n,p)\) for all 46 feasible nonsymmetric rows (including both residual partitions at \(n=14,p=4\)). The worst ratio is 0.998561 rounded down. The code only uses integer indices, bounded type counts (well within safe-integer limits on this finite range), and BigInt objective values; it never uses floating comparisons. The symmetric cases use §3.

## 3. Sets consisting exclusively of inverse pairs

Suppose \(A\) is a union of \(k\) distinct-label opposite pairs. This separate argument works in every abelian group, even if the ambient group has 2-torsion (none of these paired labels is self-inverse). Choose a uniformly random class order and independent signed representatives \(x_1,\ldots,x_k\). Use
\[
 (x_1,x_2,-x_1,x_3,-x_2,\ldots,x_k,-x_{k-1},-x_k).
\]
Its nonzero prefix candidates are the \(k\) singleton values \(x_i\) and \(k-1\) values \(x_i+x_{i+1}\), followed by zero. No candidate is zero. Singleton-singleton, incident singleton-bridge and two adjacent bridges cannot collide by distinctness. A collision of a bridge with a foreign singleton corresponds to a signed triangle atom. A collision of nonadjacent bridges corresponds to a signed quartet atom (four labels from distinct classes, no opposite pair, hence any zero set of these four is minimal).

Let \(T,Q\) be the numbers of antipodal pairs of triangle and quartet atoms. Each class occurs in at most two nonpair antipodal atom-pairs (the native pair already consumes one incidence of each sign). Thus \(3T+4Q\le2k\). A triangle-pair can contribute at most three choices of its adjacent edge, each with order probability \(2/k\) and sign probability \(2/8\). A quartet-pair can contribute at most three partitions into edges, each with order probability \(4/[k(k-1)]\) and sign probability \(2/16\). Hence for \(k\ge2\) the expected number of collisions is at most
\[
 \frac{3T}{2k}+\frac{3Q}{2k(k-1)}\le1,
\]
strict except possibly when \(3T=2k\) and \(Q=0\).

In the exceptional case choose two distinct triangle-pairs. They cannot have the same three classes: after a global sign flip alignment on two signs would give \(2x=0\) for the other paired label, impossible. For disjoint supports or a single shared class, choose the two adjacent edges on private labels and signs making both collisions (align signs of the shared singleton if needed). For two shared classes \(a,b\) and private classes \(c,d\), compare the relative sign of \(a,b\) in the two relations. If it agrees, use adjacent edges \(ac,ad\), leaving \(b\) as the singleton in both; if it disagrees, use \(ab,ad\), leaving \(b\) as the singleton only in the second relation. Orient the atom-pairs so the shared signs are consistent. The two edges make a path, so there is an actual signed class permutation giving both collisions. Thus positive probability of at least two collisions, together with expectation at most one, implies positive probability of no collisions. The case \(k=1\) is immediate. This proves the symmetric case in all sizes.

## 4. Sizes at least 41

For an easier uniform bound ignore all conditioning within each other zero interval. The number of nonpair atoms is at most \(M=\lfloor(3n-2p)/3\rfloor\). A zero subset decomposes into \(a\) inverse pairs and \(b\) other atoms, of size at least \(2a+3b\). In the lower half of the cardinality range the binomial coefficient is nondecreasing. A union bound for all zero intervals other than a single inverse pair is therefore
\[
 B=\sum_{\substack{2a+3b\le n/2\\(a,b)\ne(0,0),(1,0)}}\frac{n\binom pa\binom Mb}{\binom n{2a+3b}}.
\]
The three-term Bonferroni lower bound for no adjacent pairs is
\[
 q_0=1-\frac{2p}{n-1}+\frac{4\binom p2}{(n-1)(n-2)}
       -\frac{8\binom p3}{(n-1)(n-2)(n-3)}\le q.
\]
If \(B<q_0\) there is a good circle. Finite exact arithmetic for all \(41\le n<256,\ 0\le2p\le n\) gives 16,071 successful rows, with maximum ratio \(B/q_0\) rounded down to 0.985665 (at \(42,21\)).

For all \(n\ge256\) use the total atom count \(m=p+M\le7n/6\). The single nonpair-atom contribution is at most \(n^2/\binom n3<7/n\). For a union of \(j\ge2\) atoms, bound its contribution by
\[
 f_j=\frac{n\binom{\lfloor7n/6\rfloor}j}{\binom n{2j}},\quad j\le\lfloor n/4\rfloor.
\]
Then \(f_2\le17/n\). The ratio
\[
 f_{j+1}/f_j=\frac{2(m'-j)(2j+1)}{(n-2j)(n-2j-1)},\qquad m'=\lfloor7n/6\rfloor,
\]
increases on the relevant range (its numerator increases and its denominator decreases). For \(j\le n/12\) it is at most \(2(7n/6)(n/6+1)/[(5n/6)(5n/6-1)]<3/5\). Thus the first part of the sum is at most \(42.5/n\). The remaining tail is bounded by its number of terms \(\le n/4\) times the sum of the two endpoint bounds (log-convexity from the ratios). The first endpoint is bounded by \((17/n)(3/5)^{\lfloor n/12\rfloor-2}\), and the last by
\[
 2n(n+1)(37/40)^n.
\]
For the latter use \(\binom n{2\lfloor n/4\rfloor}\ge 2^n/[2(n+1)]\), and \(\binom{m'}{\lfloor n/4\rfloor}\le(4/3)^{7n/6}3^{n/4}\) by the binomial theorem at \(1/3\). The resulting exponential base \((4/3)^{7/6}3^{1/4}/2<37/40\), verified by raising to the twelfth power. The total is bounded by
\[
 \frac{49.5}{n}+\frac{17}4(3/5)^{\lfloor n/12\rfloor-2}
       +\frac{n^2(n+1)}2(37/40)^n<1/4.
\]
The bound at 256 is less than 0.212, and all three terms are nonincreasing thereafter (for the last term the ratio of successive terms is \( (37/40)(n+1)(n+2)/n^2<1\)). The inequalities at the endpoint are checked exactly in the code.

Finally \(q_0\) decreases with \(p\) on the permitted range: its forward difference is \(-2/(n-1)+4p/[(n-1)(n-2)]-8\binom p2/[(n-1)(n-2)(n-3)]\le0\). At \(p=\lfloor n/2\rfloor\), \(q_0=1/3\) for odd \(n\); for even \(n\) it equals \(1-n/[2(n-1)]-n(n-4)/[6(n-1)(n-3)]>1/4\). Therefore \(B<q_0\), closing the infinite range.

## 5. Scope, references and reproduction

The argument above proves the cardinality-\(\ge14\) claim. For prime fields, the [2022 theorem](https://arxiv.org/abs/2203.16658v2), Theorems 1.3, 1.4 and 3.1, supply sizes through 12 for prime fields including inverse pairs. For a zero-total set of size 13 remove a nonzero label \(a\), strongly order the 12-set of total \(-a\ne0\), then append \(a\). This is the known small-size implication, not a novelty claim. We do not rely on the more recent [2026 small-set preprint](https://arxiv.org/abs/2603.20961), which states stronger fixed-cardinality results. Relevant general asymptotic work includes [Pham–Sauermann](https://arxiv.org/abs/2602.15797), [Bedert–Kravitz](https://arxiv.org/abs/2409.07403), [Kuang–Wang](https://arxiv.org/abs/2610.34424), and [Nguyen–Tran–Vu](https://arxiv.org/abs/2610.40712) (consult the quantified theorem rather than interpreting the abstract as a uniform small-cardinality result). Targeted searches did not locate the exact bounded atom-degree criterion; no absolute priority is asserted.

Run `node degree3-check.js` (Node 18 or later; no dependencies). The output is provided in `degree3-check.log`. The independent checker `degree3-independent.js` uses individual-item knapsack updates. For \(R=6\), either the full residual is its only atom, or the residual-only atoms come in \(c\) complementary pairs of triples, \(1\le c\le3\). Every residual label belongs to exactly one of each complementary pair; reserve those \(c\) incidences. With all six labels available there are \(2c\) such atoms, and with a proper available subset of size \(y\) there are at most \(\min(c,\lfloor\binom y2/3\rfloor)\), by deleting a label from each triple and using unique completion. In the medium-size branch the independent implementation chooses nonpair atoms first, accounts for the exact number of touched classes, and treats the single-nonpair-atom case with an incidence knapsack. It independently closes 54 nonsymmetric small rows and 299 nonsymmetric medium rows. Symmetric cases use §3. The diagnostic `degree3-control.js` directly censuses atoms and checks 24,000 random circular orders on 40 eligible planted sets, including 20 nonlinear sets; all 40 have witnesses. These controls are not part of the proof. The analytic tail and symmetric construction were separately re-derived. This is an internal mathematical verification, not an external Erdős Problem a Day review.

The improvement over our [previous degree/matching criterion](https://github.com/jotorcos/erdos-results/tree/96112fa1107ab6ed9352dba27601f68dc08b4620/475/linear-and-degree-2026-12-26) is that no assumption \(n\ge 24r\) on maximum disjoint atom count \(r\) remains in the zero-total degree-three case. For [Erdős #475](https://www.erdosproblems.com/475), the general question is not claimed resolved here.

**Disclosure.** Josep Tormo Costa directed and authorized this AI-assisted research. Separate AI mathematical workers developed and audited the circular bounds, symmetric construction, and exact integer checks. No external verification is claimed.
