function conv(A,B,p){let C=Array(p).fill(0n);for(let i=0;i<p;i++)if(A[i])for(let j=0;j<p;j++)if(B[j])C[(i+j)%p]+=A[i]*B[j];return C}
function choose(A,j,cb,B=[],i=0){if(j===0){cb(B);return}for(let k=i;k<=A.length-j;k++)choose(A,j-1,cb,[...B,A[k]],k+1)}
function binom(n,j){let t=1n;for(let i=1;i<=j;i++)t=t*BigInt(n+1-i)/BigInt(i);return t}
function fact(k){let a=1n;for(let j=2;j<=k;j++)a*=BigInt(j);return a}
let checks=0,sets=0,coords=0,maxratio=0;
for(let p of [5,7,11,13,17,19])for(let n=2;n<=Math.min(p-1,5);n++){
 let N=BigInt(n),P=BigInt(p-n),num=Array(4).fill(0n),C=0n;choose(Array.from({length:p-1},(_,i)=>i+1),n,S=>{C++;let A=Array(p).fill(0n);A[0]=N;for(let x of S)A[x]=1n;let theta=conv(A,A.map((_,i)=>A[(p-i)%p]),p),v=Array(p).fill(0n);v[0]=1n;for(let t=1;t<=4;t++){v=conv(v,theta,p);num[t-1]+=v[0]}});sets+=Number(C);
 for(let t=1;t<=4;t++){let den=(2n*N)**BigInt(2*t),z=0n;for(let k=0;k<=t;k++)z+=binom(t,k)**2n*fact(k)*N**BigInt(2*t-k); // cancellation numerator relative to den
 if(num[t-1]*P>C*(z*P+den))throw Error('mean bound '+p+','+n+','+t);checks++;coords+=Number(C);maxratio=Math.max(maxratio,Number(num[t-1]*P)/Number(C*(z*P+den)));}
}
console.log(JSON.stringify({exactMeanRows:checks,targetSets:sets,returnValues:coords,maxratio}));