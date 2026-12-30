
let seed=918273;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}function sample(n,k){let s=new Set();while(s.size<k)s.add(rnd(n));return [...s]}
function solve(q,U,P,C,A){const n=U.length,adj=Array.from({length:n},()=>[]),conf=Array.from({length:n},()=>Array(n).fill(null));
function collision(i,j,x,y){return C[i]===C[j]&&P[i].some(b=>P[j].some(c=>(U[x]+b-U[y]-c)%q===0))}
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let m=Array.from({length:n},()=>new Uint8Array(n)),has=false;for(let x of A[i])for(let y of A[j])if(x!==y&&collision(i,j,x,y)){m[x][y]=1;has=true}if(has){adj[i].push(j);adj[j].push(i);conf[i][j]=m;conf[j][i]=m.map((_,x)=>Uint8Array.from(m.map(r=>r[x])))}}
let K=[],I=new Set(Array.from({length:n},(_,i)=>i));while([...I].some(i=>adj[i].some(j=>I.has(j)))){let i=[...I].sort((a,b)=>adj[b].filter(j=>I.has(j)).length-adj[a].filter(j=>I.has(j)).length)[0];K.push(i);I.delete(i)}
I=[...I];let as=Array(n).fill(-1),leaves=0,hall=0,nodes=0,witness=null;
function residual(used){let D=I.map(i=>A[i].filter(x=>!(used>>x&1)&&K.every(j=>!conf[i][j]||!conf[i][j][x][as[j]]))),right=Array(n).fill(-1),matched=0;function augment(i,seen){for(let x of D[i])if(!seen.has(x)){seen.add(x);if(right[x]<0||augment(right[x],seen)){right[x]=i;return true}}return false}
for(let i=0;i<I.length;i++)if(augment(i,new Set()))matched++;
if(matched===I.length){for(let x=0;x<n;x++)if(right[x]>=0)as[I[right[x]]]=x;witness=as.slice();return true}
// Independent Hall certificate: alternating reachability from unmatched left vertices.
let hit=new Set(right.filter(x=>x>=0)),S=new Set(I.map((_,i)=>i).filter(i=>!hit.has(i))),T=new Set(),work=[...S];for(let i of work)for(let x of D[i])if(!T.has(x)){T.add(x);let j=right[x];if(j<0)throw Error('augmenting path');if(!S.has(j)){S.add(j);work.push(j)}}
let union=new Set([...S].flatMap(i=>D[i]));if(union.size>=S.size||union.size!==T.size)throw Error('bad Hall cert');hall++;return false}
function rec(d,used){nodes++;if(d===K.length){leaves++;return residual(used)}let i=K[d];for(let x of A[i])if(!(used>>x&1)&&K.slice(0,d).every(j=>!conf[i][j]||!conf[i][j][x][as[j]])){as[i]=x;if(rec(d+1,used|1<<x))return true}as[i]=-1;return false}
const ok=rec(0,0);
function direct(v){return v&&new Set(v).size===n&&v.every((x,i)=>A[i].includes(x)&&v.slice(0,i).every((y,j)=>!collision(i,j,x,y)))}
if(ok&&!direct(witness))throw Error('bad witness');
return {ok,K:K.length,leaves,hall,nodes,witness,adj}
}
function brute(q,U,P,C,A){let n=U.length,v=[],nodes=0;function dfs(m){nodes++;let i=v.length;if(i===n)return true;for(let x of A[i])if(!(m>>x&1)&&v.every((y,j)=>C[i]!==C[j]||P[i].every(b=>P[j].every(c=>(U[x]+b-U[y]-c)%q!==0)))){v.push(x);if(dfs(m|1<<x))return true;v.pop()}return false}let ok=dfs(0);return {ok,nodes}}
// Sufficient greedy peeling: put selected vertex LAST, using maximum number of forbidden slots from any single assigned neighbor.
function greedy(q,U,P,C,A){let n=U.length,R=Array.from({length:n},(_,i)=>i),order=[];let d=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&C[i]===C[j]){for(let y of A[j])d[i][j]=Math.max(d[i][j],A[i].filter(x=>x!==y&&P[i].some(b=>P[j].some(c=>(U[x]+b-U[y]-c)%q===0))).length)}
while(R.length){let i=R.find(i=>A[i].length>R.length-1+R.reduce((a,j)=>a+d[i][j],0));if(i===undefined)return false;order.unshift(i);R=R.filter(j=>j!==i)}
let v=Array(n).fill(-1);for(let i of order){let x=A[i].find(x=>v.every((y,j)=>y<0||(x!==y&&(C[i]!==C[j]||P[i].every(b=>P[j].every(c=>(U[x]+b-U[y]-c)%q!==0))))));if(x===undefined)throw Error('greedy theorem');v[i]=x}return true}
let stats={cases:0,ok:0,fail:0,nodes:0,leaves:0,hall:0,bruteNodes:0,cover0:0,cover1:0,cover2:0,greedy:0,strictFull:0};let examples=[];
for(let z=0;z<14000;z++){let n=2+rnd(8),q=n+1+rnd(23),U=sample(q,n),P=Array.from({length:n},()=>sample(q,1+rnd(Math.min(3,q)))),C=Array.from({length:n},()=>rnd(1+rnd(3))),A=Array.from({length:n},()=>sample(n,z%3===0?n:rnd(n+1)));let a=solve(q,U,P,C,A),b=brute(q,U,P,C,A);if(a.ok!==b.ok)throw Error('disagreement');if(greedy(q,U,P,C,A)){if(!a.ok)throw Error('greedy failure');stats.greedy++}stats.cases++;stats.ok+=+a.ok;stats.fail+=+!a.ok;stats.nodes+=a.nodes;stats.leaves+=a.leaves;stats.hall+=a.hall;stats.bruteNodes+=b.nodes;if(a.K<=2)stats['cover'+a.K]++;
if(a.ok&&a.K===1&&z%3===0&&C.every(c=>c===C[0])&&P.some(p=>p.length>1)){stats.strictFull++;if(examples.length<3)examples.push({q,U,P,C,A,witness:a.witness,graph:a.adj})}}
console.log(JSON.stringify({stats,examples}));
