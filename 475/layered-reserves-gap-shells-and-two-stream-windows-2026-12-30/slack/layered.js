
let seed=98451;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}function pick(n,k){let s=new Set();while(s.size<k)s.add(rnd(n));return [...s]}
function trial(){let N=5+rnd(8),sizes=[],left=N;while(left){let k=1+rnd(Math.min(left,4));sizes.push(k);left-=k}if(sizes.length<3)return null;
let groups=[],start=0;for(let k of sizes){groups.push(Array.from({length:k},(_,i)=>i+start));start+=k}
let D=Array.from({length:N},()=>Array.from({length:N},(_,i)=>i)),R=Array.from({length:N},()=>Array.from({length:N},()=>new Set()));
function put(i,j,x,y){if(x===y)return;if(i<j) R[i][j].add(x*N+y);else R[j][i].add(y*N+x)}
function bad(i,j,x,y){return i<j?R[i][j].has(x*N+y):R[j][i].has(y*N+x)}
let prev=[];for(let group of groups){let k=group.length,later=N-prev.length-k;for(let [z,i] of group.entries()){let d=rnd(later+z+1),ud=rnd(d+1);D[i]=pick(N,N-ud);for(let r=0;r<d-ud&&prev.length;r++){let j=prev[rnd(prev.length)],sh=1+rnd(N-1);for(let y of D[j]){let x=(y+sh)%N;if(D[i].includes(x))put(i,j,x,y)}}}
if(later>0)for(let i of group)for(let j of group)if(i<j&&rnd(5)===0){let shift=1+rnd(N-1);for(let y of D[j]){let x=(y+shift)%N;if(D[i].includes(x))put(i,j,x,y)}}
prev.push(...group)}
function B(i,j){let v=0;for(let y of D[j]){let w=0;for(let x of D[i])if(x!==y&&bad(i,j,x,y))w++;v=Math.max(v,w)}return v}
prev=[];let qualMap=[];for(let group of groups){let later=N-prev.length-group.length,d=group.map(i=>N-D[i].length+prev.reduce((s,j)=>s+B(i,j),0)),ds=d.slice().sort((x,y)=>x-y);if(ds.some((v,i)=>v>later+i))return null;let qual=group.map((i,z)=>d[z]+group.filter(j=>j!==i).reduce((s,j)=>s+B(i,j),0)<=later);for(let [x,i] of group.entries())for(let [y,j] of group.entries())if(i<j&&R[i][j].size&&!qual[x]&&!qual[y])return null;qualMap.push(qual);prev.push(...group)}
let as=Array(N).fill(-1),used=new Set,prev2=[],moves=0;
for(let g=0;g<groups.length;g++){let group=groups[g],dom=group.map(i=>D[i].filter(x=>!used.has(x)&&prev2.every(j=>!bad(i,j,x,as[j]))));let occ=new Set(used);
function assign(z){if(z===group.length)return true;let i=group[z];for(let x of dom[z])if(!occ.has(x)){occ.add(x);as[i]=x;if(assign(z+1))return true;occ.delete(x)}return false}
if(!assign(0))throw Error('Hall injection');
function violations(){let c=[];for(let i of group)for(let j of group)if(i<j&&bad(i,j,as[i],as[j]))c.push([i,j]);return c}
while(violations().length){let vs=violations(),ok=false;outer:for(let e of vs)for(let i of e)if(qualMap[g][group.indexOf(i)])for(let x of dom[group.indexOf(i)])if(!occ.has(x)&&group.every(j=>j===i||!bad(i,j,x,as[j]))){occ.delete(as[i]);as[i]=x;occ.add(x);moves++;ok=true;break outer}if(!ok||violations().length>=vs.length)throw Error('repair')}
for(let i of group)used.add(as[i]);prev2.push(...group)
}
if(used.size!==N||as.some((x,i)=>!D[i].includes(x)))throw Error('bijection');
for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(bad(i,j,as[i],as[j]))throw Error('collision');
let crossLate=false;for(let i of groups.slice(1).flat())for(let j of groups.slice(1).flat())if(i<j&&R[i][j].size)crossLate=true;
return {N,moves,groups:groups.length,crossLate}}
let count=0,labels=0,moves=0,mult=0,layers=0;for(let i=0;i<22000;i++){let r=trial();if(r){count++;labels+=r.N;moves+=r.moves;layers+=r.groups;if(r.crossLate)mult++}}console.log(JSON.stringify({attempts:22000,count,labels,moves,layers,mult}));