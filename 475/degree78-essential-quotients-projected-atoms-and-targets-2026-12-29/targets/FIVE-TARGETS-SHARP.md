# Sharp five-target threshold, all prime fields
Let R be a zero-sum-free subset of the nonzero elements in any F_p, sum T, n≥6, and K at most five prescribed targets outside {0,T}. Then there is a permutation of R whose proper nonempty prefix sums avoid K. Thus the universal threshold f(5)=6. This is a target-avoidance lemma for the broader Graham/Erdős #475 programme, not an unrestricted solution.

It suffices n=6 and |K|=5: safe-first selection reduces larger n, translating K and dropping 0/residual total; pad with available targets if necessary (existence of six-element R forces p>6; direct small census p≤19 empty). Let c=|K∩R| and b=|K∩(T−R)|. Reversal exchanges c,b.
- c=b=0: Phase130 exact Combinatorial Nullstellensatz/moment proof, including exceptional primes, https://github.com/jotorcos/erdos-results/blob/42f67aafd1d3935a98fd6a282ccf356b6d347738/475/atom-core-targets-and-local-entropy-2026-12-29/targets/q5-n6-nosingleton-proof.md .
- c=5 or b=5: Phase130 translation-invariance proof, same pinned paper.
- c=1 or b=1: elementary single insertion, singleton-insertion.md, relies on prior f(4)≤5 in prime fields (Phase127).
- c=4 or b=4: c4-symbolic-proof.md, two independently complete exact covers (180581 nodes each).
- c=3 or b=3: c3-symbolic-proof.md, generic both encodings and full modular projection (812839 nodes), additional independent primary p17 and p43, earlier finite direct controls for other exceptional primes. No OPEN/CAP.
The only remaining counts are c,b∈{0,2}, at least one 2. Reverse so c=2. b=0 is c2b0-proof.md, two exact generic covers and modular replays. b=2 is c2b2-proof.md, no overlap three classes or overlap two classes, exact independent encodings/generic and modular. These cases exhaust all possible c,b. All arithmetic proofs/certificates are included or pinned; do not extend to arbitrary abelian groups (there are known torsion barriers to this linear threshold).
Sharpness: in F_17 the set R={1,2,3,4,5} is zero-sum-free as total integer sum15<17, but K=R forces every first prefix into K. Hence n=5 cannot suffice, f(5)=6. No absolute priority claimed; this is a fully scoped statement.
