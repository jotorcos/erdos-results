// Literal independent family check, integer exact BigInt (thus Fp when p > sum |a_i|).
let zseed=1502026;const rnd=n=>{zseed=(Math.imul(zseed,1664525)+1013904223)>>>0;return zseed%n};
const assert=(x,s)=>{if(!x)throw Error(s)};
function family(r){let a=Array.from({length:r-1},(_,i)=>3n**BigInt(i));let T=a.reduce((s,x)=>s+x,0n);a.push(-T);let L=2n*T+1n;return a.map((v,i)=>{let M=L*3n**BigInt(2*i),N=3n*M;return[M+v,-M,N-v,-N]})}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
let subsets=0,zero=0,mixed=0,words=0,vertices=0;
for(let r=3;r<=9;r++){let B=family(r),A=B.flat();assert(new Set(A).size===A.length&&!A.includes(0n),'distinct');
if(r<=5){let n=A.length;for(let mask=1;mask<(1<<n)-1;mask++){subsets++;let s=0n,k=[];for(let i=0;i<r;i++){let c=0;for(let j=0;j<4;j++)if(mask&(1<<(4*i+j))){s+=B[i][j];c++}k.push(c)}if(s!==0n)continue;zero++;if(k.some(c=>c!==0&&c!==4)){mixed++;assert(k.every(c=>c===2),'deep mixed')}}}
for(let t=0;t<1000;t++){let U=B.map(shuffle),cyc=shuffle(Array.from({length:r},(_,i)=>i)),ins=Array.from({length:r},()=>1+rnd(2));let old=U.map((b,i)=>b[ins[i]]);for(let i=0;i<r;i++){let a=cyc[i],b=cyc[(i+r-1)%r];U[a][ins[a]]=old[b]}let S=new Set(),x=0n;for(let v of U.flat()){assert(!S.has(x),'repeat');S.add(x);x+=v;vertices++}assert(x===0n,'total');words++}}
console.log(JSON.stringify({subsets,zero,mixed,words,vertices,zseed}));