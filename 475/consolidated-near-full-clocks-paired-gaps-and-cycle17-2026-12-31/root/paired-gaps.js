"use strict";
let sd=315203;function r(n){sd=(Math.imul(sd,1664525)+1013904223)>>>0;return (sd>>>8)%n}const mod=(a,p)=>(a%p+p)%p;
function good(W,p){let s=0,S=new Set([0]);for(let i=0;i<W.length;i++){s=mod(s+W[i],p);if(S.has(s)&&!(i===W.length-1&&s===0))return false;S.add(s)}return !s&&new Set(W).size===W.length&&W.every(x=>x);}
let stats={sets:0,eligible:0,residualOrders:0,certs:0,strictInverse:0,allIncompatCert:0,allIncompatMulti:0,strictMultiExample:null,multiPairs:0,multiNegativeRuns:0,examples:[],strictExample:null,orderNodes:0,maxPairs:0};
function analyze(A,p,limit=20){
 let n=A.length,fs=(1<<n)-1,inv=A.map(a=>A.indexOf(mod(-a,p))),P=inv.reduce((m,j,i)=>j>=0?m|1<<i:m,0),U=fs^P,ps=[];if(!U||!P||n>18)return;for(let i=0;i<n;i++)if(inv[i]>i)ps.push([i,inv[i]]);if(!ps.length)return;
 let sm=new Uint32Array(fs+1),atoms=[];for(let m=1;m<=fs;m++){let b=m&-m;sm[m]=(sm[m-b]+A[31-Math.clz32(b)])%p;if(!sm[m]&&!atoms.some(a=>(a&m)===a))atoms.push(m)}
 if(sm[fs])return;stats.sets++;let G=Array(n).fill(fs);
 for(let i=0;i<atoms.length;i++)for(let j=0;j<i;j++){let v=atoms[i]&atoms[j];if(v&&!(v&(v-1)))G[31-Math.clz32(v)]&=atoms[i]|atoms[j]}
 const edge=(x,y)=>(G[x]>>y&1)&&(G[y]>>x&1);
 const us=A.map((a,i)=>i).filter(i=>U>>i&1);
 let J=A.map((a,x)=>us.filter(i=>edge(x,i)));
 if(ps.some(pair=>pair.every(x=>J[x].length<2)))return;stats.eligible++;
 const target=us.map(i=>A[i]),m=us.length;let tried=0,nodes=0,cap=false,found=false;
 function test(Q){
  stats.residualOrders++;tried++;
  let elig=ps.map(pair=>pair.flatMap(x=>Q.map((u,j)=>J[x].includes(u)&&J[x].includes(Q[(j+1)%m])?{x,j}:null).filter(Boolean)));
  if(elig.some(s=>!s.length))return false;
  for(let spare=0;spare<m;spare++){
   let c=elig.map(s=>s.find(v=>v.j!==spare));if(c.some(x=>!x))continue;
   let B=Q.map(()=>[]);for(let {x,j} of c)B[j].push(A[inv[x]]);B[spare].push(...c.map(v=>A[v.x]));
   let W=Q.flatMap((u,j)=>[A[u],...B[j]]);
   if(!good(W,p))throw Error(JSON.stringify({A,p,Q,c,W}));
   stats.certs++;stats.maxPairs=Math.max(stats.maxPairs,ps.length);
   if(ps.length>=2)stats.multiPairs++;
   if(B.some((b,i)=>i!==spare&&b.length>=2))stats.multiNegativeRuns++;
   let ic=ps.filter(([x,y])=>!edge(x,y)).length;
   if(ic)stats.strictInverse++;if(ic===ps.length){stats.allIncompatCert++;if(ps.length>=2){stats.allIncompatMulti++;if(!stats.strictMultiExample)stats.strictMultiExample={p,A,order:Q.map(i=>A[i]),orientation:c.map(({x,j})=>[A[x],j]),spare,W}}if(!stats.strictExample)stats.strictExample={p,A,order:Q.map(i=>A[i]),orientation:c.map(({x,j})=>[A[x],j]),spare,W};}
   if(stats.examples.length<3 || (!stats.examples.some(v=>v.pairs>=2)&&ps.length>=2))stats.examples.push({p,A,pairs:ps.length,incompatible:ic,order:Q.map(i=>A[i]),orientation:c.map(({x,j})=>[A[x],j]),spare,W});
   return true;
  }return false;
 }
 let ord=[us[0]],vset=new Set([0,A[us[0]]]),left=new Set(us.slice(1));
 function dfs(v){if(++nodes>1500||tried>=limit){cap=true;return false;}if(!left.size){if(v!==0)throw Error('total');return test(ord.slice())}
  let l=[...left];for(let i=l.length-1;i;i--){let j=r(i+1);[l[i],l[j]]=[l[j],l[i]]}
  for(let i of l){let w=mod(v+A[i],p);if(left.size===1?w!==0:vset.has(w))continue;left.delete(i);ord.push(i);if(w)vset.add(w);if(dfs(w))return true;if(w)vset.delete(w);ord.pop();left.add(i);if(cap)break;}return false;
 }
 found=dfs(A[us[0]]);stats.orderNodes+=nodes;
}
for(let p of [7,11,13,17])for(let s=1;s<(1<<(p-1));s++){
 if(p===17&&s%2)continue;let A=[];for(let i=1;i<p;i++)if(s>>(i-1)&1)A.push(i);if(A.length<=16&&A.reduce((x,y)=>x+y,0)%p===0)analyze(A,p);
}
for(let p of [19,23,31,43,61,101,251,1009])for(let t=0;t<5000;t++){
 let nP=1+r(4),b=1+r(3),A=new Set();while(A.size<2*nP){let x=1+r(p-1);A.add(x);A.add(p-x)}
 for(let i=0;i<b;i++){let x=1+r(p-1),y=1+r(p-1),z=(p-(x+y)%p)%p;if(new Set([x,y,z]).size!==3||!z||[x,y,z].some(v=>A.has(v)||A.has(p-v)))break;A.add(x);A.add(y);A.add(z);}
 if(A.size<=16)analyze([...A],p);
}
// Exact rational lift of F19 strict fixture, two separated copies in a large prime.
{
 const p=1000000007,B=[11,-11,209,-211,2,-220,20,200],A=B.concat(B.map(x=>1000*x)).map(x=>mod(x,p)),U=[209,209000,2,20,-211,-220,200,2000,20000,-211000,-220000,200000].map(x=>mod(x,p)),W=[209,-11,-11000,209000,2,11,20,-211,-220,200,2000,11000,20000,-211000,-220000,200000].map(x=>mod(x,p));
 if(!good(U,p)||!good(W,p)||new Set(W).size!==A.length||W.some(x=>!A.includes(x)))throw Error("planted fixture");stats.planted={p,A,U,W};
}
console.log(JSON.stringify(stats))
