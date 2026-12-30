
function repair(q,U,P,C,A,R){let n=U.length,rs=new Set(R),adj=Array.from({length:n},()=>[]),B=Array(n).fill(0);
function coll(i,j,x,y){return C[i]===C[j]&&P[i].some(b=>P[j].some(c=>(U[x]+b-U[y]-c)%q===0))}
for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){let d=0;for(let y of A[j])d=Math.max(d,A[i].filter(x=>x!==y&&coll(i,j,x,y)).length);if(d){adj[i].push(j);B[i]+=d}}
if(R.some(i=>adj[i].length||A[i].length!==n))return null;
let good=A.map((a,i)=>!rs.has(i)&&n-a.length+B[i]<=R.length);if(adj.some((v,i)=>v.some(j=>!good[i]&&!good[j])))return null;
// Initial unary matching
let rt=Array(n).fill(-1);function aug(i,S){for(let x of A[i])if(!S.has(x)){S.add(x);if(rt[x]<0||aug(rt[x],S)){rt[x]=i;return true}}return false}
for(let i=0;i<n;i++)if(!aug(i,new Set()))return null;let v=Array(n);rt.forEach((i,x)=>v[i]=x);let bad=()=>{let e=[];for(let i=0;i<n;i++)for(let j of adj[i])if(j>i&&coll(i,j,v[i],v[j]))e.push([i,j]);return e};
let e=bad(),initial=e.length,swaps=0;while(e.length){let [i,j]=e[0];if(!good[i])i=j;let z=R.find(r=>A[i].includes(v[r])&&adj[i].every(k=>!coll(i,k,v[r],v[k])));if(z===undefined)throw Error('no reserve');[v[i],v[z]]=[v[z],v[i]];let b=bad();if(b.length>=e.length)throw Error('potential did not fall');e=b;swaps++}
if(new Set(v).size!==n||v.some((x,i)=>!A[i].includes(x)||v.some((y,j)=>j!==i&&coll(i,j,x,y))))throw Error('direct check');return {v,initial,swaps,B,graph:adj}}
let seed=8811;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}function sample(n,k){let s=new Set();while(s.size<k)s.add(rnd(n));return [...s]}

let cases=0,labels=0,steps=0;for(let z=0;z<5000;z++){let n=3+rnd(9),q=n+1+rnd(20),U=sample(q,n),t=1+rnd(n-1),R=Array.from({length:t},(_,i)=>i),P=Array.from({length:n},()=>sample(q,1+rnd(3))),C=Array.from({length:n},(_,i)=>i<t?-i-1:rnd(4)),A=Array.from({length:n},(_,i)=>sample(n,i<t?n:n-rnd(Math.min(t+1,n))));let a=repair(q,U,P,C,A,R);if(!a)continue;let allSlots=new Set(),seen=new Set();for(let i=0;i<n;i++){let x=a.v[i];if(allSlots.has(x)||A[i].indexOf(x)===-1)throw Error('slot');allSlots.add(x);for(let p of P[i]){let key=C[i]+":"+((U[x]+p)%q);if(seen.has(key))throw Error('literal translated collision');seen.add(key)}}cases++;labels+=n;steps+=a.swaps}
console.log(JSON.stringify({cases,labels,steps}));