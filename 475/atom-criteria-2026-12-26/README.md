# Structural criteria for Graham orderings via minimal zero-sum atoms

Josep Tormo Costa, MathMining, 26 December 2026, version 1.0. AI-assisted research (ChatGPT and Claude; independently reviewed internally). Submitted as **partial research towards Erdős #475**; not an unrestricted solution. External review not yet obtained.

[Read the complete analytic proof](proof.md).

Main results, for distinct nonzero finite sets:
1. A linear minimal zero-sum atom hypergraph and total zero suffice for a cyclic Graham order in any abelian group with injective doubling, including opposite pairs.
2. Maximum atom degree two suffices for arbitrary total in the same groups.
3. For any abelian group, atom intersections at most d and atom size at least 2d+1 suffice for zero-total sets; a zero-sum-free residual meeting every atom in at most d extends this to a strong order.

All hypotheses are explicit, with no cardinality limit; none is asserted for all sets. The proof does not depend on computation. For finite regression tests: `python3 check.py` (see [recorded output](check.log)); tests are not a proof of the general statements. See §7 of the manuscript for prior art, scope and AI disclosure. No claim of absolute priority.

SHA-256 of exact files is recorded in [SHA256SUMS](SHA256SUMS). Cite this version via the repository commit.

[Typesetting erratum](ERRATA.md): one missing LaTeX backslash, no change to mathematical claims or submitted source.
