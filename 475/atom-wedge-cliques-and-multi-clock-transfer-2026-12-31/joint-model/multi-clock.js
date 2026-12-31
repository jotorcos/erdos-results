// Multi-clock local joint-coordinate cover and circular 2SAT.
const mod=(x,p)=>((x%p)+p)%p;
let rng=20261231;function rand(n){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return (rng>>>0)%n}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function proper(a,q){let t=0,s=new Set([0]);for(let i=0;i<a.length-1;i++){t=mod(t+a[i],q);if(s.has(t))return false;s.add(t)}return mod(t+a.at(-1),q)===0}
function model(a,q,p){ // nearest rounding and sum adjustment: only same winding nearest models
 let b=a.map(x=>Math.floor((p*x+q/2)/q)),e=a.map((x,i)=>p*x-q*b[i]);if(e.reduce((x,y)=>x+y,0)!==0)return null;
 let s=0,t=0,V=[];for(let i=0;i<a.length;i++){V.push([[s,t],[mod(s+b[i]-(b[(i+a.length-1)%a.length]),p),t+e[i]-e[(i+a.length-1)%a.length]]]);s=mod(s+b[i],p);t+=e[i]}return {p,V}
}
function check(M,q,i,u,j,v){const [s,t]=M.V[i][u],[a,b]=M.V[j][v];return Math.abs(t-b)<q&&(s!==a||t!==b)}
function solve(a,q,models,mode){let n=a.length,g=Array.from({length:2*n},()=>[]),rg=Array.from({length:2*n},()=>[]);function edge(a,b){g[a].push(b);rg[b].push(a)}function forbid(i,u,j,v){let x=2*i+u,y=2*j+v;edge(x,y^1);edge(y,x^1)}
 for(let i=0;i<n;i++)forbid(i,1,(i+1)%n,1);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let u=0;u<2;u++)for(let v=0;v<2;v++)if(!models.some(M=>check(M,q,i,u,j,v)))forbid(i,u,j,v);
 let used=Array(2*n).fill(false),ord=[];function dfs(x){if(used[x])return;used[x]=true;for(let y of g[x])dfs(y);ord.push(x)}for(let i=0;i<2*n;i++)dfs(i);let c=Array(2*n).fill(-1);function rdfs(x,k){if(c[x]>=0)return;c[x]=k;for(let y of rg[x])rdfs(y,k)}let k=0;for(let x of ord.reverse())if(c[x]<0)rdfs(x,k++);
 if(a.some((_,i)=>c[2*i]===c[2*i+1]))return null;let x=a.map((_,i)=>+(c[2*i+1]>c[2*i]));let w=[...a];for(let i=0;i<n;i++)if(x[i]){if(x[(i+1)%n])throw Error('adjacent');let j=(i+n-1)%n;[w[i],w[j]]=[w[j],w[i]]}
 if(!proper(w,q))throw Error('literal failure');
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(!models.some(M=>check(M,q,i,x[i],j,x[j])))throw Error('SAT assignment');
 return {x,w}
}
function brute(a,q,models){let n=a.length;for(let b=0;b<(1<<n);b++){let x=a.map((_,i)=>(b>>i)&1);if(x.some((v,i)=>v&&x[(i+1)%n]))continue;let ok=true;for(let i=0;i<n&&ok;i++)for(let j=i+1;j<n;j++)if(!models.some(M=>check(M,q,i,x[i],j,x[j]))){ok=false;break}if(ok)return true}return false}
function greedy(a,q){let t=0,res=[];while(a.length){let s=a.findIndex(v=>Math.abs(t+(v>q/2?v-q:v))<=Math.abs(t));if(s<0)s=a.reduce((best,v,i)=>Math.abs(t+(v>q/2?v-q:v))<Math.abs(t+(a[best]>q/2?a[best]-q:a[best]))?i:best,0);let v=a.splice(s,1)[0];res.push(v);t+=v>q/2?v-q:v}return res}
let rows=[],strict=null,strictDense=null,cases=0,audit=0,baseInvalid=0;for(let q of [11,13,17,19,23,29,43,61,101]){let ps=[3,5,7,11,13,17,19,23,29,31,37,41].filter(x=>x<q),row={q,eligible:0,single:0,multi:0,strict:0,denseStrict:0};for(let k=0;k<700;k++){let n=3+rand(Math.min(q-3,35));if(k%5===0)n=q-1;let a=shuffle(Array.from({length:q-1},(_,i)=>i+1)).slice(0,n);if(a.reduce((x,y)=>x+y,0)%q)continue;
 // use shuffled order and half greedy ordering; no original larger-clock search
 if(k%2===0)a=greedy(a,q);
 let ms=ps.map(p=>model(a,q,p)).filter(Boolean);if(ms.length<2)continue;row.eligible++;cases++;if(!proper(a,q))baseInvalid++;
 let one=ms.some(M=>!!solve(a,q,[M]));let many=solve(a,q,ms);if(one)row.single++;if(many)row.multi++;if(one&&!many)throw Error('monotonicity');
 if(n<=13){let b=brute(a,q,ms);if(b!==!!many)throw Error('audit');audit++}
 if(many&&!one){row.strict++;if(n>=Math.max(...ms.map(M=>M.p)))row.denseStrict++;let rec={q,a,ps:ms.map(M=>M.p),...many,initialValid:proper(a,q)};if(!strict&&!rec.initialValid)strict=rec;if(!strictDense&&n>=Math.max(...rec.ps)&&!rec.initialValid)strictDense=rec}
 }rows.push(row)}
console.log(JSON.stringify({rows,cases,audit,baseInvalid,strict,strictDense},null,2))
