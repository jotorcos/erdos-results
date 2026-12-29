// Phase131 exact finite controls. Node or V8, integer arithmetic.
let s=79131;function rnd(n){s=(s*1664525+1013904223)>>>0;return s%n}
function atoms(A,p){let n=A.length,ar=[],sums=new Uint32Array(1<<n);for(let z=1;z<1<<n;z++){let bit=z&-z,j=31-Math.clz32(bit);sums[z]=(sums[z-bit]+A[j])%p;if(sums[z]===0&&!ar.some(a=>(a&z)===a))ar.push(z)}return ar.map(z=>A.map((_,j)=>BigInt((z>>>j)&1)))}
function det(A){let n=A.length;if(!n)return 1n;let X=A.map(a=>a.slice()),prev=1n,sgn=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!X[j][i])j++;if(j===n)return 0n;if(j!==i){[X[i],X[j]]=[X[j],X[i]];sgn=-sgn}for(let j=i+1;j<n;j++){for(let k=i+1;k<n;k++){let x=X[j][k]*X[i][i]-X[j][i]*X[i][k];if(x%prev)throw Error('Bareiss nonintegral');X[j][k]=x/prev}X[j][i]=0n}prev=X[i][i]}return sgn*X[n-1][n-1]}
function abs(x){return x<0n?-x:x}function gcd(a,b){while(b)[a,b]=[b,a%b];return abs(a)}
function gram(B){return B.map(a=>B.map(b=>a.reduce((z,x,i)=>z+x*b[i],0n)))}
function basis(M,forced,n){let B=forced.slice();for(const r of M){if(B.includes(r))continue;let C=[...B,r];if(det(gram(C))!==0n)B=C;if(B.length===n)break}return B}
function check(A,p,M){let n=A.length,ds=A.map((_,i)=>M.reduce((t,r)=>t+r[i],0n)),pairs=M.filter(r=>r.reduce((a,b)=>a+b,0n)===2n),B=basis(M,pairs,n);if(B.length!==n)return null;
let piv=[],pairsCols=[];for(let r of pairs){let I=r.flatMap((v,i)=>v?[i]:[]);piv.push(I[0]);pairsCols.push(I)}let keep=A.flatMap((_,i)=>piv.includes(i)?[]:[i]);let C=B.slice(pairs.length).map(r=>keep.map(j=>{let k=pairsCols.findIndex(x=>x[1]===j);return k<0?r[j]:r[j]-r[piv[k]]}));
let D=abs(det(B)),D1=abs(det(C));if(D!==D1||D%BigInt(p))throw Error('det');let bound=keep.reduce((z,j)=>{let k=pairsCols.findIndex(x=>x[1]===j);return z*(k<0?ds[j]:ds[j]+ds[piv[k]]-2n)},1n);
let old=ds.reduce((a,b)=>a*b,1n);if(D*D>bound||bound>old)throw Error('bound');
let exact=keep.reduce((z,j,k)=>z*C.reduce((w,r)=>w+r[k]*r[k],0n),1n);if(D*D>exact||exact>bound)throw Error('exact');
return {D,bound,old,exact,pairs:pairs.length}}
let total=0,full=0,withPair=0,improve=0,mut=0,ex=null;for(let p of [7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97])for(let t=0;t<400;t++){let n=Math.min(p-1,4+rnd(8)),A=[];while(A.length<n){let x=1+rnd(p-1);if(!A.includes(x))A.push(x)}let M=atoms(A,p),r=check(A,p,M);total++;if(!r)continue;full++;if(r.pairs)withPair++;if(r.bound<r.old){improve++;if(!ex||r.old*BigInt(ex.bound)>r.bound*BigInt(ex.old))ex={p,A,D:String(r.D),bound:String(r.bound),old:String(r.old),exact:String(r.exact),pairs:r.pairs}}if((r.D+1n)%BigInt(p)===0n)throw Error('mutation');mut++}
let result={total,full,withPair,improve,mut,ex};console.log(result);