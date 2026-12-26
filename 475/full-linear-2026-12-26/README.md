# Erdős #475: the full linear atom class — 26 December 2026

Josep Tormo Costa, MathMining, AI-assisted research. Version 1.0.

[Proof](proof.md): every subset of nonzero labels in every prime field whose distinct minimal zero-sum subsets intersect in at most one label admits an ordering with distinct nonempty partial sums. No cardinality, degree, atom-size, total or inverse-pair restriction. This settles the entire linear class of the original weak formulation, not the unrestricted conjecture. For nonzero total the strong conclusion holds except for a possible remaining pure case with seven inverse pairs and zero-sum-free nonpair part.

The main new ingredient is the exact internal signed-path cover certificate for two through six inverse pairs; a deletion argument then closes the weak formulation. The full signed-path certificate proves the additional strong pure-pair cases with two through six pairs. Both certificate implementations complete for all five sizes and each uses only necessary compatibility rules, not a prime cutoff.

Reproduce with Node 18 or later (no dependencies):
```
node check-internal.js
node independent-internal.js
node check-full.js
node independent-full.js
node mixed-control.js
sha256sum -c SHA256SUMS
```
The 4 checker logs are exact finite symbolic proofs. The control file is a direct planted diagnostic, not coverage of all sets.

Earlier public proofs are linked in the manuscript. Internal mathematical review passed; external review not asserted. No general solution or absolute priority claimed.
