---
title: "Structural criteria for Graham orderings via minimal zero-sum atoms"
author: "Josep Tormo Costa (MathMining; AI-assisted research)"
date: "26 December 2026 — version 1.0"
geometry: margin=25mm
fontsize: 11pt
---

## Abstract

Let $A$ be a finite set of distinct nonzero elements of an abelian group. An atom means an inclusion-minimal nonempty zero-sum subset of $A$. We give explicit sufficient conditions for ordering $A$ with distinct nonempty partial sums. If doubling is injective, maximum atom degree two suffices, with no restriction on the total sum or size of $A$. Under the same group hypothesis, a linear atom hypergraph (distinct atoms intersect in at most one element) suffices when $A$ has total zero, including sets with opposite pairs. More generally, over any abelian group, pairwise atom intersections of size at most $d$ and atoms of size at least $2d+1$ suffice for zero-total sets. We also prove a strong ordering criterion for a zero-sum-free residual set. The proofs are elementary, using boundary transpositions, a counting argument, and a matching argument. These are structural results towards Erdős #475, not a resolution of the conjecture.

## 1. Statements and definitions

Write $s(X)=\sum_{x\in X}x$. A weak ordering has distinct nonempty partial sums. A strong ordering also includes the empty partial sum in the distinctness requirement. For a zero-total set a weak ordering is equivalently a cyclic ordering with no proper nonempty cyclic zero-sum interval. Atom degree counts *all* atoms containing a specified element; it is not the degree in a chosen partition. Every zero-sum subset is a disjoint union of atoms.

**Theorem 1 (linear).** Suppose doubling is injective in the abelian group $G$. If $s(A)=0$ and all distinct atoms of $A$ have intersection of size at most one, then $A$ has a weak ordering.

**Theorem 2 (degree two).** In the same group, if each element of $A$ belongs to at most two atoms, then $A$ has a weak ordering, for arbitrary $s(A)$.

**Theorem 3 (bounded intersections).** Let $d\ge 1$ be an integer. In any abelian group, suppose all atoms have size at least $m=2d+1$, and distinct atoms meet in at most $d$ elements. If $s(A)=0$, $A$ has a weak ordering. More generally, suppose $A$ is partitioned into zero-sum atoms $B_1,\ldots,B_k$ and a nonempty zero-sum-free set $R$, such that every atom of $A$ meets $R$ in at most $d$ elements. Then $A$ has a strong ordering.

All statements include arbitrary finite cardinalities. Empty sets are vacuous. In prime fields the group assumption in Theorems 1 and 2 holds for odd primes; $p=2$ is immediate. The residual condition in Theorem 3 is a condition on every atom, including those not in the partition. It holds in particular when $|R|\le d$. These hypotheses are not asserted for arbitrary sets.

## 2. Boundary swaps and collision classification

Call the atoms in a chosen partition native. In a zero-total set take a native partition; when discussing linearity, include every opposite pair (these pairs are disjoint, and the remaining set has total zero). All other atoms are crossing atoms if they use more than one native block. A crossing atom meets a native block in at most $d$ labels under the bounded-intersection hypothesis. For the linear case with pairs, use $d=1$ and note that every crossing atom has size at least three, since all opposite pairs are native. Thus in either case every crossing atom occupies at least three native blocks, counting $R$ as a block where present.

Order the $k$ native atoms and order each internally; let $f_X,e_X$ be the first and last labels of a block $X$. If a residual block is present, append it in some order. Swap the last label of each native block with the first of the following block. The transpositions are disjoint because native blocks have size at least two. The changed boundary sums are
$$
  \beta_{XY}=f_Y-e_X .
$$
All old proper native prefix sums are unchanged, as are all residual prefix sums (including its total). For zero total the final sum remains zero. For strong ordering the new sums must all be nonzero and distinct. For weak zero-total ordering all sums other than the final zero must be nonzero and distinct. Each bridge is nonzero by distinctness of labels. Within a native block the old proper prefixes are nonzero and distinct by minimality, and the same is true of residual prefixes by zero-sum-freeness.

A sum equality between old prefixes in two native blocks gives a zero subset formed by one proper prefix and the complement of the other proper prefix. Such a subset cannot contain an atom, since it is supported on only two proper blocks. With a residual prefix $U$ the same reasoning uses $U$ and a proper native complement. A bridge colliding with an old prefix of either adjacent block also uses only two proper pieces: for a prefix $P_X$ of $X$, the zero subset is $\{f_Y\}\cup  (X\setminus (P_X\cup \{e_X\}))$; for $P_Y$ it is $\{e_X\}\cup (P_Y\setminus \{f_Y\})$. For the final bridge and a residual prefix $U$, use $\{e_X\}\cup (U\setminus \{f_R\})$.

The remaining collisions correspond to these zero subsets (all pieces from the native blocks are proper):
 
- Foreign prefix: $\beta_{XY}=s(P_Z)$ gives $\{f_Y\}\cup (X\setminus \{e_X\})\cup (Z\setminus  P_Z)$. If $Z=R$ instead use $\{e_X\}\cup (Y\setminus \{f_Y\})\cup  U$. If $Y=R$ and $Z$ is a native block, use the first formula with $f_R$.
- Adjacent bridges: $\beta_{XY}=\beta_{YZ}$ gives $\{e_X,f_Z\}\cup (Y\setminus \{f_Y,e_Y\})$.
- Disjoint bridges: $\beta_{XY}=\beta_{ZW}$, with four distinct native blocks, gives $\{f_Y,e_Z\}\cup (X\setminus \{e_X\})\cup (W\setminus \{f_W\})$. If $W=R$ reverse the sign and use $\{e_X,f_R\}\cup (Y\setminus \{f_Y\})\cup (Z\setminus \{e_Z\})$.

No zero atom contained in these subsets can be a native atom. Thus each uses at least three pieces and meets each proper native block in at most $d$ elements. In the residual setting the same bound holds on its intersection with $R$.

## 3. Linear native blocks without pairs

Assume all atom intersections are at most one and every atom has size at least three. In a zero-total set choose the boundary-swap scheme with a uniformly random block order and independent uniform internal permutations.

A foreign prefix hit is impossible: the singleton forces exactly one crossing triple occupying the three blocks, but the preceding complement has at least two labels. Adjacent bridges can collide only if the middle native block is a triple, with the three labels in the zero subset forming a crossing triple. Disjoint bridges can collide only if the two heavy blocks (complements of one label) are native triples: each crossing atom needs a singleton, so at most two atoms, each contributing at most one label to each heavy block. The two heavy blocks each contribute two labels, hence exactly two disjoint crossing triples, each occupying both heavy blocks and one distinct singleton block.

For a fixed middle native triple $B$ and specified remaining middle label $b\in B$, the crossing triples through $b$ pair distinct outside labels by linearity. If their outside labels belong to blocks of sizes $x,y$, the probability of their prescribed endpoints for either prescribed orientation of the three blocks is $1/(3xy)$. Since $x,y\ge 3$, $1/(xy)le (1/x+1/y)/6$, and the sum of $1/x+1/y$ over these crossing triples is at most $k-1$. The three choices of $b$, and probability $2/[k(k-1)]$ of the required consecutive pattern with $B$ central, give at most $1/(3k)$ expected adjacent collisions per $B$. Thus the total is at most $1/3$.

For specified unordered heavy native triples $B,C$, there are at most nine crossing triples using both, since a pair of labels from $B,C$ determines at most one crossing atom. For each, the other crossing triple has at most four possible choices of its pair of labels in $B,C$, so there are at most eighteen unordered pairs of compatible triples. Only those with distinct singleton blocks count. Each unordered pair has at most four directed adjacency configurations (two matchings and two orientations), each of probability $1/[k(k-1)]$; conditional on such a configuration the prescribed four endpoints have probability at most $1/81$. Summing over the heavy pairs gives a bound $4/9$. The sum $1/3+4/9=7/9<1$ proves existence. For one block minimality suffices, and for two blocks none of the remaining collisions is possible.

This proves Theorem 3 for zero-total sets when $d=1$. It also gives the nonpair part of Theorem 1.

## 4. Linear blocks including opposite pairs (Theorem 1)

Partition into atoms with all opposite pairs native. A crossing triple touching a native pair must touch only pairs: its complement in the union of its three native blocks is zero, includes a singleton pair piece, and therefore is a single crossing atom with exactly one label in each block. This forces all three blocks to be pairs.

Likewise a crossing quadruple touching at least two native pairs must touch only pairs. Its complement consists of proper pieces of four blocks. Every constituent atom must use one of the singleton pair pieces (there are at most two nonpair blocks). If there are precisely two pair blocks, a triple would have to be mixed, impossible by the previous paragraph; the complement is therefore one atom occupying all four blocks, forcing all to be pairs. If there are three pair blocks, a pure pair triple would leave a nonempty proper subset of the fourth block with zero sum, impossible; again the complement must be one atom.

Apply the collision classification. A foreign collision forces a triple and a preceding pair, so all three blocks are pairs. Adjacency with a middle pair would force its outer endpoints to be opposites in distinct native blocks, impossible. Otherwise there is a middle triple and a crossing triple, all three blocks nonpairs. Disjoint collisions require heavy blocks of size two or three, since every crossing atom uses one of the two singleton pieces. Mixed heavy sizes would give five labels, which cannot be one atom (one heavy block overlaps it in two labels) or two atoms (at least six labels). Two heavy pairs require one crossing quadruple, all pairs. Two heavy triples require two crossing triples, all nonpairs. Thus collisions involving mixed pair/nonpair blocks are impossible. We can put pairs consecutively then nonpairs consecutively, obtaining the latter order from Section 3 (the induced nonpair set has total zero). It remains to order the native pairs.

### 4.1 Inverse-class hypergraph

Write $[a]=\{a,-a\}$ for one inverse class in the pair part; injective doubling ensures the two labels differ. An atom of size greater than two contains at most one label from any inverse class. For an atom entirely in the pair part its negative is also an atom. Two distinct such atoms, modulo negation, cannot share three inverse classes: orient one atom to agree on at least two shared labels, contrary to linearity. They cannot share exactly one class either: orient to agree at its label, subtract their zero relations, and obtain a zero set formed by the first atom minus the shared label and the negative of the second atom minus that label. Both pieces are disjoint, with no available opposite pair. Each constituent atom is distinct from the original signed atoms and can meet each of these pieces in at most one label. It would thus be an opposite pair, impossible. Consequently two signed triple classes have class intersection zero or two. Also, for each class pair and each relative sign there is at most one atom containing that pair with that relative sign, modulo simultaneous negation, by linearity.

The connected components of the hypergraph of triple supports on inverse classes have size at most four. If two triple supports overlap, denote them $ABC,ABD$. A further triple meeting these four classes and introducing a new class must contain $AB$: every other pair causes intersection one with at least one of the two triples. But the two relative signs of $AB$ are already used. There cannot be two different triple supports on the same three classes modulo negation; intersection three excludes that. A component therefore is an isolated class, three classes with one triple, or four classes with two, three or four triples.

### 4.2 Pair signs

Within an ordered pair choose first label $f_i$, and last label $-f_i$. The old proper prefix is $f_i$ and the bridge to the next pair is $f_i+f_{i+1}$. Choosing an ordering of the inverse classes gives a path. Each edge has a binary variable specifying the relative signs of its endpoints; these variables may be chosen independently and realized successively along the path.

A foreign collision implies hitting the relative sign of a triple on the path edge; it is prevented by a unary clause on that edge. Adjacent bridge equality is impossible since it would identify labels in different inverse classes. A disjoint bridge equality involves a signed quadruple on the union of two disjoint path edges; requiring at least one of their relative signs to differ from that atom's relative sign prevents the equality. This is a sufficient binary clause. For each path edge and each relative sign, there is at most one atom modulo simultaneous negation using that signed pair. A quadruple determines its other class pair, hence at most one other path edge. Thus each variable occurs in at most two clauses in total, one per relative sign, counting distinct clauses only.

If there is at most one unary clause in total, any collection of $q$ clauses has at least $2q-1$ incidences and each variable has at most two; it therefore uses at least $q$ variables. Hall's marriage theorem gives distinct variables assigned to clauses, which can independently be set to satisfy those clauses. If there are no binary clauses and each edge has at most one unary clause, set each such variable to satisfy its clause. An edge shared by two triple supports can have two incompatible unary clauses, so the small paths below explicitly avoid such edges.

If $k\ge 7$, interleave the triple components so that consecutive classes are from different components: the largest part has size at most four, hence at most $\lceil k/2\rceil$. The familiar multiset arrangement exists whenever the largest part has this bound (place parts by nonincreasing size in odd positions followed by even ones). This eliminates all unary clauses. It also works for smaller $k$ whenever the bound holds.

For $k\le 2$ there are no possible collisions. For $k=3$ the only possible triple yields at most two unary edges of one clause each; there are no binaries. For $k=4$, a single triple plus singleton can be arranged with at most one internal triple edge, and no quadruple is possible (intersection three). For a component with exactly two triples $ABC,ABD$, the only exceptional cases have $k=4,5,6$. Use respectively
$$
 C,A,D,B;\quad  C,A,E,B,D;\quad  C,A,E,B,F,D
$$
where $E,F$ are outside classes. The first two paths have at most one unary per edge, and every union of two disjoint edges contains a triple support, so no binary is possible. The third has only one unary, on $CA$, and Hall applies. The remaining small cases are addressed next.

### 4.3 Three and four triangles and torsion

Orient the two overlapping triples as $c=-a-b$, $d=a-b$, with distinct classes $A,B,C,D$ represented by $a,b,c,d$. A third triple $ACD$ forces $3a=0$: orient its $c$ positive; if $d$ is positive, the relation would give $2b=\pm a$, making $d=b$ or $c=b$. If $d$ is negative, the relation reduces to $-a=0$ or $-3a=0$. The third triple $BCD$ similarly forces $3b=0$.

With exactly three triangles, relabel so $3a=0$ and $3b\ne0$. When $k=4$, the choices
$$
 f=(-a,-b,a+b,b-a),\qquad   f'=(a,-b,b-a,a+b)
$$
have bridge lists $(-a-b,a,2b)$ and $(a-b,-a,2b)$. In each list the first two bridges are opposite to old first labels, so cannot equal any old first label since those have distinct inverse classes. An equality $2b=f_i$ or $2b=f'_i$ forces zero, a duplicate inverse class, or $3b=0$; for example $2b=\pm a$ gives $6b=0$, hence $3b=0$. Adjacent bridge equality is impossible as already noted. The only possible disjoint bridge equalities require respectively $3b=-a$ and $3b=a$, which cannot both hold by injective doubling. At least one choice works. For $k=5$, use $A,E,B,C,D$; the edges $BC,CD$ have one unary each. Only the disjoint pair $EB,CD$ can support a binary (other disjoint unions contain a triple); $CD$ already uses one sign in a unary, so at most one binary occurs and can be satisfied by $EB$. For $k=6$, use $A,E,B,F,C,D$ with just one unary on $CD$. Hall applies.

Four triangles give $3a=3b=0$ and $a,b$ independent over $\mathbb{F}_3$ (their classes differ). These eight labels are the nonzero elements of their two-dimensional subgroup. All class pairs have both relative signs saturated by triples. Any atom containing labels from at least two distinct classes of this component must be one of its signed triples by linearity and saturation. A native pair is contained wholly in one class. Any other atom touching exactly one class is impossible: keep that atom's orientation and align a signed triple of the component at the common label, then subtract as above. The resulting disjoint pieces have no opposite pair across them, and all constituent atoms would have size at most two by linearity. This works even for an atom containing labels outside the pair part. Hence this component is atom-separated from the rest of the set. It has the explicit weak order
$$
 (a,b,a+b,a-b,-a,-b,-a-b,-a+b)
$$
with prefixes $a,a+b,-a-b,b,b-a,-a,a-b,0$, all distinct.

Remove these separated eight-label components for the pair-path argument. Merge each back with a weak cyclic ordering of the remaining zero-total set by one boundary swap between the two cyclic orderings written as linear orders. Such separated zero-total blocks can be merged: their old proper prefix collision would give a zero subset with nonzero contribution in both blocks, impossible because every atom is in just one; the new bridge also has a nonzero component-local contribution if it equals any old prefix. If the remainder is empty, begin with any one component. This completes Theorem 1.

## 5. Deriving Theorem 2

We use a simple guard observation. A partition into atom-separated blocks means every zero subset has zero contribution in each block. Suppose each block has a weak local order and one block $B$ has a strong local order. In each other block a zero interval, if one exists, must be its unique zero prefix (weak distinctness excludes an interval starting later); it has at least two labels. Split that block strictly inside this prefix. Put all first parts, the first label of $B$, all second parts, and the rest of $B$ in that order. Blocks without a zero prefix may be appended instead. This preserves all relative local orders. A nonempty globally zero interval must have a nonempty local zero contribution somewhere. A contribution from $B$ is impossible by strength. A contribution from a split block must contain its whole zero prefix and hence the guard label from $B$, contradiction. This proves a strong global ordering.

Suppose Theorem 2 fails and choose a smallest counterexample in the fixed group among sets with maximum atom degree two. This class is hereditary: the atoms of a subset are exactly the atoms of the original set that are contained in it. All proper subsets are weak-orderable. If deletion of a label $a$ leaves a different label $b$ isolated in the surviving atom hypergraph, its singleton is a strong guard and all other atom components are weak-orderable by minimality. By the observation $A\setminus \{a\}$ has a strong order; place $a$ first to obtain a weak order of $A$. (If the remainder is just the singleton, this is immediate.) Thus no deletion can isolate a surviving element.

No label can have degree zero or one: delete any other label in the first case, or any other member of the sole atom in the second. Nonempty singleton sets are already weak-orderable. Hence every label has degree exactly two. Summing over all the zero atoms yields $2s(A)=0$; injective doubling gives $s(A)=0$. If two atoms shared two labels, deleting one of those labels would isolate the other, since its atom degree is two. Thus the atom hypergraph is linear. Theorem 1 now provides a weak order, contradiction. This proves Theorem 2.

## 6. Bounded intersections (Theorem 3)

First let $s(A)=0$, $d\ge 2$, and partition $A$ into native atoms of size at least $m=2d+1$. Use the random boundary swaps. The collision classification excludes a foreign prefix hit (the singleton forces exactly one crossing atom, but a proper complement of a last label has size at least $2d>d$). An adjacent bridge collision uses at most $d+2\le 2d$ labels of any constituent atom, impossible. Thus only disjoint bridges can collide. Each crossing atom in the corresponding zero subset must use at least one of the two singleton pieces, hence at most two atoms. Each heavy block contributes at least $2d$ labels, at most $d$ to each of those atoms. Thus the heavy blocks have size exactly $m$, and there are exactly two crossing atoms, each containing $d$ labels from each heavy block and one singleton label.

For two specified heavy blocks $B,C$, group unordered pairs of such crossing atoms by the unique omitted label of each heavy block. There are at most $m^2$ groups. Within a group the two atoms partition the same $4d$ high labels into complementary halves of size $2d$. Distinct pairs cannot share an atom: its possible partners have the same $2d$ high labels and would violate the intersection bound. For two distinct pairs, the four high-half intersections are each at most $d$. Each half meets the two complementary halves in a total of $2d$, so all four intersections equal $d$. Represent a pair by its balanced sign vector on the $4d$ high labels, positive on one half and negative on the other. The vectors of distinct pairs are orthogonal; each vector is balanced on each of $B,C$ separately, so they lie in a real subspace of dimension $4d-2$. There are at most $4d-2$ pairs in each group.

Each pair with distinct singleton blocks determines at most four oriented adjacency configurations, each of block-order probability $1/[k(k-1)]$, and its prescribed endpoints have probability $1/m^4$. Sum over the at most $\binom{k}{2}$ heavy pairs of blocks. The expected number of disjoint equalities is bounded by
$$
 \frac{2(4d-2)}{(2d+1)^2}=\frac{8d-4}{(2d+1)^2}<1.
$$
There are no such events when $k\le 2$; the minimal or two-block cases are direct. This proves the zero-total claim for $d\ge 2$; $d=1$ is Section 3.

### 6.1 Strong residual extension

Now append the ordered residual $R$, with $r=|R|\ge 1$, after all native blocks, and swap the final boundary too. Use independent uniform orders of the native blocks, their labels and $R$. All original/residual collision exclusions of Section 2 apply. For an internal bridge hitting a residual prefix, the alternative zero subset there contains a singleton and two pieces, so every atom uses the singleton (two pieces alone give at most $2d$), hence exactly one atom, but a native complement contains at least $2d>d$ labels. Final foreign bridge collision is excluded in the same manner. Final bridge vs residual prefix is excluded by a singleton and at most $d$ residual labels. For $d\ge 2$, an adjacent collision involving the final boundary is excluded as before.

Only disjoint bridge collisions remain for $d\ge 2$, again with two heavy native blocks of size $m$. The orientation for the final-disjoint case is given in Section 2. If one singleton is the residual first label, the four adjacency configurations are replaced by at most two choices (which heavy block is last, with the other adjacent to its singleton). The event probability is at most $2/[k(k-1)m^3r]$, in place of $4/[k(k-1)m^4]$ for regular disjoint collisions. The relative weight is $m/(2r)$. In each omitted-label group at most $r$ unordered pairs can contain a residual singleton: if two distinct pairs contained the same residual singleton then their two residual-containing atoms would share exactly $d$ high labels by orthogonality and one more residual label, contrary to the intersection bound. Thus the weighted number per group is at most
$$
 4d-2+r\max(0,m/(2r)-1)\le 4d-3+m/2.
$$
Summing yields expected number of bad events at most
$$
 \frac{10d-5}{(2d+1)^2}<1,\qquad   d\ge 2.
$$
For $k=0$ the set is zero-sum-free; for $k=1$ no adjacent/disjoint collision is possible.

For $d=1$, retain the old adjacent bound $1/3$ and the old disjoint bound construction (eighteen pairs per heavy pair). In the final adjacent case, the middle native block must be a triple, with one crossing triple involving the residual first label and another native endpoint. For each specified middle label and residual singleton there is at most one such triple by linearity. With $k_3$ native triples there are at most $3k_3r$ incidences; the block order has probability $1/[k(k-1)]$, and the local endpoints have probability at most $1/(9r)$. Hence the final adjacency contribution is at most $1/[3(k-1)]$. In the disjoint case one may count regular and residual-containing pairs together among the same eighteen possible pairs per two heavy blocks (nine possible crossing triples and four partners each). If $r\ge 2$, the weight $3/(2r)$ is at most one, so the disjoint bound is still $4/9$.

If $r=1$, let $q\le 3$ be the number of crossing triples containing the residual label and one label in each heavy block. Their high labels are mutually disjoint by linearity. A particular one has at most four potential partners disjoint on the high labels, including the other $q-1$ residual-containing triples. Pairs of two residual-containing triples are impossible collisions since they share the only residual singleton; subtract the $\binom{q}{2}$ such pairs from the eighteen upper bound. Each remaining pair with a residual triple has weight $3/2$, so the weighted total is at most
$$
 18-\binom{q}{2}+q(5-q)/2\le 20.
$$
Thus disjoint collision expectation is at most $40/81$. In all cases for $k\ge 3$ the total is at most $1/3+1/[3(k-1)]+40/81\le 161/162<1$. When $k=2$ only the final adjacent event is possible, with bound $1/3$; $k=0,1$ are direct as above. This proves the strong ordering assertion, without any restriction on the residual cardinality.

## 7. Scope, verification and related work

An example outside fixed-cardinality reasoning is a rectangular array of vectors over a free abelian group: take independent vectors $x_{ij}$, $i<a,j<b$, complete the last row and column so every row and column sums to zero, and let $a,b\ge 3$. A zero subset of the array has incidence entries satisfying $u_{ij}-u_{ib}-u_{aj}+u_{ab}=0$. Such a zero-one matrix is constant along all rows or along all columns: if a row has two different entries, every other row, differing by a constant, must coincide with it. Consequently the minimal zero subsets are exactly the rows and columns; atom degree is two and the hypergraph is linear. Distinct nonzero entries can also be represented in prime fields by assigning powers of a sufficiently large integer to the independent vectors and taking a prime larger than twice the sum of absolute scalar entries after this substitution. This avoids all unintended zero relations. The example illustrates applicability without a fixed cardinality or maximum atom size; it does not assert novelty of this family.

The proof above is analytic and does not rely on any finite computation. The companion `check.py` independently enumerates the inclusion-minimal zero subsets in small cyclic groups, checks the structural hypotheses, and finds explicit valid orderings, including singleton-residual strong orderings. Its output is in `check.log`. These checks are finite regressions, not coverage of larger groups or a replacement for the proofs.

Erdős #475 (Graham ordering problem) is stated at [erdosproblems.com/475](https://www.erdosproblems.com/475) and [Erdős Problem a Day #475](https://erdosproblemaday.com/problem/475). For small-set results see S. Costa, M. Della Fiore, M. A. Ollis and S. Z. Rovner-Frydman, *On sequences in cyclic groups with distinct partial sums*, Electron. J. Combin. 29 $2022$, P3.33, [arXiv:2203.16658](https://arxiv.org/abs/2203.16658). Related signed zero-sum sequence merging appears in B. Kovács, *Finding a perfect matching of F₂ⁿ with prescribed differences*, Proposition 2.6 in [arXiv:2310.17433v2](https://arxiv.org/html/2310.17433v2); its signed-relation hypotheses are different from our atom hypotheses. Related asymptotic results include [Pham–Sauermann, arXiv:2602.15797](https://arxiv.org/abs/2602.15797), [Kuang–Wang, arXiv:2610.34424](https://arxiv.org/abs/2610.34424), [Nguyen–Tran–Vu, arXiv:2610.40712](https://arxiv.org/abs/2610.40712), and [arXiv:2612.02209](https://arxiv.org/abs/2612.02209). In particular existence for sufficiently large primes or sufficiently large cardinalities is not claimed as new. Our contribution is the explicit finite structural sufficient criteria and their elementary proofs. A targeted literature search did not identify these exact criteria; absolute priority is not asserted.

**Research and verification disclosure.** This manuscript was prepared using ChatGPT and Claude for mathematical exploration, writing, independent AI-assisted proof review and computational regression tests. The proofs have undergone independent internal mathematical checks; they have not yet received an external review verdict. No unrestricted solution of Erdős #475 is claimed.
