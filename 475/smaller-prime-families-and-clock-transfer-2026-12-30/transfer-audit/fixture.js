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

const n=100, fam=family(n), p0=fam[0]; const vals=[],eq=[];
function value(a){if(!vals.includes(a))vals.push(a);return a}
function rel(a,b,c){assert(a!==b&&c!==a&&c!==b&&a+b===c,'invalid relation');[a,b,c].forEach(value);eq.push([a,b,c]);}
[1,2].forEach(value);rel(1,2,3);rel(1,3,4);rel(1,4,5);rel(2,3,5);
let x=1;for(let bit of p0.toString(2).slice(1)){if(x<3){x=2*x+Number(bit);assert(vals.includes(x),'base');continue}
 if(bit==="1"){rel(x,1,x+1);rel(x,x+1,2*x+1);x=2*x+1}
 else{rel(x-1,1,x);rel(x,x-1,2*x-1);rel(2*x-1,1,2*x);x=2*x}}
assert(x===p0,'target');
while(vals.length<n/2){let z=Math.max(...vals);rel(z,1,z+1)}
assert(vals.length===n/2,'size');let V=[...vals,...vals.map(x=>-x)];
const rows=[];for(let v of vals){let a=Array(n).fill(0);a[V.indexOf(v)]=a[V.indexOf(-v)]=1;rows.push(a)}
for(let [a,b,c] of eq){let r=Array(n).fill(0);[a,b,-c].forEach(v=>r[V.indexOf(v)]=1);rows.push(r)}
assert(Qrank(rows,n)===n-1,'rank');assert(rows.every(r=>dot(r,V)===0),'integer kernel');
const F=forms(n);assert(model(rows,n,p0,F)==null,'first prime must fail');
let p1=fam.find(p=>V.every(x=>mod(x,p)!==0)&&new Set(V.map(x=>mod(x,p))).size===n);
assert(p1>p0,'alternative');
const y=model(rows,n,p1,F);assert(y!=null,'greedy alternative');
let q=1000003;assert(prime(q)&&vals.reduce((s,x)=>s+x,0)<q,'literal q');
assert(new Set(V.map(x=>mod(x,q))).size===n,'literal distinct');

function orderValid(A,p,ord){let s=0,S=new Set([0]);for(let i=0;i<ord.length;i++){s=mod(s+A[ord[i]],p);if(i+1===ord.length){if(s!==0)return false}else if(S.has(s))return false;S.add(s)}return true}
let ord=null,tries=0;for(let t=0;t<10000;t++){let o=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=rnd(i+1);[o[i],o[j]]=[o[j],o[i]]}tries++;if(orderValid(y,p1,o)){ord=o;break}}
assert(ord!=null&&orderValid(V,q,ord),'both literal cyclic certificates');
console.log(JSON.stringify({n,p0,p1,q,vals,rank:n-1,rows:rows.length,positiveSum:vals.reduce((s,x)=>s+x,0),firstModel:y,tries,ord,originalOrder:ord.map(i=>mod(V[i],q)),modelOrder:ord.map(i=>y[i])},null,2));
