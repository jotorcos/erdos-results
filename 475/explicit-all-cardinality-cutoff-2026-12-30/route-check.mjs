let mod=(x,p)=>(x%p+p)%p,seed=148,cnt=0,systems=0,paths=0,edges=0;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/2**32*n)}
function shuf(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function route(L,P){let n=L.length;if(n<2)return [];if(n===2)return [[[L[0],L[1],P.get(L[0])===L[1]]]];
 let ind=new Map(L.map((x,i)=>[x,i])),adj=Array.from({length:2*Math.ceil(n/2)},()=>[]),m=Math.ceil(n/2),col=Array(n).fill(-1);
 for(let i=0;i<n;i++){let j=ind.get(P.get(L[i]));adj[i>>1].push(i);adj[m+(j>>1)].push(i)}
 function propagate(i,c){if(col[i]>=0){if(col[i]!==c)throw Error('color');return}col[i]=c;let j=ind.get(P.get(L[i]));for(let v of [i>>1,m+(j>>1)])for(let h of adj[v])if(h!==i)propagate(h,1-c)}
 if(n%2)propagate(n-1,0);for(let i=0;i<n;i++)if(col[i]<0)propagate(i,0);
 let start=[],last=[],top=new Map,bot=new Map;let output=Array(n);
 for(let i=0;i<n;i++){let j=ind.get(P.get(L[i])),c=col[i];let a=(i>>1)*2+c,b=(j>>1)*2+c;if(a>=n||b>=n)throw Error('odd');(c?bot:top).set(L[a],L[b]);output[b]=j;}
 for(let i=0;i+1<n;i+=2){start.push([L[i],L[i+1],col[i]===1]);last.push([L[i],L[i+1],output[i]===i+1])}
 let A=route(L.filter((x,i)=>!(i%2)),top),B=route(L.filter((x,i)=>i%2),bot);let middle=Array.from({length:Math.max(A.length,B.length)},(_,i)=>(A[i]||[]).concat(B[i]||[]));return [start,...middle,last]}
function signature(R){return JSON.stringify(R.map(l=>l.map(([a,b])=>[a,b])))}
function checkRoute(L,P,R){let x=new Map(L.map(i=>[i,i]));for(let g of R)for(let [a,b,s] of g)if(s){let c=x.get(a);x.set(a,x.get(b));x.set(b,c)}for(let i of L)if(P.get(x.get(i))!==i)throw Error('route');if(R.length>2*Math.ceil(Math.log2(L.length)))throw Error('depth')}
function perm(a,cb,i=0){if(i===a.length){cb(a);return}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];perm(a,cb,i+1);[a[i],a[j]]=[a[j],a[i]]}}
for(let n=1;n<=8;n++){let L=Array.from({length:n},(_,i)=>i),sg=signature(route(L,new Map(L.map(i=>[i,i]))));perm([...L],q=>{let P=new Map(L.map(i=>[i,q[i]])),R=route(L,P);if(signature(R)!==sg)throw Error('network depends on perm');checkRoute(L,P,R);cnt++})}
for(let n=9;n<=129;n++){let L=Array.from({length:n},(_,i)=>i);for(let a=0;a<15;a++){let q=shuf(L),P=new Map(L.map(i=>[i,q[i]]));checkRoute(L,P,route(L,P));cnt++}}
let base=[[0,1,-1,5],[3,2,4,7],[0,-1,1,7],[3,4,2,5]];
function cols(P,p){return P.slice(1).map((x,i)=>mod(x-P[i],p))}
function system(n,p){let L=Array.from({length:n},(_,i)=>i),R=route(L,new Map(L.map(i=>[i,i]))),U=new Set,C=new Set,st=Array.from({length:n},(_,i)=>i),en=Array.from({length:n},(_,i)=>n+i);st.concat(en).forEach(x=>U.add(x));let all=[];
 function fresh(){for(let it=0;it<200000;it++){let a=rnd(p),b=1+rnd(p-1),G=base.map(s=>s.map(x=>mod(a+b*x,p))),V=G[0].concat(G[1]),K=cols(G[0],p).concat(cols(G[1],p));if(V.some(x=>U.has(x))||K.some(x=>C.has(x)))continue;V.forEach(x=>U.add(x));K.forEach(x=>C.add(x));return G}throw Error('no comp')}
 function wire(x,y){for(let u=0;u<p;u++){if(U.has(u))continue;let a=mod(u-x,p),b=mod(y-u,p);if(!a||!b||a===b||C.has(a)||C.has(b))continue;U.add(u);C.add(a);C.add(b);return [x,u,y]}throw Error('no wire')}
 let prev=st;for(let layer of R){let gates=[],inV=[],outV=[],seen=new Set;for(let [a,b] of layer){let G=fresh();gates.push([a,b,G]);inV[a]=G[0][0];inV[b]=G[1][0];outV[a]=G[0][3];outV[b]=G[1][3];seen.add(a);seen.add(b)}
 for(let i=0;i<n;i++)if(!seen.has(i)){let G=fresh();gates.push([i,i,G]);inV[i]=G[0][0];outV[i]=G[0][3]}
 let wires=L.map(i=>wire(prev[i],inV[i]));all.push({gates,wires});prev=outV;}
 let last=L.map(i=>wire(prev[i],en[i]));if(U.size+C.size>(17*R.length+5)*n)throw Error('budget');let reference=null;
 for(let z=0;z<80;z++){let q=shuf(L),P=new Map(L.map(i=>[i,q[i]])),rr=route(L,P),V=[],K=[],PP=st.map(x=>[x]),cur=L.slice();for(let i=0;i<R.length;i++){let {gates,wires}=all[i],sw=new Map(rr[i].map(([a,b,s])=>[a,s]));for(let j=0;j<n;j++)PP[cur[j]].push(...wires[j].slice(1));for(let [a,b,G] of gates){if(a===b){PP[cur[a]].push(...G[0].slice(1));continue}if(sw.get(a)){PP[cur[a]].push(...G[2].slice(1));PP[cur[b]].push(...G[3].slice(1));[cur[a],cur[b]]=[cur[b],cur[a]]}else{PP[cur[a]].push(...G[0].slice(1));PP[cur[b]].push(...G[1].slice(1))}}}for(let j=0;j<n;j++)PP[cur[j]].push(...last[j].slice(1));for(let j=0;j<n;j++){let path=PP[j];if(path.length!==5*R.length+3||path.at(-1)!==en[q[j]])throw Error('length/end');V.push(...path);K.push(...cols(path,p));paths++;edges+=path.length-1}if(new Set(V).size!==V.length||new Set(K).size!==K.length||K.includes(0))throw Error('repeat');let hash=V.sort((a,b)=>a-b).join()+':'+K.sort((a,b)=>a-b).join();if(reference!==null&&hash!==reference)throw Error('resource');reference=hash;systems++;}}
for(let n=2;n<=13;n++)for(let j=0;j<3;j++)system(n,5003);
console.log(JSON.stringify({cnt,systems,paths,edges,seed}));