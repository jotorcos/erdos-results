"use strict";
let sd=321031;let rng=n=>((sd=(Math.imul(sd,1664525)+1013904223)>>>0)>>>8)%n;
const mod=(x,p)=>(x%p+p)%p,pop=m=>{let k=0;while(m){m&=m-1;k++}return k};
let C={sets:0,validOnePair:0,active3:0,eligiblePartitions:0,witnessPairs:0,orders:0,labels:0,allIntervals:0,negativePairs:0,matchedForbiddenArcs:0,insertionAttempts:0,negativeControlMutations:0,negativeControlFailures:0,fixtures:[]};
function exact(A,p,design=null){
 let n=A.length,fs=(1<<n)-1,inv=A.map(x=>A.indexOf(mod(-x,p))),U=A.reduce((m,x,i)=>inv[i]<0?m|1<<i:m,0),s=new Int32Array(fs+1),Z=[],atoms=[];
 if(!U||pop(fs^U)!==2||pop(U)%4||pop(U)<12)return;
 C.sets++;
 for(let m=1;m<=fs;m++){let b=m&-m;s[m]=(s[m-b]+A[31-Math.clz32(b)])%p;if(s[m]===0){Z.push(m);if(!atoms.some(z=>(z&m)===z))atoms.push(m)}}
 if(s[fs])return;C.validOnePair++;
 let M=Array(n).fill(fs);
 for(let i=0;i<atoms.length;i++)for(let j=0;j<i;j++){let v=atoms[i]&atoms[j];if(v&&!(v&(v-1)))M[31-Math.clz32(v)]&=atoms[i]|atoms[j]}
 const edge=(x,y)=>x!==y&&Boolean((M[x]>>y&1)&&(M[y]>>x&1));
 const quartets=Z.filter(m=>(m&U)===m&&pop(m)===4);
 for(let i=0;i<n;i++)if(inv[i]>=0&&!edge(i,inv[i])){
   let J=A.reduce((m,x,j)=>(U>>j&1)&&edge(i,j)?m|1<<j:m,0),d=pop(J);
   if(d<3)continue;C.active3++;
   let neg=Z.filter(H=>(H>>inv[i]&1)&&!(H>>i&1)),Q=[];
   for(let B of quartets)for(let z=0;z<n;z++)if(B>>z&1&&J>>z&1){let t=A.indexOf(mod(A[i]+A[z],p));if(t<0||!(B>>t&1))continue;let L=B^(1<<z)^(1<<t);if(pop(L)!==2||L&J)throw Error('quartet');
     if(neg.some(H=>!(H&L)))throw Error('witness hit');
     Q.push({B,z,t,L});}
   if(!Q.length)continue;
   function part(rem,bs){if(!rem){C.eligiblePartitions++;
       for(let u=0;u<neg.length;u++)for(let v=0;v<u;v++)if((neg[u]&neg[v])===(1<<inv[i])){
         C.witnessPairs++;let q=bs.map(o=>{let aa=o.L&neg[u],bb=o.L&neg[v];if(pop(aa)!==1||pop(bb)!==1)throw Error('not complementary');let a=A[31-Math.clz32(aa)],b=A[31-Math.clz32(bb)],z=A[o.z],t=A[o.t];return {a,b,z,t,e:mod(a+z,p)}});
         // Partial-permutation forbidden arcs; insert in any legal slot.
         let r=q.length,forbid=(j,k)=>mod(q[j].a+q[k].e,p)===0;
         if(new Set(q.map(o=>o.e)).size!==r)throw Error('not dissociated');
         for(let j=0;j<r;j++)for(let k=0;k<r;k++)if(j!==k&&forbid(j,k))C.matchedForbiddenArcs++;
         let path=null;for(let j=0;j<r&&!path;j++)for(let k=0;k<r&&!path;k++)if(j!==k&&!forbid(j,k))path=[j,k];
         for(let k=0;k<r;k++)if(!path.includes(k)){
           let ok=false;for(let j=0;j<=path.length;j++){C.insertionAttempts++;if(j>0&&forbid(path[j-1],k)||j<path.length&&forbid(k,path[j]))continue;path.splice(j,0,k);ok=true;break}if(!ok)throw Error('path fail')
         }
         let W=[A[i],...path.flatMap(k=>[q[k].z,q[k].a]),A[inv[i]],...path.flatMap(k=>[q[k].t,q[k].b])];
         if(W.length!==n||new Set(W).size!==n||W.some(x=>!A.includes(x)))throw Error('bad labels');
         for(let j=0;j<n;j++){let sum=0;for(let k=1;k<n;k++){sum=(sum+W[(j+k-1)%n])%p;C.allIntervals++;if(!sum)throw Error('zero interval '+JSON.stringify({p,A,W,i,j,k}))}}
         C.orders++;C.labels+=n;
         // Literal control: swap two labels in path, see whether arbitrary orders are safe empirically.
         let V=W.slice(),j=1+rng(2*r),k=1+rng(2*r);if(j!==k){[V[j],V[k]]=[V[k],V[j]];C.negativeControlMutations++;let ss=0,seen=new Set([0]);for(let a=0;a<n-1;a++){ss=(ss+V[a])%p;if(seen.has(ss)){C.negativeControlFailures++;break}seen.add(ss)}}
         if(C.fixtures.length<3||design)C.fixtures.push({p,A,x:A[i],J:A.filter((a,j)=>J>>j&1),W,design});
       }
       return
     }
     let lo=rem&-rem;for(let q of Q)if((q.B&lo)&&(q.B&rem)===q.B)part(rem^q.B,[...bs,q]);
   }
   part(U,[]);
 }
}
for(let p of [13,17,19])for(let m=1;m<(1<<(p-1));m++){let A=Array.from({length:p-1},(_,i)=>i+1).filter((_,i)=>m>>i&1);if(A.length===14)exact(A,p)}
for(let p of [101,1009,10007,1000000007])for(let k=0;k<1000;k++){
 let x=2,z=[1+rng(p-1),1+rng(p-1)],a=[1+rng(p-1),1+rng(p-1)];z.push(mod(-5-z.reduce((a,b)=>a+b,0),p));a.push(mod(x-a.reduce((a,b)=>a+b,0),p));let b=z.map((v,i)=>mod(-2*v-x-a[i],p)),A=[x,p-x,...z.flatMap((v,i)=>[v,mod(v+x,p),a[i],b[i]])];if(A.includes(0)||new Set(A).size!==14)continue;exact(A,p)
}
for(let d of [3,5]){let p=2147483647,x=2,z=Array.from({length:d-1},(_,i)=>11**(i+1));z.push(-(d+2)-z.reduce((a,b)=>a+b,0));let a=Array.from({length:d-1},(_,i)=>11**(i+d));a.push(x-a.reduce((a,b)=>a+b,0));let b=z.map((v,i)=>-2*v-x-a[i]),A=[x,-x,...z.flatMap((v,i)=>[v,v+x,a[i],b[i]])].map(k=>mod(k,p));exact(A,p,{"quartets":d})}
console.log(JSON.stringify(C));