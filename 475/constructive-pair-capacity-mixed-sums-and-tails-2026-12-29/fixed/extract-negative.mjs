// Phase135 two-fan target avoidance and tail concatenation, exact integer arithmetic.
// Reproduce: node targets.mjs

const mod=(x,p)=>(x%p+p)%p;
function fan(a,p,K) {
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
function attach(a,p,left,right,cyclic=false) {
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

function* perms(a){if(a.length===0){yield [];return;}for(let i=0;i<a.length;i++){let b=a.slice();const x=b.splice(i,1)[0];for(let q of perms(b))yield [x,...q]}}
function solve(a,p){let f=(p+1)/2,o=attach(a,p,[f],[]);if(o)return [0,o];
 for(let k=1;k<=2;k++){for(let i=0;i<a.length;i++)for(let j=(k===1?-1:i+1);j<(k===1?0:a.length);j++){let b=a.filter((x,t)=>t!==i&&t!==j),x=a[i],y=p+1-x;let tail=[f,x,y];if(j>=0)tail.push(a[j],p+1-a[j]);for(let t of perms(tail)){for(let q=0;q<=t.length;q++){let o=attach(b,p,t.slice(0,q),t.slice(q));if(o)return [k,o]}}}}return null}

let tries=[0,0,0],boundaryPass=[0,0,0],fanPass=[0,0,0];
function independent(a,p,left,right,k){
 tries[k]++;
 const r=a.length, L=prefix(left,p),T=L.at(-1),R=prefix(right,p);
 let fixed=[...L,...Array.from({length:r},(_,i)=>(T+i+1)%p),...R.slice(1).map(x=>(T+r+x)%p)];
 if(new Set(fixed).size!==fixed.length)return false;
 boundaryPass[k]++;
 let blocked=new Uint8Array(p);
 for(const x of fixed)blocked[mod(x-T,p)]=1;
 // independent array recurrence, current cumulative P count, previous colour.
 let N=new Uint8Array(r+1),P=new Uint8Array(r+1);N[0]=P[0]=1;
 for(let i=0;i<r;i++){
  const n=new Uint8Array(r+1),q=new Uint8Array(r+1),adj=i&&a[i]===a[i-1]+1;
  for(let j=0;j<=i;j++){
   if((P[j]||(!adj&&N[j]))&&!blocked[p+1-a[i]+i-j])n[j]=1;
   if((N[j]||(!adj&&P[j]))&&!blocked[r-1+a[i]-j])q[j+1]=1;
  }
  N=n;P=q;
 }
 const pass=N.some(x=>x)||P.some(x=>x);if(pass)fanPass[k]++;return pass
}
let p=101,a=Array.from({length:48},(_,i)=>i+2),f=51;
if(independent(a,p,[f],[],0))throw Error("unexpected");
for(let k=1;k<=2;k++)for(let i=0;i<a.length;i++)for(let j=(k===1?-1:i+1);j<(k===1?0:a.length);j++){let b=a.filter((x,t)=>t!==i&&t!==j),x=a[i],y=p+1-x;let tail=[f,x,y];if(j>=0)tail.push(a[j],p+1-a[j]);for(let t of perms(tail))for(let q=0;q<=t.length;q++)if(independent(b,p,t.slice(0,q),t.slice(q),k))throw Error("unexpected");}
console.log({p,first:a[0],last:a.at(-1),tries,boundaryPass,fanPass})
