// Phase125 duplicate-labelled zero-total cyclic sampler extension.
const gcd=(a,b)=>b?gcd(b,a%b):a;
function le(a,b,c,d){return a*d<=c*b}
function bin(n,k){let x=1n;for(let i=1n;i<=BigInt(k);i++)x=x*(BigInt(n)-i+1n)/i;return x}
const n=10000n,Dnum=31n,Dden=2n,dn=99n,dd=100n;
// 1/3 - 3/(n-1) - 1/(2(n-2)) > 1/4
if(!(1n*2n*(n-1n)*(n-2n)>12n*(6n*(n-2n)+(n-1n))))throw 'accept';
const Pnum=501n,Pden=1000n,Bnum=534n,Bden=100n;
const frac=(a,b)=>[a,b],mul=(x,y)=>[x[0]*y[0],x[1]*y[1]],add=(x,y)=>[x[0]*y[1]+y[0]*x[1],x[1]*y[1]],pow=(x,k)=>[x[0]**BigInt(k),x[1]**BigInt(k)],lt=(x,y)=>x[0]*y[1]<x[1]*y[0],dec=x=>Number(x[0])/Number(x[1]);
const d=frac(dn,dd),P=frac(Pnum,Pden),B=frac(Bnum,Bden);
if(!lt(frac(n+1n,2n*n),P)||!lt(add(frac(31n,6n),frac(n+1n,6n*n)),B))throw 'count';
const pureRatio=mul(mul(frac(2n,1n),P),mul(frac(n+100n,100n*n),frac(dd**2n,dn**2n)));
const mixedRatio=mul(mul(frac(2n,1n),B),mul(frac(n+200n,100n*n),frac(dd**2n,dn**2n)));
if(!lt(pureRatio,frac(2n,100n))||!lt(mixedRatio,frac(12n,100n)))throw 'ratio';
const short1=frac(8n*Dnum*dd**3n,Dden*dn**3n*n);
const short2=mul(frac(48n*dd**4n*100n,dn**4n*n*98n),pow(P,2));
const short3=mul(frac(240n*dd**5n*100n,dn**5n*n*n*88n),pow(B,2));
const short=add(add(short1,short2),short3);
if(!lt(short,frac(2n,100n)))throw 'short';
if(!(8n*n*n*(n+1n)*996n**n*1000n<1000n**n))throw 'medium';
let seed=125;function rng(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k}
let cases=0,atoms=0,zeros=0,checks=0,extra=0,order2=0,mut=0;
for(let trial=0;trial<2200;trial++){
 const m=5+rng(28),k=3+rng(Math.min(7,m-3)),a=[];
 while(a.length<k){let x=1+rng(m-1);if(!a.includes(x))a.push(x)}
 let x=a[rng(k)];if(trial%4===0&&m%2===0){x=m/2;if(!a.includes(x))a[0]=x}
 a.push(x);const N=a.length,L=1<<N;let match=[],used=0,ex=0;
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if((a[i]+a[j])%m===0){
 let q=(1<<i)|(1<<j);if(!(used&q)){match.push([i,j]);used|=q}else{if(ex)throw 'multiple extras';ex=q}
 }
 if(ex)extra++;if(2*x===m)order2++;
 const zero=new Uint8Array(L),sizes=new Uint8Array(L),sum=new Int32Array(L);zero[0]=1;let at=[],deg=Array(N).fill(0);
 for(let b=1;b<L;b++){let bit=b&-b,i=31-Math.clz32(bit);sizes[b]=1+sizes[b^bit];sum[b]=(sum[b^bit]+a[i])%m;if(sum[b]===0){zero[b]=1;zeros++;let minimal=true;for(let s=(b-1)&b;s;s=(s-1)&b)if(zero[s]){minimal=false;break}if(minimal){at.push(b);atoms++;for(let j=0;j<N;j++)if(b>>j&1)deg[j]++}}}
 for(const [u,v] of [[1n,4n],[1n,2n],[3n,4n]]){let F=0n,Fr=0n;for(let b=0;b<L;b++)if(zero[b]){let w=u**BigInt(sizes[b])*v**BigInt(N-sizes[b]);F+=w;if(!ex||(b&ex)!==ex)Fr+=w}
 // integer scaled bound: each singleton factor v^3+d*u^3, each pair v^6*[ (1+z²)^3+(d_i+d_j−2)z³].
 let cap=1n;for(const [i,j] of match)cap*=((v*v+u*u)**3n+BigInt(deg[i]+deg[j]-2)*u**3n*v**3n);
 for(let i=0;i<N;i++)if(!(used>>i&1))cap*=v**3n+BigInt(deg[i])*u**3n;
 if(Fr**3n>cap)throw 'Gibbs regular';
 if(F*v*v>Fr*(v*v+u*u))throw 'extra factor';
 if(F**3n*v**6n>cap*(v*v+u*u)**3n)throw 'augmented';
 checks++;if(F>Fr)mut++;
 }cases++;
}
console.log(JSON.stringify({n:Number(n),short:dec(short),pureRatio:dec(pureRatio),mixedRatio:dec(mixedRatio),cases,atoms,zeros,checks,extra,order2,mutationOmittingExtraRejected:mut}));
