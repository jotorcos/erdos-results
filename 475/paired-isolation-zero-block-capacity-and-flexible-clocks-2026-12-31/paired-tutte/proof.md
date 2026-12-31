# Central-reflection obstruction for paired labels and mixed compatibility degrees

Phase157 , 31 December 2026 UTC. Josep Tormo Costa and ChatGPT native agent. New necessary structural restriction and safe reductions, not a resolution of #475. 

Let A be a finite distinct nonzero zero-total set in an abelian group. An atom is a minimal nonempty zero-sum subset. Say x,y compatible when every loose wedge (two atoms meeting at its center alone) centered at x includes y in its union, and conversely. Let P consist of labels x with -x in A and -x distinct from x, and put U=A\P. Thus -P=P and both P,U have zero total. Self-inverse nonzero labels, if any, are placed in U. All the statements below work in any abelian group; the minimum-counterexample consequences use the Phase156 safe inverse-pair elimination criterion. We use the Phase156 paired-profile characterization but re-derive its needed portion.

## 1. Complement-negation involution

For x in P write Z_x for all zero-total subsets H of A containing x and not -x. For y distinct from x,-x, the directed compatibility requirement at x (all loose wedges centered x contain y) is exactly the requirement that y belongs to every atom through x other than {x,-x}. Indeed each such atom E pairs with {x,-x} as a loose wedge; E cannot contain -x because that would contain its proper inverse-pair zero subset. Conversely at least one of the two atoms in any loose wedge through x is nonpair. This atom condition is also equivalent to y belonging to every H in Z_x: decompose H into atoms and use its atom through x; the reverse direction follows because every nonpair atom through x is in Z_x.

For any zero-total H subset A, define
    T(H) = -(H intersect P) union (U minus H).
The two pieces are disjoint, and the sum of T(H) is -sum(H intersect P) - sum(H intersect U) = 0, since sum U=0. T is an involution on zero-total subsets and maps Z_x bijectively to Z_{-x}. If y is paired then membership of y in H is equivalent to membership of -y in T(H); if z lies in U then membership of z in H is equivalent to absence of z in T(H).

Consequently, for paired nonopposite x,y, the directed compatibility requirement at x toward y equals the directed requirement at -x toward -y. Applying also the requirement at y yields the exact central symmetry
    x ~ y  iff  -x ~ -y.
Also for x paired and z in U, the directed condition at x toward z is equivalent to the assertion that **every H in Z_{-x} omits z**. These assertions remain valid when the families are empty, because Z_x and Z_{-x} are empty simultaneously.

## 2. Incompatible inverse pair forces isolation; paired graph is independent

Suppose x,-x are NOT compatible. Then at one of these two labels, say x, there are atoms E,F intersecting in x alone whose union omits -x. Both are nonpair atoms through x. Any compatible neighbor y other than -x must belong to both E and F by Section 1, impossible. As -x is not a neighbor either, x is isolated in the full compatibility graph. Thus every incompatible inverse pair has at least one isolated endpoint. This does not claim both endpoints are isolated.

Suppose two paired nonopposite labels x,y ARE compatible. Central symmetry makes -x,-y compatible too. Hence x and -x both have a neighbor, and the preceding isolation lemma implies the inverse pair x,-x is compatible. Similarly y,-y is compatible. In particular any paired nonopposite compatibility edge certifies the safe elimination of either of its associated inverse pairs using the Phase156 theorem, even if its own two-label aggregate contraction is illegal. Example in F13: A=[1,3,5,6,7,8,9], edge [6,8], whose sum 1 is already in A. Removing ±6 yields proper order [1,3,5,9,8]; direct expansion [6,1,7,3,5,9,8] is proper.

In a cardinality-minimal zero-total counterexample, no inverse pair is compatible by safe inverse-pair elimination. Therefore the whole induced graph on paired labels is EDGELESS, improving Phase156's matching bound. At least half the paired labels are isolated in the full graph. The unpaired labels U form a vertex cover, any clique contains at most one paired label, and if |P|=2m and |U|=r then the number of compatibility edges is at most r(r-1)/2+mr. All paired-only compatibility edges are ruled out for minimum counterexamples in arbitrary abelian groups (not just prime fields). This is a necessary structure, not an assertion that such graphs cannot exist.

## 3. Mixed degrees constrained by unpaired zero partitions

Assume x in P has an incompatible inverse and a nonempty neighbor set J in U. In fact J is its entire neighborhood by Section 2. Since x is not isolated, the loose wedge witnessing inverse incompatibility is centered at -x. It provides at least two members E,F of Z_{-x} disjoint outside -x. More generally let k be the maximum size of a family of members of Z_{-x} disjoint outside -x; thus k>=2. Finite maximum exists; all sets have at least two labels because -x is nonzero.

By Section 1 every H in Z_{-x} omits all J. Let D subset U have zero total and D intersect J nonempty. Every H in Z_{-x} meets D: otherwise H union D would still be in Z_{-x} and would contain a member of J, a contradiction. Since H omits J, it meets D minus J. Applying this to k pairwise disjoint-outside--x witnesses gives
    |D minus J| >= k   whenever D intersects J.
Equivalently each zero set D in U has either zero neighbors of x or at most |D|-k of them. In particular if U is partitioned into zero-total blocks D_i, then
    deg(x) <= sum_i max(|D_i|-k,0).
There are always such partitions by atoms (unless U empty). For prime fields U has no two-label inverse blocks, so a triple partition implies deg(x)<=r/3, and a quartet partition gives deg(x)<=r/2. If all blocks have size<=k then x is isolated, contradicting J nonempty. For instance in a triple-partition residual any active paired label must have witness packing k=2, and its neighborhood is independent in the graph connecting two unpaired labels whenever they occur together in a zero triple. All these conditions cover arbitrary zero subsets D, not just a chosen partition, and do not assume x's nonpair atom lengths are bounded.

An additional constraint: if z in U is a neighbor of a paired x, there cannot exist two atoms contained in U meeting exactly at z; their loose wedge union would omit x. Thus the mixed edge count is at most m times the number of vertices of U without any loose wedge centered there within U, and also bounded above by summing the preceding packing bounds over active paired vertices. Combine them with the graph vertex cover bound without claiming new unrestricted sequenceability.

## 4. Independent computation

Run node primary.js and node audit.js; compare the JSON logs (Node >=18; simple integer exact arithmetic, no libraries). primary.js uses all subset masks and the loose atom wedge intersections. Exhaustive nonempty zero-total sets in F5,7,11,13 plus seeded draws in F17 through F43 (draws may repeat): 11,661 valid sets, 193,895 involution image checks with actual atom extraction, 7,676 incompatible inverse pairs (403 with exactly one endpoint isolated), 55,800 paired central-reflection comparisons, 2,880 paired edges (directed count; all inverse edges of both labels compatible), 13,170 mixed edge conditions, and 3,595 sets with paired labels and no compatible inverse edges, all with paired induced graph independent. Its F13 mixed signed fixture demonstrates the aggregate present in A.

audit.js uses an independent direct disjoint-subset search oracle, no atom list or wedge graph, for two disjoint sums -x or -y in A minus {x,y}. This is the Phase153 equivalent graph definition: atom loose wedge induces two such subsets, and any such subsets plus the center give zero sets with atoms through the center, necessarily intersecting only there. Exact all-mask sums independently calculated via per-label inclusion, exhaustive F5,7,11 and seeded draws in F13 through F53. 2,668 sets, 67,280 graph pairs, 564,663 disjoint-mask comparisons, 11,680 central-reflection checks, 740 active mixed endpoints, 2,224 opposite zero-set omission checks, 766 zero-D packing-cap checks (39 tight). The greedy packing is a certified lower bound on k; existence of two disjoint witnesses tested independently and explicitly. Example F11 A=[1,2,4,5,6,7,8], x=7 has incompatible inverse 4 and mixed neighbor 8, showing not both endpoints need be isolated. All tests passed, finite validation only.

Uses prior Phase153 compatibility definition and Phase156 compatible inverse pair lift; the new involution, full paired-induced independence and mixed packing restrictions are elementary. No absolute novelty claim or external verdict.
