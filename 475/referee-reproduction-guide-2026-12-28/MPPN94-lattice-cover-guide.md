# MPPN94 — plain-language specification of Appendix H's six lattice covers
Josep Tormo Costa, MathMining, AI-assisted reproducibility note, 28 December 2026.
Reference immutable submission: https://github.com/jotorcos/erdos-results/tree/9ef6876891c6d797cd9832bb516b16caae804b62/475/linear-odd-groups-2026-12-27 . The note describes Appendix H, not a change to the proof or original code. Review still PARTIAL until the external reviewer reports otherwise.

## 1. Input and goal
The local lemma concerns three disjoint zero triples A, B and C of distinct nonzero opposite-free labels in an abelian group with injective doubling. The induced atom hypergraph is linear (distinct minimal zero subsets meet at most once). Choose two distinct allowed first labels u,v in C; C=(u,v,-u-v). For a candidate order X,Y of A,B choose a last label e_X in X, a last label e_Y in Y and a first f_Y in Y different from e_Y, plus f in {u,v}. The two new bridge values are g=f-e_Y and h=f_Y-e_X. When g=h the candidate is unsafe intrinsically; otherwise the candidate is safe with respect to a forbidden set D exactly when neither endpoint lies in D. Thus to exclude all candidates D must be a vertex cover of the simple graph with edges {g,h} and g≠h. Apart from the separately handled affine-plane case, show that no cover of size at most 5 exists.

The six input templates are necessary cases of a putative small cover by the analytic reduction in Appendix H; the search itself deliberately allows some unrealizable equalities.
    
| Template | Formal generators | A | B | u | v | Initial relations |
|---|---|---|---|---|---|---|
| O0 | a,b,u,v | a,b,-a-b | -2a,-2b,2a+2b | u | v | none |
| O1 | a,b,u,v | a,4a,-5a | -2a,b,2a-b | u | v | none |
| O2 | a,b,u,v | a,-2b,2b-a | -2a,b,2a-b | u | v | none |
| AP0 | x,d,b,c,t | x-d,x,x+d | b,b+d,-2b-d | c | t | 3x=0 |
| AP1 | x,d,b,c,t | x-d,x,x+d | b,c,-b-c | t | t+d | 3x=0 |
| AP2 | x,d,b,c,t | x-d,x,x+d | b,c,-b-c | b+d | t | 3x=0 |

Treat every expression as an integer coefficient vector, in the indicated basis. Order nine labels as A[0..2], B[0..2], u,v,-u-v.

## 2. The exact event and rejection lists (one rule per line)
From the six inputs, construct the following lists once per template.
- Candidate edge rule E: for ordered pairs (X,Y)=(A,B),(B,A); for ordered distinct indices i,j∈{0,1,2}; for f∈{u,v}; for e∈X, append the ordered pair of forms (f-Y[i], Y[j]-e). Here e_Y=Y[i], f_Y=Y[j], e_X=e. Exactly 2·6·2·3=72 raw pairs. Do not remove duplicates before determining equality in the quotient; removing duplicates afterward is harmless.
- Reject rule Z: each of the 9 labels itself is a forbidden zero form.
- Reject rule S: for each unordered pair of label indices i<j, their sum is a forbidden zero form (opposite labels).
- Reject rule D: for each unordered pair i<j their difference is a forbidden zero form (equal labels). Sign choice of difference irrelevant.
- There are 81 forbidden forms before duplicate removal, 9+2·36.
- AP-only rule L: enumerate every 3-,4-,5-element subset of the 9 indices and its sum form (84+126+126=336 raw forms). Among those forced zero by the current lattice, reject if any two distinct masks have intersection size≥2. Each such zero subset is necessarily an atom as there are no zero singletons or opposite-pair zeros, and the sum of two disjoint atoms would have size≥6. This is safe even if still more relations hold in the actual group. Ordinary templates do not need this pruning.
- AP-only exit P: reduce the nine differences of labels from their first label. If all nine are distinct, all are killed by multiplication by 3, and every pairwise sum belongs to this difference set, then these nine elements are an elementary abelian group H of size 9 in the quotient. Exit to the separate affine-coset proof, NOT an impossible branch. In the actual group the nine images remain distinct (given the distinct labels), so the image of H still has order 9. Thus labels form one affine coset. If subsequent relations might collapse some of the nine points, they violate the hypothesis and need not be explored.

## 3. Exact equality oracle
A state is an integer relation lattice L in Z^4 or Z^5. Start with the initial relations above. Convert row or column generators to Hermite normal form (HNF), and compare forms by their canonical remainders modulo L. Never use rational row-space equality, because that would silently divide by 3 and erase genuine plane exits, or divide by other odd primes. The actual equality kernel K contains L.

Saturate ONLY at 2: when an integer vector w satisfies 2w∈L, add w. To implement exactly, for an HNF basis r_1,...,r_k of L, enumerate binary coefficient vectors ε∈{0,1}^k. For each v=Σ ε_i r_i with every coordinate even, compute w=v/2; add it if w∉L and recanonicalize, repeating until no addition. This covers all possible 2-roots because any expression 2w=Σ c_i r_i can split c_i=2q_i+ε_i, so w=Σ q_i r_i+v/2. Every enlargement keeps L⊂K by injective doubling. Do not saturate by 3. AP initial (3x) already 2-saturated. HNF cache keys may be taken as immutable basis tuples.

## 4. Branching and certificates
For each canonical state:
1. Reject if a forbidden zero form is zero modulo L (rules Z,S,D). Memoization of already explored HNF states is valid. AP templates also use L and P above.
2. Reduce all 72 raw pairs modulo L. Remove loops, identify parallel edges, and use distinct quotient forms as vertices. Let E_L be this undirected simple graph. Edges may disappear when new equalities merge endpoints; the graph must be reconstructed after each branch.
3. Search exactly for a matching of 6 disjoint edges. If found, take the set M of their twelve endpoints. Any putative actual vertex cover of size≤5 implies two distinct vertices of M become equal in the actual group: otherwise all six matching edges remain disjoint, requiring six cover vertices. Branch on every unordered pair x,y in M (66 branches, though duplicate lattices may be memoized).
4. If there is no such matching, solve the exact bounded vertex-cover decision for E_L and bound 5. A simple recursion chooses any edge (v,w), branches on including v or w while deleting incident edges, and accepts an empty graph; budget 0 with nonempty graph fails. If a cover≤5 exists, report OPEN (unless already a separately resolved P exit). If it does not, branch on every unordered pair of distinct graph vertices: if no such pair became equal in the actual group, the graph would be unchanged, contradicting the putative cover.
5. The branch x=y adds the single integer relation x-y=0 to L and saturates at 2 again. Using reduced representative forms or original representatives is equivalent because their differences lie in L.
6. All branch relations initially identify distinct vertices, strictly reducing the number of equivalence classes of the finitely many raw graph forms. Thus recursion has finite depth. Memoization need not count logical leaves once; branch order changes state/visit counts. A resource cap is a failure, never a proof. All leaves must be impossible by rejection or a separately solved P exit. A real cover ≤5 outside the geometric case would trace at least one branch every step and could never reach an impossible leaf; completeness follows.

## 5. Independently generated root checks
A separate V8 script reconstructs coefficient vectors and the 72 pairs directly from the table, using x mod 3 for AP roots only; simple bounded matching/cover routines check the root graphs. These are comparison targets, not a new whole-tree replay.

| Template | Distinct vertices | Distinct edges | Raw loops | Matching6 | Cover5 |
|---|---:|---:|---:|---|---|
| O0 |24|72|0|yes|no|
| O1 |26|72|0|yes|no|
| O2 |26|68|0|yes|no|
| AP0 |26|64|0|yes|no|
| AP1 |28|66|0|yes|no|
| AP2 |28|72|0|yes|no|

For complete original published traversals, expected nodes (including rejects and repeated cache states) are:
O0 JS 75,343; Python 82,933
O1 JS 223,885; Python 61,657
O2 JS 135,933; Python 42,147
AP0 JS 241,967; Python 370,337; 6 geometry exits each
AP1 JS 147,397; Python 266,527; 6 geometry exits each
AP2 JS 108,053; Python 327,635; 0 geometry exits
Totals 932,578 / 1,151,236. These are recorded expected counts from the existing package, not freshly replayed in this note. A third implementation may differ in counts but must close all six templates. Actual abstract OPEN is an exception in code; 'opens' in AP JS output counts only geometric P exits, not unresolved branches.

## 6. Geometric cases
The independent affine-coset check omitted from the lattice recursion works on H=F_3² with 9 points. A zero triple in t+H requires its coordinate sum = -3t = -c for c∈H. Enumerate ordered disjoint triples A,B in H with sum -c; C is their complement (also sum -c because sum H=0 and 3c=0). Enumerate ordered distinct u,v∈C. Use rule E above in H; differences of t+H labels are coordinate differences. Exact cover size is 4 for all 144 configurations c=0 and 6 for 108 configurations for each nonzero c (8 choices), giving 1008 total. Hence legitimate P exits support cover≥4, and ≥6 when 3t≠0; arbitrary forbidden set D with at most three values in H always leaves an edge. Values outside H cannot hit the graph. The assembly in Appendix H handles plane geometry using those precise bounds, not via a fictitious rejection.

This specification is intended to facilitate a genuinely independent implementation. It supplies explicit input forms, all rules, the branch invariant, interpretation of terminal geometry, and deterministic root comparisons. It does not report a new external verdict or change the submitted theorem.
