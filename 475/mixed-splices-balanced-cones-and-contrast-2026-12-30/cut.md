# Cut-energy criterion for initializing deterministic oriented blocks
30 December 2026. Josep Tormo Costa / MathMining, AI-assisted. Sufficient result; no unrestricted theorem or priority claim.

Let A be n distinct nonzero labels of total zero in any abelian group, n>=4. Choose one representative T from each complementary pair of nonempty proper zero subsets. Let k=|T| (hence 2<=k<=n-2) and w_k=n/binom(n,k). Ordinary circular expected collision count U=Σ_T w_k; by the earlier exact oriented-block conditional expectation formula, if a forced directed pair i,j yields conditional U_ij<1, then repeated deterministic nonincreasing oriented block merges construct a cyclic proper ordering. Both orientations of a forced pair give identical expectations.

## General cut theorem (any n and any nontrivial cut)
Choose W⊂A, l=|W|, r=n-l, let a=|T∩W| and b=k-a for each T. Set

V(W)=Σ_T [ab (n-1)/binom(n-1,k-1)
 +(l-a)(r-b)(n-1)/binom(n-1,k)
 +(a(r-b)+(l-a)b)/binom(n-2,k-1)]/(lr).

Then V(W) is precisely the average of U_ij over i∈W and j∈A\W. In particular V(W)<1 is a sufficient condition for cyclic proper order, with deterministic choice of a crossing pair and greedy merging. The formula requires only the distribution of intersections of zero subsets with W, not the conditional probabilities for all pairs. It is invariant under choosing T versus A\T. Proof: when conditioning on i followed immediately by j, T is either a union of blocks (both or neither labels belong to T) or one endpoint of that pair is a boundary of its cyclic segment. The three probabilities in the formula are respectively standard uniform circular block segment probabilities, and the number of crossing pairs of each membership type is ab, (l-a)(r-b), and a(r-b)+(l-a)b. Their sum is lr. The formula is exact even when some pair sums coincide and no assumption of independence is made.

For F_p count all indexed zero subsets by a,b with two independent residue-by-size DPs on W and its complement, then join opposite residues. Divide by two for complementary pairs. Arithmetic O(n^2 p) for a single cut and exact factorial weights; bit lengths polynomial. No assertion that a promising cut exists for every set.

## Balanced cut energy (even n)
For n even, l=r=n/2, let Q(W)=Σ_T w_k (a-k/2)^2/[k(n-k)]. Exact identity:

V(W) = U(1+(n-2)/n^2) - [4(n-1)(n-2)/n^2] Q(W).

Thus any cut with Q(W)>[n^2(U-1)+(n-2)U]/[4(n-1)(n-2)] initializes the deterministic construction. For a structural sufficient variant one can use only a subcollection of zero subsets in the Q sum (all terms nonnegative), giving an upper bound on V; for every other odd k add the universally valid minimum w_k/[4k(n-k)] if desired. This is a weighted concentration criterion, not a population-wide coverage claim.

Proof by gain matrix. For the contribution from T, relative to w_k the change upon conditioning on a pair is:
- both in T: A=(n-k-1)/k;
- both outside: B=(k-1)/(n-k);
- separated: -C=-(k-1)(n-k-1)/[k(n-k)].
Each off-diagonal row sums to zero (e.g. vertex in T: (k-1)A-(n-k)C=0). So total cross gain is -2 times within-W gain. For l=n/2 the within gain, divided by w_k, is
A binom(a,2)+B binom(l-a,2)-C a(l-a)
= (n-1)(n-2)/(2k(n-k)) (a-k/2)^2 -(n-2)/8.
Equality follows expansion, A+B+2C=(n-1)(n-2)/(k(n-k)); the linear term in centered a vanishes at l=n/2. Multiply by -2/l^2 then sum T. All statements apply to either complementary representative.

For comparison, uniform random balanced cut has E[(a-k/2)^2]=k(n-k)/(4(n-1)) from hypergeometric variance; hence average Q=U/[4(n-1)] and average V=U, so the mere existence of a random cut does NOT improve the first moment. A genuinely nonuniform cut must be found. In signs σ∈{±1}^n with sum zero, Q=1/4 Σ_T w_k(Σ_{i∈T}σ_i)^2/[k(n-k)], i.e. weighted positive semidefinite incidence quadratic objective. Short zero masks may be used for efficient clustering: for a short T contribution to Q, its nonconstant term is proportional to Σ_{i<j∈T}σ_iσ_j. Thus weighted codegrees of all size3 and4 zero masks define a balanced clustering problem. Greedy root-by-root construction and deterministic local swaps improving this truncated objective provide candidate W; only exact full cutoff V<1 certifies.

## Actual independent validation
Run node cut.cjs (hosted V8 used, no additional cost). The program emits three JSON objects sequentially, reproduced in cut.log. It computes cut using separate subset-size-residue counts in each side with exact BigInt factorial weights. All counter arrays used only n≤24 (exact integer in Float64); the structural optimizer uses floats solely to select candidate cuts. Strictness certified by exact sums (numbers displayed rounded only). 
- 600 cut cases of varying l,n=5..8, across p=19,23,29, 4,813 forced pairs and 731,160 literal conditioned circular permutations; exact numerator/denominator comparisons, also balanced identity numerically checked at 1e-10 tolerance.
- 346 valid generated inverse-free size24 F241 zero-total sets, 16 ordinary U≥1 failures, 4 strict random-cut successes using up to60 cuts; this is pilot only. Known Phase146 example U=1.0009163224 gives balanced cut V=0.9936325878.
- 239 further valid sets; 9 ordinary U≥1 failures, 4 strict **deterministic short-incidence clustering** successes, e.g. U=1.0039201835540508, V=321490175071285592064000/323712209599951011840000=0.993135771642931; second U=1.00331644→0.99304925, third 1.00573479→0.99609544, fourth 1.00193599→0.99168462. All three groups of observations are sampling, not an unrestricted claim.
- Independent forced-pair DP for all 144 crossing pairs in each of 8 strict examples (1152 total), exact sum agrees with aggregate cut numerator; a strict pair selected in each. Short zero relation rank24 mod1009 checked for all eight (implies rational rank24, so all are rigid by short relations). Literal zero-collision words saved in log, generated by bounded shuffle only as independent controls, not evidence that the deterministic greedy algorithm was executed here. Guaranteed deterministic algorithm is Phase146 block merge theorem once strict pair found.
- Remaining ordinary failures in pilots did not certify via tested cuts, not evidence of counterexamples or of nonexistence of other cuts.
No publication; conditional-expectation technique standard, balanced-cut identity a reformulation and structural initializer for previous criterion. Full literature novelty not established; use as mathematical method extension, no priority claim.