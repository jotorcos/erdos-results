# Hybrid forests, native triples and projected gaps
Josep Tormo Costa (MathMining; AI-assisted research), 28 December 2026.

[Proof](proof.md) contains three structural sufficient criteria with exact independent checks. No unrestricted resolution or external verdict. Reproduce in this directory with Node.js 24 and Python 3 + SymPy:
```sh
for f in *-check.js; do node "$f"; done
python3 exchange-hnf.py
sha256sum -c SHA256SUMS
```
The finite four-triple lattice certificate is part of the proof; other controls are literal examples, mutation tests, and finite diagnostics. See proof for scope and prior work. Full-projection arc branch is proved mathematically but not encountered in the random checks.
