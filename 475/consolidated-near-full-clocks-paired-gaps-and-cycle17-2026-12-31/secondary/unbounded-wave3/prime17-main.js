function masks(n){let out=[];for(let m=1;m<(1<<n);m++){if((m&(m<<1))||((m&1)&&(m>>(n-1)&1)))continue;let list=[];for(let i=0;i<n;i++)if(m>>i&1)list.push(i);if(list.length<2)continue;out.push({m,list,endpoint:m|((m<<1)&((1<<n)-1))|(m>>(n-1))})}out.sort((a,b)=>a.list.length-b.list.length);return out;}
function enumerate(n,f){let perm=[],used=0;function rec(){let i=perm.length;if(i===n){f(perm);return}for(let j=1;j<n-1;j+=2){let z=(i-j+n)%n;if(used>>z&1)continue;perm.push(z);used|=1<<z;rec();used^=1<<z;perm.pop()}}rec()}
function cyclicCanonical(p){let n=p.length;let d=p.map((v,i)=>(v-i+n)%n);for(let r=1;r<n;r++){for(let j=0;j<n;j++){let v=d[(r+j)%n];if(v<d[j])return false;if(v>d[j])break}}return true}
function depBad(perm,M){for(let {list,endpoint} of M){if(list.every(i=>endpoint>>perm[i]&1))return list.length}return 0}
function depDFS(p){
 let n=p.length,adj=Array.from({length:n},(_,i)=>(1<<i)|(1<<((i+1)%n))|(1<<((i+n-1)%n)));
 function visit(start,i,taken){for(let j of [p[i],(p[i]+n-1)%n]){
   if(j===start)return true;if(j<start||(taken&adj[j]))continue;if(visit(start,j,taken|1<<j))return true;
 }return false}
 for(let i=0;i<n;i++)if(visit(i,i,1<<i))return true;return false
}

function canonicalize(p){let n=p.length,d=p.map((v,i)=>(v-i+n)%n),best=d.slice();for(let r=1;r<n;r++){for(let j=0;j<n;j++){let v=d[(j+r)%n];if(v<best[j]){best=Array.from({length:n},(_,i)=>d[(i+r)%n]);break}if(v>best[j])break}}return best.map((x,i)=>(x+i)%n)}
function reverse(p){let n=p.length;return p.map((_,i)=>(n-p[(n-i-1)%n])%n)}
function grow(p,k,i){let n=p.length,N=n+2,sh=j=>j<k?j:j+2,q=Array(N);for(let t=0;t<n;t++)q[sh(t)]=sh(p[t]);let a=sh(i),b=sh(p[i]),x=k,y=k+1;q[a]=y;q[y]=x;q[x]=b;let d=(i,j)=>(j-i+N)%N;if(q.some((j,i)=>!d(i,j)||d(i,j)%2))return null;if(depDFS(q))return null;return q}
function generate(n){let cur=[[2,0,1]];for(let m=5;m<=n;m+=2){let next=new Map;for(let p of cur)for(let k=0;k<p.length;k++)for(let i=0;i<p.length;i++){let q=grow(p,k,i);if(!q)continue;for(let z of [q,reverse(q)]){let c=canonicalize(z);next.set(c.join(','),c)}}cur=[...next.values()]}return cur}function det(A){
 let M=A.map(r=>r.slice()),l=M.length,den=1,sign=1;
 for(let k=0;k<l-1;k++){
  let h=k;while(h<l&&!M[h][k])h++;
  if(h===l)return 0;
  if(h!==k){[M[h],M[k]]=[M[k],M[h]];sign=-sign}
  let x=M[k][k];for(let i=k+1;i<l;i++){for(let j=k+1;j<l;j++){let v=M[i][j]*x-M[i][k]*M[k][j];if(v%den)throw Error('nonexact Bareiss');M[i][j]=v/den;if(!Number.isSafeInteger(M[i][j]))throw Error('overflow')}M[i][k]=0}
  den=x
 }
 return sign*M[l-1][l-1]
}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let r=a%b;a=b;b=r}return a}
function rank(A){
 let M=A.map(r=>r.slice()),n=M.length,h=0,rs=Array.from({length:n},(_,i)=>i),pr=[],pc=[];
 for(let k=0;k<n&&h<n;k++){
  let j=h;while(j<n&&!M[j][k])j++;if(j===n)continue;
  if(j!==h){[M[h],M[j]]=[M[j],M[h]];[rs[h],rs[j]]=[rs[j],rs[h]]}
  pr.push(rs[h]);pc.push(k);let x=M[h][k];
  for(let i=h+1;i<n;i++)if(M[i][k]){let y=M[i][k];for(let j=k;j<n;j++)M[i][j]=x*M[i][j]-y*M[h][j];let g=M[i].reduce(gcd,0);if(g>1)M[i]=M[i].map(v=>v/g);if(M[i].some(v=>!Number.isSafeInteger(v)))throw Error('overflow rank')}
  h++
 }
 return {pr,pc}
}
function factors(d,min){
 let x=Math.abs(d),p=[];for(let i=2;i*i<=x;i++)if(x%i===0){if(i>=min)p.push(i);while(x%i===0)x/=i}if(x>=min)p.push(x);return p
}
function mod(a,p){return (a%p+p)%p}
function inv(x,p){let t=1;for(let e=p-2;e;e>>=1){if(e&1)t=t*x%p;x=x*x%p}return t}
function kernel(A,p){
 let n=A.length,M=A.map(r=>r.map(x=>mod(x,p))),h=0,cols=[];
 for(let k=0;k<n&&h<n;k++){
  let j=h;while(j<n&&!M[j][k])j++;if(j===n)continue;
  [M[h],M[j]]=[M[j],M[h]];let u=inv(M[h][k],p);M[h]=M[h].map(x=>x*u%p);
  for(let i=0;i<n;i++)if(i!==h&&M[i][k]){let c=M[i][k];for(let j=k;j<n;j++)M[i][j]=mod(M[i][j]-c*M[h][j],p)}
  cols.push(k);h++
 }
 let basis=[];for(let k=0;k<n;k++)if(!cols.includes(k)){let v=Array(n).fill(0);v[k]=1;cols.forEach((c,j)=>v[c]=mod(-M[j][k],p));basis.push(v)}return basis
}
function matrix(perm){let n=perm.length;return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>(i===j?1:0)+((i+1)%n===j?1:0)-(perm[i]===j?1:0)))}
function rationalKernel(A){
 let {pr,pc}=rank(A),n=A.length,r=pr.length,B=pr.map(i=>pc.map(j=>A[i][j])),den=det(B),basis=[];
 if(!den)throw Error('rank minor zero');
 for(let k=0;k<n;k++)if(!pc.includes(k)){
  let v=Array(n).fill(0);v[k]=den;
  for(let j=0;j<r;j++){let C=B.map((row,i)=>row.map((z,l)=>l===j?-A[pr[i]][k]:z));v[pc[j]]=det(C)}
  for(let row of A)if(row.reduce((s,x,i)=>s+x*v[i],0)!==0)throw Error('invalid kernel');
  basis.push(v)
 }
 return {den,basis,rank:r}
}
function forced(B){
 let sig=B[0].map((x,i)=>B.map(v=>v[i]).join(','));
 return sig.some(v=>!v.split(',').some(Number))||new Set(sig).size!==sig.length
}
function compat(A,p){
 let n=A.length,N=1<<n,s=new Int32Array(N),atoms=[];
 for(let m=1;m<N;m++){let b=m&-m;s[m]=p?mod(s[m^b]+A[31-Math.clz32(b)],p):s[m^b]+A[31-Math.clz32(b)];if(s[m]===0&&!atoms.some(a=>(a&m)===a))atoms.push(m)}
 let c=Array(n).fill(N-1);for(let a of atoms)for(let b of atoms){let x=a&b;if(x&&!(x&(x-1)))c[31-Math.clz32(x)]&=a|b}
 for(let i=0;i<n;i++){let j=(i+1)%n;if(!(c[i]>>j&1)||!(c[j]>>i&1)||mod(A[i]+A[j],p)===0)return false}
 return true
}
function rationalCompat(B){let n=B[0].length,N=1<<n,Z=[],atoms=[];for(let m=1;m<N;m++){let ok=B.every(v=>{let s=0;for(let i=0;i<n;i++)if(m>>i&1)s+=v[i];return s===0});if(ok){Z.push(m);if(!atoms.some(a=>(a&m)===a))atoms.push(m)}}for(let a of atoms)for(let b of atoms){let x=a&b;if(x&&!(x&(x-1))){let i=31-Math.clz32(x),j=(i+1)%n,k=(i+n-1)%n;if(!((a|b)>>j&1)||!((a|b)>>k&1))return false}}return true}
function searchB(B,p,f){let n=B[0].length,d=B.length,count=0,distinct=0,found=0;for(let j=0;j<d;j++){function rec(k,v){if(k===d){count++;if(v.every(Boolean)&&new Set(v).size===n){distinct++;if(f(v))found++}return}for(let x=0;x<p;x++)rec(k+1,v.map((z,i)=>(z+x*B[k][i])%p))}rec(j+1,B[j].slice())}return {count,distinct,found}}

function rulesTree(perm){let n=perm.length,rules=[],seen=new Set;for(let x=0;x<n;x++){let M=Array.from({length:(n-1)/2},(_,i)=>(x+2*i+1)%n),pred=new Map(M.map(i=>[perm[i],i])),tree=new Map;
 function leaf(i){if(tree.has(i))return tree.get(i);let D=0;for(let j of [i,(i+1)%n]){let v=pred.get(j);D|=v===undefined?1<<j:leaf(v)}tree.set(i,D);return D}for(let i of M){let o=perm[i],D=leaf(i),neighbors=(1<<((o+1)%n))|(1<<((o+n-1)%n)),key=o+":"+D;if(!(D>>o&1)&&(D&neighbors)&&!seen.has(key)){seen.add(key);rules.push([o,D])}}
 }return rules}
function cover(v,p,rules){let n=v.length,all=(1<<n)-1,L=(1n<<BigInt(p))-1n,R=v.map(BigInt),P=BigInt(p);
 function rot(a,k){if(k===0n)return a;return ((a<<k)&L)|(a>>(P-k))}
 function sums(m){let z=1n;for(let i=0;i<n;i++)if(m>>i&1)z|=rot(z,R[i]);return z}
 let target=sums(all)&~1n,forbid=0n;for(let [x,D] of rules){let F=all^((1<<x)|D),z=rot(sums(F),R[x]);forbid|=z;if((forbid&target)===target)return true}return false
}
function literalOrder(v,p){let n=v.length,seen=new Uint8Array(p),A=[],used=0,nodes=0;seen[0]=1;function rec(s){nodes++;if(nodes>200000)return false;if(A.length===n-1){let i=0;while(used>>i&1)i++;if((s+v[i])%p===0){A.push(i);return true}return false}for(let i=0;i<n;i++)if(!(used>>i&1)){let t=(s+v[i])%p;if(seen[t])continue;seen[t]=1;used|=1<<i;A.push(i);if(rec(t))return true;A.pop();used^=1<<i;seen[t]=0}return false}let ok=rec(0);if(!ok)return {nodes,order:null};let order=A.map(i=>v[i]),s=0,T=new Set([0]);for(let i=0;i<n-1;i++){s=(s+order[i])%p;if(T.has(s))throw Error('wrong order');T.add(s)}if((s+order.at(-1))%p)throw Error('wrong total');return {nodes,order}}
function verifyPatterns(n){let all=generate(n),s={n,classes:all.length,singular:0,maxDet:0,tests:0,forced:0,distinct:0,treeCovered:0,localIncompat:0,orderNodes:0,orderFailures:[],residual:[],singularOpen:[],hiRank:[],maxNull:0},idx=0;
 for(let perm of all){idx++;let A=matrix(perm),d=det(A);if(!d){s.singular++;let r=rationalKernel(A);if(!forced(r.basis))s.singularOpen.push({perm,r});d=r.den} s.maxDet=Math.max(s.maxDet,Math.abs(d));let rules=null;
 for(let p of factors(d,n+2)){s.tests++;let B=kernel(A,p);if(!B.length)throw Error('rank contradiction');s.maxNull=Math.max(s.maxNull,B.length);if(forced(B)){s.forced++;continue}if(B.length>1){s.hiRank.push({p,perm,B});continue}let v=B[0];s.distinct++;if(v.reduce((a,b)=>a+b,0)%p!==0)throw Error('wrong total');rules??=rulesTree(perm);
 if(cover(v,p,rules)){s.treeCovered++;let q=literalOrder(v,p);s.orderNodes+=q.nodes;if(!q.order)s.orderFailures.push({p,perm,v});continue}
 if(!compat(v,p)){s.localIncompat++;continue}
 s.residual.push({perm,v,p,rules:rules.length})}
 }
return s}
console.log(JSON.stringify(verifyPatterns(17)))
