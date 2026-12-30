
let seed=93847;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
function pick(n,k){let s=new Set();while(s.size<k)s.add(rnd(n));return [...s]}
function trial(){
let N=5+rnd(8),t=2+rnd(Math.min(5,N-2)-1),a=N-t, D=Array.from({length:N},(_,i)=>pick(N,i<a?N-rnd(Math.min(t+1,N)):N)),R=Array.from({length:N},()=>Array.from({length:N},()=>new Set()));
function put(i,j,x,y){if(x===y)return;if(i<j) R[i][j].add(x*N+y);else R[j][i].add(y*N+x)}
function bad(i,j,x,y){return i<j?R[i][j].has(x*N+y):R[j][i].has(y*N+x)}
for(let i=0;i<a;i++)for(let j=i+1;j<a;j++)if(rnd(4)===0){let shift=1+rnd(N-1);for(let y of D[j]){let x=(y+shift)%N;if(D[i].includes(x))put(i,j,x,y)}}
for(let j=a;j<N;j++){let deficit=rnd(j-a+1),ud=rnd(deficit+1);D[j]=pick(N,N-ud);for(let k=0;k<deficit-ud;k++){let i=rnd(a),shift=1+rnd(N-1);for(let y of D[i]){let x=(y+shift)%N;if(D[j].includes(x))put(j,i,x,y)}}}
function B(i,j){let v=0;for(let y of D[j]){let w=0;for(let x of D[i])if(x!==y&&bad(i,j,x,y))w++;v=Math.max(v,w)}return v}
const active=Array.from({length:a},(_,i)=>i),reserve=Array.from({length:t},(_,i)=>a+i);
let d=reserve.map(j=>N-D[j].length+active.reduce((s,i)=>s+B(j,i),0)).sort((x,y)=>x-y);
let ok=d.every((v,i)=>v<=i);
let qual=active.map(i=>N-D[i].length+active.filter(j=>j!==i).reduce((s,j)=>s+B(i,j),0)<=t);
for(let i=0;i<a;i++)for(let j=i+1;j<a;j++)if(R[i][j].size&&!qual[i]&&!qual[j])ok=false;
if(!ok)return null;
// independent augmenting matching for active injection only, starting from empty
let owner=Array(N).fill(-1),as=Array(N).fill(-1);
function aug(i,seen){for(let x of D[i])if(!seen.has(x)){seen.add(x);if(owner[x]===-1||aug(owner[x],seen)){owner[x]=i;as[i]=x;return true}}return false}
for(let i of active)if(!aug(i,new Set()))return null;
let n=0, rematch=0, edgeCount=()=>active.reduce((c,i)=>c+active.filter(j=>j>i&&bad(i,j,as[i],as[j])).length,0);
while(edgeCount()){
let prev=edgeCount(),moved=false;
outer:for(let i of active)for(let j of active)if(j>i&&bad(i,j,as[i],as[j])){for(let v of [i,j])if(qual[v])for(let x of D[v])if(!active.some(k=>k!==v&&as[k]===x)&&x!==as[v]&&active.every(k=>k===v||!bad(v,k,x,as[k]))){as[v]=x;moved=true;n++;break outer}}
if(!moved||edgeCount()>=prev)throw Error('repair');
}
// DFS matching on remaining reserve slots and active compatibility (different algorithm)
let use=new Set(as.slice(0,a));function assign(j){if(j===N)return true;for(let x of D[j])if(!use.has(x)&&active.every(i=>!bad(i,j,as[i],x))){as[j]=x;use.add(x);if(assign(j+1))return true;use.delete(x)}return false;}
if(!assign(a))throw Error('reserve Hall');
if(new Set(as).size!==N||as.some((x,i)=>!D[i].includes(x)))throw Error('domains');
for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(bad(i,j,as[i],as[j]))throw Error('collision');
return {N,t,n,cross:reserve.reduce((s,j)=>s+active.filter(i=>R[i][j].size).length,0),noSafe:reserve.some(j=>D[j].every(x=>active.some(i=>D[i].some(y=>bad(i,j,y,x)))))};
}
let eligible=0,labels=0,moves=0,cross=0,noSafe=0,strict=null;for(let i=0;i<50000;i++){let r=trial();if(r){eligible++;labels+=r.N;moves+=r.n;if(r.cross)cross++;if(r.noSafe){noSafe++;strict??=r}}}console.log(JSON.stringify({attempts:50000,eligible,labels,moves,cross,noSafe,strict}));