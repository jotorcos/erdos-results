# Reviewer guide: signed pair-path cover certificates (26 December manuscripts)
Josep Tormo Costa (MathMining; AI-assisted research). 28 December 2026.
This is a supplementary input specification and third independent exact replay. It changes no theorem, manuscript, hypothesis, or submitted checksum. No new external verdict asserted. Relevant immutable sources:
- WJBTW6: [full-linear proof §§1–4,7](https://github.com/jotorcos/erdos-results/tree/8e8f0030cfdf461a3f313e3cf6e4ca4bbacfe453/475/full-linear-2026-12-26).
- 5AN3MB: [strong-linear addendum](https://github.com/jotorcos/erdos-results/tree/34b5117c2322b1fc1d8643cd1cc914a8174829fa/475/strong-and-nonlinear-2026-12-26).
## Input and events (proof §§1,7)
There are k labelled inverse classes {+i,−i}, i=1,…,k. A signed path f=(f1,…,fk) uses every class once, one sign each. Let b_i=f_i+f_(i+1), U nonempty residual prefix, t first residual label. Events are pairs of (type,signed subset); class support is absolute values of its labels. Only pure P is normalized modulo simultaneous negation (e.g. smallest class positive). All other types sign-sensitive. Type tags are not actual labels except T refers to common residual t.
For each path, deduplicate the following events:
1. P3 {f_i,f_(i+1),−f_j}, j not i,i+1: b_i=f_j, §1 pure triangle.
2. P4 {f_i,f_(i+1),−f_j,−f_(j+1)}, j≥i+2: b_i=b_j, §1 pure quartet.
3. B1 {−f_j}: f_j=s(U), prefix atom (all j).
4. T2 {−f_i,−f_(i+1)}: b_i=s(U), singleton prefix true triangle.
5. Z2 same signed mask: ≥2 prefix labels, single atom.
6. D2 same signed mask: length-four prefix, two-atom decomposition.
7. L2 same signed mask: length≥5 prefix, two-atom decomposition.
Internal mode stops here (no final bridge). Full mode additionally includes:
8. C1 {−f_k}: f_k+t=s(U), second-position residual segment atom (§7).
9. T2 {f_k,−f_j}, j<k: final bridge equals foreign singleton (§7).
10. T3 {f_k,−f_i,−f_(i+1)}, i<k−1: final bridge equals nonadjacent b_i (§7).
There is no sign choice for tags B,C,T,Z,D,L. Universe counts (using binomial coefficient): B,C each 2k (C only full); P3=4 binom(k,3), P4=8 binom(k,4); T2,Z,D,L each4 binom(k,2); T3=8 binom(k,3) only full. Events are possible collisions, not individually asserted to be actual atoms: an actual obstruction family must be a subset.
## Compatibility rules (proof §2, §7)
Distinct events only. Let S be signed support and K class support; P may align either sign orientation. D/L means either D2 or L2. Unlisted pairs are allowed. Each listed restriction must hold:
- C–C forbidden (§7 uniqueness).
- C–B forbidden in full k≤3 (§7 residual order).
- C–P class-disjoint (§7 subtraction).
- C–Z signed-disjoint (§7 common r2).
- D/L–D/L signed-disjoint (§2 rule4); L–L forbidden (§2 uniqueness).
- D–D class intersection exactly one (§2 new).
- D/L–P class-disjoint (§2 rule4).
- D/L–Z signed-disjoint (§2 new).
- D/L–B for k=2 MUST share a signed label (§2 residual-order restriction); otherwise unconstrained.
- B–B and B–Z forbidden (§2 rule3); B–P class-disjoint; B–T signed-disjoint.
- Z–Z forbidden; Z–T signed-disjoint (§2 rule3).
- Remaining P–P, P–T, P–Z: in every orientation of each P, signed intersection ≤1, and class intersection is neither1 nor≥3 (thus0 or2); §2 rule1.
- T–T: signed-disjoint, class supports intersect and are distinct (not equal); §§2,7 shared t.
Global prunes:
- At most two D2 selected, both modes (§2 new).
- At most two T2 selected, full mode (§7; triangle graph and 3t=0 contradiction). The old primary full k3 conditional testing three T2 plus P3 is unreachable after this prune and is omitted here.
- If k=4 prune four P3 events (§4 geometric contradiction); compat forces four distinct supports. Characteristic >5 as required by the manuscript.
The above are exactly the necessary conditions used; never add a stronger condition just to close.
## Selection and exact cover search
Internal/full k2,…,6: all k!2^k signed paths. For k7 full only, enumerate class permutations in lexicographic DFS (ascending choices), then sign-bit integer ascending0…2^k−1 (bit i toggles sign at POSITION i). Rank starts1. Retain either rank mod503=1 (1283 paths) or rank mod317=19 (2036 paths) among645120. Deterministic omission of other paths is valid: an obstruction family hitting every path must hit any subset. Both samples have1064 masks.
Given paths and compatible-event matrix, require a chosen family to hit every path and be pairwise compatible with count prunes. Branch on every allowed event of a selected uncovered path, marking covered paths and removing incompatible events; if no allowable event for an unhit path, close. Sibling exclusion of a previously tried event only partitions exhaustive choices. If all paths hit, report OPEN. If node cap, report CAP, not success.
## Independent reproducibility
The new symbolic-set/BigInt solver third-check.js uses explicit class-labelled signed sets, separate universe construction and direct written rule table, and exact exhaustive search. It does not import the earlier checkers. It completed all 12 rows, OPEN=false and CAP=false. Internal (I) / full (F) counts:
| k | mode | paths | masks | unordered event pairs | compatible pairs | nodes |
|---:|:---:|---:|---:|---:|---:|---:|
|2|I|8|20|190|72|16|
|2|F|8|24|276|128|39|
|3|I|48|58|1653|816|210|
|3|F|48|72|2556|1392|623|
|4|I|384|128|8128|3584|419|
|4|F|384|168|14028|7216|2374|
|5|I|3840|250|31125|11840|929|
|5|F|3840|340|57630|27060|3576|
|6|I|46080|452|101926|35800|2007|
|6|F|46080|624|194376|84464|8336|
|7|F, 1/503|1283|1064|565516|232260|60259|
|7|F, 19/317|2036|1064|565516|232260|52432|
Pair counts exclude global count prunes. A separate symbolic-type census matched all 45 type-pair tallies for k7 in the pinned implementation. The full search branch counts differ because order/tie choices differ. The cover conclusion does not. Run `node third-check.js`, compare JSON to third-check.json. Exact implementation and plain input are intended to facilitate independent reimplementation, not to substitute for reviewer verification. Original manuscripts and checksums remain immutable.
