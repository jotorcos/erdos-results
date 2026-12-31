"use strict";
let sd=762031;const rng=n=>((sd=(Math.imul(sd,1664525)+1013904223)>>>0)>>>8)%n,mod=(x,p)=>(x%p+p)%p;
let C={draws:0,distinctOnePair:0,eligible:0,allAtomBlocks:0,nonatomBlocks:0,orders:0,labels:0,intervals:0,splitFailures:0,minN:99,maxN:0,examples:[]};
function shuffle(A){A=A.slice();for(let i=A.length-1;i>0;i--){let j=rng(i+1);[A[i],A[j]]=[A[j],A[i]]}return A}
function test(p,x,B,design=null){
 let A=[x,mod(-x,p),...B.flat()],n=A.length,r=B.length;C.draws++;
 if(n>21||A.includes(0)||new Set(A).size!==n||A.filter(z=>A.includes(mod(-z,p))).length!==2||mod(A.reduce((a,b)=>a+b,0),p))return;
 C.distinctOnePair++;
 let Z=[],s=new Int32Array(1<<n),fs=(1<<n)-1;
 for(let m=1;m<=fs;m++){let j=m&-m;s[m]=(s[m-j]+A[31-Math.clz32(j)])%p;if(s[m]===0)Z.push(m)}
 let bad=Array(n).fill(0);
 for(let a=0;a<Z.length;a++)for(let b=0;b<a;b++){let c=Z[a]&Z[b];if(c&&!(c&(c-1)))bad[31-Math.clz32(c)]|=fs^(Z[a]|Z[b])}
 const edge=(i,j)=>i!==j&&!(bad[i]>>j&1)&&!(bad[j]>>i&1);
 if(!B.every(b=>edge(0,A.indexOf(b[0]))))return;
 let allAtom=B.every(b=>{let m=b.reduce((s,x)=>s|1<<A.indexOf(x),0);return !Z.some(z=>z!==m&&(z&m)===z)});
 C.eligible++;C[allAtom?'allAtomBlocks':'nonatomBlocks']++;C.minN=Math.min(C.minN,n);C.maxN=Math.max(C.maxN,n);
 function zeroFree(W){let seen=new Set([0]),s=0;for(let x of W){s=(s+x)%p;if(seen.has(s))return false;seen.add(s)}return true}
 let checked=0,W=null;
 for(let k=0;k<50;k++){let slots=B.map(b=>{let rest=shuffle(b.slice(2)),j=rng(rest.length+1);return [rest.slice(0,j),rest.slice(j)]});
   if(!slots.every(sl=>sl.every(zeroFree))){C.splitFailures++;continue;}
   let P=shuffle(Array.from({length:r},(_,i)=>i)),Q=shuffle(P);W=[x,...P.flatMap(i=>[B[i][0],...slots[i][0]]),mod(-x,p),...Q.flatMap(i=>[B[i][1],...slots[i][1]])];
   for(let j=0;j<n;j++){let s=0;for(let k=1;k<n;k++){s=(s+W[(j+k-1)%n])%p;if(s===0)throw Error('zero interval '+JSON.stringify({p,x,B,W,k,j}))}}
   C.orders++;C.labels+=n;C.intervals+=n*(n-1);checked++;
 }
 if(checked&&(C.examples.length<3||(!allAtom&&!C.examples.some(e=>!e.allAtom))))C.examples.push({p,A,x,B,allAtom,checked,W,design})
}
for(let p of [1009,10007,65537,1000000007])for(let t=0;t<240;t++){
 let x=1+rng(p-1),sizes=[[3,5,6],[4,4,5],[3,3,7],[5,5,5],[3,3,3],[3,4,5]][t%6],B=sizes.map(n=>{let z=1+rng(p-1),t=mod(z+x,p),a=[z,t];while(a.length<n-1)a.push(1+rng(p-1));a.push(mod(-a.reduce((a,b)=>a+b,0),p));return a});
 if(t%7===0){let a=1+rng(p-1),b=1+rng(p-1),c=mod(-a-b,p);B[0].push(a,b,c);}
 test(p,x,B,t%7===0?'merged':null)
}
console.log(JSON.stringify(C));