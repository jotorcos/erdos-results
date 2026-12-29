
let seed=20261230;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function sample(n,k){let s=new Set();while(s.size<k)s.add(rnd(n));return [...s]}
function trial(){
let accepted=0,eligible=0,labels=0,multi=0,cyclic=0,tailCount=0,full=0,half=0,skipDup=0,nodes=0,example=null;
for(let v=0;v<40000;v++){
const q=19+rnd(41),m=61,r=5+rnd(9),halfArc=r<=Math.floor((q+1)/2)&&v%2===0;
const add=(x,y)=>[(x[0]+y[0])%q,(x[1]+y[1])%m],sub=(x,y)=>[(x[0]-y[0]+q)%q,(x[1]-y[1]+m)%m],key=x=>x.join(',');
let slots=Array.from({length:r},(_,i)=>i),classes=[],a=0,all=[],tail=[],tailPts=[],C=0;
while(a<r){let k=1+rnd(Math.min(3,r-a)),d=1+rnd(3),D=(halfArc?1:2)*d*d;let E=Array(k).fill(0).map((_,i)=>r-a-k+(D%2===1?(D+1)*(k-1)/2:D/2*(k-1)+i));if(E.some(e=>e>=r)){k=1;D=0;E=[r-a-1]}C++;let items=[];for(let i=0;i<k;i++){let b=sample(q,d),P=[[0,0],...b.map(x=>[x,C]),[1,0]],w=P.slice(1).map((x,j)=>sub(x,P[j]));all.push(...w);items.push({b,w,e:E[i],C,slot:null})}classes.push({k,D,items});a+=k}
let hasTail=v%3===0;
if(hasTail){let len=1+rnd(4);for(let i=0;i<len;i++)tailPts.push([rnd(q),1+rnd(C+2)]);if(v%4===0)tailPts.push([0,0]);let P=[[r,0],...tailPts];tail=P.slice(1).map((x,j)=>sub(x,P[j]));all.push(...tail);}
let keys=all.map(key);if(keys.includes('0,0')||new Set(keys).size!==all.length||new Set(tailPts.map(key)).size!==tailPts.length){skipDup++;continue;}
let items=classes.flatMap(c=>c.items);for(let b of items){b.allowed=slots.filter(j=>!b.b.some(x=>tailPts.some(t=>t[1]===b.C&&t[0]===(x+j)%q)))}
if(items.some(b=>b.allowed.length<=b.e))continue;
eligible++;
items.sort((a,b)=>a.allowed.length-b.allowed.length);let seen=classes.map(c=>new Set());
function dfs(i,m){nodes++;if(i===items.length)return true;let b=items[i],s=seen[b.C-1];for(let j of b.allowed){if(m>>j&1)continue;let ys=b.b.map(x=>(x+j)%q);if(ys.some(y=>s.has(y)))continue;for(let y of ys)s.add(y);b.slot=j;if(dfs(i+1,m|1<<j))return true;for(let y of ys)s.delete(y)}return false}
if(!dfs(0,0))throw Error('matching');
const order=items.slice().sort((a,b)=>a.slot-b.slot).flatMap(x=>x.w).concat(tail);let sum=[0,0],prefix=new Set([key(sum)]);let z=false;for(let i=0;i<order.length;i++){sum=add(sum,order[i]);let K=key(sum);if(prefix.has(K)){if(i===order.length-1&&K==='0,0')z=true;else throw Error('prefix collision')}prefix.add(K)}accepted++;labels+=all.length;if(z)cyclic++;if(hasTail)tailCount++;if(halfArc)half++;else full++;if(classes.some(c=>c.k>1&&c.items.some(b=>b.b.length>1))){multi++;if(!example)example={q,m,r,order,classes:classes.map(c=>c.items.map(x=>({b:x.b,C:x.C,slot:x.slot,w:x.w}))),tail}}
}
return {attempts:40000,eligible,accepted,labels,multi,cyclic,tailCount,full,half,skipDup,nodes,example}
}
console.log(JSON.stringify(trial()));