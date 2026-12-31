// Multi-atom extension with fixed templates and weighted reverse peeling.
const mod=(x,q)=>(x%q+q)%q;let seed=20261231;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function labels(U,q){return U.map((x,i)=>mod(U[(i+1)%U.length]-x,q))}
function opts(X,U,q){let m=U.length,B=labels(U,q),H=new Set(U),best=null,first=null;
 for(let r=0;r<X.length;r++){let Y=X.slice(r).concat(X.slice(0,r)),P=[0];for(let x of Y)P.push(mod(P[P.length-1]+x,q));
 for(let j=1;j<Y.length;j++){let L=P.slice(1,j+1),R=P.slice(j,Y.length);
 let D=0;for(let p of L.concat(R))for(let u of U)if(H.has(mod(u+p,q)))D++;
 let dif=new Set;for(let l of L)for(let r of R)dif.add(mod(l-r,q));D+=B.filter(b=>dif.has(b)).length;
 let candidates=[];for(let e=0;e<m;e++){let s=U[e],t=U[(e+1)%m],holes=L.map(h=>mod(s+h,q)).concat(R.map(h=>mod(t+h,q)));if(holes.some(w=>H.has(w))||new Set(holes).size!==holes.length)continue;
 candidates.push({e,holes})}if(candidates.length<m-D)throw Error('bound');
 let x={D,options:candidates,Y,j};if(!first)first=x;if(!best||x.D<best.D||(x.D===best.D&&x.options.length>best.options.length))best=x;
 }}return {best,first}}
function conflict(a,b){return a.e===b.e||a.holes.some(x=>b.holes.includes(x))}
function peel(cap,c){let active=[...Array(cap.length)].map((_,i)=>i),out=[];while(active.length){let i=active.find(i=>cap[i]>active.reduce((a,j)=>a+(i===j?0:c[i][j]),0));if(i===undefined)return null;out.push(i);active=active.filter(j=>i!==j)}return out.reverse()}
function bruteOrder(cap,c){let ids=[...Array(cap.length)].map((_,i)=>i);function dfs(chosen){if(chosen.length===ids.length)return true;for(let i of ids)if(!chosen.includes(i)&&cap[i]>chosen.reduce((a,j)=>a+c[i][j],0)&&dfs(chosen.concat(i)))return true;return false}return dfs([])}
function choose(order,opts){if(!order)return null;let out=[];for(let i of order){let x=opts[i].find(a=>out.every(b=>!conflict(a,b)));if(!x)throw Error('peel');out.push(x)}return out}
let fullOracle=0,fullYes=0,fullBeyond=0,nodes=0;function full(O){let count=0;let M=O.slice().sort((a,b)=>a.length-b.length);function walk(i,old){if(++count>200000)return null;if(i===M.length)return true;for(let a of M[i]){let good=true;for(let b of old){if(a.e===b.e)good=false;for(let x of a.holes)for(let y of b.holes)if(x===y)good=false}if(good){let r=walk(i+1,old.concat(a));if(r!==false)return r}}return false}let ok=walk(0,[]);nodes+=count;return ok}let tests=0,template=0,lower=0,exact=0,strictExact=0,strictFirst=0,firstPass=0,failed=0,fixture=null,oracle=0,optsCount=0,byQ={};
for(let q of [31,43,61,83,127,193,251])for(let t=0;t<1400;t++){
 let m=4+rnd(Math.min(25,q-5)),U=shuffle([...Array(q)].map((_,i)=>i)).slice(0,m),B=labels(U,q);if(new Set(B).size!==m)continue;
 let S=new Set(B),X=[],k=2+rnd(4);
 for(let a=0;a<k;a++){let n=2+rnd(2),atom=null;for(let h=0;h<200;h++){let w=shuffle([...Array(q-1)].map((_,i)=>i+1)).slice(0,n-1),z=mod(-w.reduce((a,b)=>a+b,0),q);if(z&&!S.has(z)&&w.every(x=>!S.has(x)&&x!==z)){atom=w.concat(z);break}}if(!atom)break;X.push(atom);atom.forEach(x=>S.add(x))}
 if(X.length<2||S.size>q-1)continue;let T=X.map(x=>opts(x,U,q)),O=T.map(t=>t.best.options),C=X.map((x,i)=>X.map((y,j)=>i===j?0:1+x.length*y.length)),cap=T.map(t=>m-t.best.D),cap1=T.map(t=>m-t.first.D);
 let ell=peel(cap,C),f=peel(cap1,C),count=O.map(x=>x.length),ex=O.map((x,i)=>O.map((y,j)=>i===j?0:Math.max(0,...y.map(b=>x.filter(a=>conflict(a,b)).length))));
 let ee=peel(count,ex),control=bruteOrder(count,ex);if(!!ee!==control)throw Error('order');oracle++;let fo=full(O);if(fo!==null){fullOracle++;if(fo)fullYes++;if(fo&&!ee)fullBeyond++;if(!fo&&ee)throw Error('false cert');}tests++;template+=T.length;optsCount+=count.reduce((a,b)=>a+b,0);if(ell)lower++;if(f)firstPass++;if(ell&&!f)strictFirst++;if(ee){exact++;if(!ell)strictExact++;let P=choose(ee,O),map=new Map(P.map(x=>[x.e,x.holes]));let W=U.flatMap((u,i)=>[u,...(map.get(i)||[])]),lab=labels(W,q);if(new Set(W).size!==W.length||new Set(lab).size!==S.size||lab.some(x=>!S.has(x)))throw Error('literal');
 if(!ell&&!fixture)fixture={q,U,X,cap,count,C,ex,ee,W};
 }else failed++;let row=byQ[q]??=[0,0,0];row[0]++;if(ell)row[1]++;if(ee)row[2]++;
}
console.log(JSON.stringify({tests,template,lower,exact,strictExact,firstPass,strictFirst,failed,oracle,optsCount,fullOracle,fullYes,fullBeyond,nodes,byQ,fixture}));
