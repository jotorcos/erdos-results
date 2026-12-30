# Two additional prime-to-prime transfer mechanisms
Josep Tormo Costa (MathMining), with ChatGPT Dot native agent. 30 December 2026; no general #475 claim. Based on the zero-pattern model explained in the package introduction and [prior simultaneous class contractions](https://github.com/jotorcos/erdos-results/tree/6ee18fec824224c22bc7ae0e7fc4c48f9c8c58c4/475/minimal-obstruction-cones-contractions-and-cycle-weaving-2026-12-30); related rank-based forced-zero embeddings are credited, no absolute novelty claim.

## A. Partial-injection model with zero coordinates
Let A be a zero-total set of distinct nonzero labels in an abelian group. Let B be a list of residues y_a in a smaller prime field, indexed by A. Assume (i) every zero-sum subset I of A satisfies sum_{a in I} y_a=0, (ii) the nonzero y_a are pairwise distinct and form a nonempty proper-cyclically-sequenceable set, and (iii) Z={a:y_a=0} is zero-sum-free. The nonzero y_a have total zero by (i). Take a proper cyclic order of these surviving labels. Insert all Z labels anywhere, in any arrangement. If a nonempty proper cyclic interval of the original labels sums to zero, its projection to the surviving labels is a consecutive cyclic interval (possibly empty or all). In the case of a nonempty proper survivor interval, (i) contradicts properness. If empty, the target interval is a forbidden zero sum in Z. If all, its complementary nonempty interval is a zero sum in Z, again impossible. Thus EVERY insertion of zero labels succeeds.

This permits a class of noninjective transformations where the zero label itself is never sequenced in the model. In particular it fixes the exact obstruction from the pilot: A=(2,3,4,6,7) in F11, y=(6,0,5,1,2) in F7, y-order (6,5,1,2), original surviving (2,4,6,7), insert 3 anywhere. The only proper nonempty zero masks of A are complementary {2,3,6}, {4,7}; both model sums vanish. No injective model is possible at p<11 because p7 has no zero-total five-element set; p<=5 cardinality insufficient. 

## B. A broader safe-contraction condition independent of membership classes
For distinct a,b in A, let c=a+b be nonzero and absent from A\{a,b}. Define B=(A\{a,b})∪{c}. Say the pair is nested-safe if NO two residual subsets U,V, with one a subset of the other, have sums -a,-b respectively. If B has a proper cyclic order, expand c to either (a,b) or (b,a). Rotate the contracted cycle to put c first, from 0 to c. If both expansions fail, both extra vertices a and b are already vertices of the contracted proper cycle. They are distinct from 0,c. Their locations correspond to residual prefixes with sums a-c=-b and b-c=-a; prefixes are nested, impossible. At least one expansion succeeds. The test is purely in terms of actual zero-subsets, and it remains valid for simultaneous contractions of disjoint nested-safe pairs with distinct nonzero block sums, because additional expanded-block prefixes lift to nested original residual subsets. This includes pair safety even when neither member has any companion in its zero-membership equivalence class. Use an injective smaller-prime model on block sums B (pilot theorem) then expand safely. Could also combine with A's zero-coordinate model on B.

Strict F11 example A=(1,2,4,5,6,7,8). Pair (1,2) contracts to 3; both are singleton membership classes. Residual subsets summing -1=10 are exactly {4,6}, {6,7,8}; those summing -2=9 exactly {4,5}, {5,7,8}. No containment. B=(3,4,5,6,7,8), injective F7 model y=(4,5,6,1,2,3). Valid B-word=(3,4,5,7,8,6); expand as (2,1,4,5,7,8,6). No original injective model at any smaller prime because seven labels exceed p-1. Thus this variant is strict beyond both the pilot and previous class-based safe contraction. F11 pilot obstruction A=(2,3,4,6,7) can also contract (2,3) to 5; B=(5,4,6,7) has model (6,5,1,2) in F7 and original word (2,3,4,6,7).

## C. Experiment and independent validation
Run `node transfer.js > output.json`; output contains rows, examples and all additional witnesses (289). Seeded LCG 151, exhaustive all zero-total sets n>=2 for target q7,11,13,17 (includes entire Fq*), 250 attempted random draws at q19,23,29 with valid last label; duplicates possible. Enumerate all actual subset sums via mask recurrence, row-reduce binary zero-mask matrix over each smaller prime, enumerate normalized free-coordinate assignments including zero for A; cap 30,000 normalized candidates per prime, no cap at any tested search. For plain nonzero model, skip primes below support capacity; for zero models require ZSF; for contractions check residual target comparability directly and old equivalence safety as alternative. Candidate valid model order must be found in 100,000 DFS nodes or script throws. All accepted target words checked literally. Table counts variant only among sets lacking a plain transfer, so not whole population theorem.
```json
[
  {
    "q": 7,
    "N": 9,
    "plain": 6,
    "zero": 2,
    "extraZero": 2,
    "contract": 2,
    "extraContract": 2,
    "bothFail": 1,
    "strictPair": 0,
    "allFail": 1,
    "capPlain": 0,
    "capZero": 0,
    "capContract": 0
  },
  {
    "q": 11,
    "N": 93,
    "plain": 55,
    "zero": 22,
    "extraZero": 22,
    "contract": 32,
    "extraContract": 32,
    "bothFail": 6,
    "strictPair": 10,
    "allFail": 6,
    "capPlain": 0,
    "capZero": 0,
    "capContract": 0
  },
  {
    "q": 13,
    "N": 315,
    "plain": 256,
    "zero": 0,
    "extraZero": 0,
    "contract": 12,
    "extraContract": 12,
    "bothFail": 47,
    "strictPair": 12,
    "allFail": 47,
    "capPlain": 0,
    "capZero": 0,
    "capContract": 0
  },
  {
    "q": 17,
    "N": 3855,
    "plain": 2306,
    "zero": 0,
    "extraZero": 0,
    "contract": 240,
    "extraContract": 240,
    "bothFail": 1309,
    "strictPair": 240,
    "allFail": 1309,
    "capPlain": 0,
    "capZero": 0,
    "capContract": 0
  },
  {
    "q": 19,
    "N": 169,
    "plain": 145,
    "zero": 0,
    "extraZero": 0,
    "contract": 0,
    "extraContract": 0,
    "bothFail": 24,
    "strictPair": 0,
    "allFail": 24,
    "capPlain": 0,
    "capZero": 0,
    "capContract": 0
  },
  {
    "q": 23,
    "N": 187,
    "plain": 166,
    "zero": 0,
    "extraZero": 0,
    "contract": 0,
    "extraContract": 0,
    "bothFail": 21,
    "strictPair": 0,
    "allFail": 21,
    "capPlain": 0,
    "capZero": 0,
    "capContract": 0
  },
  {
    "q": 29,
    "N": 197,
    "plain": 184,
    "zero": 0,
    "extraZero": 0,
    "contract": 3,
    "extraContract": 3,
    "bothFail": 10,
    "strictPair": 3,
    "allFail": 10,
    "capPlain": 0,
    "capZero": 0,
    "capContract": 0
  }
]
```
Totals 4,825 cases/draws; 3,118 plain transfers; 24 strict new zero-coordinate transfers (all also solved by contraction), 289 additional contraction transfers, of which 265 have nested-safe certificates beyond prior both-nontrivial membership rule. Both variants fail 1,418 cases (including 1,309 F17 cases). Combined 3,407/4,825 empirical transfers, not fraction of conjecture. No model or order caps. Negative example entire F7* cannot contract any pair (sum is zero or an existing residual label), and zero-coordinate model impossible by independent enumeration of all 3^6+5^6=16,354 assignments. A is itself sequenceable. This demonstrates both variants still insufficient.

Independent audit `node audit.js witnesses-*.json` directly enumerates subsets as arrays, recalculates all zero relations and model prefix cycles, recomputes old and new pair conditions by direct subset inclusion, checks surviving and expanded words independently of the RREF and bitmask engine, plus alternative insertions for zero-label words, and negative F7 brute assignments. {"witnessRecords":289,"models":578,"expanded":554,"placements":88,"nested":554}
{"F7NegativeAssignments":16354,"eligible":0,"contraction":"All pair sums either zero or another original label"}. Exact fixtures/rows in summary.json; witnesses split into four files. No claim universal, priorities: recursive block composition, order-dependent maps and repair after preserving only short zero constraints. Cost €0.