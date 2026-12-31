// Phase155 clique obstruction controls, Node 20+
// Exhaustive zero-total sets p=5,7,11,13, independent subset-mask sums.
// Seeded bounded draws p=17,19,23. Distinct nonzero labels only.
function check(A,p,s){const n=A.length,full=(1<<n)-1,S=new Int32Array(full+1);for(let m=1;m<=full;m++){let b=m&-m; S[m]=(S[m^b]+A[31-Math.clz32(b)])%p}
const atom=[];for(let m=1;m<=full;m++)if(!S[m]&&!atom.some(a=>(a&m)===a))atom.push(m);
const C=A.map((_,i)=>full^(1<<i));for(let i=0;i<atom.length;i++)for(let j=i+1;j<atom.length;j++){let v=atom[i]&atom[j];if(v&&(v&(v-1))===0)C[31-Math.clz32(v)]&=atom[i]|atom[j]}
function compat(m){for(let q=m;q;q&=q-1){let b=q&-q;if((C[31-Math.clz32(b)]&(m^b))!==(m^b))return false}return true}
const pc=m=>{let k=0;for(;m;m&=m-1)k++;return k};
for(let Q=1;Q<=full;Q++){if(pc(Q)<2||!compat(Q))continue;s.cliques++;
const aa=atom.filter(a=>(a&Q)===a);if(!aa.length){s.zsf++;continue}
if(aa.length===1&&aa[0]===Q){s.atomClique++;if(pc(Q)<3)continue;
let all=true;for(let b=Q;b;b&=b-1){let x=b&-b,i=31-Math.clz32(x),j=A.indexOf((p-A[i])%p);if(j<0){all=false;const M=Q^x;if(!S[M]||S[M]!==p-A[i]||aa.some(a=>(a&M)===a)||A.includes(S[M]))throw Error("illegal alternative");s.legalComplement++}}
if(all){s.matchedAtom++;for(let b=Q;b;b&=b-1){let x=b&-b,i=31-Math.clz32(x),j=A.indexOf(p-A[i]);let neighbors=C[i]&~(Q|(1<<j));for(let q=neighbors;q;q&=q-1){let y=q&-q;if(C[31-Math.clz32(y)]&x)throw Error("external edge")};s.degreeChecks++}}continue}
s.nonatom++;let D=aa.reduce((a,b)=>pc(a)<=pc(b)?a:b);for(let bits=Q^D;bits;bits&=bits-1){let z=bits&-bits,U=D|z;
if(aa.some(a=>(a&U)===a&&a&z))throw Error("atom-free failed");if(S[U]!==A[31-Math.clz32(z)])throw Error("sum failed");s.spokes++;
// independent explicit verification: every subset containing z, no zero
for(let m=D;;m=(m-1)&D){if(!S[m|z])throw Error("literal zero in separator");if(!m)break}
}}
s.sets++;}
let out={sets:0,cliques:0,zsf:0,atomClique:0,nonatom:0,spokes:0,legalComplement:0,matchedAtom:0,degreeChecks:0};for(let p of [5,7,11,13])for(let m=1;m<(1<<(p-1));m++){let A=[];for(let i=1;i<p;i++)if(m&(1<<(i-1)))A.push(i);if(A.reduce((a,b)=>a+b,0)%p===0)check(A,p,out)}
let seed=0x65AB2C11;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}for(let p of [17,19,23])for(let i=0;i<4000;i++){let A=[],n=3+rand()%8;while(A.length<n-1){let x=1+rand()%(p-1);if(!A.includes(x))A.push(x)}let x=(p-A.reduce((a,b)=>a+b,0)%p)%p;if(x&&!A.includes(x)){A.push(x);check(A,p,out)}}
console.log(JSON.stringify(out));
