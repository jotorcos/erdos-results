
const mod=(a,p)=>(a%p+p)%p;
function cyc(B,p){let V=[0];for(let x of B.slice(0,-1))V.push(mod(V.at(-1)+x,p));return B.reduce((s,x)=>mod(s+x,p),0)===0&&new Set(V).size===B.length?V:null}
function sat(n,C){let g=Array.from({length:2*n},()=>[]),r=Array.from({length:2*n},()=>[]);function edge(a,b){g[a].push(b);r[b].push(a)}for(let [a,b] of C){edge(a^1,b);edge(b^1,a)}let seen=new Set(),order=[];function dfs(x){if(seen.has(x))return;seen.add(x);for(let y of g[x])dfs(y);order.push(x)}for(let i=0;i<2*n;i++)dfs(i);let c=Array(2*n).fill(-1),k=0;function rev(x){if(c[x]>=0)return;c[x]=k;for(let y of r[x])rev(y)}for(let x of order.reverse())if(c[x]<0){rev(x);k++}for(let i=0;i<n;i++)if(c[2*i]===c[2*i+1])return null;return Array.from({length:n},(_,i)=>+(c[2*i+1]>c[2*i]))}
function interval(a,b,n){let out=[a];while(a!==b){a=(a+1)%n;out.push(a)}return out}
function solve(B,t,p,a,b,mutation=false,relaxed=false){let V=[0];for(let x of B.slice(0,-1))V.push(mod(V.at(-1)+x,p));let n=B.length,W=V.map((v,i)=>[v,mod(V[(i+n-1)%n]+V[(i+1)%n]-v,p)]),C=[],I=interval(a,b,n),J=interval(b,a,n),L=new Set(I),R=new Set(J);function ban(i,x,j,y){C.push([2*i+(x^1),2*j+(y^1)])}for(let i=0;i<n;i++)ban(i,1,(i+1)%n,1);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let x of [0,1])for(let y of [0,1])if(W[i][x]===W[j][y]&&(!relaxed||(L.has(i)&&L.has(j))||(R.has(i)&&R.has(j))))ban(i,x,j,y);if(!mutation)for(let i of I)for(let j of J)if(i!==j)for(let x of [0,1])for(let y of [0,1])if(W[i][x]===mod(W[j][y]+t,p))ban(i,x,j,y);return sat(n,C)}
function order(B,t,a,b,s){let X=B.slice(),n=B.length;for(let i=0;i<n;i++)if(s[i]){let j=(i+n-1)%n;[X[i],X[j]]=[X[j],X[i]]}let Y=X.slice(a).concat(X.slice(0,a));Y.splice((b-a+n)%n,0,t);return {X,Y}}
function valid(Y,p){let ss=new Set([0]),v=0;for(let x of Y){v=mod(v+x,p);if(ss.has(v))return false;ss.add(v)}return true}
function brute(B,t,p,a,b,relaxed){let n=B.length;for(let k=0;k<2**n;k++){let s=Array.from({length:n},(_,i)=>(k>>i)&1);if(s.some((x,i)=>x&&s[(i+1)%n]))continue;let {X,Y}=order(B,t,a,b,s);if((relaxed||cyc(X,p))&&valid(Y,p))return s}return null}


let B=[2,25,21,28,6,9,4,24,10,3,20,19,18,26,5,11,15,8,27,1,17,16,14,13,12,23],t=22,p=29,n=B.length,checks=0,w=null;
function swap(B,i){let C=B.slice(),j=(i+n-1)%n;[C[i],C[j]]=[C[j],C[i]];return C}
for(let i=0;i<n&&!w;i++)for(let j=0;j<n&&!w;j++)if(i!==j){let C=swap(swap(B,i),j);for(let a=0;a<n&&!w;a++)for(let b=0;b<n&&!w;b++)if(a!==b){checks++;let v=solve(C,t,p,a,b,false,true);if(v){let {Y}=order(C,t,a,b,v);if(!valid(Y,p))throw Error('invalid');w={i,j,a,b,v,Y}}}}
console.log(JSON.stringify({checks,w}));