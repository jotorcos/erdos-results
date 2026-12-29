# Forbidden-prefix avoidance by two fans of reflection pairs

Josep Tormo Costa — MathMining, AI-assisted; Phase135 research result.
This is a sufficient constructive criterion (not a general solution or verified priority).

Let p=2h+1 be an odd cyclic group order, s a generator, and normalize s=1. The r disjoint pairs of distinct nonzero labels have sorted lower representatives 2≤a_0<…<a_{r−1}≤h, and mates p+1−a_i. In particular r≤h−1. For a prescribed forbidden subset K of Z/pZ, consider the problem of obtaining a strong ordering of the pairs whose **intermediate pair-prefixes** avoid K. Pair-boundary prefixes are fixed 0,…,r; if avoidance of all prefixes is required, demand separately that these boundaries avoid K.

## Theorem 1 (exact two-fan criterion)
There is an O(r²) dynamic program producing an ordering or rejecting exactly the following family. Colour each representative N or P, giving adjacent integers opposite colours. Enumerate the N representatives increasingly as b_j, j=0,…,c−1, and the P representatives increasingly as d_j, j=0,…,r−c−1. Put N pairs (p+1−b_j,b_j) at slot j, and P pairs (d_j,p+1−d_j) at slot r−1−j. Then all boundary and intermediate prefixes are pairwise distinct; the intermediate values are, respectively,

N_j=p+1−b_j+j, P_j=r−1+d_j−j.

These are ordinary integers: b_j,d_j≥j+2 ensures N_j≤p−1 and P_j≥r+1. Also N_j≥h+2+j, P_j≤h+r−1−j. Within each colour successive reps differ by at least 2, so N_j strictly decreases and P_j strictly increases. If both colours occur, the least N value is ≥h+c+1, the greatest P value ≤h+c. Thus they are disjoint, and both are outside [0,r]. This proof includes empty-colour cases.

At index i store the number j of P reps processed and previous colour. Test both next colours, rejecting same colour if a_i=a_{i−1}+1. If N is assigned, test p+1−a_i+i−j∉K; if P is assigned, test r−1+a_i−j∉K. Each transition's hypothetical intermediate value is determined by this state, so no additional information is needed. Retain one predecessor per surviving state and backtrack at the end. There are at most 2(i+1) states per layer. With constant-time membership in K this takes O(r²) operations/memory after normalization (sorting O(r log r)); a rolling layer for decision alone uses O(r). Conversely every two-fan order with within-colour gap ≥2 is represented by a surviving path if it avoids K. Rejection means ONLY that this family lacks an order; it is not evidence against #475.

## Theorem 2 (fixed prescribed tails)
Let U and V be two prescribed lists of distinct nonzero labels disjoint from each other and the reflection pairs; let U_i, V_i be their partial sums including empty prefixes. Write u=|U|, v=|V|, T=U_u. Define fixed prefix list in chronological order:
(U_0,…,U_u, T+1,…,T+r, T+r+V_1,…,T+r+V_v).
Require all these fixed prefixes distinct; for cyclic proper order with total zero, permit precisely the equality of final and empty prefixes. Let
K={U_i−T:0≤i<u}∪{r+V_j:1≤j≤v}
in Z/pZ. Theorem 1 gives a strong (or cyclic proper) concatenation U,B,V whenever the DP accepts. Indeed the only additional prefixes are T+N_j or T+P_j, all distinct and outside the translated pair boundaries T+[0,r]; K excludes collisions with all remaining fixed prefixes. Conversely within the specified two-fan family, the fixed-boundary test and DP are exact. This generalizes the even reflection construction to arbitrary prescribed before/after tails, including non-symmetric singleton(s), and the possible fixed point of the reflection.

## Corollary 3 (fixed point f=h+1)
For A consisting of the pairs and the fixed point f, take U=(f), V=empty. Fixed boundaries always distinct, since f+r≤2h. The target K={−f}={h}. N_j>h, and P_j=h iff d_j−j = h+1−r. Thus DP reduces to a colouring that forbids this equality for the P reps only. If a pair count is maximal r=h−1, the forbidden shifted rep is 2. Choose alternating colours starting with N at a_0=2, so every P rep's shifted value is at least 3. Hence all maximal-pair sets plus fixed point are accepted. More generally, if some alternating colouring has no P rep with shifted value h+1−r, it gives an explicit order; the DP permits independent choices on maximal consecutive runs. If all reps are ≤h−r, every P shifted value is below the forbidden value, so either alternating colouring works. Example of rejection: p=11, reps 2,3,4, for which the only two colourings both force the target h in P. But the order (6,10,2,3,9,4,8) is directly strong (prefixes 0,6,5,7,10,8,1,9 mod 11). Thus rejection is a limitation of the two-fan method, not the mathematical conjecture.

## Verification
fixed-point.mjs: all 65,534 normalized fixed-point configurations for odd orders 5,…,33, including empty pair family, 62,323 accepted, 921,239 labels checked; independently brute-enumerated all valid colourings with direct prefix verification for 4,094 configurations through odd order 25, exact agreement. targets.mjs: 30,000 seeded disjoint-tail instances p odd 5,…,37; 15,635 accepted, 134,594 labels verified, 1,238 nonempty zero-total accepted in cyclic mode, 5,065 accepted with at least two tail labels and at least one pair. Exact brute-colouring direct-prefix oracle agrees all 30,000. Label-duplication mutation control: 14,431/14,431 rejected. These finite checks validate the implementation, not the proof by exhaustion.
