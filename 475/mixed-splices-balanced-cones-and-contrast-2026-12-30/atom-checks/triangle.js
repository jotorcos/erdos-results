function mod(x,p){return (x%p+p)%p}
function assert(x,msg){if(!x)throw Error(msg)}
let masks=0,partial=0,insertions=0,failed=0,controls=0,cyclic=0,cosets=0,seed=392095
function trial(p,A,U) {let H=new Set(Array.from({length:p},(_,i)=>i).filter(i=>!U.has(i)));let ok=false;
for(let v of U)for(let a of A)for(let b of A)if(a!==b&&H.has(mod(v+a,p))&&H.has(mod(v-b,p)))ok=true;
let edge=false;for(let x of H)for(let a of A)if(H.has(mod(x+a,p)))edge=true;
if(U.size){assert(ok===edge,JSON.stringify({p,A,U:[...U],ok,edge}));if(!ok)assert(H.size*3<=p,'density');partial++;if(ok)insertions++;else failed++}
masks++}
for(let p of [5,7,11,13,17])for(let a=1;a<p;a++)for(let b=a+1;b<p;b++){let c=mod(-a-b,p);if(c<=b)continue;for(let m=1;m<(1<<p);m++){if(p===17&&m%211!==0)continue;let U=new Set();for(let x=0;x<p;x++)if(m>>x&1)U.add(x);trial(p,[a,b,c],U)}}
function rand(p){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%p}
for(let p of [19,23,29,37,53,97])for(let it=0;it<3000;it++){let a=1+rand(p-1),b=1+rand(p-1),c=mod(-a-b,p);if(!c||new Set([a,b,c]).size<3)continue;let U=new Set();for(let i=0;i<p;i++)if(rand(10)<1+it%10)U.add(i);if(U.size)trial(p,[a,b,c],U)}
for(let p of [7,11,13,17,19,23,29,53,97])for(let n=3;n<=Math.min(p-4,15);n++)for(let it=0;it<300;it++){let a=1+rand(p-1),b=1+rand(p-1),c=mod(-a-b,p),A=[a,b,c];if(!c||new Set(A).size<3)continue;let B=[];for(let i=0;i<n-1;i++){let x=1+rand(p-1);if(A.includes(x)||B.includes(x))break;B.push(x)}if(B.length!==n-1)continue;let z=mod(-B.reduce((s,x)=>s+x,0),p);if(!z||A.includes(z)||B.includes(z))continue;B.push(z);let U=new Set(),v=0;for(let x of B){U.add(v);v=mod(v+x,p)}if(U.size!==n)continue;cyclic++;let got=0;for(let i=0;i<n;i++){let v=B.slice(0,i).reduce((s,x)=>mod(s+x,p),0);for(let a of A)for(let b of A)if(a!==b&&!U.has(mod(v+a,p))&&!U.has(mod(v-b,p))){let d=A.find(x=>x!==a&&x!==b),Q=[...B.slice(0,i),a,d,b,...B.slice(i)],P=new Set(),s=0;for(let x of Q){P.add(s);s=mod(s+x,p)}assert(s===0&&P.size===n+2,'literal insertion');got++;controls++}}
let H=new Set(Array.from({length:p},(_,i)=>i).filter(i=>!U.has(i))),edge=[...H].some(x=>A.some(a=>H.has(mod(x+a,p))));assert(Boolean(got)===edge,'actual');}
console.log(JSON.stringify({masks,partial,insertions,failed,cyclic,literalInsertions:controls}))