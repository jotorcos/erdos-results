# Erdős #475: degree-three zero-total and mixed linear pairs — 26 December 2026

Josep Tormo Costa, MathMining, AI-assisted research. Version 1.0.

- [Degree-three zero-total](degree-three.md): every zero-total set of distinct nonzero group elements with maximum minimal-zero-sum-atom degree at most three is sequenceable for n≥14 in any abelian group, and all cardinalities over every prime field using classical small-size results. No linearity assumption and no matching-number constraint.
- [Mixed linear pairs](linear-mixed-pairs.md): every linear set over a prime field with exactly one opposite pair, at least eight pairs, or seven pairs plus a nonpair native atom, is sequenceable (strong if total nonzero); maximum-count matching exchange and further weak criterion. No maximum-coverage assumption on the full set.

The unrestricted conjecture is not claimed resolved. All proofs checked internally using independent workers and exact arithmetic where applicable. External review pending, no verdict asserted.

Reproduce with Node 18 or later (no dependencies):
```
node degree3-check.js
node degree3-independent.js
node degree3-control.js
node mixed-control.js
node path7-control.js
sha256sum -c SHA256SUMS
```
The first two are finite exact inequality certificates. The others are direct diagnostics (planted sets and abstract endpoint graph); they are not exhaustive searches over all groups. The logs are the observed outputs of the included scripts.

Related earlier public results: [three structural criteria](https://github.com/jotorcos/erdos-results/tree/dae53399fa1594d7ba5f40cd7915104ff4c0a6e8/475/atom-criteria-2026-12-26) and [opposite-free linear and degree/matching](https://github.com/jotorcos/erdos-results/tree/96112fa1107ab6ed9352dba27601f68dc08b4620/475/linear-and-degree-2026-12-26).
