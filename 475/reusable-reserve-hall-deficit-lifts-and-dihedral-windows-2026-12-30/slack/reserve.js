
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
let eligible=0,labels=0,swaps=0,nonzero=0,strict=0,stars=0,starSwaps=0,example=null;
for(let z=0;z<30000;z++){let n=3+rnd(10),q=n+1+rnd(25),U=sample(q,n),t=1+rnd(n-1),R=Array.from({length:t},(_,i)=>i),P=Array.from({length:n},()=>sample(q,1+rnd(3))),C=Array.from({length:n},(_,i)=>i<t?-i-1:rnd(4)),A=Array.from({length:n},(_,i)=>sample(n,i<t?n:n-rnd(Math.min(t+1,n))));let a=repair(q,U,P,C,A,R);if(!a)continue;eligible++;labels+=n;swaps+=a.swaps;if(a.initial)nonzero++;if(a.B.some((b,i)=>n-A[i].length+b>t&&a.graph[i].length))strict++}
for(let z=0;z<1000;z++){let n=4+rnd(23),q=10*n*n,U=Array.from({length:n},(_,i)=>i===n-1?q-1:i),R=[0],P=[[0],[]],C=Array(n).fill(0),A=Array.from({length:n},()=>Array.from({length:n},(_,i)=>i));C[0]=-1;let b=0;for(let i=2;i<n;i++){b+=3*n+i;P[1].push(b);P.push([b+1])}if(z%2)U[n-1]=n-1;let a=repair(q,U,P,C,A,R);if(!a||a.B[1]!==n-2)throw Error('star');stars++;starSwaps+=a.swaps;if(!example&&a.swaps&&z%2===0)example={q,U,P,C,A,R,result:a}}
console.log(JSON.stringify({eligible,labels,swaps,nonzero,strict,stars,starSwaps,example}));
