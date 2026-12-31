"use strict";
let sd=931203;function r(n){sd=(Math.imul(sd,1664525)+1013904223)>>>0;return (sd>>>8)%n}const mod=(a,p)=>(a%p+p)%p;
function good(W,p){let s=0,S=new Set([0]);for(let i=0;i<W.length;i++){s=mod(s+W[i],p);if(S.has(s)&&!(i===W.length-1&&s===0))return false;S.add(s)}return !s&&new Set(W).size===W.length&&W.every(x=>x);}
let stat={sets:0,eligible:0,orders:0,improper:0,uniqueSpare:0,repeatedSpare:0,repeatedSpareCert:0,strictRepeated:0,strictRepeatedExample:null,certs:0,improperCerts:0,allIncompatCert:0,states:0,bruteChecks:0,maxD:0,examples:[],strict:null,negative:null};
function analyze(A,p){
 let n=A.length,fs=(1<<n)-1,inv=A.map(a=>A.indexOf(mod(-a,p))),P=inv.reduce((m,j,i)=>j>=0?m|1<<i:m,0),U=fs^P,ps=[];if(!U||!P||n>18)return;for(let i=0;i<n;i++)if(inv[i]>i)ps.push([i,inv[i]]);if(!ps.length)return;
 let sm=new Uint32Array(fs+1),atoms=[];for(let m=1;m<=fs;m++){let b=m&-m;sm[m]=(sm[m-b]+A[31-Math.clz32(b)])%p;if(!sm[m]&&!atoms.some(a=>(a&m)===a))atoms.push(m)}
 if(sm[fs])return;stat.sets++;let G=Array(n).fill(fs);
 for(let i=0;i<atoms.length;i++)for(let j=0;j<i;j++){let v=atoms[i]&atoms[j];if(v&&!(v&(v-1)))G[31-Math.clz32(v)]&=atoms[i]|atoms[j]}
 const edge=(x,y)=>(G[x]>>y&1)&&(G[y]>>x&1);
 const us=A.map((a,i)=>i).filter(i=>U>>i&1),m=us.length;let J=A.map((a,x)=>us.filter(i=>edge(x,i)));
 if(ps.some(pair=>pair.every(x=>J[x].length<2)))return;stat.eligible++;
 for(let trial=0;trial<20;trial++){
  let Q=us.slice();for(let i=Q.length-1;i;i--){let j=r(i+1);[Q[i],Q[j]]=[Q[j],Q[i]]}
  let v=0,V=Q.map(x=>v=mod(v+A[x],p));if(v)throw Error('total');let d=m-new Set(V).size;if(!d)continue;stat.improper++;stat.maxD=Math.max(stat.maxD,d);stat.orders++;
  let opts=ps.map(pair=>pair.flatMap(x=>Q.map((u,j)=>J[x].includes(u)&&J[x].includes(Q[(j+1)%m])?{x,j}:null).filter(Boolean)));
  if(opts.some(s=>!s.length))continue;
  let foundUnique=false,foundRepeat=false,repeatExample=null;for(let spare=0;spare<m;spare++){
   let repeat=V.filter(v=>v===V[spare]).length!==1;if(repeat)stat.repeatedSpare++;else stat.uniqueSpare++;
   let intervals=[],seen=new Map();
   for(let j=0;j<=m;j++){let i=(spare+j)%m,t=V[i];if(seen.has(t)&&!(seen.get(t)===0&&j===m))intervals.push([seen.get(t),j]);seen.set(t,j)}
   if(intervals.length!==d+Number(repeat))throw Error('count');
   let goal=(1<<intervals.length)-1,mask=(g)=>{let j=(g-spare+m)%m,k=0;for(let a=0;a<intervals.length;a++)if(intervals[a][0]<j&&j<intervals[a][1])k|=1<<a;return k}
   let opt=opts.map(s=>s.filter(v=>v.j!==spare).map(v=>({...v,mask:mask(v.j)})));
   if(opt.some(s=>!s.length))continue;
   let states=new Map([[0,[]]]);
   for(let c of opt){let next=new Map;for(let [k,path] of states)for(let o of c){let z=k|o.mask;if(!next.has(z))next.set(z,[...path,o]);}states=next;stat.states+=states.size}
   let path=states.get(goal);
   if(stat.bruteChecks<600){let brute=(i,k)=>i===opt.length?k===goal:opt[i].some(o=>brute(i+1,k|o.mask));if(Boolean(path)!==brute(0,0))throw Error('DP');stat.bruteChecks++}
   if(!path)continue;
   let B=Q.map(()=>[]);for(let {x,j} of path)B[j].push(A[inv[x]]);B[spare].push(...path.slice().sort((a,b)=>(a.j-spare+m)%m-(b.j-spare+m)%m).map(v=>A[v.x]));
   let W=Q.flatMap((u,j)=>[A[u],...B[j]]);
   if(!good(W,p))throw Error(JSON.stringify({A,p,Q,path,W,intervals}));
   stat.certs++;stat.improperCerts++;if(repeat){stat.repeatedSpareCert++;foundRepeat=true;repeatExample={p,A,order:Q.map(i=>A[i]),V,orientation:path.map(({x,j})=>[A[x],j]),spare,intervals,W};}else foundUnique=true;
   let ic=ps.filter(([x,y])=>!edge(x,y)).length;if(ic===ps.length){stat.allIncompatCert++;if(!stat.strict)stat.strict={p,A,order:Q.map(i=>A[i]),V,orientation:path.map(({x,j})=>[A[x],j]),spare,intervals,W}}
   if(stat.examples.length<3)stat.examples.push({p,A,order:Q.map(i=>A[i]),V,pairs:ps.length,incompatible:ic,orientation:path.map(({x,j})=>[A[x],j]),spare,intervals,W});
  }
  if(foundRepeat&&!foundUnique){stat.strictRepeated++;if(!stat.strictRepeatedExample)stat.strictRepeatedExample=repeatExample;}
 }
}
for(let p of [7,11,13,17])for(let s=1;s<(1<<(p-1));s++){
 if(p===17&&s%2)continue;let A=[];for(let i=1;i<p;i++)if(s>>(i-1)&1)A.push(i);if(A.length<=16&&A.reduce((x,y)=>x+y,0)%p===0)analyze(A,p);
}
for(let p of [19,23,31,43,61,101,251,1009])for(let t=0;t<2000;t++){
 let nP=1+r(4),b=1+r(3),A=new Set();while(A.size<2*nP){let x=1+r(p-1);A.add(x);A.add(p-x)}
 for(let i=0;i<b;i++){let x=1+r(p-1),y=1+r(p-1),z=(p-(x+y)%p)%p;if(new Set([x,y,z]).size!==3||!z||[x,y,z].some(v=>A.has(v)||A.has(p-v)))break;A.add(x);A.add(y);A.add(z);}
 if(A.size<=16)analyze([...A],p);
}
{
 const p=1000000007,B=[11,-11,209,-211,2,-220,20,200],A=B.concat(B.map(x=>1000*x)).map(x=>mod(x,p));
 const U=[209,2,20,-211,-220,200,209000,2000,20000,-211000,-220000,200000].map(x=>mod(x,p));
 const W=[209,-11,-11000,2,11,20,-211,-220,200,209000,2000,11000,20000,-211000,-220000,200000].map(x=>mod(x,p));
 if(good(U,p)||!good(W,p))throw Error('planted defective');stat.planted={p,A,U,W};
}
console.log(JSON.stringify(stat))
