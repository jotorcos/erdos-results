function enumerateInv(n,fn){
 let inv=new Int16Array(n),perm=new Int16Array(n),U=0;
 function rec(j){if(j===n){for(let k=0;k<n;k++)perm[inv[k]]=k;fn(perm);return}
 for(let d=1;d<n-1;d+=2){let i=(j+d)%n;if(U>>i&1)continue;U|=1<<i;inv[j]=i;rec(j+1);U^=1<<i}
 }rec(0)
}
function canonicalPerm(p){let n=p.length;for(let r=1;r<n;r++){
 for(let i=0;i<n;i++){let a=(p[(i+r)%n]-r+n)%n;if(a<p[i])return false;if(a>p[i])break}
 }return true}
function depDFS(p){
 let n=p.length,adj=Array.from({length:n},(_,i)=>(1<<i)|(1<<((i+1)%n))|(1<<((i+n-1)%n)));
 function visit(start,i,taken){for(let j of [p[i],(p[i]+n-1)%n]){
   if(j===start)return true;
   if(j<start||(taken&adj[j]))continue;
   if(visit(start,j,taken|1<<j))return true;
 }return false}
 for(let i=0;i<n;i++)if(visit(i,i,1<<i))return true;return false
}
function mod(a,p){let r=a%p;return r<0?r+p:r}
function inv(a,p){let old=p,r=a,t0=0,t1=1;while(r){let q=Math.floor(old/r);[old,r]=[r,old%r];[t0,t1]=[t1,t0-q*t1]}if(old!==1)throw Error('not invertible');return mod(t0,p)}
function matrix(permutation){let n=permutation.length,M=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++){M[i][i]=1;M[i][(i+1)%n]=1;M[i][permutation[i]]=-1}return M}
function eliminate(A,p){let M=A.map(r=>r.map(z=>mod(z,p))),n=M.length,h=0,cols=[],det=1;
 for(let j=0;j<n;j++){let i=h;while(i<n&&!M[i][j])i++;if(i===n)continue;if(i!==h){[M[i],M[h]]=[M[h],M[i]];det=p-det}
 let c=M[h][j];det=det*c%p;let u=inv(c,p);for(let l=j;l<n;l++)M[h][l]=M[h][l]*u%p;
 for(let i=h+1;i<n;i++){let x=M[i][j];if(x)for(let l=j;l<n;l++)M[i][l]=mod(M[i][l]-x*M[h][l],p)}
 cols.push(j);h++;
 }
 let free=[];for(let i=0;i<n;i++)if(!cols.includes(i))free.push(i);
 if(free.length===1){let v=Array(n).fill(0);v[free[0]]=1;for(let i=h-1;i>=0;i--){let j=cols[i],x=0;for(let l=j+1;l<n;l++)x=mod(x+M[i][l]*v[l],p);v[j]=mod(-x,p)}return {det:0,nullity:1,v}}
 return {det:free.length?0:det,nullity:free.length}
}
function factors(z,n){let out=[];for(let p=n+2;p<=Math.abs(z);p++){if(z%p)continue;let is=true;for(let d=2;d*d<=p;d++)if(p%d===0){is=false;break}if(is)out.push(p)}return out}
function zeroGroups(v,p){let n=v.length,N=1<<n,buckets=Array.from({length:p},()=>[]);for(let m=0;m<N;m++){let s=0;for(let i=0;i<n;i++)if(m>>i&1)s+=v[i];buckets[s%p].push(m)}return buckets}
function localCompat(v,p,B){let n=v.length,Z=B[0];for(let i=0;i<n;i++)if((v[i]+v[(i+1)%n])%p===0)return false;for(let a of Z)for(let b of Z){let x=a&b;if(x&&!(x&(x-1))){let i=31-Math.clz32(x),j=(i+1)%n,k=(i+n-1)%n;if(!((a|b)>>j&1)||!((a|b)>>k&1))return false}}return true}
function literalIsolation(v,p,B){let n=v.length,cert=0,comparisons=0;for(let alpha=1;alpha<p;alpha++)if(B[alpha].length){let ok=false;
 for(let S of B[alpha]){for(let T of B[alpha]){comparisons++;let x=S&~T;if(x&&!(x&(x-1))){let i=31-Math.clz32(x),j=(i+1)%n,k=(i+n-1)%n;let y=T&~S;if(y>>j&1||y>>k&1){ok=true;break}}}if(ok)break}if(!ok)throw Error('unisolated sum '+alpha+' '+JSON.stringify(v));cert++}
return {cert,comparisons}}
function literalOrder(v,p){let n=v.length,visited=new Set([0]),indices=[],used=0,nodes=0;function rec(s){nodes++;if(indices.length===n-1){let i=0;while(used>>i&1)i++;if((s+v[i])%p===0){indices.push(i);return true}return false}for(let i=0;i<n;i++)if(!(used>>i&1)){let t=(s+v[i])%p;if(visited.has(t))continue;visited.add(t);used|=1<<i;indices.push(i);if(rec(t))return true;indices.pop();used^=1<<i;visited.delete(t)}return false}if(!rec(0))throw Error('no order');let order=indices.map(i=>v[i]);let s=0,P=new Set([0]);for(let i=0;i<n-1;i++){s=(s+order[i])%p;if(P.has(s))throw Error('invalid order');P.add(s)}if((s+order[n-1])%p!==0)throw Error('invalid closing');return {nodes,order}}
function audit(n){let s={n,perms:0,reps:0,weight:0,arithmetic:0,tests:0,singular:0,rank1:0,distinct:0,compatible:0,cert:0,comparisons:0,nodes:0,witnesses:[],maxDet:0,detSum:0};let P=65521;for(let q=2;q*q<=P;q++)if(P%q===0)throw Error('bad modulus');if(2*3**(n/2)>=P)throw Error('bound');
 enumerateInv(n,perm=>{s.perms++;if(!canonicalPerm(perm))return;s.reps++;
 let period=n;for(let r=1;r<n;r++)if(perm.every((v,i)=>v===(perm[(i+r)%n]-r+n)%n)){period=r;break}s.weight+=period;
 if(depDFS(perm))return;s.arithmetic++;
 let A=matrix(perm),res=eliminate(A,P);if(res.nullity){s.singular++;throw Error('singular survivor not certified')}
 let det=res.det>P/2?res.det-P:res.det;s.detSum+=det;s.maxDet=Math.max(s.maxDet,Math.abs(det));
 for(let p of factors(det,n)){s.tests++;let {v,nullity}=eliminate(A,p);if(nullity!==1)throw Error('not rank1');s.rank1++;
 if(!v.every(Boolean)||new Set(v).size!==n)continue;s.distinct++;
 if(v.some((a,i)=>(a+v[(i+1)%n]-v[perm[i]])%p!==0))throw Error('bad relation');
 let B=zeroGroups(v,p);if(!localCompat(v,p,B))continue;s.compatible++;
 let {cert,comparisons}=literalIsolation(v,p,B),{nodes,order}=literalOrder(v,p);s.cert+=cert;s.comparisons+=comparisons;s.nodes+=nodes;
 s.witnesses.push({p,v,perm:Array.from(perm),cert,order})
 }
 });if(s.weight!==s.perms)throw Error('rotation orbit count');return s}

for(let n of (process.argv.slice(2).length?process.argv.slice(2).map(Number):[3,5,7,9,11,13,15]))console.log(JSON.stringify(audit(n)));
