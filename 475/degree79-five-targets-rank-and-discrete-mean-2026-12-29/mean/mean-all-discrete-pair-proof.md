# Phase129 — all-total discrete inverse-class mean
For a finite set of n distinct nonzero elements in any abelian group, mean atomic degree D and paired-label fraction θ=2p/n, a strong order exists if total nonzero, and a cyclic strong order if total zero, under any of:
|D≤|θ≥|n≥|
|---:|---:|---:|
|4.55|.5|1000000|
|5.9|.75|1000000|
|7.5|.9|50000|
|8|.95|50000|
|9|.99|50000|
|9.1|.999|50000|
Prior Phase128 thresholds at smaller n retained, and zero-only companion much stronger. This does not resolve #475.
Use the exact Phase128 pair-weighted mean proof (commit bf6d22f9a52c86649ac03314a8e305b8558b6d00, mean-pair-proof.md) without changing its sampler or density correction, except maximize the per-inverse-class average d over half-integers as proved in the companion mean-zero-discrete-pair-proof.md. The pair local factor is exactly the same, and singleton integers remain unchanged. For D≥8 use short cutoff .01, denominator d=.340 (m=.356 for the chosen T=.322), and replace the first medium slab by two slabs [10,25,90,355],[25,75,160,355] in thousandths; these two use the smaller binomial denominator directly, I omitted, all other slabs unchanged. For D7.5, 5.9, 4.55 use old .02 cutoff and old five slabs, d=.334 (.322 rows) or .324 (.327 row) as exactly encoded in source. All coefficients rational; the full numerical parameters and endpoints are in the two certificates. The sum of medium+middle ≤400000 n(n+1)^2 R^n <.01 at n0 with decreasing bound thereafter; R=.998 for high-θ four rows, .9999 for the two low-θ rows, as checked by exact arithmetic. Short total <.060 at n0 in all rows and decreasing. Worst middle log bounds independently reproduced: −.004181145563177,−.010533098475425,−.008305282062284,−.009916063713975,−.000133925605871,−.000158135699934 (in primary calculation order 7.5,8,9,9.1,5.9,4.55). Medium slightly dominates at D9/9.1 but remains strict. Both independent directed log encodings (same arithmetic bases as Phase128) certify 96 middle and 132 medium endpoints each, short ratios, density and tail. The short .02 cutoff failed ratio at D≥8; repaired using .01 and two slabs, not a counterexample. No novelty or external verdict claim. Cost0.
