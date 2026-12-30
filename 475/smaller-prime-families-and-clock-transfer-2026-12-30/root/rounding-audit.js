// Independent inverse rounding test; node audit-rounding.js
const P=[3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97];
function proper(w,p){let all=new Set([0]);let s=0;for(let i=0;i<w.length-1;i++){s=(s+w[i])%p;if(all.has(s))return false;all.add(s)}return (s+w[w.length-1])%p===0}
function atom(b,p){for(let m=1;m<(1<<b.length)-1;m++){let s=0;for(let i=0;i<b.length;i++)if(m&(1<<i))s+=b[i];if(s%p===0)return false}return true}
function round(a,q,p){let b=a.map(v=>Math.floor((2*p*v+q)/(2*q)));if(b.some(x=>x<=0||x>=p)||new Set(b).size!==b.length)return null;let e=a.map((x,i)=>p*x-q*b[i]);if(e.reduce((s,x)=>s+x,0)!==0)return null;let order=[],s=0,L=e.map((_,i)=>i),min=0,max=0;while(L.length){let j=L.findIndex(i=>s===0||s*e[i]<=0);if(j<0)throw Error('opposite sign absent');let i=L.splice(j,1)[0];order.push(i);s+=e[i];min=Math.min(min,s);max=Math.max(max,s)}
if(s||min<Math.min(0,...e)||max>Math.max(0,...e)||max-min>=q)throw Error('error interval');
if(!atom(b,p))return {nonatom:true,word:order.map(i=>a[i]),e,b,good:proper(order.map(i=>a[i]),q)};
let w=order.map(i=>a[i]),v=order.map(i=>b[i]);if(!proper(v,p)||!proper(w,q))throw Error('bad atom lift');return {b,e,w,v,min,max}}
let rows=[],failure=null;let seed=20261230;function rnd(N){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%N}
for(let q of P.filter(x=>x>=7&&x<=97)){let A=[];if(q<=19){for(let m=1;m<1<<(q-1);m++){let a=[];for(let i=1;i<q;i++)if(m>>(i-1)&1)a.push(i);if(a.length>=2&&a.length<=14&&a.reduce((s,v)=>s+v,0)%q===0)A.push(a)}}else{for(let k=0;k<200;k++){let n=2+rnd(10),a=[];while(a.length<n-1){let x=1+rnd(q-1);if(!a.includes(x))a.push(x)}let last=(q-a.reduce((s,v)=>s+v,0)%q)%q;if(last&&!a.includes(last))A.push([...a,last])}}
let row={q,N:A.length,rounds:0,atom:0,nonatom:0,badNonatom:0,targetNonatom:0};
for(let a of A)for(let p of P.filter(p=>p<q&&p>a.length)){let r=round(a,q,p);if(!r)continue;row.rounds++;if(r.nonatom){row.nonatom++;if(!r.good){row.badNonatom++;if(!failure)failure={q,p,a,r}}}else{row.atom++;if(!atom(a,q))row.targetNonatom++}}rows.push(row)}
const A=[25,17,11,16,26,22,7],fixture=round(A,31,29);if(!fixture||fixture.nonatom)throw Error('strict fixture failure');console.log(JSON.stringify({rows,fixture,fixtureTargetAtom:atom(A,31),failure},null,2))