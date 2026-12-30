# Explicit all-cardinality cutoff (prime fields)
Josep Tormo Costa, MathMining, with ChatGPT Dot and independent native AI research agents, 30 December 2026.

**Theorem:** for every prime p≥2^(2^343), every subset of F_p* has distinct nonempty partial sums in some order. The new near-full result covers all sizes ≥p−p^(1−10^-6) for p≥2^(10^19). These explicit bounds are intentionally huge and quantify prior qualitative sufficiently-large-prime results, NOT a solution of all primes or of #475. External review requested, not obtained.

Read [proof.md](proof.md) for precise statements, the numerical integration, literature and scope. The four companions [hall-paige.md](hall-paige.md), [surplus.md](surplus.md), [routing.md](routing.md), [outer.md](outer.md) supply the remaining near-full proof, citing the exact previously public [below-thin-top proof package](https://github.com/jotorcos/erdos-results/tree/712ed8e1ea1a896d134016cbe215637a7efd760e/475/explicit-density-cutoff-and-matching-2026-12-30). 
Six independent internal AI reviewers re-derived the HP (two independent readers), surplus, routing and outer stitching, adversarial cross-chain constraints, and earlier sparse/moderate bridge. Necessary corrections incorporated: colour density tq=1/2; total HP edit budget 9E+2(a−1)J; zero-free difference colours; 120N^80 shift union. 
Finite diagnostics: two independent HP implementations, 65,534 graph cuts, 583,968 literal pair-switch checks; 16,400 plus 6,560 slot-selection matchings; 539 balanced full consolidation cases. Independent surplus 14,983 attempts, all 7,133 strict >4s successes; 3,000 finite Fourier checks. Routing 382,788 integer rows, 995 surplus profiles, 4,000 literal stitches. Original comparators and matching tests also included. The proof, not sampling, carries the astronomical threshold.

Replay from this directory (Node and Python standard libraries; some hosted JS scripts use a global text function):
- for each JS file: node -e 'global.text=console.log; import("./"+process.argv[1])' FILE
- python3 integrate.py
- node numerical-check.mjs
- sha256sum -c SHA256SUMS

No external packages or paid data needed. See [proof.md](proof.md) for primary references. Targeted searches did not locate an explicit all-size numerical cutoff in prior work, but do not establish priority.
