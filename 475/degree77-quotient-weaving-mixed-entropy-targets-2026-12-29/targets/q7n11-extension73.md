# Extension to p=73

The proofs and independently written programs in q7n11-proof.md apply verbatim, with p=73. Both exhaustive census engines agree on every normalized input and all layer counts. All dilation classes have size 11. Both target-cut hitting trees cover every class, with identical classwise viable target counts and initial candidate roots. No cuts. The combined auxiliary theorem for length 11, q<=7, now holds in every prime field p<=73. It does not assert f7<=11 in every prime field. Reproduce node q7n11-primary.js 73 and node q7n11-independent.js 73. A directly transferable class is any positive-integer rectification whose 11 distinct labels have sum <=72 and sum < p: all relevant target residues are integer sums in 1..T-1, so avoidance in F73 transfers to Fp. The earlier finite-prime theorem covers p<=73. No absolute novelty claim.

{
  "p": 73,
  "normalized": 1694,
  "classes": 154,
  "complete": true,
  "nodeChecks": 10886619,
  "prunes": 4889940,
  "firstNodes": 135509,
  "secondNodes": 186575,
  "firstBranches": 166879,
  "secondBranches": 255661,
  "literalSteps": 2252731,
  "firstCuts": 0,
  "secondCuts": 0,
  "censusMatch": true,
  "classSizes": [
    11
  ],
  "targetCountsMatch": true
}
