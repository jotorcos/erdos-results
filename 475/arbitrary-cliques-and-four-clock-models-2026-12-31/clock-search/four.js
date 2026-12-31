'use strict';
const mod=(a,p)=>(a%p+p)%p;
function orders(n,blocks,bits){let W=[];for(let i=0;i<blocks.length;i++)W.push(...blocks[i][bits[i]]);return W}
function makePatterns(k){let P=[Array(k).fill(0),Array(k).fill(1)];for(let b=0;(1<<b)<k;b++)for(let v=0;v<2;v++)P.push(Array.from({length:k},(_,i)=>+(((i>>b)&1)===v)));return P;}
function rounding(a,w,p,q){let b=Array(a.length),s=0;for(let i of w){let t=s+p*a[i];b[i]=Math.floor(t/q)-Math.floor(s/q);s=t;}return b;}
function coords(a,b,w,p,q){let s=0,t=0,V=[];for(let i of w){V.push([mod(s,p),t]);s+=b[i];t+=p*a[i]-q*b[i]}if(t||mod(s,p))throw Error('closure');return V}
function literal(a,w,q){let s=0,H=new Set();for(let i of w){if(H.has(s))return false;H.add(s);s=mod(s+a[i],q)}return s===0}
function solve(n,C){
 let G=Array.from({length:2*n},()=>[]),R=Array.from({length:2*n},()=>[]);
 for(let [a,b] of C){G[a^1].push(b);R[b].push(a^1);G[b^1].push(a);R[a].push(b^1);}
 let vis=Array(2*n).fill(false),post=[],comp=Array(2*n).fill(-1);
 function dfs(v){if(vis[v])return;vis[v]=true;for(let w of G[v])dfs(w);post.push(v);}
 for(let i=0;i<2*n;i++)dfs(i);
 function dfs2(v,c){if(comp[v]>=0)return;comp[v]=c;for(let w of R[v])dfs2(w,c);}
 let k=0;for(let v of post.reverse())if(comp[v]<0)dfs2(v,k++);
 for(let i=0;i<n;i++)if(comp[2*i]===comp[2*i+1])return null;
 return Array.from({length:n},(_,i)=>+(comp[2*i+1]>comp[2*i]));
}
function build(a,blocks,p,q,out){
 const n=a.length,k=blocks.length,B=blocks.flatMap((x,i)=>x[0].map(()=>i)),base0=Array(k).fill(0),base1=Array(k).fill(1),W0=orders(n,blocks,base0),W1=orders(n,blocks,base1);
 let A=0,types=blocks.map(([L])=>{if(L.length===1){A+=a[L[0]];return 0;}let x=a[L[0]],y=a[L[1]],F=t=>Math.floor(p*t/q),d=F(A+x)+F(A+y)-F(A)-F(A+x+y);A+=x+y;if(Math.abs(d)>1)throw Error('type');return d});
 let P=[base0,base1,types.map(d=>+(d===1)),types.map(d=>+(d===-1))],M=P.map(x=>rounding(a,orders(n,blocks,x),p,q));
 let Vs=M.map(m=>[coords(a,m,W0,p,q),coords(a,m,W1,p,q)]);
 let S=[W0,W1].map(w=>{let s=0;return w.map(i=>{let r=s;s=mod(s+a[i],q);return r;})});
 let C=[],coverageMasks=new Set();
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let u=0;u<2;u++)for(let v=0;v<2;v++){
  if(B[i]===B[j]&&u!==v)continue;
  
  let truth=S[u][i]!==S[v][j],yes=Vs.some(V=>{let x=V[u][i],y=V[v][j];return Math.abs(x[1]-y[1])<q&&(x[0]!==y[0]||x[1]!==y[1])});
  if(yes!==truth)throw Error('coverage');if(yes){let bit=0;for(let h=0;h<4;h++){let x=Vs[h][u][i],y=Vs[h][v][j];if(Math.abs(x[1]-y[1])<q&&(x[0]!==y[0]||x[1]!==y[1]))bit|=1<<h;}coverageMasks.add(bit);}if(truth&&!Vs.slice(0,2).some(V=>{let x=V[u][i],y=V[v][j];return Math.abs(x[1]-y[1])<q&&(x[0]!==y[0]||x[1]!==y[1])}))out.strictPairs++;
  if(!yes)C.push([2*B[i]+(u^1),2*B[j]+(v^1)]);
  out.pairs++;
 }
 let min=5;for(let mask=1;mask<16;mask++)if([...coverageMasks].every(b=>b&mask))min=Math.min(min,mask.toString(2).replace(/0/g,'').length);out.minima[min]=(out.minima[min]||0)+1;if(min===4&&!out.min4Fixture)out.min4Fixture={q,p,a,types,masks:[...coverageMasks]};let x=solve(k,C);if(x&&!literal(a,orders(n,blocks,x),q))throw Error('solver');
 // independent brute for every binary block choice; literal traversal uses chosen blocks directly
 let found=false;for(let mask=0;mask<(k<=14?2**k:0);mask++){let s=0,H=new Set(),ok=true;for(let j=0;j<k;j++)for(let i of blocks[j][(mask>>j)&1]){if(H.has(s))ok=false;H.add(s);s=mod(s+a[i],q)}out.words++;if(ok&&s===0)found=true;}if(k<=14&&found!==!!x)throw Error('brute');
 out.draws++;out.success+=!!x;out.models+=new Set(M.map(b=>b.join(','))).size;
 return x?orders(n,blocks,x):null;
}
function adjacent(a,q,out){let n=a.length;
 function dfs(i,prev,first,mask){if(i===n){if(prev&&first)return false;let w=a.map((_,j)=>j);for(let j=0;j<n;j++)if(mask&(1<<j)){let k=mod(j-1,n);[w[j],w[k]]=[w[k],w[j]]}out.adjWords++;return literal(a,w,q);}
  if(dfs(i+1,0,i===0?0:first,mask))return true;if(!prev&&dfs(i+1,1,i===0?1:first,mask|(1<<i)))return true;return false;}
 return dfs(0,0,0,0)
}
let seed=155321;function rng(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rng(i+1);[a[i],a[j]]=[a[j],a[i]]}return a;}
function run(){let out={pairs:0,draws:0,success:0,models:0,words:0,adjWords:0,strict:0,strictFixture:null,strictPairs:0,minima:{},min4Fixture:null,large:[]};
 for(let q of [11,13,17,19,23,29,43,61,101])for(let t=0;t<500;t++){let n=6+rng(Math.min(q-6,11));let a=shuffle(Array.from({length:q-1},(_,i)=>i+1)).slice(0,n);if(mod(a.reduce((s,x)=>s+x,0),q))continue;
  let blocks=[];for(let i=0;i<n;){let m=Math.min(n-i,2),R=Array.from({length:m},(_,j)=>i+j);blocks.push([R,R.slice().reverse()]);i+=m;}
  let w=build(a,blocks,2,q,out);if(w&&!adjacent(a,q,out)){out.strict++;if(!out.strictFixture)out.strictFixture={q,a,blocks,w:w.map(i=>a[i])};}
 }
 for(let q of [101,257,521,1009])for(let t=0;t<3;t++){
 let a=shuffle(Array.from({length:q-1},(_,i)=>i+1)),n=a.length;
 if(t===0){let g=2;for(;;g++){let s=1,L=[];do{L.push(s);s=s*g%q}while(s!==1);if(L.length===n){a=L;break;}}}
 let blocks=[];for(let i=0;i<n;i+=2){let R=[i,i+1];blocks.push([R,R.slice().reverse()]);}
 let b=out.models,c=out.strictPairs;let w=build(a,blocks,3,q,out);out.large.push({q,n,models:out.models-b,extraPairs:out.strictPairs-c,success:!!w});
 }
 return out;
}console.log(JSON.stringify(run()));
