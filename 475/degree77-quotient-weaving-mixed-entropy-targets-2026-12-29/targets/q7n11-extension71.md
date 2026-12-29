# Extension to p=71

The same proofs and independently written programs in q7n11-proof.md apply verbatim, with p=71. These are exhaustive normalized censuses, not sampled K. Both census engines match every normalized input and all layer counts. Dilation classes all size 11. Both target-cut hitting trees cover every class, with classwise viable target counts and initial candidate roots identical. No cuts. The combined auxiliary theorem for length 11, q<=7, now holds in every prime field p<=71 (p<67 vacuous, p67 prior certificate, p71 this supplement). It does not assert f7<=11 in every prime field. Reproduce node q7n11-primary.js 71 and node q7n11-independent.js 71.

{
  "p": 71,
  "normalized": 693,
  "classes": 63,
  "complete": true,
  "nodeChecks": 7929671,
  "prunes": 3618608,
  "firstNodes": 77498,
  "secondNodes": 77533,
  "firstBranches": 97912,
  "secondBranches": 104655,
  "literalSteps": 937594,
  "firstCuts": 0,
  "secondCuts": 0,
  "censusMatch": true,
  "classSizes": [
    11
  ],
  "targetCountsMatch": true
}
