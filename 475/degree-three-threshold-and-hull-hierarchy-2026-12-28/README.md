# Explicit degree-three threshold and strict higher-arity atom-hull certificates
Josep Tormo Costa, MathMining, AI-assisted research. Version 2026-12-28.

- [Degree-three threshold](degree-proof.md): for any abelian group, all totals, maximum minimal-zero-sum-atom degree≤3 and n≥85, a strong order exists if total nonzero, cyclic if zero. No matching-number or torsion restrictions. Exact seam acceptance and joint inverse-budget likelihood, actual-size entropy caps and arbitrary endpoint schedules. Finite n85–131 fixed schedule exact rows (2573/2573 strict, full replay, independent 219 hard rows), n132–349 independent exact C05 arithmetic and proof audit, analytic n≥350. Earlier zero-total n≥14 result stronger for that special total. No claim for unrestricted sets.
- [Higher-arity hierarchy and repair](structural-proof.md): connected unbounded prime-field families certifiable by triples but **no order** certified by pairs, and second family certifiable by quadruples but no order certified by triples. Direct controls up to 2602 labels. Additional quantitative source regions, incidence-twin swaps and elementary small-transversal greedy conditions. Exact finite separation, no absolute priority or unrestricted resolution.

Two independent mathematical reads and independent computational checks. External review not yet obtained. Run from this directory, Node.js 20+ (no npm packages):
```
node degree-replay.js degree-rows.json
node degree-independent.js degree-rows.json
node adaptive-independent.js
node finitep-independent.js
node simple-independent.js
node simple-survival.js
python3 tail350.py
node seam-verify.js
node connected-count.js
node hull3-root.js
node trivial-pair-search.js
node triple-connected-root.js
node quartic-connected-root.js
node greedy-root.js
node source-twin-root.js
sha256sum -c SHA256SUMS
```
Full degree replay may take several minutes; separate checker verifies all n85–88 and the maximum advertised row for each higher n89–131, exact arithmetic throughout. tail350 timestamps vary. The other scripts are finite exact controls of stated hypotheses/results, not universal enumeration. The fixed rows manifest contains every (n,p) for n85–131, p=0..floor(n/2), exact ceiling scale10^14 with assigned schedules. 
