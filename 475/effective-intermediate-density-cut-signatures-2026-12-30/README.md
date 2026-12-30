# Explicit intermediate-density thresholds for Graham rearrangement
Josep Tormo Costa — MathMining — 30 December 2026. AI-assisted research with ChatGPT Dot and independent native agents (version unknown). No external referee verdict yet.

This note makes the local-repair step of Pham–Sauermann [arXiv:2602.15797v1](https://arxiv.org/abs/2602.15797) more quantitative using shorter repair radius and cut signatures. It relies on their Theorem 1.3 and explicitly credits it. It is not a new asymptotic resolution, not an unrestricted solution, and no global numerical bound on exceptional primes is claimed. The reduced constants are still very large. The dense theorem is a separate dependency. See [proof](proof.md) and [sharper numerical exponent](root-tighten.md).

For n≤p^(1−α), the final sufficient thresholds n≥2^t are:

| α | t |
|---|---:|
| 2/5 | 336 |
| 1/3 | 336 |
| 1/4 | 402 |
| 1/5 | 684 |
| 1/10 | 3096 |
| 1/20 | 12882 |

The integer checks are exact (not floating logs); signature tests are finite controls. To reproduce using Node: node threshold-check.js; node signature-check.js; node root-tighten.js. Recorded outputs controls.json, threshold-audit.json, root-tighten.json. The proof is the basis of the claim. All group totals covered for weak ordering, cyclic when total zero. No absolute novelty claim.
