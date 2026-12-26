# Graham orderings for sets with small zero-sum atoms — Erdős #475

[Read the proof (PDF, revised copy)](small-atoms-revised.pdf) · [originally submitted copy](small-atoms.pdf)

Josep Tormo Costa (project direction); OpenAI ChatGPT/Dot (AI-assisted mathematical research, independent internal checking and write-up). 25 December 2026.

**Partial structural result, submitted for independent review.** Every finite zero-sum set of distinct nonzero elements in an abelian group without nonzero 2-torsion whose inclusion-minimal nonempty zero-sum subsets have at most three elements admits a cyclic Graham ordering. The manuscript also proves the opposite-free extension for sets with a partition into zero-sum triples and atoms of size at most four. The proof is elementary; prior-art priority is not asserted. This is not a solution to the general conjecture.

User-directed project; no human mathematical review is asserted. PDF SHA-256: `d3005b606fcbb75fde867a0087d7211f95c96bfc0ecc8eed5b5f0842d5236bdd`.

## Submission receipt

Erdős Problem a Day acknowledged receipt **FG7EW5** on 25 December 2026. [Review record](https://erdosproblemaday.com/submission/fg7ew5): originally PARTIAL on 25 December; **upgraded to VERIFIED in the reviewers' email of 26 December 2026**. The update reports two independent AI referee-seat readings of the general abelian-group proof and supplement (the second blind to the first), with neither finding a gap, plus separate exhaustive computational checks. The public badge was still PARTIAL when last successfully fetched earlier on 26 December; its current synchronization has not been independently confirmed. This is a reviewer verdict, not independent human peer review or a priority finding. The immutable PDF submitted is the copy at commit `29e7facceb07db6066be24016133a32ae7eaf00e`.

## Follow-up supplement (25 December 2026)

[Size of the small-atom classes](size-supplement.md): proves $8\lfloor\log_{12}p\rfloor\le M_3(p)\le\lfloor8\log_{12}p\rfloor$, giving an asymptotically sharp leading constant for the original class; the triple-partition extension also has logarithmic maximum size. Includes clarification of the general abelian-group proof. The 26 December reviewer email reports checks of the general-group argument and of the size bound for all odd primes through 53 (one reading through 71). The result remains a special structural class, not a solution of #475. [Original supplement snapshot](https://github.com/jotorcos/erdos-results/blob/c7ff715c146264befafba9134a6055fef9848b25/475/small-atoms-2026-12-25/size-supplement.md) is preserved; the current supplement omits an unused unproved alternate bound.

## Revised copy (25 December 2026)

[small-atoms-revised.pdf](small-atoms-revised.pdf), published with Josep Tormo Costa's approval. It corrects two points of the submitted copy, and no mathematical step changes:

1. The extension proof cited an internal file that readers cannot see. It now refers to the linearity and matching lemmas proved in the same document.
2. The Alspach–Liversidge reference is given in full (Art Discrete Appl. Math. 3 (2020), DOI 10.26493/2590-9770.1291.c54). An unverified corollary number was removed.

It adds a revision note that points to the size supplement. The originally submitted PDF (`small-atoms.pdf`, SHA-256 above) stays unchanged as the FG7EW5 record. Revision prepared with Claude (Anthropic) and internally checked. The reviewers' 26 December message confirms the underlying argument and notes the revised copy resolved the inaccessible reference; it does not assert an independent byte-for-byte review of this specific PDF. Revised PDF SHA-256: `32813c77a760a9bd637107c1cc65ccfa9cb1864ef4ad8b2659c8f51e83f4f82b`.
