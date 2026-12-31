"use strict";
let seed=202157;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};
let counts={sets:0,zeroSets:0,adjacencies:0,neighbors:0,subsetSums:0,signImplications:0,commonNeighborOppositeForbidden:0,residualAtomChecks:0,pairedSubsumChecks:0,closedColorChecks:0,maxDegree:0,example:null};
function analyze(A,p){
 const n=A.length, N=1<<n, sums=new Int32Array(N), Z=[], atoms=[], pos=A.map(a=>A.indexOf(p-a));
 for(let m=1;m<N;m++){let b=m&-m,i=31-Math.clz32(b); sums[m]=(sums[m-b]+A[i])%p;if(sums[m]===0){Z.push(m);if(!atoms.some(z=>(z&m)===z))atoms.push(m)}}
 if(sums[N-1])return;counts.sets++;counts.zeroSets+=Z.length;
 let M=Array(n).fill(N-1);
 for(let i=0;i<atoms.length;i++)for(let j=0;j<i;j++){let center=atoms[i]&atoms[j];if(center && !(center&(center-1)))M[31-Math.clz32(center)]&=atoms[i]|atoms[j]}
 const edge=(i,j)=>i!==j && (M[i]&(1<<j)) && (M[j]&(1<<i));
 const U=A.reduce((m,a,i)=>pos[i]<0?m|1<<i:m,0), up=atoms.filter(z=>(z&U)===z);
 for(let i=0;i<n;i++)if(pos[i]>=0){
   if(!edge(i,pos[i])){let d=0,e=0;for(let j=0;j<n;j++){if(j!==pos[i]&&edge(i,j))d++;if(j!==i&&edge(pos[i],j))e++;}if(d&&e)throw Error('isolation');}
   for(let j=0;j<i;j++)if(pos[j]>=0&&j!==pos[i]){counts.adjacencies++;if(Boolean(edge(i,j))!==Boolean(edge(pos[i],pos[j])))throw Error('symmetry')}
 }
 for(let z=0;z<n;z++)if(pos[z]<0){
   let C=[];for(let i=0;i<n;i++)if(pos[i]>=0&&edge(i,z))C.push(i);if(!C.length)continue;
   counts.neighbors+=C.length;counts.maxDegree=Math.max(counts.maxDegree,C.length);
   C=C.filter(i=>!C.includes(pos[i])||i<pos[i]);
   for(let m of Z){for(let i of C){if(Boolean(m&(1<<i))===Boolean(m&(1<<pos[i])))continue;counts.signImplications++;if(Boolean(m&(1<<i))!==Boolean(m&(1<<z)))throw Error('sign');}
      for(let i of C)for(let j of C)if(i!==j&&(m&(1<<i))&&!(m&(1<<pos[i]))&&(m&(1<<pos[j]))&&!(m&(1<<j)))throw Error('mixed');
      counts.commonNeighborOppositeForbidden++;
   }
   let sub=new Set([0]);for(let i of C){let b=[...sub].map(x=>(x+A[i])%p);for(let t of b){if(sub.has(t))throw Error('dissociation');sub.add(t);counts.subsetSums++;}}
   for(let i of C){let t=(A[i]+A[z])%p,ti=A.indexOf(t);if(ti>=0 && pos[ti]>=0){counts.closedColorChecks++;if(C.includes(ti))throw Error("neighbor color");}}
   if(C.length>=2&&!counts.example)counts.example={p,A,z:A[z],neighbors:C.map(i=>A[i])};
   for(let m=1;m<(1<<C.length);m++){let s=0;for(let k=0;k<C.length;k++)if((m>>k)&1)s=(s+A[C[k]])%p;let ti=A.indexOf(s);if(ti<0)continue;if(pos[ti]>=0){if(m&(m-1)){counts.pairedSubsumChecks++;if(!C.some((i,k)=>(m>>k&1)&&A[i]==p-s))throw Error("paired subsum");}continue;}for(let E of up)if(E&(1<<ti)){counts.residualAtomChecks++;if(!(E&(1<<z)))throw Error('residual atom');}}
 }
}
for(let p of [5,7,11,13,17])for(let m=1;m<(1<<(p-1));m++){let A=[];for(let i=0;i<p-1;i++)if((m>>i)&1)A.push(i+1);if(A.reduce((a,b)=>a+b,0)%p===0 && A.length<=12)analyze(A,p)}
for(let p of [19,23,31,47,61,101,251])for(let k=0;k<2000;k++){
 let A=new Set();let np=1+rng()%4, nu=3+rng()%5;while(A.size<2*np){let x=1+rng()%(p-1);A.add(x);A.add(p-x)}
 if((p-1)/2-np<nu-1)continue;let U=new Set();while(U.size<nu-1){let x=1+rng()%(p-1);if(!A.has(x)&&!U.has(p-x))U.add(x)}
 let r=(p-([...U].reduce((a,b)=>a+b,0)%p))%p;if(!r||A.has(r)||U.has(r)||U.has(p-r))continue;U.add(r);if(A.size+U.size>14)continue;analyze([...A,...U],p)
}
console.log(JSON.stringify(counts))
