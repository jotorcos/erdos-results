# Supplement: exhaustive normalized inverse-pair interleaving obstruction
The sufficient method in proof.md is **not universal even for X an inverse pair and every feasible D reordering**. Normalize X={1,−1} by dilation in the prime field. Enumerate ordered distinct a,b outside X with a+b≠0; D is every nonempty subset of remaining nonzero labels with sum −a−b. For every D, exhaustive DFS tests whether any path-order of D has all internal prefixes avoiding F=−b+{−1,0,1}. This is exactly feasibility (a,b outside X imply the zero-subset constraint automatically). Then search all possible interleavings of one sign or both signs, tracking simultaneously the D-only path and full D′ path, requiring the D-only path remains feasible. A node cap 300,000 applies per search, and is reported, not treated as failure.

Results:
p7 8 candidate triples, 4 feasible, all four singleton repairs, no caps.
p11 312 candidates, 268 feasible; 260 singleton repairs, four pair repairs, **four complete failures**, no caps, 13,883 total DFS nodes.
p13 1640 candidates, 1564 feasible; all singleton, no caps, 124,477 nodes.
p17 40,656 candidates, 40,564 feasible established; 40,560 singleton repairs; 8 capped search calls (not necessarily distinct candidate triples); no certified failure or additional pair repair. 19,550,629 nodes. These capped observations are not an exhaustive theorem for p17.

Independent literal brute-force validation of the four p11 negative cases (no pruning except checking every D permutation's direct path and F). Each has exactly four feasible D permutations among 720. For each of these four, independently test both signs at each singleton cut and both insertion orders and all pairs of cuts (including consecutive pair at one cut); 56 singleton and 224 pair placements per case, zero successful D′ paths. Yet every underlying A is F11*, known sequenceable; DFS independently finds:
- a4,b6,D={2,3,5,7,8,9}, feasible order [8,5,7,9,3,2], A order [4,6,10,3,2,5,8,1,7,9].
- a5,b7,D={2,3,4,6,8,9}, feasible order [9,8,2,4,6,3], A order [5,7,1,2,10,6,8,4,9,3].
- a6,b4,D={2,3,5,7,8,9}, feasible order [9,7,5,3,2,8], A order [6,4,10,3,2,5,7,1,8,9].
- a7,b5,D={2,3,4,6,8,9}, feasible order [3,9,8,6,4,2], A order [7,5,1,2,10,3,4,9,8,6].

The failure is therefore specifically that the projected D order must remain feasible. It does not show the larger problem unsolvable, and it refutes any assertion that D reorder plus zero-weight interleaving preserving its relative order is a universally successful construction. It motivates further work relaxing feasibility of the D projection and checking the reduced H′ directly. No claim beyond exact finite coverage as stated. Scripts exhaustive.js (normalized DFS) and countercheck.js (independent literal permutation and full A witness).
