# Moment induction (the exceptional prime is closed in p257-moment-proof.md)

# n7 q5: moment recursion, all p except 257
The proof and notation of q5-n7-polynomial-proof.md apply. Since R is ZSF, S≠0; for n7 p>7. Replace the centered grid R'={14a−2S:a∈R} and centered targets κ={14t−7S:t∈K}. Write R'_0={jS:−3≤j≤3} and κ_0={jS:−2≤j≤2}. The grid for R'_0 and K corresponding to κ_0 is formal; it need not satisfy the hypotheses.

The polynomial P_0 defined from these baseline values is zero on (R'_0)^6, over F_p. If variables repeat, V=0. Otherwise consider their corresponding six distinct integers in [-3,3] after scaling by S. For P_0 to be nonzero, both pairs (first two and last two) must avoid the integer values 1,2,3,4,5, so both sums ≤0 (the largest possible distinct pair sum is5). Both triples must avoid -1,0,1,2,3 and their sums are ≤3 because their pair sums≤0, so both sums≤−2. Then their sum≤−4, yet the six labels sum to minus omitted integer in [-3,3]. Contradiction. An integer factor was zero, hence zero modulo p for every grid point. Consequently every reduced coefficient of P_0 vanishes.

Suppose actual P is zero on grid (otherwise permutation found). Define elementary symmetric functions e_j on κ and R', and let Δe_j denote their difference from respective baseline. By induction assume Δe_j=0 for j<d. We compare reduced polynomial coefficients at exponent vector E∈{0,...,6}^6 of total degree35−d. Let cf(E,D) denote coefficient of V w^D1 (w+x3)^D2 z^D3(z+x5)^D4; V and w,z defined in earlier proof. It is the exact sum over 720 signed permutations of exponents0..5 with product of two binomial expressions described in earlier proof.

The compared coefficient is exactly K_d(E) Δe_d(κ)+R_d(E) Δe_d(R'), where
K_d(E)=(-1)^d∑_{i=1}^4 σ_i^d cf(E,(5,5,5,5)−d e_i), σ=(1,1,−1,−1) (zero for d>5);
R_d(E)=(-1)^(d+1)∑_{i=1}^6: E_i+d≥7 cf(E+d e_i,(5,5,5,5)).
Proof: in each shifted target product the first potentially different coefficient has degree deficit d and is (-1)^d σ_i^d Δe_dκ, because translation by μS changes elementary functions only by combinations of lower ones. In the monic grid polynomial g, the first potentially different coefficient has deficit d and multiplier (-1)^d Δe_dR'. In reducing a monomial of exponent E_i+d≥7, this term creates coefficient -(-1)^d Δe_dR' at E_i. Any preceding or subsequent nonleading reduction drops degree further; any additional lower-degree factor in the original product also drops degree further. Since total degree35−d is fixed, any first differing contribution must therefore use *exactly one* difference at drop d and otherwise only leading terms. Reduction in a variable cannot increase exponent; if such a term lands above exponent6, further reduction drops additional degree and cannot contribute here. Thus displayed linear combination exhausts the differences. (For d=1, R' already has e1=0 so there is no nonzero grid difference.) No division except field operations.

The companion moment-recursion.js enumerates exponent vectors total35−d, ranks in both potentially differing elementary functions. Pair antisymmetry allows E1<E2 and E5<E6; computing all such vectors suffices, but only selected rows in log are needed. Results:
d=1: row E=(5,6,6,6,5,6) has K=102800=400·257; R=0, e1R' already known.
d=2: gcd of selected 2×2 minors 676714500=2²·3⁴·5³·7²·11·31.
d=3: gcd selected minors50.
d=4: gcd selected minors250.
d=5: gcd selected minors25.
d=6 (κ has size5): gcd selected R coefficients1.
d=7: gcd selected R coefficients1.
The log includes actual rows and each determinant. For p>7 other than 11,31,257, the equations (both reduced polynomials vanish) imply both differences zero by induction through d=7. For 11 and31 (and p≤7) Phase128 proves (or no ZSF set), so only p257 remains. In particular NO need to assume balanced targets or any additional moment condition in this result: stage1 forces balance except p257. Equal elementary functions through e7 make the actual grid polynomial identical to the baseline grid polynomial. Thus R'=R'_0; baseline includes −2S, which forces actual R to contain 0, contradicting hypothesis. This establishes every q5 n7 case for prime fields except p257. Earlier Phase128 singleton/co-singleton and no pair/co-pair cases cover those special cases at p257 as well; the genuine k2 p257 case is handled separately in p257-moment-proof.md.

Validation: exact coefficients from determinant expansion as in polynomial-coefficients.js; prior literal grid interpolation verified the first two stages separately. Independent explicit multinomial enumeration reproduces every selected row at d=1..7; see q5-moment-coeff.js and JSON. No claim beyond explicitly stated prime exception. The proof uses equality of moments and integer polynomial arithmetic, not an exhaustive modular census.
