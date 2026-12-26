# Four structural advances for Erdős #475 (26 December 2026)

- [Strong full linear class](strong-linear.md): completes the remaining seven-inverse-pair strong case, using two exact symbolic covering certificates with different deterministic signed-path subsets. This strengthens the Phase94 result; its original weak theorem was already complete.
- [Bounded intersections and matching](bounded-intersection.md): zero-total, minimum atom size 2d instead of 2d+1, in arbitrary abelian groups under stated matching bounds.
- [Degree-three inverse pair paths](degree-three-nonzero.md): at least 13 inverse pairs with a nonempty ZSF residual, strong, any abelian group; also a general-degree conditional extension.
- [Long-edge and symmetric bounds](long-edge.md): matching/cycle certificates and a Hall-balanced quartet bound.

All are sufficient structural criteria. Unrestricted #475 remains open. See individual scope and AI attribution. No external verification verdict claimed. Author/director: Josep Tormo Costa.

Reproduce with Node.js 18+:
`node check-k7.js`, `node independent-k7.js`, `node check-packing.js`, `node check-d2.js`, `node control-degree.js`, `node control-long-edges.js`.
All analytic comparisons/certificates are exact where specified; diagnostics are not proofs. Each script's observed output is included. Check SHA256SUMS at the package commit.
