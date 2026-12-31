"use strict";
let sd=762031;const rng=n=>((sd=(Math.imul(sd,1664525)+1013904223)>>>0)>>>8)%n,mod=(x,p)=>(x%p+p)%p;
let C={draws:0,validOnePair:0,eligible:0,inverseCompatible:0,inverseIncompatible:0,Jcolor:0,exhaustiveSets:0,randomSets:0,orders:0,labels:0,intervals:0,allR2:0,eligibleR2:0,r2Orders:0,r2Failures:0,r2Fixture:null,fixtures:[]};
function permutations(n){let out=[];function go(w){if(w.length===n){out.push(w.slice());return}for(let i=0;i<n;i++)if(!w.includes(i)){w.push(i);go(w);w.pop()}}go([]);return out}
function shuffle(n){let P=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=rng(i+1);[P[i],P[j]]=[P[j],P[i]]}return P}
function audit(p,x,B,design){
 const A=[x,mod(-x,p),...B.flat()],n=A.length,r=B.length;C.draws++;
 if(A.includes(0)||new Set(A).size!==n||A.filter(z=>A.includes(mod(-z,p))).length!==2||mod(A.reduce((a,b)=>a+b,0),p))return;
 C.validOnePair++;
 // Independent direct subset enumeration, zero-intersection oracle.
 let Z=[];
 for(let m=1;m<(1<<n);m++){let s=0;for(let i=0;i<n;i++)if(m>>i&1)s+=A[i];if(mod(s,p)===0)Z.push(m)}
 let bad=Array(n).fill(0),fs=(1<<n)-1;
 for(let a=0;a<Z.length;a++)for(let b=0;b<a;b++){let c=Z[a]&Z[b];if(c&&!(c&(c-1)))bad[31-Math.clz32(c)]|=fs^(Z[a]|Z[b])}
 const edge=(i,j)=>i!==j&&!(bad[i]>>j&1)&&!(bad[j]>>i&1);
 if(r===2)C.allR2++;
 if(!B.every((b,i)=>edge(0,2+4*i)))return;
 if(r===2)C.eligibleR2++;else{C.eligible++;C[edge(0,1)?'inverseCompatible':'inverseIncompatible']++;if(B.some((b,i)=>edge(0,3+4*i)))C.Jcolor++;}
 let count=0,last=null;
 function test(P,Q,mask){let W=[x,...P.flatMap(i=>[B[i][0],B[i][2+(mask>>i&1)]]),mod(-x,p),...Q.flatMap(i=>[B[i][1],B[i][3-(mask>>i&1)]])];
   let proper=true;for(let i=0;i<n&&proper;i++){let s=0;for(let k=1;k<n;k++){s=(s+W[(i+k-1)%n])%p;if(s===0){proper=false;break}}}
   if(r===2){C.r2Orders++;if(!proper){C.r2Failures++;if(!C.r2Fixture)C.r2Fixture={p,x,B,A,W}}}
   else{if(!proper)throw Error('direct invalid '+JSON.stringify({p,x,B,A,W}));C.orders++;C.labels+=n;C.intervals+=n*(n-1);count++;last=W}
 }
 if(r<=3){if(r===2||C.exhaustiveSets<200){let P=permutations(r);for(let a of P)for(let b of P)for(let m=0;m<(1<<r);m++)test(a,b,m);if(r!==2)C.exhaustiveSets++;}else{C.randomSets++;for(let j=0;j<20;j++)test(shuffle(r),shuffle(r),rng(1<<r));}}
 else{C.randomSets++;for(let j=0;j<1000;j++)test(shuffle(r),shuffle(r),rng(1<<r));}
 if(r>=3&&(C.fixtures.length<3||design))C.fixtures.push({p,A,x,B,inverseCompatible:edge(0,1),J:A.filter((a,j)=>edge(0,j)),count,last,design});
}
for(let p of [13,17,19,23,31,43,61,101,1009,10007,1000000007])for(let k=0;k<200;k++){
 let r=k%3===0?2:3,x=1+rng(p-1),B=[];for(let i=0;i<r;i++){let z=1+rng(p-1),t=mod(z+x,p),a=1+rng(p-1),b=mod(-2*z-x-a,p);B.push([z,t,a,b])}
 audit(p,x,B,null)
}
for(let d of [3,5]){let p=2147483647,x=2,z=Array.from({length:d-1},(_,i)=>11**(i+1));z.push(-(d+2)-z.reduce((a,b)=>a+b,0));let a=Array.from({length:d-1},(_,i)=>11**(i+d));a.push(x-a.reduce((a,b)=>a+b,0));let b=z.map((v,i)=>-2*v-x-a[i]),B=z.map((v,i)=>[v,v+x,a[i],b[i]].map(k=>mod(k,p)));audit(p,x,B,{d})}
console.log(JSON.stringify(C));