const A=[10,44,46,49,81,85,95,105,112,117,120,127,150,162,170,179,182,183,211,221,222,228,235,240],p=241,n=A.length,K=n/2;
function C(n,k){let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function add([a,b],[c,d]){let u=a*d+b*c,v=b*d,g=gcd(u,v);return[u/g,v/g]}
function assert(b){if(!b)throw Error('assertion')}
assert(A.reduce((a,b)=>a+b,0)%p===0 && new Set(A).size===n && A.every(a=>a>0&&!A.includes(p-a)));
function half(V){let d=Array.from({length:V.length+1},()=>Array(p).fill(0n));for(let m=0;m<(1<<V.length);m++){let s=0,k=0;for(let i=0;i<V.length;i++)if(m>>i&1){s+=V[i];k++}d[k][s%p]++}return d}
let l=half(A.slice(0,K)),r=half(A.slice(K)),z=Array(K+1).fill(0n);
for(let k=0;k<=K;k++)for(let j=0;j<=k;j++)for(let s=0;s<p;s++)z[k]+=l[j][s]*r[k-j][(p-s)%p];
assert(z.join(',')==='1,0,0,10,56,187,570,1439,3054,5469,8116,10317,11216');
let Z=[],m=A.map(()=>0),rows=[];
function dfs(i,left,s,mask){if(left===0){if(s%p===0){let S=Array.from({length:n},(_,i)=>i).filter(i=>mask>>i&1);rows.push(Array.from({length:n},(_,i)=>mask>>i&1));if(S.length===3){Z.push(S);for(let i of S)m[i]++}}return}for(let j=i;j<=n-left;j++)dfs(j+1,left-1,s+A[j],mask|1<<j)}
for(let k=3;k<=5;k++)dfs(0,k,0,0);
let t=Z.length,D=0;for(let S of Z){let inc=Z.filter(T=>T.some(i=>S.includes(i))).length;D=Math.max(D,6*(5*t+(n-5)*inc))}
assert(D===756);
let E=[];for(let i=0;i<n;i++)for(let S of Z)for(let [x,y,z] of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]])E.push([[i,S[x]],[(i+1)%n,S[y]],[(i+2)%n,S[z]]]);
let max=0;for(let e of E){let d=0;for(let f of E)if(e.some(([i,x])=>f.some(([j,y])=>(i===j&&x!==y)||(i!==j&&x===y))))d++;max=Math.max(max,d)}assert(max===751&&max<=D);
let mod=1009,rank=0;
function inv(a){for(let i=1;i<mod;i++)if(a*i%mod===1)return i;throw Error('inverse')}
for(let j=0;j<n;j++){let i=rows.findIndex((r,i)=>i>=rank&&r[j]);if(i<0)continue;[rows[i],rows[rank]]=[rows[rank],rows[i]];let u=inv(rows[rank][j]);for(let k=j;k<n;k++)rows[rank][k]=rows[rank][k]*u%mod;for(let i=rank+1;i<rows.length;i++){let c=rows[i][j];for(let k=j;k<n;k++)rows[i][k]=(rows[i][k]-c*rows[rank][k]+mod*mod)%mod}rank++}
assert(rank===24);
// x=1072/(1000*(n)_3). c(1-Dx)>=1 integer check
let X=1072n,Y=1000n*BigInt(n*(n-1)*(n-2));assert(X*(Y-BigInt(D)*X)>=1000n*Y);
// exp(h*x/(1-x)) <= (1-h*x/(M*(1-x)))^-M
const M=512n,scale=1000000n;function cap(h){let a=M*(Y-X),b=a-BigInt(h)*X;assert(b>0n);return (scale*a**M+b**M-1n)/(b**M)}
let U=[0n,1n],T=[0n,1n],global=[0n,1n],caps=[];
for(let k=3;k<=K;k++){let a=BigInt(n)*z[k],b=C(n,k)*(2*k===n?2n:1n);U=add(U,[a,b]);if(k<4)continue;let top=Math.min(t,m.slice().sort((a,b)=>b-a).slice(0,k).reduce((a,b)=>a+b,0));let h=6*((k+2)*t+(n-k-2)*top);let B=cap(h);caps.push([k,h,B.toString()]);T=add(T,[a*B,b*scale]);global=add(global,[a*cap(6*n*t),b*scale])}
assert(U[0]>U[1]&&T[0]<T[1]);let dec=([a,b])=>String(a*1000000000n/b);
console.log(JSON.stringify({n,p,z:z.map(String),rank,rows:rows.length,D,max,caps,U:dec(U),T:dec(T),global:dec(global),scale:'decimals x 1e9'}));
let joint=Array(K+1).fill(0n);for(let S of Z){let V=A.filter((a,i)=>!S.includes(i));let h=half(V.slice(0,10)),j=half(V.slice(10));for(let k=4;k<=K;k++)for(let a=Math.max(0,k-11);a<=Math.min(10,k);a++)for(let s=0;s<p;s++)joint[k]+=h[a][s]*j[k-a][(p-s)%p]}let chord=[0n,1n];for(let k=4;k<=K;k++){let a=BigInt(n)*z[k],b=C(n,k)*(2*k===n?2n:1n),J=BigInt(6*(n-k-2)*t),den=Y+J*X; // chord factor 1 - JX/(Y+JX) * joint/(z[k]*t)
let ratioDen=den*z[k]*BigInt(t),ratioNum=ratioDen-J*X*joint[k];chord=add(chord,[a*cap(6*n*t)*ratioNum,b*scale*ratioDen])}
assert(chord[0]<chord[1]);console.log(JSON.stringify({joint:joint.map(String),chord:dec(chord)}));
let joint2=Array(K+1).fill(0n);for(let S of Z){let V=A.filter((a,i)=>!S.includes(i)),d=Array.from({length:K+1},()=>Array(p).fill(0n));d[0][0]=1n;for(let a of V)for(let k=K;k>=1;k--)for(let s=0;s<p;s++)d[k][(s+a)%p]+=d[k-1][s];for(let k=4;k<=K;k++)joint2[k]+=d[k][0]}assert(joint2.join(',')===joint.join(','));console.log('independent joint counts: 9/9');