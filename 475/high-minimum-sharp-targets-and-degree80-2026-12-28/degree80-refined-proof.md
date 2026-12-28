# Phase125 — degree 3, n=80 further branch closures 

Scope, notation p inverse-pair count, R=n−2p, D=3n−2p and good-center branches inherited from Phase123/124. No new blanket n≥80 theorem. All calculations hosted V8, zero spend; exact outputs and complete code included.431Z.

## 1. LP improvement to short-event count

For fixed a≥0 full inverse pairs and b≥1 nonpair atoms in the canonical partition, condition on the **first** of the b ordered nonpair atoms E. Type (s,r) means size s≥3 with r paired classes, hence s−r unpaired labels. Let N_(s,r) denote all atoms of this type, counting actual label choices. Their incidence budgets are ∑rN≤4p and ∑(s−r)N≤3R, because paired labels each already use a native inverse-pair atom and can have at most 2 further atoms. For each E of type (s,r), choose a of the remaining p−r pair classes, so C(p−r,a). Remaining maximum nonpair incidence capacity is D−4a−3s−r, since E removes at least s distinct inverse classes. At each subsequent nonpair atom removal we lose at least 9 units of class capacity. Thus ordered completions ≤∏_{j=0}^{b−2}max(0,floor((D−4a−3s−r)/3)−3j). Full family has b! ordered choices, including choice of first atom. Total interval length l≥2a+s+3(b−1) and l≤H, the short upper cutoff. Multiply by max over those l of prior interval probability weight times previous exact maximum connected permutation fraction for a,b,l. All sizes possible; no need to restrict first-atom size in that fraction because using supremum. Round each coefficient upward to units 10^−14, divide ordered count by b! within coefficient. The resulting linear sum over N has the two nonnegative resource constraints above. Maximize over reals: vertices have one or two positive coordinates. Primary exact code computes all feasible single-coordinate optima and two-coordinate intersections, takes maximum. Independent dual minimizes C1*x+C2*y with x,y≥0 and r*x+(s−r)*y≥coefficient; enumerate axis intersections and pairs of constraint lines, explicitly test every candidate against all constraints. Use min of LP and old short cap. This works also b=1, where completion product empty. For a=0,b=1 retain old good-center single-triangle refinement. For b=0 retain old pair-only. No LP solver trusted.

Exactly checked prior late p12 b2, p19 b1 using only b=1 version: primary .99855896969172, .99992335236796; independent dual .99855896166271, .99992332828545 respectively. Both now unconditional with Phase124's remaining branches. Later b≥2 refinement valid by preceding ordered-family argument and independently evaluated.

## 2. Long atom refinement for one or two neighborhoods

If E is any nonpair atom of size≥4, fix any four of its inverse classes. Let u be number unpaired and v=4−u paired. Good centers have exactly three triangle atoms and cannot lie in E. In b=1 or2 disjoint good neighborhoods, split into branches with each good center unused or one of its three triangles selected. Use Phase123 §5 local cube-root bounds U(h) for unused, S(h) sum of three selected upper factors, h sorted triple counting other unpaired classes (10 profiles). When a of the b triangles selected, at most 2a of the four distinguished E classes become fixed. In the remaining classes omission of E loses an extra atom state; no overlap with named triangle states removed by the good-center branching since E nontriangle. Local upper ratio ≤3/4 for unpaired, ≤11/12 for paired (even if erased pair class has cap5 its ratio ≤4/5). Repeated losses only decrease upper ratio. In worst case remove unpaired classes first, so discount 
f_a = ((3/4)^max(0,u−2a) * (11/12)^max(0,v−max(0,2a−u)))^(1/3).
For b1 omitted E count relative to product cap ≤ U*f0+S*f1. For b2 ≤ U1U2*f0 +(U1S2+S1U2)*f1+S1S2*f2. If omitted pair outside neighborhoods (p≥13 all rows here), then projecting E and pair bits yields injective mapping across each two-consecutive-length group because offset set {0,2,|E|,|E|+2} has gaps≥2. The grouped projected cap is floor cube root of 5·4^R·12^(p−1), times the appropriate relative factor, with rounding performed by cubing rational factor inside the root.

For global cap, split E absent/present. Absent gives same bound without erased pair; present fixes four classes and relative factor at most (4^u·12^v)^−1/3, irrespective of good neighborhoods. Add; for u=4,b2 retain earlier .89²=.7921 if stronger. All constants exact verified by cubic integer ceilings at unit 10^-15 over 10 profiles and 100 profile pairs for each u. Group factors in units 1/1000 for u0..4:
b1 [812,783,761,712,666]; b2 [740,724,713,679,650].
Global factors units 1/10000: b1 [8481,8355,8361,8204,8227]; b2 [7762,7764,7880,7880,7921]. These are upper rational factors, no floating arithmetic used in acceptance.

## 3. No long atom (all nonpair atoms triangles)

For b1 (one/no-two-disjoint neighborhoods), earlier good-center count ≤37. At least R−37 unpaired labels non-good, of which at most6 in chosen neighborhood. Since all nonpair atoms triangles, each has ≤2 incident atoms, so at least max(0,R−43) deficient classes outside neighborhood. Both global and grouped cap relative to existing .89 factor multiply (3/4)^(max(0,R−43)/3). No need to alter short-interval part.

For b2, total nonpair incidence≤D, and actual incidence divisible by3. Therefore ≥d=D mod3 unit deficiencies (choose precisely d), each on a local class, ratio ≤11/12 loss per unit. For a center neighborhood containing k such deficiencies, apply discount (11/12)^(k/3) in unused branch only; selected branches overcount by ignoring deficits (may fix deficient classes). This remains valid as missing states are disjoint from explicitly removed known good triangles. For deficits outside both neighborhoods apply full discount always. Exact max over allocations a+b+c=d and center profiles of 
max_h(U*(11/12)^(a/3)+S) * max_h(U*(11/12)^(b/3)+S) * (11/12)^(c/3)
is below [7921,7790,7654]/10000 for d=0,1,2. Applied to global and grouped caps, one pair outside neighborhoods guarantees both factors' validity; even if deficiency at erased pair class ratio ≤11/12 still conservative. Exact constants in same script.

## 4. Exact results, remaining gaps

Complete dual/primary replay: 2 late LP rows strict, 45 long-shape rows (39 strict on both implementations), 9 all-triangle rows (5 strict both). Thus with Phase124, **unconditional p0..14,19..40; p40 prior symmetric theorem**. p15 b1 and p18 b1 now fully closed, p14 b2 closed. Remaining six branch obligations:
- p15 b2: all long shape rows strict, all-triangle estimate .1.015364... not strict.
- p16 b1 and b2: long u0 remains nonstrict for both; u1..4 strict. No-long b1 strict; b2 nonstrict.
- p17 b1: long u0 nonstrict, u1..4 strict, no-long strict. b2: long u0,1,2 nonstrict, u3,4 strict; no-long nonstrict.
- p18 b2: all long shapes strict, no-long nonstrict.
No counterexample found; nonstrict upper estimates not counterexamples. Exact primary and dual log includes nonstrict rows explicitly. Separate proof of constants in code. Command `node degree80-refined-check.js`, replay in hosted V8 returned byte-equivalent JSON object to stored log. Model exact unavailable. See companion Phase126 note for the strengthened bound.
