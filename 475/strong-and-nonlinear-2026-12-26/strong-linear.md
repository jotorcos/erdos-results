# Strong sequenceability of the full linear atom class — addendum
**Josep Tormo Costa (MathMining; AI-assisted research), 26 December 2026, v1.0**

Let $A$ be a finite set of distinct nonzero elements of a prime field. Its atoms are its inclusion-minimal nonempty zero-sum subsets. Suppose any two distinct atoms intersect in at most one element. If the total of $A$ is nonzero, there is an ordering with all partial sums, including the empty sum, distinct. If the total is zero, there is a cyclic ordering with all nonempty partial sums distinct.

This removes the sole possible strong exception in the [full linear theorem of Phase94](https://github.com/jotorcos/erdos-results/tree/8e8f0030cfdf461a3f313e3cf6e4ca4bbacfe453/475/full-linear-2026-12-26), which already proves the original weak formulation. Specifically, it remained to handle seven inverse pairs and a nonempty zero-sum-free residual (R), nonzero total. The purpose is to strengthen the conclusion, not to claim a new unrestricted solution of #475.

## Proof
Use the signed pair-path order and all obstruction types and necessary compatibility rules of §§1, 2 and 7 of the linked proof. For k=7 these apply to *any* ordering of R: the k=2,3 additional residual-order restriction is not used. Pure atoms P are identified up to negation; B and C are singleton first/second-position residual bans respectively, T comprises first-residual-label triangles and quartets, Z is a single two-sign residual-prefix atom, D and L are two-atom decompositions across a length-four or longer prefix. The prior proof explicitly lists each compatibility restriction and proves the count prunes (at most two D and fewer than three T-triangles). In particular all these restrictions apply in characteristic p≥17, as 14 paired elements and a residual fit in the nonzero field labels.

For a signed permutation f of seven pair classes, form the finite list of possible obstruction events exactly as in the previous full-path checker. If no good order existed, the actual obstruction family would hit the list for every signed permutation and obey all necessary compatibility rules. It therefore must hit the lists for **any chosen subset** of signed permutations. The supplied primary certificate retains rank 1 modulo 503 in the DFS enumeration of class permutations followed by ascending binary sign patterns (ranks start at 1). The independent implementation uses rank 19 modulo 317; their samples are deterministic, not statistical evidence. There are exactly 7!·2^7 = 645,120 signed paths before selection.

For each selected path, branch on every allowed event in its list; remove incompatible events and mark all paths hit by the chosen event. A node with an uncovered path having no allowed event cannot be a cover. The extra count prunes are those proved in the linked paper. Neither checker declares a capped search successful. Both exhaust the cover search with no compatible family. Hence at least one signed path is good for each actual input. The prior collision audit then proves its strong ordering. Combine with the full Phase94 theorem and its cited earlier results. ∎

| Checker | Selected paths | Masks | Nodes | Result |
|---|---:|---:|---:|---|
| check-k7.js | 1283 | 1064 | 60477 | CLOSED |
| independent-k7.js | 2036 | 1064 | 58726 | CLOSED |

Run with Node 18 or later; no dependencies. The checks are symbolic and characteristic-independent, not merely trials at small primes.

## Scope and literature
The original weak linear class was already solved by Phase94; the new part is the seven-pair strong closure. The cited paper discusses the related work of Alspach–Liversidge, Costa et al., Bedert–Kravitz and Pham–Sauermann. See [Costa et al. (2022)](https://arxiv.org/abs/2203.16658v2), [Costa et al. (2026)](https://arxiv.org/abs/2603.20961), and [Pham–Sauermann](https://arxiv.org/abs/2602.15797). No absolute priority claim is made. Unrestricted #475 is not solved.

**Disclosure.** Josep Tormo Costa directs and authorizes this research. Independent AI agents and ChatGPT developed and independently replayed the two exact symbolic certificates. No human peer review or external verdict is claimed.
