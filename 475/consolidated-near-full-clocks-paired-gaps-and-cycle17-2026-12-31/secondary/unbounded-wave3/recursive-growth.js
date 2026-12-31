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
let out=[],cur=[[2,0,1]];
for(let n=5;n<=17;n+=2){let next=new Map,trial=0,pass=0;for(let p of cur)for(let k=0;k<p.length;k++)for(let i=0;i<p.length;i++){trial++;let q=grow(p,k,i);if(!q)continue;pass++;for(let z of [q,reverse(q)]){let c=canonicalize(z);next.set(c.join(','),c)}}let s={n,prev:cur.length,trial,pass,generated:next.size};if(n<=13){let M=masks(n),full=0,miss=0;enumerate(n,p=>{if(cyclicCanonical(p)&&!depBad(p,M)){full++;if(!next.has(p.join(',')))miss++}});s.full=full;s.miss=miss}
 out.push(s);cur=[...next.values()]
}console.log(JSON.stringify({out,last:cur.slice(0,100)}))
