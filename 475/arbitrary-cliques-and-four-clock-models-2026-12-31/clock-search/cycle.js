// Universal logarithmic model family for disjoint and overlapping circular swap searches.
'use strict';
const mod=(x,q)=>((x%q)+q)%q;
function patterns(n,fixed=false){
 let m=n>>1,P=[],seen=new Set(),add=x=>{let s=x.join('');if(!seen.has(s)){seen.add(s);P.push(x)}};
 const E=Array.from({length:Math.ceil(n/2)},(_,i)=>2*i).filter(i=>i<n-(n%2));
 const O=Array.from({length:m},(_,i)=>2*i+1);
 const special=n%2?n-1:-1;
 const mask=(arr)=>Array.from({length:n},(_,i)=>+arr.includes(i));
 add(Array(n).fill(0));
 if(fixed){
  add(mask(E));for(let b=0;(1<<b)<E.length;b++)for(let v=0;v<2;v++)add(mask(E.filter((_,i)=>((i>>b)&1)===v)));
  return P;
 }
 for(let L of [E,O]){add(mask(L));for(let b=0;(1<<b)<L.length;b++)for(let v=0;v<2;v++)add(mask(L.filter((_,i)=>((i>>b)&1)===v)));}
 const G=i=>i^(i>>1);
 const neighbors=j=>[mod(j-1,n),mod(j+1,n)];
 const cross=S=>add(mask([...S,...O.filter(j=>neighbors(j).every(i=>!S.includes(i)))]));
 for(let b=0;(1<<b)<m;b++)for(let v=0;v<2;v++)cross(E.filter((_,i)=>((G(i)>>b)&1)===v));
 if(n%2===0)cross(E.slice(1,-1)); // wrap pair
 if(special>=0){add(mask([special]));for(let L of [E,O])add(mask([special,...L.filter(i=>!neighbors(special).includes(i))]));}
 return P;
}
function sequence(a,x){let w=a.map((_,i)=>i),n=a.length;for(let i=0;i<n;i++)if(x[i]){let j=mod(i-1,n);[w[j],w[i]]=[w[i],w[j]]}return w;}
function model(a,w,p,q){let s=0,b=Array(a.length);for(let i of w){let t=s+p*a[i];b[i]=Math.floor(t/q)-Math.floor(s/q);s=t;}return b;}
function coords(a,b,p,q){
 let n=a.length,s=0,t=0,V=[];for(let i=0;i<n;i++){let j=mod(i-1,n);
 V.push([[mod(s,p),t],[mod(s+b[i]-b[j],p),t+p*(a[i]-a[j])-q*(b[i]-b[j])]]);
 s+=b[i];t+=p*a[i]-q*b[i];}if(t!==0||mod(s,p))throw Error('closure');return V;
}
function cover(v,w,q){return Math.abs(v[1]-w[1])<q&&(v[0]!==w[0]||v[1]!==w[1]);}
function literal(a,x,q){let s=0,seen=new Set();for(let i of sequence(a,x)){if(seen.has(s))return false;seen.add(s);s=mod(s+a[i],q)}return s===0;}
function solve(n,clauses){
 let G=Array.from({length:2*n},()=>[]),R=Array.from({length:2*n},()=>[]);
 for(let [a,b] of clauses){G[a^1].push(b);R[b].push(a^1);G[b^1].push(a);R[a].push(b^1);}
 let vis=Array(2*n).fill(false),post=[],comp=Array(2*n).fill(-1);
 function dfs(v){if(vis[v])return;vis[v]=true;for(let w of G[v])dfs(w);post.push(v);}
 for(let i=0;i<2*n;i++)dfs(i);
 function dfs2(v,c){if(comp[v]>=0)return;comp[v]=c;for(let w of R[v])dfs2(w,c);}
 let k=0;for(let v of post.reverse())if(comp[v]<0)dfs2(v,k++);
 for(let i=0;i<n;i++)if(comp[2*i]===comp[2*i+1])return null;
 return Array.from({length:n},(_,i)=>+(comp[2*i+1]>comp[2*i]));
}
let seed=312155;function rng(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rng(i+1);[a[i],a[j]]=[a[j],a[i]]}return a;}
function run(a,p,q,fixed,out,brute){
 let n=a.length,P=patterns(n,fixed),models=P.map(x=>model(a,sequence(a,x),p,q)),Vs=models.map(b=>coords(a,b,p,q));
 let uniq=new Set(models.map(b=>b.join(','))).size;
 for(let x of P){for(let i=0;i<n;i++)if(x[i]&&x[(i+1)%n])throw Error('pattern disjoint');}
 let z=0;const L=a.map((v,i)=>{let r=[[0,z],[0,z+v-a[mod(i-1,n)]]];z+=v;return r;});
 let clauses=[],direct=[],modes=i=>fixed&&((i%2)||i===n-1&&n%2)?[0]:[0,1];
 for(let i=0;i<n;i++)if(modes(i).length===1){clauses.push([2*i,2*i]);direct.push([2*i,2*i]);}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let u of modes(i))for(let v of modes(j)){
  if(u&&v&&(j===i+1||j-i===n-1)){clauses.push([2*i,2*j]);direct.push([2*i,2*j]);continue;}
  if(!P.some(x=>x[i]===u&&x[j]===v))throw Error('pair pattern '+[n,i,j,u,v]);
  let yes=Vs.some(V=>cover(V[i][u],V[j][v],q)),truth=mod(L[i][u][1]-L[j][v][1],q)!==0;
  if(yes!==truth)throw Error('coverage '+[n,i,j,u,v]);out.pairs++;
  if(!yes)clauses.push([2*i+(u^1),2*j+(v^1)]);
  if(!truth)direct.push([2*i+(u^1),2*j+(v^1)]);
 }
 let x=solve(n,clauses),y=solve(n,direct);
 if(!!x!==!!y||x&&!literal(a,x,q))throw Error('solver');
 out.draws++;out.success+=!!x;out.models+=uniq;out.patterns+=P.length;if(uniq<Math.ceil(n/2))out.thin++;
 if(brute){let found=false;for(let k=0;k<1<<n;k++){let x=Array.from({length:n},(_,i)=>(k>>i)&1);if(x.some((v,i)=>v&&(!modes(i).includes(v)||x[(i+1)%n])))continue;out.bruteWords++;if(literal(a,x,q))found=true;}if(found!==!!x)throw Error('brute');}
 if(n>200)out.large.push({q,n,p,fixed,patterns:P.length,models:uniq,success:!!x});
}
function main(){let out={draws:0,pairs:0,success:0,models:0,patterns:0,thin:0,bruteWords:0,large:[]};
 for(let q of [7,11,13,17,19,23,29,43,61,101])for(let t=0;t<100;t++){
  let a=shuffle(Array.from({length:q-1},(_,i)=>i+1)).slice(0,3+rng(Math.min(q-3,13)));if(mod(a.reduce((s,x)=>s+x,0),q))continue;
  for(let fixed of [true,false])run(a,2,q,fixed,out,a.length<=12);
 }
 for(let q of [101,257,521])for(let fixed of [true,false])run(shuffle(Array.from({length:q-1},(_,i)=>i+1)),3,q,fixed,out,false);
 return out;
}
console.log(JSON.stringify(main()));
