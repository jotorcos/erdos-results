# Linear atom hypergraphs in abelian groups with injective doubling

**Josep Tormo Costa (MathMining; AI-assisted research), 27 December 2026. Version 1.0.**

## Statement

Let G be abelian and multiplication by 2 injective. For a finite set A of distinct nonzero group elements with nonzero total, suppose every two distinct minimal nonempty zero-sum subsets of A intersect in at most one element. Then A admits an ordering with distinct partial sums **including the empty sum**. This applies to every cardinality, all atom sizes and degrees, all inverse-pair counts, and all 3-torsion. The previously externally reviewed zero-total linear theorem ([84X29J](https://erdosproblemaday.com/submission/84x29j)) yields the original weak formulation for zero-total sets under injective doubling.

This is a sufficient structural criterion, not a resolution of unrestricted Erdős #475. Prior project results covered prime fields. The new group scope includes arbitrary odd-order finite abelian groups, prime-power/mixed-characteristic groups, and infinite abelian groups with injective doubling. Recent small-cardinality or sufficiently-large-cardinality work overlaps; no absolute priority claim is made. The present theorem has internal mathematical and independent computational checks; **external review is pending**.

## Proof

Read [proof.md](proof.md). The main theorem and proof map are followed by complete load-bearing prior proof modules and the new replacement arguments, in one document. Original module wording retains its earlier narrower scope, superseded explicitly by the main map and Appendices G/H. The new central local graph classification (Appendix H) reduces all possible obstructions to six parametric templates. Integer relations are saturated only at 2; quotients retain all other torsion. Ordinary templates close outright. Arithmetic-progression templates close except twelve explicit nine-point affine-plane branches, solved geometrically; an exact enumeration of 1,008 coset configurations gives minimum cover four or six. The q8 tight probability case is excluded by a separate five-reflection argument.

The two exact implementations use different canonical relation representations and branching/matching traversal:

| Template | Primary JS nodes | Independent Python nodes |
|---|---:|---:|
| Ordinary 0 | 75,343 | 82,933 |
| Ordinary 1 | 223,885 | 61,657 |
| Ordinary 2 | 135,933 | 42,147 |
| AP 0 | 241,967 | 370,337 |
| AP 1 | 147,397 | 266,527 |
| AP 2 | 108,053 | 327,635 |
| Total | 932,578 | 1,151,236 |

No unresolved or capped branch in either implementation. Counts need not agree because traversal differs. The field `opens` of q7-ap.js/log counts **only the separately solved geometric exits** (6,6,0). An actual abstract open cover throws an error. Every cap throws; neither is counted as a proof. Two separate implementations of q3 direct signed triple paths also close both last-label profiles. The mixed internal and pure pair finite covers and exact probability bounds are supplied.

## Reproduce

Node.js (tested v24.24.0), Python 3 and SymPy 1.14. Run in this directory. Expected exact logs are included; numerical branch acceptance never relies on floating point.

```sh
sha256sum -c SHA256SUMS
node triple-cover.js 3
python3 triple-cover-independent.py 3
node q7-2only.js
python3 q7-2only-independent.py 0 1 2
node q7-ap.js
python3 q7-ap-independent.py 0 1 2
python3 affine-coset.py
node check-probability.js
node third-cover.js
node mixed-internal.js
```

The Python AP replay may take several minutes; no network or paid computation required. Optional supplementary controls (not used as universal proof): `python3 q8-reflection.py`, `python3 connected-examples.py`, `node mixed-controls.js`, `node hnf-control.js | python3 hnf-independent.py`; the earlier ×2/3-lattice intermediate certificate `node q7-hnf.js` and `python3 q7-sympy.py 0 1 2` are retained for provenance. The two ×2-only independent checks supersede the intermediate certificate. The exact q8 critical expectation is 1343/1344<1.

Author authorized this AI-assisted research and submission for review. The novel mathematics and exact finite certificates were developed with independent mathematical agents, multiple implementations, and a separate mathematical source audit. No external referee verdict on this new package is asserted.
