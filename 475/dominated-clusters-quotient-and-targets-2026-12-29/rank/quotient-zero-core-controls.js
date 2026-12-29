// Exact homomorphic zero-core transfer controls in cyclic groups. Indexed quotient repetitions allowed.
let seed=132881;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}
function sums(A,m){let s=new Int32Array(1<<A.length);for(let b=1;b<s.length;b++){let k=b&-b;s[b]=(s[b^k]+A[31-Math.clz32(k)])%m}return s}
function verify(A,m,strong){let n=A.length;for(let i=strong?0:1;i<n;i++){let s=0;for(let j=i;j<n;j++){s=(s+A[j])%m;if(s===0&&(i!==0||j!==n-1))return false}}return true}
function order(A,m,strong){let N=A.length;if(!N)return [];let out=[],used=0,steps=0;function go(){if(++steps>150000)return false;if(out.length===N)return true;for(let i=0;i<N;i++){if(used>>i&1)continue;let x=A[i],s=x%m,ok=s!==0;if(ok)for(let j=out.length-1;j>=0;j--){s=(s+out[j])%m;if(s===0&&(j!==0||strong&&out.length!==N-1)){ok=false;break}}if(!ok)continue;used^=1<<i;out.push(x);if(go())return true;out.pop();used^=1<<i}return false}return go()?out:null}
function rank(A,m){let s=sums(A,m),at=[];for(let x=1;x<s.length;x++)if(!s[x]&&!at.some(y=>(x&y)===y))at.push(x);let R=at.map(x=>A.map((_,i)=>BigInt(x>>i&1))),r=0;for(let j=0;j<A.length&&r<R.length;j++){let i=R.findIndex((v,i)=>i>=r&&v[j]);if(i<0)continue;[R[r],R[i]]=[R[i],R[r]];for(let k=r+1;k<R.length;k++)if(R[k][j]){let a=R[r][j],b=R[k][j];R[k]=R[k].map((x,i)=>a*x-b*R[r][i])}r++}return r}
function assemble(X,R,m,d,strong){if(!X.length)return R;if(!R.length)return X;let t=R.reduce((a,b)=>(a+b)%m,0),u=X.reduce((a,b)=>(a+b)%m,0),q=t%d;
if(q){if(!strong||u)return X.concat(R);return [X[0],...R,...X.slice(1)]}
if(strong&&u)return [R[0],...X,...R.slice(1)];
if(strong){let j=X.findIndex(x=>x!==t);if(j<0)throw Error('choice');X=X.slice(j).concat(X.slice(0,j))}
let x=X[0],mid=[R[0],...X.slice(1),...R.slice(1)];return (t+u-x+m)%m?[x,...mid]:[...mid,x]}
let stats={tested:0,eligible:0,strong:0,weak:0,repeat:0,balanced:0,zeroCoreTotal:0,xlast:0,fullRank:0,mutation:0},ex=null;
for(let [m,d] of [[15,5],[21,7],[24,4],[25,5],[27,9],[35,7],[36,6],[42,7],[49,7],[55,11],[63,7],[77,11]])for(let t=0;t<1500;t++){let n=3+rnd(Math.min(m-4,9)),A=[];while(A.length<n){let x=1+rnd(m-1);if(!A.includes(x))A.push(x)}stats.tested++;let X=A.filter(x=>!(x%d)),R=A.filter(x=>x%d);if(!X.length||!R.length)continue;
let Ro=order(R,d,true);if(!Ro)continue;let Xw=order(X,m,false),Xs=order(X,m,true);if(!Xw)continue;stats.eligible++;if(new Set(R.map(x=>x%d)).size<R.length)stats.repeat++;
if(R.reduce((a,b)=>a+b,0)%d===0)stats.balanced++;if(X.reduce((a,b)=>a+b,0)%m===0)stats.zeroCoreTotal++;
let w=assemble(Xw,Ro,m,d,false);if(!verify(w,m,false))throw Error('weak');stats.weak++;if(w.at(-1)===Xw[0])stats.xlast++;if(Xs){let q=assemble(Xs,Ro,m,d,true);if(!verify(q,m,true))throw Error('strong');stats.strong++;let n=A.length;if(q.slice().sort((a,b)=>a-b).join()!=A.slice().sort((a,b)=>a-b).join())throw Error('perm')}
if(new Set(R.map(x=>x%d)).size===R.length&&rank(A,m)===n){stats.fullRank++;if(!ex)ex={m,d,A,X,R,Ro,Xw,w,rank:n}}}
console.log(JSON.stringify({stats,ex}));