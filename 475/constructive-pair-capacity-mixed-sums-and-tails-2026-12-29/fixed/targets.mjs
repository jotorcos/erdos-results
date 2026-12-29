// Phase135 two-fan target avoidance and tail concatenation, exact integer arithmetic.
// Reproduce: node targets.mjs
import assert from "node:assert/strict";
const mod=(x,p)=>(x%p+p)%p;
export function fan(a,p,K) {
 const r=a.length, layers=[new Map([["0,-1",null]])];
 for(let i=0;i<r;i++){
  const L=new Map();
  for(const key of layers[i].keys()){
   const [j,last]=key.split(",").map(Number);
   for(let c=0;c<=1;c++){
    if(i>0 && a[i]===a[i-1]+1 && c===last) continue;
    const value=c ? r-1+a[i]-j : p+1-a[i]+i-j;
    if(K.has(value))continue;
    const k=`${j+c},${c}`;
    if(!L.has(k)) L.set(k,key);
   }
  }
  if(!L.size)return null;
  layers.push(L);
 }
 let key=layers[r].keys().next().value,N=[],P=[];
 for(let i=r;i>=1;i--){
  const c=+key.split(",")[1];
  (c?P:N).push(a[i-1]);key=layers[i].get(key);
 }
 N.reverse(); // P already descending
 return [...N.flatMap(x=>[p+1-x,x]),...P.flatMap(x=>[x,p+1-x])];
}
function prefix(seq,p) {
 let s=0;const res=[0];
 for(const x of seq){s=mod(s+x,p);res.push(s);}
 return res;
}
function uniquePrefix(seq,p,cyclic=false) {
 const b=prefix(seq,p);
 if(cyclic && b.length>1 && b.at(-1)===0)b.pop();
 return new Set(b).size===b.length;
}
export function attach(a,p,left,right,cyclic=false) {
 const r=a.length,L=prefix(left,p),T=L.at(-1),R=prefix(right,p);
 // Fixed prefixes in chronological order; boundary T included once.
 const fixed=[...L,...Array.from({length:r},(_,i)=>mod(T+i+1,p)),...R.slice(1).map(x=>mod(T+r+x,p))];
 if(cyclic&&fixed.length>1&&fixed.at(-1)===0)fixed.pop();
 if(new Set(fixed).size!==fixed.length)return null;
 const K=new Set([...L.slice(0,-1).map(x=>mod(x-T,p)),...R.slice(1).map(x=>mod(r+x,p))]);
 const o=fan(a,p,K);
 return o?[...left,...o,...right]:null;
}
function oracle(a,p,left,right,cyclic=false) {
 const r=a.length;
 for(let m=0;m<(1<<r);m++){
  let N=[],P=[],bad=false;
  for(let i=0;i<r;i++){
   const c=(m>>i)&1;
   if(i && a[i]===a[i-1]+1 && c===((m>>(i-1))&1)){bad=true;break;}
   (c?P:N).push(a[i]);
  }
  if(bad)continue;
  const o=[...left,...N.flatMap(x=>[p+1-x,x]),...P.reverse().flatMap(x=>[x,p+1-x]),...right];
  if(uniquePrefix(o,p,cyclic))return true;
 }
 return false;
}
let seed=0x5da17c44;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rng(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
let passed=0,checks=0,labels=0,cyclicTotal=0,mutated=0,rejected=0,multi=0;
for(let it=0;it<30000;it++){
 const p=5+2*rng(17),h=(p-1)/2;
 const a=shuffle(Array.from({length:h-1},(_,i)=>i+2)).slice(0,rng(Math.min(h-1,12)+1)).sort((a,b)=>a-b);
 const used=new Set(a.flatMap(x=>[x,p+1-x]));
 const tail=shuffle(Array.from({length:p-1},(_,i)=>i+1).filter(x=>!used.has(x))).slice(0,rng(Math.min(p-1-used.size,8)+1));
 const q=rng(tail.length+1),left=tail.slice(0,q),right=tail.slice(q),cyclic=!!rng(2);
 const o=attach(a,p,left,right,cyclic),yes=oracle(a,p,left,right,cyclic);
 assert.equal(!!o,yes);checks++;
 if(o){
  assert(uniquePrefix(o,p,cyclic));
  const A=[...used,...tail].sort((a,b)=>a-b);
  assert.deepEqual(o.slice().sort((a,b)=>a-b),A);
  if(tail.length>=2&&a.length)multi++;
  if(prefix(o,p).at(-1)===0&&o.length)cyclicTotal++;
  passed++;labels+=o.length;
  // A deliberately corrupted order duplicates one label and removes another.
  if(o.length>=2){const m=o.slice();m[0]=m[1];mutated++;if(new Set(m).size!==m.length)rejected++;}
 }
}
console.log(JSON.stringify({checks,passed,labels,cyclicTotal,multi,mutated,rejected,seed:"0x5da17c44"}));
