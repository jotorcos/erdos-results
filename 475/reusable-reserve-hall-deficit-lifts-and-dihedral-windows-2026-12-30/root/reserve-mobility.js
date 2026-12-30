
let seed=312939;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}function pick(n,k){let s=new Set();while(s.size<k)s.add(rnd(n));return [...s]}
function solve(D,R,assignment,edges,mode){let N=D.length,active=N-R,n=0,chain=0,directFail=0;let a=assignment.slice();
const allowed=(i,x)=>D[i].includes(x),bad=(i,j,x,y)=>i<j?edges[i][j].has(x*N+y):edges[j][i].has(y*N+x);
const check=()=>{if(new Set(a).size!==N||a.some((x,i)=>!allowed(i,x)))throw Error('matching');let b=[];for(let i=0;i<active;i++)for(let j=i+1;j<active;j++)if(bad(i,j,a[i],a[j]))b.push([i,j]);return b}
while(true){let violations=check();if(!violations.length)return {a,n,chain,directFail};let good=false;outer:for(let [x,y] of violations)for(let i of [x,y]){
let old=a[i],queue=[old],pred=new Map(),res=new Map(a.slice(active).map((v,k)=>[v,active+k]));let target=null;
for(let h=0;h<queue.length;h++){let z=queue[h];for(let [v,j] of res){if(pred.has(v)||!allowed(j,z))continue;pred.set(v,z);queue.push(v);if(allowed(i,v)&&Array.from({length:active},(_,k)=>k).every(k=>k===i||!bad(i,k,v,a[k]))){target=v;break;}}if(target!==null)break;if(mode==='direct')break}
if(target===null)continue;let v=target,depth=0;while(v!==old){let z=pred.get(v),j=res.get(v);a[j]=z;v=z;depth++}a[i]=target;n++;if(depth>1)chain++;let after=check();if(after.length>=violations.length)throw Error('not monotone');good=true;break outer
}if(!good)return null;if(n>active*(active-1)/2)throw Error('too many')}
}
function gen(){let tested=0,staticEligible=0,staticSuccess=0,chainSuccess=0,directSuccess=0,strict=0,chainMoves=0,labels=0,example=null;
for(let it=0;it<30000;it++){let N=5+rnd(7),R=1+rnd(Math.min(4,N-2)),a=N-R,as=pick(N,N),D=Array.from({length:N},(_,i)=>[as[i],...pick(N,rnd(N)+1).filter(x=>x!==as[i])]);let edges=Array.from({length:a},()=>Array.from({length:a},()=>new Set()));for(let i=0;i<a;i++)for(let j=i+1;j<a;j++)if(rnd(4)===0){for(let x of D[i])for(let y of D[j])if(x!==y&&rnd(13)===0)edges[i][j].add(x*N+y)}
const B=Array(a).fill(0);for(let i=0;i<a;i++)for(let j=0;j<a;j++)if(i!==j){let mx=0;for(let y of D[j]){let c=0;for(let x of D[i])if(x!==y&&(i<j?edges[i][j].has(x*N+y):edges[j][i].has(y*N+x)))c++;mx=Math.max(mx,c)}B[i]+=mx}
let repair=D.slice(0,a).map((d,i)=>N-d.length+B[i]<=Math.min(...d.map(x=>D.slice(a).filter(r=>r.includes(x)).length)));let ok=true;for(let i=0;i<a;i++)for(let j=i+1;j<a;j++)if(edges[i][j].size&&!repair[i]&&!repair[j])ok=false;
let c=solve(D,R,as,edges,'chain'),d=solve(D,R,as,edges,'direct');if(ok){staticEligible++;if(!c||!d)throw Error('static failure');staticSuccess++}if(c){chainSuccess++;chainMoves+=c.chain;labels+=N}if(d)directSuccess++;if(c&&!d){strict++;if(!example)example={N,R,D,as,edges:edges.map(row=>row.map(s=>[...s])),answer:c}}tested++;
}return {tested,staticEligible,staticSuccess,chainSuccess,directSuccess,strict,chainMoves,labels,example}}
const result=gen();console.log(JSON.stringify(result));