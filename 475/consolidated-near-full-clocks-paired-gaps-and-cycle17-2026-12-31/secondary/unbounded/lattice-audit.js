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
function det(A){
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

function matrix(p){let n=p.length;return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>(i===j?1:0)+((i+1)%n===j?1:0)-(p[i]===j?1:0)))}
function adjCol(A,i){return A.map((_,j)=>((i+j)%2?-1:1)*det(A.filter((_,k)=>k!==i).map(row=>row.filter((_,k)=>k!==j))))}
function mod(a,p){return (a%p+p)%p}
function explicit(p){let n=p.length,N=1<<n,A=matrix(p),detA=det(A),adj=A.map((_,i)=>adjCol(A,i)),all=N-1;if(!detA)throw Error('singular');for(let j=0;j<n;j++)for(let i=0;i<n;i++)if(A[i].reduce((s,z,k)=>s+z*adj[j][k],0)!==(i===j?detA:0))throw Error('adj identity');
 let mods=adj.map(c=>{let s=new Int32Array(N);for(let m=1;m<N;m++){let b=m&-m;s[m]=mod(s[m^b]+c[Math.log2(b)],Math.abs(detA))}return s}),key=m=>mods.map(s=>s[m]).join(','),zero=key(0);
 function cert(S,T){let w=Array.from({length:n},(_,i)=>(S>>i&1)-(T>>i&1)),q=adj.map(c=>c.reduce((s,z,i)=>s+z*w[i],0));if(q.some(z=>z%detA))throw Error('nonintegral cert');q=q.map(z=>z/detA);for(let j=0;j<n;j++)if(q.reduce((s,z,i)=>s+z*A[i][j],0)!==w[j])throw Error('bad certificate')}
 let inv=new Map,pairs=Array.from({length:n},(_,i)=>(1<<i)|(1<<((i+1)%n)));for(let i=0;i<n;i++)inv.set(p[i],pairs[i]);
 let rules=[],ruleTests=0;for(let x=0;x<n;x++){let X=1<<x,nei=(1<<((x+1)%n))|(1<<((x+n-1)%n)),Q=[{m:X,j:x}],seen=new Set([""+X+","+x]),rset=new Set;
 for(let h=0;h<Q.length;h++){let {m,j}=Q[h];if(!(m&X)&&(m&nei))rset.add(m);let b=inv.get(j),R=m^(1<<j);if((R&b)||(b&X))continue;let T=R|b;for(let k=0;k<n;k++)if(b>>k&1){let id=T+","+k;if(!seen.has(id)){seen.add(id);Q.push({m:T,j:k})}}}
 for(let D of rset){cert(X,D);ruleTests++;rules.push({X,D})}}
 let first=new Map(),safe=[];for(let S=0;S<N;S++){let T=all^S,fail=false;for(let {X,D} of rules)if(((S&X)&&!(S&D))||((T&X)&&!(T&D))){fail=true;break}if(fail){first.set(key(S),S)}else safe.push(S)}
 let proofs=0,zeros=0;for(let S of safe){let t=key(S);if(t===zero){cert(S,0);zeros++;continue}let T=first.get(t);if(T===undefined)throw Error('unknown quotient class');cert(S,T);proofs++}
 return {rules:ruleTests,safe:safe.length,proofs,zeros,adj:adj.length,classes:first.size}
}
let out=[];for(let n of (process.argv.slice(2).length?process.argv.slice(2).map(Number):[3,5,7,9,11,13])){let s={n,kept:0,rules:0,safe:0,proofs:0,zeros:0,adj:0,classes:0};enumerateInv(n,p=>{if(!canonicalPerm(p)||depDFS(p))return;s.kept++;let z=explicit(p);for(let k of Object.keys(z))s[k]+=z[k]});out.push(s)}console.log(JSON.stringify(out))
