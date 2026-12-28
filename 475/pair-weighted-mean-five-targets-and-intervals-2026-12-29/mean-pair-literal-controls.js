// Independent direct modular-set test of θ-sensitive local Gibbs bound.
let seed=0x9d37a43;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}let rows=0,zeros=0,atomsTotal=0,paired=0,ineq=0,zeroSets=0,mutRejected=0,profiles={};for(let t=0;t<1200;t++){let p=[17,19,31,47][t%4],n=4+rnd(9),q=rnd(Math.floor(n/2)+1),A=new Set();while(A.size<2*q){let x=1+rnd((p-1)/2);A.add(x);A.add(p-x)}while(A.size<n)A.add(1+rnd(p-1));A=[...A];if(A.reduce((s,x)=>s+x,0)%p===0)zeroSets++;let inv=A.map(x=>A.indexOf(p-x)),pc=inv.filter(x=>x>=0).length/2;paired+=pc;let prof=String(Math.floor(10*2*pc/n));profiles[prof]=(profiles[prof]||0)+1;
let sz=new Uint8Array(1<<n),sum=new Uint16Array(1<<n),zmask=[],atom=[],degree=new Array(n).fill(0);
for(let m=1;m<(1<<n);m++){let b=m&-m,i=31-Math.clz32(b);sz[m]=sz[m^b]+1;sum[m]=(sum[m^b]+A[i])%p;if(sum[m]===0){zmask.push(m);if(!atom.some(a=>(a&m)===a)){atom.push(m);for(let j=0;j<n;j++)if(m&(1<<j))degree[j]++}}}
zeros+=zmask.length;atomsTotal+=atom.length;
for(let [a,b] of [[1n,4n],[1n,2n],[3n,4n],[1n,1n]]){let w=Array.from({length:n+1},(_,k)=>a**BigInt(k)*b**BigInt(n-k)),f=w[0];for(let m of zmask)f+=w[sz[m]];let prod=1n,mut=1n;
for(let i=0;i<n;i++){let j=inv[i];if(j<0){let s=b**3n+BigInt(degree[i])*a**3n;prod*=s;mut*=s}else if(i<j){let base=(b*b+a*a)**3n,s=base+BigInt(degree[i]+degree[j]-2)*a**3n*b**3n;prod*=s;mut*=base}}
if(f**3n>prod)throw Error('Gibbs direct mismatch');if(f**3n>mut)mutRejected++;ineq++}
rows++}
console.log(JSON.stringify({rows,zeros,atomsTotal,paired,zeroSets,ineq,mutRejected,profiles}));