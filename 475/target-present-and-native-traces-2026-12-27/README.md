# Structural refinements: target-present forests and native trace caps

Josep Tormo Costa (MathMining; AI-assisted research), 27 December 2026.

Two sufficient conditions for distinct partial sums in arbitrary abelian groups: a long-edge forest criterion when the total t is present (including both t and −t), and a deterministic boundary-swap criterion with native trace caps and optional zero-sum-free residual. See [proof.md](proof.md). This is not a resolution of Erdős #475, not a priority claim, and not an external verification. The results refine previously published structural proofs identified in the manuscript.

Reproduce the two independent direct controls with Node.js (no dependencies):

```sh
node forest-check.js
node trace-check.js
sha256sum -c SHA256SUMS
```
The proof carries the general statements; direct controls and mutations are diagnostics, not exhaustive tests of arbitrary groups. Outputs in the corresponding .log files. 
