# n=77, p11..13 closure: weighted moment dual (Phase133)
All 16 formerly missing formal profiles p11,12,13 now strict in two exact arithmetic implementations; combines Phase132 prior strict rows to complete these three p bins. No claim unrestricted n77.

## New weighted moment lemma
Use Phase132 mid-concrete-weighted-E-proof.md weighted concrete gamma bound for the canonical family; disjoint b good-center neighborhoods, A=1+3z^3, B=(1+yz^2)^3+4z^3, G(z,y) explicit 26-pattern maximum rounded upward. For any positive rational z,y, let M(z,y)=floor((A^R B^p)^(1/3) G(z,y)^b)+1. It is an upper bound on weighted sum over all canonical families including middle cells, Σ z^l y^a count(l,a). In code this is ratio(n,p,j=1,l=0,x,q,Y,d,b)+1 (or independent rr / moment). The +1 is crucial because weighted counts need not be integers. Do not assert equality, and do not multiply this symmetric weighted bound by separate E-specific caps.

Let integer S=10^32. Let W_i=ceil(S * exact sampler/order weight for each middle cell). Let x_i be the nonnegative integer count of canonical subsets in cell i; inherited upper cell, length, paired length-group and global constraints hold. For any finite choice of rational moments z_j,y_j, any nonnegative integer prices λ_j, let V_i=W_i−Σ floor(λ_j z_j^{l_i} y_j^{a_i}). Then
Σ W_i x_i ≤ Σ V_i x_i + Σ λ_j M(z_j,y_j).
Thus upper bound via maximizing Σ V_i x_i subject just to the inherited laminar capacities. Discard cells with nonpositive modified scores. Greedy descending V_i filling each available capacity is exact for this nested partition, since group capacities contain whole lengths, lengths contain cells, global cap contains all groups. Proof independently by bottom-up clipping: for each length make lists of per-unit scores with multiplicity capped by cell capacity, take highest up to length cap; combine length lists within group and clip highest to group cap; combine group lists and clip highest to global cap. This equals descending greedy by straightforward exchange. If a scope has fewer units, keep all positive scores. Integer scores used for all comparisons, with positive rational powers evaluated exactly; floor subtracts at most exact price, plus M rounds above the true weighted count. Divide optimum by S and round final scaled bound upward as before. No floating optimizer output affects proof: only fixed integer prices and grid rational z,y enter the bounds. Can optimize any one price, hold previous price fixed and add a second moment; no optimization completeness needed. Multiple moments work without independence assumptions; this is a deterministic LP dual inequality.

Primary uses earlier fineCell primal short LP and gamma restricted-growth patterns with Newton cube; independent uses fineCell dual short LP and 26-signature partial matching generation with binary cube, adaptive different z grid. The middle optimization is primary descending greedy vs independent bottom-up clipping, using fixed primary prices. For triangles uses all-triple connected counts and independent no shared projection cell caps; no long E caps in triangle rows. All scripts standalone JS. Arithmetic control exhaustively verifies 1,200 synthetic nested profiles, 104,484 admissible capacity allocations; greedy optimum equality to exhaustive enumeration in every profile and weighted dual inequality; 1,065 cases mutation dropping λ M terms fails. Synthetic only, not group-set census. Primary one-moment failed four p13 rows, two moments close all; triangle one-moment failed p12/13; two moments close both. No claim of optimal λ or fully resolved n77.

## Exact paired results (scale 10^14)
- p11 b2 long1: 98907608025061 / 98907534128191; J=21, LLLLLLLLLLLLRRRRRRRRRRRRRRRRLLLLLLLLLRRRRR.
- p11 b2 long2: 98593216748151 / 98593137831243; J=21, LLLLLLLLLLLLRRRRRRRRRRRRRRRRLLLLLLLLLRRRRR.
- p12 b1 long1: 98716395967576 / 98716361032822; J=21, LLLLLLLLLLLLRRRRRRRRRRRRRRRRLLLLLLLLLRRRRR.
- p12 b1 long2: 98828031142473 / 98828026302731; J=21, LLLLLLLLLLLLRRRRRRRRRRRRRRRRLLLLLLLLLRRRRR.
- p12 b2 long0: 98804925724785 / 98804899027858; J=21, LLLLLLLLLLLLLRRRRRRRRRRRRRRRRRRLLLLLLLLRRR.
- p12 b2 long1: 99364163799168 / 99364137102216; J=21, LLLLLLLLLLLLLRRRRRRRRRRRRRRRRRRLLLLLLLLRRR.
- p12 b2 long2: 99048633100445 / 99048606403499; J=21, LLLLLLLLLLLLLRRRRRRRRRRRRRRRRRRLLLLLLLLRRR.
- p13 b1 long0: 99663098391803 / 99663089260445; J=21, LLLLLLLLLLLLLRRRRRRRRRRRRRRRRRRLLLLLLLLRRR.
- p13 b2 long0: 99251090577531 / 99251076065510; J=21, LLLLLLLLLLLLLRRRRRRRRRRRRRRLRLRLRLRLRLLLRR.
- p13 b2 long3: 99331943837919 / 99331902823869; J=21, LLLLLLLLLLLLLRRRRRRRRRRRRRRLRLRLRLRLRLLLRR.
- p13 b1 long1: 99348462398701 / 99348430108583; J=21, LLLLLLLLLLLLLRRRRRRRRRRRRRRRRRRLLLLLLLLRRR.
- p13 b1 long2: 99484290050131 / 99484245685975; J=21, LLLLLLLLLLLLLRRRRRRRRRRRRRRRRRRLLLLLLLLRRR.
- p13 b2 long1: 99553991218910 / 99553938449773; J=21, LLLLLLLLLLLLLRRRRRRRRRRRRRRLRLRLRLRLRLLLRR.
- p13 b2 long2: 99193875107988 / 99193822338941; J=21, LLLLLLLLLLLLLRRRRRRRRRRRRRRLRLRLRLRLRLLLRR.
- p12 b2 tri: 99835552061882 / 99837383076253; J=21, LLLLLLLLLLLLLRRRRRRRRRRRRRRRRRRLLLLLLLLRRR.
- p13 b2 tri: 99955942409486 / 99972688992513; J=21, LLLLLLLLLLLLLRRRRRRRRRRRRRRLRLRLRLRLRLLLRR.

Worst combined independent upper .99972688992513 (p13b2 triangle). No unrestricted n77 claim. Existing Phase132 accepted profiles untouched. Parent must assemble only explicitly paired rows; exact coverage can be read from near-coverage.json.