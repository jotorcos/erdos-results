# A linear degree–matching bound for Graham orderings
**Josep Tormo Costa (MathMining; AI-assisted research), 26 December 2026, version 1.0**

Let $A$ be a finite set of $n$ distinct nonzero elements of an arbitrary abelian group. An atom is an inclusion-minimal nonempty zero-sum subset. Write $\Delta$ for the maximum number of atoms containing a single label, and $r$ for the maximum number of pairwise disjoint atoms.

**Theorem.** If $\Delta\ge2,\ r\ge1,\ n\ge8\Delta r$, then $A$ admits an order with no proper nonempty zero-sum interval. In particular its nonempty partial sums are all distinct; when the total is nonzero, the empty partial sum is distinct from them as well. If the total is zero, the order is a simple cycle (only the final sum equals the initial zero). There is no assumption on linearity of the atom hypergraph, on group torsion, or on the sizes of its atoms.

For example, maximum atom degree three and maximum matching number $r$ suffice whenever $n\ge24r$. The earlier [degree-two result](https://github.com/jotorcos/erdos-results/tree/dae53399fa1594d7ba5f40cd7915104ff4c0a6e8/475/atom-criteria-2026-12-26) had no size condition but required injective doubling. The present theorem applies to arbitrarily large degrees, with an explicit size condition. No unrestricted solution of Erdős #475 or absolute priority claim is made.

## 1. Preliminary counts

Every zero subset is a disjoint union of atoms, at most $r$. Distinct two-element atoms are disjoint, so there are at most $r$ such atoms. The number of all atoms is at most $M=\lfloor(\Delta n+r)/3\rfloor$, by counting incidences ($3m-r\le \Delta n$ if there are $m$ atoms). The number of atoms of size at least three is at most $\Delta n/3$. A fixed subset of size $l$ is a contiguous interval of a uniform permutation with probability $(n-l+1)/\binom nl=(n+1)/\binom{n+1}l$.

The case $r=0$ is trivial since the set is zero-sum-free. For $r=1$, every zero subset is itself an atom, and all atoms intersect. If the total is zero, the entire set must be a single atom. Otherwise there is at most one atom of size $n-1$ (the unique possible missing label is the total). If there is a two-element atom, every atom meets it, so there are at most $2\Delta-1$ atoms; there is at most one two-element atom. Endpoints of the size range $2\le l\le n-1$ have interval probability $2/n$, and for $3\le l\le n-2$ it is at most $6/[n(n-1)]$. The expected number of zero intervals is therefore at most $4/n+6(2\Delta-2)/[n(n-1)]<1$. If no two-element atom exists, use $m\le\Delta n/3$ and bound the expectation by $2/n+2\Delta/(n-1)<1$. These inequalities hold under $n\ge8\Delta\ge16$. Hence assume $r\ge2$ below.

## 2. A nonuniform random permutation excluding near-full intervals

Let $s=\sum A$, and set $J=2r$. Generate the permutation as follows.

1. Choose its first $J$ labels successively, uniformly among remaining labels that do not make the new prefix sum equal $s$. Denote the resulting sums by $P_0=0,P_1,\ldots,P_J$.
2. Choose its last $J$ labels successively in reverse order, uniformly among remaining labels that do not make the new suffix sum equal any $s-P_i$ for $0\le i\le J$.
3. Fill the unassigned middle uniformly.

Distinctness gives at most one forbidden increment per prefix step and at most $J+1$ per suffix step. There are always enough remaining labels because $n\ge8\Delta r\ge16r$.

Every proper zero interval with complement length $j\le2r$ is excluded: its complement is a first-$i$ prefix plus a last-$h$ suffix with $i+h=j\ge1$, whose sum would have to be $s$. If $h=0$ the first step rule forbids this, otherwise the second rule does so. The full interval is not a forbidden event when $s=0$.

Write $K=n/r\ge8\Delta$. The density (ratio of point probabilities) of this random order relative to uniform permutations is at most
$
 \exp\left(\frac{J}{n-J}+\frac{J(J+1)}{n-3J}\right)
 \le \exp\left(\frac{4r+4}{K-6}\right).
$
Indeed each constrained choice from $N$ labels excluding at most $a$ has ratio at most $N/(N-a)$, with logarithm at most $a/(N-a)$; the unconditioned middle has ratio one. The bound also holds when some permutations have probability zero.

It remains to exclude short intervals of length at most $2r+1$, and middle intervals of lengths $2r+2,\ldots,n-2r-1$.

## 3. Short intervals: local probabilities rather than global density

Put $D=n-6r$. For any specified $l\le2r+1$ positions in the random order and any fixed assignment of distinct labels to them, their joint probability is at most $D^{-l}$. During the constrained end exposures the available set has size at least $n-3J=D$, even after exclusions. After the ends have been exposed, reveal any specified middle positions first; at their last revelation at least $n-2J-l+1\ge D$ labels remain. At each designated revelation the probability of its specified label, conditional on earlier revelations, is at most $1/D$ (or zero if it was consumed). Unspecified earlier revelations do not change this upper bound. Summing over assignments and start positions, a fixed $l$-subset is an interval with probability at most $n\,l!/D^l$.

For $l\le2r+1$ the factor $l!/D^l$ decreases with $l$, since $D\ge10r$. A union of $t$ atoms has size at least $2t$ when all pairs, and at least $2t+1$ otherwise. Thus the expected number of short zero intervals is at most the sum, for $1\le t\le r$, of
$
 A_t=\frac{n\binom rt(2t)!}{D^{2t}},\qquad
 B_t=\frac{n\binom Mt(2t+1)!}{D^{2t+1}}.
$
We use the slightly sharper direct count for $r=2$ in Section 5.

Since $K\ge16,\ D/n\ge5/8$, and $M\le .344\Delta n$ (by $\Delta K\ge32$), the ratios are bounded by $A_{t+1}/A_t\le4/(K-6)^2$ and $B_{t+1}/B_t\le6Mr/D^2$. The initial terms are $2nr/D^2$ and $6nM/D^3$. In particular $\sum A_t\le .32/(1-.04)<.334$. For $B_t$ we obtain $B_1\le 2.064/[8(5/8)^3r]$, $B_{t+1}/B_t<.661$, and the first two ratios, when applicable, are bounded by $10M/D^2,\ 14M/D^2$. All constants will be evaluated below.

## 4. Middle intervals

There are at most $r\binom Mr$ zero subsets: $\sum_{t=1}^r\binom Mt\le r\binom Mr$, since $M\ge2r$ as an upper-bound parameter. The uniform probability for each middle interval subset is at most $(n+1)/\binom{n+1}{2r+2}$ (binomial coefficients increase towards the center and are symmetric). Multiplying by the density bound, their total expected count in our distribution is at most
$
 \exp((4r+4)/(K-6))\,
 \frac{(n+1)r \binom Mr}{\binom{n+1}{2r+2}}.
$
Use $\binom Mr\le M^r/r!$ and
$\binom{n+1}{2r+2}\ge(n-2r)^{2r+2}/(2r+2)!$.
Write $c=2+2/r$. The factorial ratio $(2r+2)!/r!\le (2r+2)^{r+2}$ gives the bound
$
 \frac{c^2(K+1)r^2}{(K-2)^2}
 \left(\frac{.344 c\Delta K}{(K-2)^2}
       \exp\left(\frac{4+4/r}{K-6}\right)\right)^r .
$
For $r=2$ the factorial ratio is exactly $360$, not $6^4=1296$, so multiply this last bound by $5/18$.

## 5. Numerical inequalities, valid uniformly in $n,\Delta,r$

All decimals used as bounds here are rational numbers (terminating decimals), rounded in the indicated direction. The supplied `check-constants.js` verifies the strict inequalities by exact rational arithmetic, including exponential bounds via a finite Taylor sum with a geometric tail.

For $r=2$, let $p\le2$ be the number of two-element atoms and $m'\le\Delta n/3$ the number of others. A short zero subset (length at most five) is either a pair, a single nonpair atom, two pairs, or one pair and one nonpair atom. Therefore the short expected count is at most
$
  \frac{2np}{D^2}+\frac{6nm'}{D^3}
  +\frac{24n\binom p2}{D^4}+\frac{120npm'}{D^5}
  \le .320+.512+.0048+.0512=.888.
$
These estimates use $n\ge16r=32,\ \Delta/n\le1/(8r)=1/16,\ D/n\ge5/8$. The middle bound uses $c=3$. Its exponential base is at most $(1.032/8)(16/14)^2\exp(6/10)<.308$, so the middle count is at most $9(17/196)4(.308)^2(5/18)<.083$.

For $r=3$, $B_1<.353$ and the two successive ratios are less than $.367,.514$. The short count is less than $.334+.353(1+.367+.367\cdot .514)<.884$. The middle bound has $c=8/3$ and base at most $((8/3)\cdot .344/8)(16/14)^2\exp((16/3)/10)<.256$; hence the middle count is less than $(64/9)(17/196)9(.256)^3<.094$.

For $r\ge4$, $B_1<.265$, first ratio $<.276$, all ratios $<.661$. The short count is less than $.334+.265[1+.276/(1-.661)]<.815$. In the middle use $c\le2.5$, base at most $(.86/8)(16/14)^2\exp(5/10)<.232$. The function $r^2(.232)^r$ decreases for $r\ge4$ by its consecutive ratio. The middle count is less than $6.25(17/196)16(.232)^4<.026$.

Each upper bound uses $K\ge8\Delta\ge16$; both $(K+1)/(K-2)^2$ and $K/(K-2)$ decrease for $K>2$, and the exponential factor decreases with $K>6$. Thus the inequalities hold also for larger $K$.

| Matching number | Short count | Middle count | Sum upper bound |
|---|---:|---:|---:|
| 2 | 0.888 | <0.083 | <0.971 |
| 3 | <0.884 | <0.094 | <0.978 |
| ≥4 | <0.815 | <0.026 | <0.841 |

Their sum is strictly less than one. Near-full intervals have already been excluded deterministically. Therefore the expected number of forbidden proper nonempty zero intervals is less than one; some permutation has none. This proves the theorem for both zero and nonzero totals.

## 6. Examples and diagnostics

For a high-degree nonlinear example take $m\ge6$, $m^3$ labels in an integer lattice indexed by $(i,j,k)\in[m]^3$. The coordinate at $(x,y,z)$ of the label $v_{ijk}$ is
$
 m^3\,1_{(i,j,k)=(x,y,z)}-
 m(1_{i=x}+1_{j=y}+1_{k=z})+2.
$
All labels are distinct and nonzero (each has a distinguished large diagonal coordinate). A subset sums to zero iff its binary indicator function is a sum of three single-coordinate functions: the displayed coordinates imply this directly, and substitution of an additive function verifies the converse. A binary additive function cannot vary along two coordinates, because the two independent nonconstant ranges yield at least three different values. Consequently the atoms are exactly the coordinate planes, degree three, matching number $m$ (planes in different directions intersect; one parallel direction gives $m$ disjoint atoms). The theorem applies since $m^3\ge24m$. This is only an illustrative family, not a claim that no other sequenceability theorem covers it. Encoding these vectors as scalars in a sufficiently large radix preserves zero subsets.

`check-endpoints.js` tests 2,200 biased order constructions on 11 explicit families (zero and nonzero totals), including large atom plus independent pairs and the three-dimensional lattice examples. The deterministic diagnostic sampler is not itself a proof of probabilities. All 2,200 exclude every proper near-full complement of size at most $2r$, and 2,127 give valid complete orders (uniform comparison: 2,082 complete and 2,164 near-full successes). The exact table is in `check-endpoints.log`. Failed sampled orders are expected, not counterexamples. The analytic expectations, not the sample frequencies, prove existence.

## 7. Scope and prior work

[Erdős #475](https://www.erdosproblems.com/475) is Graham's rearrangement problem. Related sequenceability work includes [Costa et al. (2022)](https://arxiv.org/abs/2203.16658), [Costa et al. (2026)](https://arxiv.org/abs/2603.20961), [Bedert–Kravitz](https://arxiv.org/abs/2409.07403), [Pham–Sauermann](https://arxiv.org/abs/2602.15797), [New bounds for (weak) sequenceability](https://arxiv.org/abs/2602.19989), and [Kuang–Wang](https://arxiv.org/abs/2610.34424). We do not claim new existence for sufficiently large cardinality or sufficiently large prime by itself. A targeted search did not identify this precise degree–matching bound, but absolute priority is not asserted.

**Disclosure.** Josep Tormo Costa directs and authorizes MathMining research. This proof was developed and independently checked internally using ChatGPT and separate AI mathematical agents, with exact arithmetic controls. No human peer review or external verification verdict is claimed.
