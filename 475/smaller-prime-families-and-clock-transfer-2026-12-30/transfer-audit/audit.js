// Independent V8 audit of finite-family characteristic transfer.
const assert=(x,s)=>{if(!x)throw Error(s)};
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
function Qrank(M,n){let A=M.map(v=>v.map(BigInt)),r=0;
 for(let j=0;j<n;j++){let i=A.findIndex((v,i)=>i>=r&&v[j]!==0n);if(i<0)continue;[A[i],A[r]]=[A[r],A[i]];
 for(let k=r+1;k<A.length;k++)if(A[k][j]!==0n){const a=A[r][j],b=A[k][j]; for(let l=j;l<n;l++)A[k][l]=a*A[k][l]-b*A[r][l];let g=A[k].reduce(gcd,0n);if(g>1n)A[k]=A[k].map(x=>x/g)}r++}
 return r
}
function mod(x,p){return (x%p+p)%p}
function inv(x,p){for(let y=1;y<p;y++)if(mod(x*y,p)===1)return y;throw Error("inverse")}
function rref(M,n,p){let A=M.map(v=>v.map(x=>mod(x,p))),P=[],r=0;
 for(let j=0;j<n;j++){let i=A.findIndex((v,i)=>i>=r&&v[j]!==0);if(i<0)continue;[A[i],A[r]]=[A[r],A[i]];let u=inv(A[r][j],p);A[r]=A[r].map(x=>mod(x*u,p));for(let k=0;k<A.length;k++)if(k!==r){let a=A[k][j];A[k]=A[k].map((x,l)=>mod(x-a*A[r][l],p))}P.push(j);r++}
 return {A,P,r}
}
function forms(n){let F=[];for(let i=0;i<n;i++){let f=Array(n).fill(0);f[i]=1;F.push(f);for(let j=i+1;j<n;j++){let f=Array(n).fill(0);f[i]=1;f[j]=-1;F.push(f)}}return F}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function model(M,n,p,F){const {A,P,r}=rref(M,n,p),basis=[];for(let j=0;j<n;j++)if(!P.includes(j)){let v=Array(n).fill(0);v[j]=1;P.forEach((k,i)=>v[k]=mod(-A[i][j],p));basis.push(v)}
 const fs=F.map(f=>basis.map(v=>mod(dot(v,f),p))),last=fs.map(v=>v.findLastIndex(x=>x!==0));if(last.some(i=>i<0))return null;
 let c=[],y=Array(n).fill(0);for(let i=0;i<basis.length;i++){let forbidden=new Set;for(let k=0;k<fs.length;k++)if(last[k]===i){let v=fs[k],s=c.reduce((a,x,j)=>a+x*v[j],0);forbidden.add(mod(-s*inv(v[i],p),p))}
 let z=0;while(forbidden.has(z)&&z<p)z++;if(z>=p)return null;
 c.push(z);y=y.map((x,j)=>mod(x+z*basis[i][j],p))}
 assert(M.every(v=>mod(dot(v,y),p)===0),'zero row');assert(y.every(x=>x!==0)&&new Set(y).size===n,'injective');
 return y
}
function prime(p){for(let d=2;d*d<=p;d++)if(p%d===0)return false;return p>1}
function family(n){let N=n*(n+1)/2,k=Math.floor(n*(N+1)/2)+1,out=[];for(let p=N+1;out.length<k;p++)if(prime(p))out.push(p);return out}
function zeroRows(A,q){let n=A.length,rows=[];for(let s=1;s<(1<<n);s++){let v=A.map((x,i)=>(s>>i)&1);if(mod(dot(A,v),q)===0)rows.push(v)}return rows}
let seed=1234567;const rnd=n=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)%n;
let count=0,eligible=0,models=0,firstFail=0,anyAfterFailure=0,rigid=0,rankTransfer=0,large=0;
function test(M,n,q){const F=forms(n),r=Qrank(M,n),ok=F.every(f=>Qrank([...M,f],n)>r);count++;
 if(!ok){rigid++;if(q!=null&&BigInt(q)**2n>BigInt(n)**BigInt(n))throw Error("automatic rank failure");return}eligible++;
 let fam=family(n),y=null,which=null;
 for(let p of fam){if((y=model(M,n,p,F))){which=p;break;}firstFail++}
 assert(y!=null,'family failed');models++;if(which!==fam[0])anyAfterFailure++;
 if(q!=null&&BigInt(q)**2n>BigInt(n)**BigInt(n))rankTransfer++;
}
for(let n=2;n<=8;n++)for(let j=0;j<90;j++){let M=Array.from({length:rnd(n+3)},()=>Array.from({length:n},()=>rnd(2)));test(M,n,null)}
for(let q of [7,11,13,17,19,23,29,31,37,97,1009,10007])for(let n=2;n<=Math.min(q-1,8);n++)for(let j=0;j<40;j++){let A=[];while(A.length<n){let x=1+rnd(q-1);if(!A.includes(x))A.push(x)}test(zeroRows(A,q),n,q);large+=BigInt(q)**2n>BigInt(n)**BigInt(n)}
console.log({count,eligible,models,rigid,failedPrimeAttempts:firstFail,alternativeAfterFailure:anyAfterFailure,rankTransfer,large});
