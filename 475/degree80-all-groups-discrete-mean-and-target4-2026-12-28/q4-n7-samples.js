// Phase127 bounded actual n7 q4 search over Z x finite cyclic groups.
let sets=0,zsf=0,probes=0,maxNodes=0,blocked=[],seed=1270004;
function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function check(R,m){sets++;const n=R.length,F=(1<<n)-1,pc=x=>31-Math.clz32(x&-x);
let a=new Int32Array(F+1),b=new Int32Array(F+1),color=new Int16Array(F+1),map=new Map();for(let x=1;x<=F;x++){let i=pc(x),y=x&(x-1);a[x]=a[y]+R[i][0];b[x]=(b[y]+R[i][1])%m;if(a[x]===0&&b[x]===0)return;let s=a[x]*m+b[x];if(x!==F){if(!map.has(s))map.set(s,map.size);color[x]=map.get(s)}}
zsf++;let full=a[F]*m+b[F];if(map.has(full))throw Error('ZSF total collision');const bad=new Uint8Array(map.size),seen=new Set(),Rch=new Uint8Array(F+1),pred=new Uint8Array(F+1);let nodes=0;
function path(){Rch.fill(0);Rch[0]=1;for(let x=1;x<=F;x++){if(x!==F&&bad[color[x]])continue;for(let z=x;z;z&=z-1){let bit=z&-z;if(Rch[x^bit]){Rch[x]=1;pred[x]=x^bit;break}}}if(!Rch[F])return null;let out=[];for(let x=pred[F];x;x=pred[x])out.push(color[x]);return out}
function dfs(depth,chosen){let key=chosen.slice().sort((x,y)=>x-y).join(',');if(seen.has(key))return false;seen.add(key);nodes++;let P=path();if(P===null){blocked.push({m,R,targets:chosen.map(c=>[...map.entries()].find(([k,v])=>v===c)[0])});return true}if(depth===4)return false;for(let c of P){bad[c]=1;if(dfs(depth+1,[...chosen,c]))return true;bad[c]=0}return false}
dfs(0,[]);probes+=nodes;maxNodes=Math.max(maxNodes,nodes)
}
for(let m of [4,5,6,7,8,9,10,12]){let pool=[];for(let a=0;a<=2;a++)for(let b=0;b<m;b++)if(a||b)pool.push([a,b]);
for(let t=0;t<500;t++){let r=pool.slice(),R=[];for(let i=0;i<7;i++){let j=rand(r.length);R.push(...r.splice(j,1))}check(R,m)}}
console.log(JSON.stringify({sets,zsf,probes,maxNodes,blocked}));
let before=blocked.length;check([[0,1],[0,2],[1,0],[1,1],[1,2],[1,3]],4);if(blocked.length!==before+1)throw Error('positive mutation missed');console.log(JSON.stringify({positiveControl:blocked[blocked.length-1]}));