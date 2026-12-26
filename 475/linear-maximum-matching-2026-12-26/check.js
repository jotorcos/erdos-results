// Node.js, no dependencies. Finite regressions only, not a proof.
// Theorem A: maximum matching all native sizes >=4, nonzero total, linear, no pair.
function check(p,exhaustive=true){const P=p-1,N=1<<P,sums=new Int16Array(N),pop=new Uint8Array(N),atomList=[];for(let m=1;m<N;m++){let b=m&-m,i=31-Math.clz32(b);pop[m]=pop[m^b]+1;sums[m]=(sums[m^b]+i+1)%p;if(!sums[m]&&!atomList.some(x=>(x&m)===x))atomList.push(m)}
const labels=m=>Array.from({length:P},(_,i)=>i+1).filter(x=>m>>(x-1)&1);
let eligible=0,allLarge=0,match1=0,weak=0,strong=0,viol=0,ev=0,qCounts={};
function validate(order,total){let s=0,seen=new Set();for(let x of order){s=(s+x)%p;if(s===0||seen.has(s))return false;seen.add(s)}return s===total}
for(let m=1;m<N;m++){if(!sums[m])continue;let at=atomList.filter(x=>(x&m)===x);if(!at.length)continue;if(at.some((a,i)=>at.slice(0,i).some(b=>pop[a&b]>1)))continue;eligible++;let best=[],bc=0;function dfs(i,used,arr){if(arr.length>best.length||arr.length===best.length&&pop[used]>bc){best=arr.slice();bc=pop[used]}for(let j=i;j<at.length;j++)if(!(at[j]&used))dfs(j+1,used|at[j],[...arr,at[j]])}dfs(0,0,[]);if(best.length===1)match1++;const good=best.every(x=>pop[x]>=4)&&at.every(x=>pop[x]>=3);if(!good)continue;allLarge++;let R=m^best.reduce((a,b)=>a|b,0),r=labels(R);let s=0,blocked=new Set();for(let j=0;j<r.length;j++){s=(s+r[j])%p;if(j>=1)blocked.add((p-s)%p)}let t=r[0];s=0;for(let j=1;j<r.length;j++){s=(s+r[j])%p;if(j>=2)blocked.add((p-s)%p)}
// Candidates among native labels must be actual atoms rather than arbitrary target sums; all these hits correspond to prefix subsets, atom by maximality.
let realBlock=new Set([...blocked].filter(x=>best.some(b=>b>>(x-1)&1)));if(realBlock.size>2){viol++;continue}
let blocks=best.map(b=>{let a=labels(b),e=a.find(x=>!realBlock.has(x));return [...a.filter(x=>x!==e),e]});blocks.push(r);let o=blocks.flat(),off=0;for(let b of blocks.slice(0,-1)){off+=b.length;[o[off-1],o[off]]=[o[off],o[off-1]]}ev++;if(validate(o,sums[m]))strong++;else{viol++;if(viol<=3)console.log({p,labels:labels(m),blocks,o})}}
return {p,eligible,match1,allLarge,ev,strong,viol}}

for(const p of [7,11,13,17,19]){const r=check(p);if(r.viol||r.ev!==r.strong)throw Error('Theorem A control failed');console.log(JSON.stringify(r));}
// Theorem B: maximum matching number one, all cyclic orders 3..18.
function run(m){let n=m-1,N=1<<n,s=new Int16Array(N),pop=new Uint8Array(N),atoms=[];for(let x=1;x<N;x++){let b=x&-x,i=31-Math.clz32(b);pop[x]=pop[x^b]+1;s[x]=(s[x^b]+i+1)%m;if(!s[x]&&!atoms.some(a=>(a&x)===a))atoms.push(x)}let eligible=0,pairs=0,passed=0,viol=0;let labels=x=>Array.from({length:n},(_,i)=>i+1).filter(i=>x>>(i-1)&1);
for(let x=1;x<N;x++){if(!s[x])continue;let as=atoms.filter(a=>(a&x)===a);if(!as.length||as.some((a,i)=>as.slice(0,i).some(b=>pop[a&b]!==1)))continue;eligible++;let B=as.find(a=>pop[a]===2)??as[0],b=labels(B),r=labels(x^B);
if(b.length===2){pairs++;if(r.length>=3){let pair;for(let i=0;i<r.length;i++)for(let j=i+1;j<r.length;j++){let t=(m-(r[i]+r[j])%m)%m;if(!b.includes(t))pair=[r[i],r[j]]}if(!pair){viol++;continue}r=[...pair,...r.filter(z=>!pair.includes(z))]}}
let blocked=new Set(),u=0;for(let j=0;j<r.length;j++){u=(u+r[j])%m;if(j>=1)blocked.add((m-u)%m)}u=0;for(let j=1;j<r.length;j++){u=(u+r[j])%m;if(j>=2)blocked.add((m-u)%m)}let e=b.find(y=>!blocked.has(y));if(e===undefined){viol++;continue}
let o=[...b.filter(y=>y!==e),r[0],e,...r.slice(1)],sum=0,seen=new Set([0]);let ok=true;for(let z of o){sum=(sum+z)%m;if(seen.has(sum)){ok=false;break}seen.add(sum)}if(ok)passed++;else viol++}
return {m,eligible,pairs,passed,viol}}

for(let m=3;m<=18;m++){const r=run(m);if(r.viol||r.eligible!==r.passed)throw Error('Theorem B control failed');console.log(JSON.stringify(r));}
// Connected quartet family at sizes 6 through 251.
function family(k){let A=[],B=[],R=[],u=1n;for(let i=0;i<k;i++){let a=7n**BigInt(3*i+1),b=7n**BigInt(3*i+2),c=7n**BigInt(3*i+3),d=-a-b-c;B.push([a,b,c,d]);R.push(-d-u)}R.unshift(u);
let neg=new Set(),s=0n;for(let i=0;i<R.length;i++){s+=R[i];if(i>=1)neg.add(-s)}s=0n;for(let i=1;i<R.length;i++){s+=R[i];if(i>=2)neg.add(-s)}
let blocks=B.map(b=>{let e=b.find(x=>!neg.has(x));return [...b.filter(x=>x!==e),e]});blocks.push(R);let o=blocks.flat(),off=0;for(let block of blocks.slice(0,-1)){off+=block.length;[o[off-1],o[off]]=[o[off],o[off-1]]}let sn=0n,seen=new Set([sn]);for(let a of o){sn+=a;if(seen.has(sn))throw Error("collision "+k);seen.add(sn)}if(new Set(o).size!==o.length)throw Error("duplicate");return o.length}

let total=0;for(let k=1;k<=50;k++)total+=family(k);console.log(JSON.stringify({instances:50,max:251,totalLabels:total}));
