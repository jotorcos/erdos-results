// independent six-to-three flow consolidation oracle.
const p=10007, mod=x=>(x%p+p)%p, orb=x=>Math.min(mod(x),mod(-x));
let rng=148149;function rand(k){rng=(Math.imul(rng,1664525)+1013904223)|0;return(rng>>>0)%k}
const perms=[[6,3,5,4,7,2,1,0],[0,4,3,6,2,1,7,5],[3,7,4,2,1,0,5,6]], cut=new Set(["0:3","1:6","2:5"]), E=[],term=[];
for(let c=0;c<3;c++)for(let u=0;u<8;u++){const v=8+perms[c][u];if(cut.has(c+":"+u)){term.push([u,v]);continue}E.push([u,v,c])}
let cnt=Array(22).fill(0);
for(let z=1;z<65535;z++){let k=E.reduce((s,[u,v])=>s+(((z>>u)^(z>>v))&1),0);cnt[k]++}
if(cnt[0]||cnt[1]||cnt[2]!==12)throw Error("cut certificate");
const adj=Array.from({length:16},()=>[]);E.forEach(([u,v],i)=>{adj[u].push(i);adj[v].push(i)});
let order=[0],par=Array(16).fill(-1),te=new Set;
for(let k=0;k<order.length;k++){let u=order[k];for(let e of adj[u]){let [a,b]=E[e],v=a===u?b:a;if(v!==0&&par[v]===-1){par[v]=e;te.add(e);order.push(v)}}}
if(order.length!==16||te.size!==15)throw Error("tree");
let tries=0, merges=0, checks=0, usedEdges=0, negative=0;
function merge(input,used){
 const demand=Array(16).fill(0),ext=Array.from({length:16},()=>Array(3).fill(null));
 for(let c=0;c<3;c++)for(let j=0;j<2;j++){let v=term[c][j],a=input[j][c];ext[v][c]=a;demand[v]=mod(-a);demand[0]=mod(demand[0]+a)}
 for(let j=0;j<50000;j++){tries++;let x=Array(21),b=[...demand];
  E.forEach(([u,v],i)=>{if(!te.has(i)){let a=rand(p);x[i]=a;b[u]=mod(b[u]-a);b[v]=mod(b[v]+a)}});
  for(let k=15;k>0;k--){const u=order[k],e=par[u],[a,v]=E[e];if(u===a){x[e]=b[u];b[v]=mod(b[v]+x[e])}else{x[e]=mod(-b[u]);b[a]=mod(b[a]-x[e])}}
  if(b[0])throw Error("divergence");
  let O=x.map(orb);
  if(new Set(O).size!==21||O.some(z=>used.has(z)))continue;
  const nodes=ext.map(a=>[...a]);E.forEach(([u,v,c],i)=>{nodes[u][c]=x[i];nodes[v][c]=mod(-x[i])});
  if(nodes.some((a,i)=>a.includes(null)||mod(a.reduce((s,v)=>s+v,0))!==(i===0?demand[0]:0)))throw Error("node law");
  O.forEach(z=>used.add(z));merges++;return {nodes,x};
 }throw Error("packing");
}
for(let t=2;t<=10;t++)for(let round=0;round<60;round++){
 let S=[[],[],[]],total=0;
 for(let c=0;c<3;c++)for(let j=0;j<t;j++){
  let a;do{a=1+rand(p-1)}while(S[c].includes(a));S[c].push(a);total=mod(total+a)
 }
 // Adjust last C to force zero total, discard rare duplicate/zero.
 S[2][t-1]=mod(S[2][t-1]-total);
 if(!S[2][t-1]||new Set(S[2]).size!==t){negative++;continue}
 let used=new Set([0,...S.flat().map(orb)]), expected=S.map(a=>new Set(a)), M=[], carry=S.map(a=>a[0]);
 for(let j=1;j<t;j++){let res=merge([carry,S.map(a=>a[j])],used);carry=res.nodes[0];M.push(...res.nodes.slice(1));E.forEach((v,i)=>{expected[v[2]].add(res.x[i]);expected[v[2]].add(mod(-res.x[i]))});}
 M.push(carry);
 let got=[new Set,new Set,new Set];for(const e of M){if(mod(e.reduce((s,v)=>s+v,0)))throw Error("not zero");e.forEach((x,i)=>{if(got[i].has(x))throw Error("duplicate");got[i].add(x)})}
 for(let i=0;i<3;i++){if(got[i].size!==t+14*(t-1)||got[i].size!==expected[i].size||[...expected[i]].some(z=>!got[i].has(z)))throw Error("cover")}
 checks++;usedEdges+=M.length;
}
console.log({cuts:65534,twoCuts:cnt[2],tries,merges,checks,usedEdges,rejectedInputs:negative});