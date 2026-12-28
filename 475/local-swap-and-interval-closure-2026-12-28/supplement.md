# Supplement: stronger hypothesis separation and a deeper auxiliary boundary
Josep Tormo Costa (MathMining; AI-assisted research), 28 December 2026.
This supplements the immutable [original reviewed package](https://github.com/jotorcos/erdos-results/tree/595d4064ce164a157b9a7f0a708f427153752927/475/local-swap-and-interval-closure-2026-12-28/), submitted as partial result 6RBE5W. It does not change those files or claims and is not a new complete solution. All herein independently checked internally, not externally refereed.

## 1. Connected family beyond other named sufficient conditions
For the connected family of §3, the ten-label integer base has 15 atom masks [53,68,131,154,173,273,362,393,562,661,682,801,824,850,970]. In the full bridged family each original label belongs to exactly one further sign-bridge atom; local degrees become [8,8,5,8,8,8,5,8,8,8], and atoms 362,970 intersect in four labels. Thus not linear, nor degree at most four.
No atom-hitting matching: exhaustive local enumeration of all 9496 partial matchings and separately all 945 perfect matchings yields zero hitting all local atoms. Any matching restricted to one copy must hit its local atoms, as cross-copy edges do not lie in local atoms; extending a partial matching to perfect within the even-size copy cannot destroy its hits, contradiction.
No partition satisfying the preceding native trace requirement that every foreign atom touches at least three parts (supplement2 of the earlier hybrid proof). A nonempty zero-sum-free residual is impossible because total A is zero and all native atoms have sum zero. If either giant sign atom is native then the other must be native (the remaining connector only has its opposite bridge available); there are just two parts and any local atom hits both signs. Otherwise connector pair native and local atom partitions chosen independently in every copy. Root and independent enumerations of all seven local native partitions give a foreign atom touching exactly two native parts:
| Native masks | Foreign mask |
|---|---:|
|53,970|68|
|131,68,824|154|
|173,850|53|
|273,682,68|131|
|393,562,68|131|
|661,362|53|
|801,154,68|131|
Therefore no such partition works, for any k. This establishes strictness against these named structural conditions, not against all known existence theorems.

## 2. A prime-field obstruction even after one arbitrary initial swap
In F29 let B=(2,25,21,28,6,9,4,24,10,3,20,19,18,26,5,11,15,8,27,1,17,16,14,13,12,23), t=22. B is cyclic zero total, labels distinct nonzero, and t absent. In the exact relaxed 2-SAT neighbourhood of §1 all 650 ordered interior cuts UNSAT; after each of 26 arbitrary single initial adjacent swaps, all 650 cuts still UNSAT, total 17,550. Intermediate B need not be cyclic. Root SCC and independent BigInt reachability agree. For explicit certificate of each UNSAT, take implication paths r→¬r and ¬r→r: 17,550 certificates with 199,130 total implication edges, max30 combined steps, all independently verified by the literal forbidden assignment condition, not by accepting a solver's verdict. Deterministic reconstruction and per-initial SHA256 of paths in F29-pathcert.js/log; replay need not retain all 17,550 path arrays.

However two initial overlapping swaps at centres4 then5 (zero-based cyclic, centre i swaps i−1 and i), followed by disjoint centres4,8,16 and start8/cut7, give strong order (24,3,20,19,18,26,5,15,11,8,27,1,17,16,14,13,12,23,2,25,21,9,6,28,4,22,10). Prefix sequence (0,24,27,18,8,26,23,28,14,25,4,2,3,20,7,21,5,17,11,13,9,1,10,16,15,19,12,22). Independently found and checked. This is a counterexample to the auxiliary one-initial-swap repair assertion, even in prime fields, not Erdős #475. No assertion two initial swaps suffice universally. This finite boundary gives an exact limitation on a polynomial local-neighbourhood decision, not a new complete cardinality layer.

Replay node connected-strictness.js, F29-bigint.js, F29-pathcert.js, F29-two-initial.js, compare logs; sha256sum -c SHA256SUMS-supplement.
