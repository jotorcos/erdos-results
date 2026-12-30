// Phase145 root independent literal disjointness and short-relations test.
function test(A,p){let n=A.length, buckets=Array.from({length:p},()=>[]), rows=[], mark=new Set(A);
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let s=(A[i]+A[j])%p;buckets[s].push([i,j]);if(!s)rows.push([i,j]);for(let k=j+1;k<n;k++){let t=(s+A[k])%p;if(!t)rows.push([i,j,k]);for(let l=k+1;l<n;l++)if((t+A[l])%p===0)rows.push([i,j,k,l]);}}
let disconnected=0, witness=null;
for(let s=1;s<=((p-1)/2);s++){let X=buckets[s],Y=buckets[p-s],seen=new Set(), go=[0];if(!X.length||!Y.length){disconnected++;witness??=s;continue}seen.add(0);for(let z=0;z<go.length;z++){let u=go[z],I=u<X.length?X[u]:Y[u-X.length],L=u<X.length?Y:X,off=u<X.length?X.length:0;for(let j=0;j<L.length;j++){let V=L[j];if(I.every(i=>!V.includes(i))&&!seen.has(off+j)){seen.add(off+j);go.push(off+j)}}}if(seen.size!==X.length+Y.length){disconnected++;witness??=s}}
function rank(q){let B=Array(n).fill(null),r=0; const mod=x=>((x%q)+q)%q;function inv(x){let z=1,k=q-2;while(k){if(k&1)z=z*x%q;x=x*x%q;k>>=1}return z}for(let row of rows){let a=Array(n).fill(0);for(let i of row)a[i]=1;for(let i=0;i<n;i++)if(a[i]){if(B[i]){let t=a[i];for(let j=i;j<n;j++)a[j]=mod(a[j]-t*B[i][j])}else{let z=inv(a[i]);for(let j=i;j<n;j++)a[j]=a[j]*z%q;B[i]=a;r++;break;}}if(r===n)break}return r}
return {disconnected,witness,rp:rank(p),rq:rank(65521)};
}
let res={},examples={},seed=7351843;function rng(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k;}
function record(A,p){let n=A.length,d=2*n-p,key=p+','+d;let row=res[key]??={sets:0,graphFail:0,modPFail:0,fullQUncertified:0};row.sets++;let r=test(A,p);if(r.disconnected){row.graphFail++;examples['graph'+key]??={A,r};}if(r.rp!==n-1){row.modPFail++;examples['rank'+key]??={A,r};}if(r.rq!==n){row.fullQUncertified++;examples['aux'+key]??={A,r};}if(d>=9&&(r.disconnected||r.rp!==n-1||r.rq!==n))throw Error(JSON.stringify({A,p,r}));}
for(let p of [7,11,13,17,19])for(let m=1;m<(1<<(p-1));m++){let A=[];for(let j=0;j<p-1;j++)if(m&(1<<j))A.push(j+1);let d=2*A.length-p;if(d>=1&&d<=11)record(A,p)}
for(let p of [23,29,31,37,47,59,101])for(let d of [1,3,5,7,9,11])for(let z=0;z<200;z++){let n=(p+d)/2,A=Array.from({length:p-1},(_,i)=>i+1);for(let i=0;i<n;i++){let j=i+rng(A.length-i);[A[i],A[j]]=[A[j],A[i]]}record(A.slice(0,n).sort((a,b)=>a-b),p)}
console.log(JSON.stringify({res,examples},null,2));