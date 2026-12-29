// Phase135 fixed-point extension. node fixed-point.mjs
import assert from "node:assert/strict";
export function construct(a,p) {
 const h=(p-1)/2,r=a.length,d=h+1-r;
 // Key j,c: number of P representatives already assigned, last color.
 let layers=[new Map([["0,-1",null]])];
 for(let i=0;i<r;i++){
  const L=new Map();
  for(const key of layers[i].keys()){
   const [j,last]=key.split(",").map(Number);
   for(let c=0;c<=1;c++){
    if(i>0 && a[i]===a[i-1]+1 && c===last) continue;
    if(c===1 && a[i]-j===d) continue;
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
 return [h+1,...N.flatMap(x=>[p+1-x,x]),...P.flatMap(x=>[x,p+1-x])];
}
function verify(a,p,o) {
 const A=[(p+1)/2,...a.flatMap(x=>[x,p+1-x])].sort((a,b)=>a-b);
 assert.deepEqual(o.slice().sort((a,b)=>a-b),A);
 assert.equal(new Set(o).size,o.length);
 let s=0;const seen=new Set([0]);for(const x of o){s=(s+x)%p;assert(!seen.has(s));seen.add(s)}
}
// Independent exhaustive color-vector oracle: checks adjacency and actual order directly.
function oracle(a,p) {
 const r=a.length,h=(p-1)/2;
 for(let m=0;m<(1<<r);m++){
  let N=[],P=[],bad=false;
  for(let i=0;i<r;i++){
   const c=(m>>i)&1;
   if(i && a[i]===a[i-1]+1 && c===((m>>(i-1))&1)){bad=true;break;}
   (c?P:N).push(a[i]);
  }
  if(bad)continue;
  const o=[h+1,...N.flatMap(x=>[p+1-x,x]),...P.reverse().flatMap(x=>[x,p+1-x])];
  let s=0;const seen=new Set([0]);for(const x of o){s=(s+x)%p;if(seen.has(s)){bad=true;break;}seen.add(s);}
  if(!bad)return true;
 }
 return false;
}
function exhaustive(){
 let cases=0,passed=0,checks=0,labels=0;
 for(let p=5;p<=33;p+=2){
  let n=(p-3)/2,good=0;
  for(let m=0;m<(1<<n);m++){
   const a=[];for(let i=0;i<n;i++)if(m>>i&1)a.push(i+2);
   const o=construct(a,p);cases++;
   if(o){verify(a,p,o);good++;labels+=o.length;}
   if(p<=25){assert.equal(!!o,oracle(a,p));checks++;}
  }
  passed+=good;console.log(JSON.stringify({p,total:1<<n,passed:good,unrecognized:(1<<n)-good}));
 }
 console.log(JSON.stringify({cases,passed,checks,labels}));
}
exhaustive();
