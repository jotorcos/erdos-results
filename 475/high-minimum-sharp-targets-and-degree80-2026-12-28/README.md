# Erdős #475 — explicit mean, target, dense and degree criteria
**Josep Tormo Costa, MathMining, AI-assisted; 28 December 2026.** Internally checked sufficient conditions; not unrestricted Graham conjecture, no external verdict claimed.

1. [High minimum atom size](highmin-proof.md): zero-total labelled multiset, minimum atom size k≥3 and mean degree ≤(1−ε)4^(k−1); explicit n≥ceil(64(k/ε) ceil(log₂(64k/ε))). Arbitrary abelian groups.
2. [Length-sensitive mean](length-sensitive-proof.md): zero-total n≥10000, matching plus at most one extra inverse edge, D≤100 and D2+D3+.304D4+.1D≥5≤15.8.
3. [Multiple target avoidance](target56-small-proof.md): distinct ZSF sets, q=2 needs 4 labels, q=3 needs 5, q≥4 n≥56q². Under injective doubling q2 needs3, and doubling/tripling injective q3 needs4. Small thresholds sharp; exact symbolic covers, two distinct checkers.
4. [Broader dense recognition](broad-dense-proof.md): reintroduction of consumed labels and admissible arbitrary single-prefix twists, analytic fixed-dimension ILP giving FPT in complement size; prime unit dilations simultaneously. No practical ILP implementation claimed.
5. [Anchored rank](anchored-rank-proof.md): elementary rank compression by affine graph forest and small anchor matrix, applied to atom relations.
6. [Degree three](degree80-odd-proof.md): n≥80 and injective doubling (including all prime fields) via exact long-atom profiles and internally verified Phase114 full-linear theorem. For arbitrary abelian groups n≥81 remains previous bound, low-deficit n80 unresolved. Includes Phase124/125 proof steps and exact scripts; external PARTIAL dependency stated honestly.

Run each *.js with Node.js. Exact scalar checks use BigInt. SHA256SUMS covers every file. Background: [Hicks–Ollis–Schmitt](https://arxiv.org/abs/1809.02684), [Costa et al.](https://arxiv.org/abs/2603.20961), [Kuang–Wang](https://arxiv.org/abs/2610.34424), [finite groups](https://arxiv.org/abs/2612.02209), [Lenstra fixed-dimensional ILP](https://pub.math.leidenuniv.nl/~lenstrahw/PUBLICATIONS/1983i/art.pdf). No absolute novelty claim for general sequenceability or established algebra/ILP/graceful methods.
