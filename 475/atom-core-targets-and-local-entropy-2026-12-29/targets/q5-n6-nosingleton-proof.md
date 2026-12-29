# Phase130: five targets on six labels without singleton or co-singleton targets
Let R⊂F_p be a six-element ZSF set, S=sum R, and K five distinct targets excluding 0,S. If both K∩R and (S−K)∩R empty, there is an order avoiding all targets. This does not claim general n6 q5; singleton/co-singleton case remains separate.

S≠0, so scale S=1. Center R'={6a−1:a∈R}, κ={6t−3:t∈K}, and write R_j=e_j(R'), K_j=e_j(κ); R_1=0. For p≤11 no six-element ZSF sets (p≤5 size impossible, p7/11 exact exhaustive normalized list zero). Suppose no avoiding order. On grid (R')^5 with variables x1,x2,x3,x5,x6 define
P=V ∏_{k∈κ}(x1+x2−k−1)(x1+x2+x3−k)(x5+x6+k−1),
V=det(x_i^(j−1)), i,j=1..5 in displayed variable order. Nonzero P requires five distinct labels, omitted label unique at position4. Factors enforce original prefixes2,3,4 safe; lengths1,5 automatic. Thus P vanishes, and its reduction modulo g(X)=Σ_{j=0}^6(−1)^j R_j X^(6−j) in each variable has every coefficient zero. Degree25; antisymmetry under first pair and last pair restricts need to test exponent vectors E with E1<E2,E4<E5, each≤5. Let d=25−sum E. As in phase129 n7 moment proof, coefficient is affine linear in K_d,R_d (K_j=0 for j>5); later moments do not contribute. The leading multipliers are
K coefficient = (−1)^d Σ_{i=1}^3 σ_i^d cf(E,(5,5,5)−d e_i), σ=(1,1,−1)
R coefficient = (−1)^(d+1) Σ_{i:E_i+d≥6} cf(E+d e_i,(5,5,5)).
cf is coefficient in V (x1+x2)^a(x1+x2+x3)^b(x5+x6)^c, computed directly by signed 120 permutations and binom(b,k) binom(a+b−k,i) binom(c,l) when residual exponent triple (i,j,k) sums a+b and pair (l,m) sums c, otherwise zero. All lower contributions evaluated via the exact raw exponent method: enumerate F≥E, F_i=E_i or F_i≥6 and F_i−E_i≥2; sum F≤25. D∈[0,5]^3, sum D=25−sum F. Multiply cf(F,5−D) by target coeffs (−1)^j e_j(σ κ+μ), (σ,μ)=(1,1),(1,0),(−1,1); e_j(σ κ+μ)=Σ_h binom(5−h,j−h) μ^(j−h) σ^h K_h. Multiply each univariate factor [X^{E_i}] rem_g(X^{F_i}), exact recurrence X^n≡Σ_{j=1}^6(−1)^(j+1)R_j X^(n−j) for n≥6. This is every reduced coefficient: reductions decrease exponents, no degree drop1 because R1=0.

d2 (E=(4,5,5,4,5)) gives
2550−758 A²−630 B+1460 C=0, A=K1,B=K2,C=R2.
d3 has three rows, E=(3,5,5,4,5),(4,5,4,4,5),(4,5,5,3,5). Their (K3,R3) multipliers respectively (435,−220),(−5,220),(−435,−220), lower terms respectively
−1850−5190A+640A²+248A³+300B+1273AB−950C−4018AC;
1850−360A−640A²+14A³−300B+43AB+950C−258AC;
−1850+5190A+640A²−248A³+300B−1273AB−950C+4018AC.
Taking row1+row3+2row2 solves K3; row1−row3 and d2 yield A(−20431200−5754064A²−18703760C)=0 (constant nonzero scalar factors only).

## Generic branches
Use exact univariate rational polynomial arithmetic (source and logged output), p not dividing the denominators or selected pivot determinants and resultant factors listed below. Branch I A=0 treat C free; branch II A≠0 substitute C=(−20431200−5754064A²)/18703760. In both B=(2550−758A²+1460C)/630. For d3,...,5 choose first row with K multiplier nonzero and first row independent of it, solve two affine equations by Cramer's rule, determinants 94600,58000,60000. For d6 choose first row with R multiplier nonzero (−500). All other equations necessary. In branch I, two d4 residuals factor as (C+15/7) times the linear polynomials
−247670/8613−(20000/2349) C,
4450/87−(1825/261) C,
whose coefficient determinant 5482750/8613 is nonzero. Thus C=−15/7. In branch II three residuals or differences are multiples of (A−A³) with coefficients 12415058325/2571767,4038014565/2571767,−3401373465/2571767. gcd of numerators =135, hence A²=1. Then C=−7/5.
Solving subsequent affine equations (or directly substituting in logged rational polynomials), R_j, j=0..6:
I: (1,0,−15/7,−20/49,36/49,240/2401,−3200/117649);
II: (1,0,−7/5,0,259/625,0,−9/625) for either sign of A.
The first g has roots {−10,−4,−1,2,5,8}/7, so actual R includes opposite pair ±1/14. Second g has roots {−1,−3/5,−1/5,1/5,3/5,1}, so original R contains zero. Both contradictions. Identities as products of linear polynomials over Q, valid mod p away from denominators. 
Excluded primes from d2 and d3 implications, chosen determinants, residual coefficient denominators (including intermediate rational computations shown), linear determinant and odd coefficient gcd: {2,3,5,7,11,13,29,43,113,241,2069}. (All denominator primes in outputs are2,3,5,7,11,29,113,2069.) 

## Exceptional primes
For p∈{13,29,43,113,241,2069}, enumerate A=0..p−1, C as determined by d3 implication: if A=0 any C; if A≠0 and coefficient18703760 invertible one C; if coefficient zero, allow all C iff constant+quadratic term vanishes. Calculate B by d2 (630 invertible). For each stage d3..5 choose two independent rows mod p (adaptive pivots) and solve, evaluate EVERY row for necessity; d6 choose any nonzero R coefficient. For surviving moment tuples test all roots mod p; reject if g lacks six distinct roots, contains −1, or contains pair x,y with x+y=−2 (opposites in R). No surviving grid. Initial states 25,57,85,339,481,6207 respectively; always only three final candidate moment tuples, no valid grid. This exhaustive algebraic certificate checks all necessary conditions, not an enumeration of all sets.

Validation: exact coefficient generation by signed permutations and direct grid interpolation independently compares selected 8 coefficients over 210 random centered grids at p13,29,43,113,241,2069,1009, 1680 equalities and all 1680 +1 mutations rejected. Generic stages and all symbolic rational residuals logged; A second coefficient encoding via sparse polynomial multiplication independently reproduces all generic symbolic results and exceptional-state counts; direct rational evaluation confirms the two root patterns; see root-q5-n6-independent.js and root-q5-n6-rational.js. Additional unconditional finite controls p23,29,31 were independently reproduced: 144,3456,7056 normalized sets; no cut (root-q5-n6-finite.js). Further p37/41 calculations are separate and not needed for this proof.

## All singleton targets
If K⊂R, start with the unique x∈R\K. At a proper nonempty safe prefix with sum s, a remaining step b that hits a target already used would yield a zero sum of a nonempty subset after removing that used target, impossible by ZSF (the prefix begins at x not in K). Consequently if every remaining b hits K, it maps the remaining set B⊂K into itself by translation b↦s+b. It is injective, hence equal; a nonempty proper subset of a prime field cannot be invariant under a nonzero translation. Since s≠0, a safe step exists. Reversal gives the all co-singleton case. Mixed singleton/co cases remain open.
