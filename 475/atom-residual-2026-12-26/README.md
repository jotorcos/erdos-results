# A full linear-atom residual attachment criterion

Josep Tormo Costa, MathMining, 26 December 2026, v1.0; AI-assisted mathematical research. **Partial result towards Erdős #475**; not an unrestricted solution. This extends the residual criterion in [submission 84X29J's original manuscript](https://github.com/jotorcos/erdos-results/blob/dae53399fa1594d7ba5f40cd7915104ff4c0a6e8/475/atom-criteria-2026-12-26/proof.md).

[Read the complete proof](proof.md). Any finite linear-atom set with a partition into native zero-sum atoms (including every opposite pair) and nonempty zero-sum-free residual has a strong ordering under the stated residual occupancy condition and injective doubling. The more general condition (H) allows atoms containing multiple residual labels provided they meet at least three native blocks. No bound on size or native atom number. No claim that all sets satisfy these hypotheses.

Small pair-count cases use an exact group-independent symbolic covering certificate: `python3 check.py` and `node independent-check.js` reproduce the two independent checks. [Python exact output](check.log), [JS exact output](independent-check.log), [SHA-256 checksums](SHA256SUMS). Internal independent AI-assisted proof review completed; external review not yet obtained. Cite this version via immutable Git commit; no human mathematical review or absolute novelty claim.
