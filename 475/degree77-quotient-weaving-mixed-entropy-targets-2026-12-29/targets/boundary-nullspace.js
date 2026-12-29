const A=[[1n,1n,-1n,2n],[1n,1n,1n,0n],[1n,0n,0n,0n],[0n,1n,0n,0n],[0n,0n,1n,0n],[0n,0n,0n,1n],[0n,1n,-1n,1n],[2n,1n,0n,1n]];
const plus=(a,b)=>a.map((x,i)=>x+b[i]),minus=(a,b)=>a.map((x,i)=>x-b[i]),Z=[0n,0n,0n,0n],zero=a=>a.every(x=>x===0n);
const subsets=Array.from({length:256},(_,s)=>A.reduce((r,a,i)=>s>>i&1?plus(r,a):r,Z));
const t=plus(A[0],A[1]),M=[];for(let i=1;i<256;i++)if(zero(minus(subsets[i],t)))M.push(i);
if(M.join()!=='3,29,102,168,208')throw Error('symbolic fiber');
const F=[],FP=[];for(let b=1;b<256;b++)if(b.toString(2).replaceAll('0','').length===2&&!M.some(m=>m!==b&&(m&b)===b)){F.push(subsets[b]);FP.push(b)}
let forbid=[];for(let s=1;s<256;s++){forbid.push(subsets[s]);if(!M.includes(s))forbid.push(minus(subsets[s],t))}
for(let i=0;i<8;i++){for(let j=i+1;j<8;j++)forbid.push(minus(A[i],A[j]));for(let f of F)forbid.push(minus(f,A[i]),minus(f,subsets[255^(1<<i)]))}
forbid=[...new Map(forbid.map(v=>[v.join(),v])).values()];
const dot=(a,b)=>a.reduce((z,x,i)=>z+x*b[i],0n);
let values=new Set;function run(P=0n){
const mod=x=>P?(x%P+P)%P:x;let stats={nodes:0,reject:0,ends:0,maxPivot:0,byDepth:Array(11).fill(0)};
function restrict(E,B){let a=B.map(v=>mod(dot(E,v))),p=a.findIndex(x=>x!==0n);if(p<0)return B;const u=a[p];if(!P)values.add((u<0n?-u:u).toString());stats.maxPivot=Math.max(stats.maxPivot,Number(u<0n?-u:u));return B.flatMap((v,i)=>i===p?[]:[v.map((x,k)=>mod(u*x-a[i]*B[p][k]))])}
function go(ix,groups,B){stats.nodes++;stats.byDepth[ix]++;if(forbid.some(f=>B.every(v=>mod(dot(f,v))===0n))){stats.reject++;return}if(ix===F.length){stats.ends++;return}
for(let j=0;j<groups.length;j++)go(ix+1,groups,restrict(minus(F[ix],F[groups[j]]),B));if(groups.length<6)go(ix+1,[...groups,ix],B)}
go(0,[],Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>BigInt(i===j))));return stats}
const generic=run(),primes=new Set;for(let v of values){let n=BigInt(v);for(let p=2n;p*p<=n;p++){if(n%p===0n){primes.add(Number(p));while(n%p===0n)n/=p}}if(n>1n)primes.add(Number(n))}
const exceptions=[...primes].sort((a,b)=>a-b).map(p=>[p,run(BigInt(p))]);
if(generic.ends||exceptions.some(([p,s])=>s.ends))throw Error('survivor');
console.log(JSON.stringify({F:FP,forbid:forbid.length,M,generic,primes:[...primes].sort((a,b)=>a-b),exceptions}));