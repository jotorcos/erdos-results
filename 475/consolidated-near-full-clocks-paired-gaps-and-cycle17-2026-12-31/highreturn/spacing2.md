# Near-full structured clock construction: spacing-two with isolated asymmetric pockets
31 December 2026 UTC. This improves the structured family density of clock-wave3 from approaching 2/3 to approaching 1. Not a general sequencing theorem for prescribed sets, no claim of novelty over known asymptotic existence results, no external verification. The local zigzag construction builds explicit proper cycles using the solved two-label source, rather than solving arbitrary order-finding.

**Theorem.** Fix integer K≥4 and a smaller integer modulus p≥4 (in particular any prime p≥5), let d=floor(p/4) and t=d/p∈(0,1/4]. For m≥4 let J={j:2≤j≤m−2, j≡2 mod K}, f=|J|=1+floor((m−4)/K). Take any odd integer q>p with
    tq ≥ m+3f+6.
For each n=4m−k, k=0,1,2,3, at least 2^f distinct zero-total n-subsets of C_q* admit proper cyclic orders via the following explicit family. At least 2^f−1 of the sets are nonsymmetric. No search needed. Thus for any fixed density δ<1, suitable fixed prime p and K give explicit exponentially many (in n) structured sets at each cardinality 13≤n≤δq for all sufficiently large odd q (including prime q). The word “exponentially” refers to the lower bound 2^floor((m−4)/K)+1 and n growing, not to a constant fraction of all possible n-sets.

## Construction and vertex separation
Take A_{m−1}=4 and define descending integer A_j by
    A_j−A_{j+1}=4 if j or j+1 is in J, else 2.
Each exceptional interior index touches two distinct exceptional gaps, with no overlap, so F=A0=2m+2+4f. Let l_j=2 if j∈J, otherwise1, for j<m−1. Set L0=0, L_{j+1}=L_j+l_j. Choose independently ε_j∈{0,1} for j∈J, else 0. Put
    X=(L0,L0+A0,L1,L1+A1,...,L_{m−1},L_{m−1}+A_{m−1}),
    Y=(L0,L0+A0+ε0,...,L_{m−1},L_{m−1}+A_{m−1}+ε_{m−1}).
Lows strictly increase. Consecutive unperturbed highs decrease by gap−l_j≥1; whenever next high can be increased by ε_{j+1}=1 its incoming gap is4 and l_j=1 (nonadjacency), so decreases strictly also in Y. High minimum equals a=L_last+4=m+3+f, strictly above all lows; both lists are distinct vertices within [0,F], first unperturbed high is max F. Their last high is same a.

The source is {d,p−d} in C_p, with proper 2-cycle. Choose τ1 nearest tq (tie arbitrary), τ2=q−τ1, thus balanced rounding as before, opposite scaled errors. Start target at 0, traverse relative reverse Y−a, then anchor α=τ1+a to arrive at τ1; traverse forward X+τ1, then anchor β=q−α to return to 0. Indeed reverse Y ends at −a, forward X ends at τ1+a. The bounds
    α≥tq−1/2+a≥2m+4f+8.5>F,
    β≥(1−t)q−1/2−a≥3(m+3f+6)−1/2−(m+3+f)>F
use t≤1/4. Hence q>2F. If a reverse vertex y−a equals forward vertex τ1+x modulo q, then y−x≡α mod q, impossible since −F≤y−x≤F and F<α<q−F. Each list individually injects mod q. All 4m pre-edge vertices therefore distinct; cycle properly closes. Orientation choice of the two-element source only rotates block order.

## Distinct labels and asymmetry
Forward positives A_j are even; forward negative magnitudes B_j=A_j−l_j are odd A_j−1 at ordinary indices and skipped even A_j−2 at exceptional indices. “Skipped” means strictly between A_j and A_{j+1}=A_j−4, so not an A value. Reverse positives B_j+ε_j are odd A_j−1 or skipped even A_j−2, hence disjoint from forward positives. Within each B / B+ε list the intervals [A_j−2,A_j−1] are pairwise disjoint (A decreases by ≥2). Reverse negatives A_j+ε_j are either an A (even) or exceptional A_j+1 odd; reverse negative rank intervals pairwise disjoint. No reverse even negative magnitude meets forward odd or skipped even B; exceptional odd A_j+1 could meet ordinary odd B_i only if A_i=A_j+2, excluded by preceding gap4, and cannot meet even B. All signed filler magnitudes ≤F (first high unperturbed and later A smaller), and ≥4: A_last=4, B uses j<m−1 so A_j≥6 and B≥4. Because q>2F, modulo reduction injective on the signed filler band. Anchors lie strictly in (F,q−F), different because q odd, and never equal filler. Thus all 4m labels distinct nonzero, total zero mod q.

Recover ε_j from whether −(A_j+1) is present: exactly when ε_j=1 by the negative collision argument. If ε_j=1 the positive counterpart A_j+1 is absent: cannot be even A_i, nor B_i+ε_i (would require A_i=A_j+2 or +3, first missing and second odd). Hence every nonzero ε produces a nonsymmetric set, and all 2^f distinct choices inject into target sets.

## Every cardinality in range
For k≥1 delete first forward high H0, replacing two adjacent edges by +1 (l0=1). For k≥2 delete first reverse high H0, replacing two edges by −1. For k≥3 delete forward low L2, merging H1→L2→H2 to l1−(A1−A2)=1−4=−3, since index2 is exceptional for every m≥4. These edge mergers are disjoint, do not touch block endpoints, and remove exactly k vertices. Each new signed label ±1,−3 is absent in original magnitudes≥4, different from other new labels and separated anchors. Removing vertices preserves properness and total. ε flags recover unaffected: only reverse removed H0 at ineligible index0; all new labels have mag≤3, so cannot change asymmetry at any ε1. Thus exactly the claimed cardinalities and counts.

## Densities approaching one, with a prime source
Choose sufficiently large fixed prime p so t=floor(p/4)/p approaches1/4 (existence of arbitrarily large prime enough, no specified congruence class), and sufficiently large fixed K with δ<4t/(1+3/K). For any n≥13 choose m=ceil(n/4)≥4 and k=4m−n, f≤m/K+1. If n≤δq then
    (m+3f+6)/t ≤ ((1+3/K)(δq+3)/4+9)/t.
Coefficient of q is strictly <1, so condition follows for all sufficiently large q, uniformly over these n. Count lower bound 2^f=2^{1+floor((m−4)/K)} grows exponentially in n for fixed K. If n close to q this is still a highly structured subclass; do not infer typical or universal coverage, or compare 2^f to all binom(q−1,n) sets without calculation.

## Literal experiments
spacing2.js enumerates independent direct vertices and literal cyclic differences for p=4,5,7,13,17,29,101, m4..28, K4..10, q at minimum odd satisfying bound and +2/+4, every ε subset and all 4 cardinalities. 138,936 witnessed constructions /11,861,388 literal labels, 14,700 actual family distinctness checks, all 124,236 nonzero ε controls nonsymmetric. No failure. No guarantee inputs from different parameter domains are distinct.
spacing2-large.js directly checks 20 large words at q=1,000,003, all four cardinality variants of each of five fixtures, with byte-array exact distinctness. Prime source p=1009,K=100 produces n=969,884, f=2,425 (≥2^2425 distinct sets by theorem, not enumeration). Prime p=10007,K=1000 gives n=996,676 (density 99.6673%), f=250, ≥2^250 distinct sets for each n,n−1,n−2,n−3. These are one checked witness per cardinality; astronomical family count proved, not sampled in full. Source p4 is a composite control; all other listed p prime. Zero added cost.
