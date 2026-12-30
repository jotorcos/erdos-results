# Explicit rainbow perfect matching with surplus colours

Quantitative replacement for Müyesser–Pokrovskiy [arXiv:2204.09666v3](https://arxiv.org/html/2204.09666v3) Lemmas 6.20–6.21 for approximately equal layer densities. Independent of exact Hall–Paige; uses the ordinary length-five augmentation and elementary Fourier mixing. No claim to novelty of the general methods.

## Statement
Let G=F_N (indeed any finite abelian group works), N≥2^(10^6), 0<γ≤1/1000, E=ceil(N^(1−γ)). Let A,B be marginal a,b-random sets (possibly dependent in the disjoint categorical fashion), C independent c-random, with a,b,c∈[0,1]. For fixed parameters ℓ∈N, ζ∈(0,1) with ℓ/(1−ζ) integral, define p any upper bound on a,b,c with p≤1, h=ζp/(1−ζ), β=a+b+c−2p, α=β−h, r=h/8. Suppose
* |ℓ−pN|≤E,  ζ≤1/2,
* α≥N^(-1/600),
* r²αN≥100000E.
Then except probability ≤100N² exp(−N^.2/8), simultaneously for every edited A',B',C' with |A\A'|,|B\B'|,|C\C'|≤E and |A'|=|B'|=ℓ, |C'|=ℓ/(1−ζ), there is a directed rainbow perfect matching A'→B' with colours in C' (difference colour y−x). For a statement jointly over multiple fixed parameter choices union bound suffices; no independence between events required. The actual MP application uses disjoint A',B', but the proof accepts separate bipartite copies even if their physical labels overlap. No total-sum compatibility needed because surplus colours.

### Input from earlier explicit matching
The companion [explicit matching proof](https://github.com/jotorcos/erdos-results/blob/712ed8e1ea1a896d134016cbe215637a7efd760e/475/explicit-density-cutoff-and-matching-2026-12-30/matching.md) and its independent audit establish: for two d-random sets located in any two of three vertices of a linear group-equation hypergraph (marginal Bernoulli; dependence allowed between them), d≥N^-1/600, every third set of size floor(dN) admits a matching missing <2N^.998 total vertices and colours, except ≤8N² exp(−N^.59/8). The stronger probability follows directly from that proof's Gram concentration event; the nibble gives existence deterministically in each good hypergraph. Relabeling roles and negating coordinates preserves this argument in abelian groups. Our use fixes size floor(dN), which satisfies its tolerance since dN^.8≫1. This is the only nontrivial independent dependency.

## Preprocessing edited layers and corrected parameters
Independently thin using categorical labels within each original set:
A1 density p−b, A2 density p−c+h, A3 remainder density α;
B1 density p−a, B2 density p−c+h, B3 remainder density α;
C1 density p−a, C2 density p−b, C3 remainder density β.
All nonnegative and fit by α>0. Split off R⊂C3 marginal r-random using density r/β. All these are Bernoulli subsets, only required dependence among marginals is permitted by earlier input. R independent of A3,B3.

By Hoeffding, all relevant original and subsampled sizes are within N^.6≤E of means, except probability ≤26 exp(−2N^.2). We may demand the uniform near-perfect property for (A1,C2),(B1,C1),(A2,B2),(A3,B3) wherever d≥N^-1/600, except ≤32N² exp(−N^.59/8). Set A^+=A'\A etc. Then |A^+|−(p−a)N = ℓ−pN + aN−|A| + |A\A'|, absolute ≤3E, and similarly B^+. For C^+, difference from (p−c+h)N = (ℓ−pN)/(1−ζ)+cN−|C|+|C\C'|, absolute ≤4E.

For the three triples (A^+,B1,C1), (A1,B^+,C2), (A2,B2,C^+), their pair densities are respectively d=p−a,p−b,p−c+h. Pad/truncate the arbitrary third set to floor(dN); at most 4E+1≤5E edits. Apply the uniform near-perfect property and remove edges using padded points or missing vertices of the unedited random pair, at most 5E+2E edges. We retain at least dN−2N^.998−7E−1≥dN−10E good matching edges. If d<N^-1/600 take empty matching: dN≤N^.998333<E, so also satisfies this inequality. The three resulting matchings are disjoint in each role (added vs original disjoint, random split disjoint). Each of the two random parts has ≤11E unused vertices, each arbitrary added part ≤14E unused. No colour in R has been used. In particular removing these matchings leaves A*,B*,C* whose symmetric differences with A3,B3,C3 are all ≤100E (one original deletion E, and at most 3·14E leftovers per role is even smaller).

Since |C3|≥βN−E and |R|≤rN+E, the set C*\R has ≥(β−r)N−102E = αN+7rN−102E≥floor(αN) available colours. Apply the uniform near-perfect input to A3,B3 and any floor(αN) colours of C*\R. Delete edges hitting A3\A* or B3\B* (≤200E edges). This gives a matching on the remaining actual layer, missing at most 400E vertices per side: actual size ≤αN+101E; retained ≥αN−2N^.998−200E−1. Its colours avoid R.

## Reserve augmentation: deterministic lemma
Let M be any rainbow matching between these equal-size A*,B*, with at most 400E unmatched each, initially avoiding R. Reserve colors absent from C* are at most 100E. Every vertex a has ≥rαN−N^.75 directed outgoing edges to B3 of reserve colours, and every b has ≥rαN−N^.75 incoming edges from A3, except probability ≤4N exp(−2N^.5). Indeed a fixed endpoint's N summands are independent Bernoulli αr because the corresponding reserve colors are all distinct, and the vertex-set memberships independent of reserve and other coordinates. Also Fourier characters give operator norm of the matrix T_R−rJ ≤2N^.75 simultaneously, except probability ≤4N exp(−2N^.5): each centered coefficient is a sum of independent bounded real/imaginary summands, Hoeffding with threshold N^.75, and circulant convolution diagonalization. Translation by a group element gives permutation matrices; this also works for sum colouring after negating one side.

Maintain a forbidden reserve set F of all reserve colours ever added during augmentations or missing from C*. Initially |F|≤100E; after ≤400E moves |F|≤1300E. The current matching may contain reserve edges but none whose colours are outside F. Let a,b be unmatched. At least rαN−N^.75−100E−400E−1300E≥rαN/2 usable reserve neighbours of a are currently matched vertices y1∈B*; similarly there are ≥rαN/2 matched x2∈A* with directed reserve edge to b. Choose s=floor(rαN/2) of each, let X1 be partners x1 of the first set and Y2 partners y2 of the second. They both have size s. The number of allowed reserve edges from X1 to Y2 is at least
r s² − (2N^.75+1300E)s > 4s.
The loss from each prohibited colour is at most s because each colour class is a matching. To check strict inequality, r s≥r²αN/2−r≥50000E−1, while 2N^.75+1300E+4≤1306E. For each of these edges x1→y2, consider replacing (x1,y1),(x2,y2) by (a,y1),(x1,y2),(x2,b). Disallowed pairs:
- same matched edge x1=x2 (equiv y1=y2): at most s;
- new middle colour y2−x1 equals first y1−a: at most one y2 per x1, thus ≤s;
- middle equals last b−x2: at most one x1 per y2 (partner x2 fixed), thus ≤s;
- first equals last: x2=b−y1+a fixed given x1 (partner y1 fixed), thus at most one y2, ≤s.
Therefore some pair works. All three added colours are unused anywhere, distinct, in R∩C*. The two old matched edges are removed and their colours abandoned; all other edges retained. The result is a rainbow matching of size one larger. Add its three new colours to F. Iterate until perfect. This does not require the exact-colour Hall–Paige theorem. The total failure event is bounded by the stated loose exponential bound using N≥2^10^6. QED.

