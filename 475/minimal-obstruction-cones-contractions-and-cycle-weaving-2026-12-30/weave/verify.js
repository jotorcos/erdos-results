// deterministic seeded V8; exact weights scaled by lcm of binomial(k,a).
let seed=150137; function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function perm(a){for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function pop(x){let c=0;while(x){x&=x-1;c++}return c}
function bin(n,k){let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return Math.round(x)}
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function masks(n,k,s=0,b=0,o=[]){if(!k){o.push(b);return o}for(let i=s;i<=n-k;i++)masks(n,k-1,i+1,b|(1<<i),o);return o}
function table(D,B,p){let k=D.length,m=B.length,n=k+m,vals=D.concat(B);let ss=new Int32Array(1<<n),weights=new Map(),scale=1;for(let i=0;i<=k;i++){let b=bin(k,i);scale=scale/gcd(scale,b)*b}
for(let s=1;s<(1<<n)-1;s++){let bit=s&-s,idx=31-Math.clz32(bit);ss[s]=(ss[s^bit]+vals[idx])%p;if(ss[s]||!(s&1))continue; let a=pop(s&((1<<k)-1)), b=s>>k, l=pop(s),key=l*(1<<m)+b; weights.set(key,(weights.get(key)||0)+scale/bin(k,a));}
return {k,m,n,scale,weights}}
function cost(layout,T){let {k,m,n,weights}=T,V=1<<m,c=0;for(let i=0;i<n;i++){let b=0;for(let l=1;l<n;l++){let x=layout[(i+l-1)%n];if(x>=0)b|=1<<x;c+=weights.get(l*V+b)||0;}}return c}
function costBoth(layout,T){ // representative has first D member; target orientation included once
 return cost(layout,T)
}
function bestone(T){let {k,m,n}=T,c=Infinity;for(let r=0;r<m;r++){let q=Array(k).fill(-1).concat(Array.from({length:m},(_,j)=>(r+j)%m));for(let i=1;i<k-1;i++)for(let j=k;j<n;j++){let v=q.slice();[v[i],v[j]]=[v[j],v[i]];c=Math.min(c,cost(v,T))}}return c}
function bestweave(T,cache){let {k,m,n}=T,c=Infinity,best=null;for(let b of cache){if(!(b&1))continue;let v=[],j=0;for(let i=0;i<n;i++)v.push(b>>i&1?j++:-1);let x=cost(v,T);if(x<c){c=x;best=v}if(x<T.scale)return [x,v]}return [c,best]}
function atom(a,p){let q=[0];for(let x of a)q=q.concat(q.map(y=>(x+y)%p));return q[q.length-1]===0&&q.slice(1,-1).every(x=>x)}
function cyc(a,p){let s=0,S=new Set([0]);for(let i=0;i<a.length-1;i++){s=(s+a[i])%p;if(S.has(s))return false;S.add(s)}return (s+a[a.length-1])%p===0}
function gen(k,m,p){let a=perm(Array.from({length:p-1},(_,i)=>i+1)),D=a.slice(0,k-1);let x=(p-D.reduce((s,v)=>(s+v)%p,0))%p;if(!x||D.includes(x))return null;D.push(x);if(!atom(D,p))return null;let b=a.filter(x=>!D.includes(x)).slice(0,m-1),y=(p-b.reduce((s,v)=>(s+v)%p,0))%p;if(!y||D.includes(y)||b.includes(y))return null;b.push(y);if(!cyc(b,p))return null;return [D,b]}
function literal(D,B,v,p){let s=0,S=new Set([0]),j=0;for(let i=0;i<v.length-1;i++){s=(s+(v[i]<0?D[j++]:B[v[i]]))%p;if(S.has(s))return false;S.add(s)}return true}

function perms(a){if(a.length===0)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(y=>[x,...y]))}
function literalCollisions(D,B,v,p){let s=0,j=0,f=new Map([[0,1]]),cnt=0;for(let i=0;i<v.length-1;i++){s=(s+(v[i]<0?D[j++]:B[v[i]]))%p;cnt+=(f.get(s)||0);f.set(s,(f.get(s)||0)+1)}return cnt}
let trials=0,permutations=0,strict=0,examples=[];for(let [p,k,m] of [[17,4,7],[19,4,8],[29,5,8],[37,6,8]]){let cache=masks(k+m,m),local=0;for(let z=0;z<12000&&local<15;z++){let g=gen(k,m,p);if(!g)continue;let [D,B]=g,T=table(D,B,p),x=bestone(T);if(x<T.scale)continue;let [y,v]=bestweave(T,cache);if(y>=T.scale)continue;let tot=0,good=0,witness=null,ps=perms(D);for(let d of ps){let c=literalCollisions(d,B,v,p);tot+=c;if(!c){good++;if(!witness){let j=0;witness=v.map(x=>x<0?d[j++]:B[x])}}}if(tot*T.scale!==y*ps.length)throw Error('wrong literal expectation');if(!good)throw Error('empty success');permutations+=ps.length;strict++;local++;if(examples.length<5)examples.push({p,D,B,scale:T.scale,single:x,multi:y,v,good,total:ps.length,witness})}text({p,k,m,local})}text({strict,permutations,examples})
