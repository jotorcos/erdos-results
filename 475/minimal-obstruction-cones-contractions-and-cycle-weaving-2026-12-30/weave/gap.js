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

function isarc(b,m){if(b===0||b===(1<<m)-1)return true;let changes=0;for(let i=0;i<m;i++)if((b>>i&1)!==(b>>((i+1)%m)&1))changes++;return changes===2}
function avgBalanced(T){let {k,m,n,scale,weights}=T,V=1<<m,c=0;for(let [key,w] of weights){let l=Math.floor(key/V),b=key%V,beta=pop(b),alpha=l-beta;if(beta===0||beta===m||alpha===0||alpha===k)continue;if(!isarc(b,m))continue;c+=Math.max(0,n-Math.abs(m*alpha-k*beta))*w}return [c,m*scale]}
function balanced(k,m){let n=k+m,j=0;return Array.from({length:n},(_,i)=>Math.floor((i+1)*k/n)>Math.floor(i*k/n)?-1:j++)}
function rot(v,m,r){return v.map(x=>x<0?x:(x+r)%m)}
function avgGeneric(T){let {k,m,n,scale,weights}=T,V=1<<m,den=bin(n,m)-n,total=0; // E numerator * m*scale*den ; exact integer formula
 for(let [key,w] of weights){let l=Math.floor(key/V),b=key%V,beta=pop(b),alpha=l-beta;if(beta===0||beta===m||alpha===0||alpha===k||!isarc(b,m))continue;
 total+=(n*bin(l,beta)*bin(n-l,m-beta)-2*n)*w;
 }return [total,den*m*scale]}

function gapCost(v,T){let {k,m,n,weights}=T,V=1<<m,starts=Array(m),g=Array(m);for(let i=0;i<n;i++)if(v[i]>=0)starts[v[i]]=i;for(let i=0;i<m;i++)g[i]=(starts[(i+1)%m]-starts[i]-1+n)%n;let c=0;
 for(let [key,w] of weights){let l=Math.floor(key/V),b=key%V,beta=pop(b),alpha=l-beta;
 if(beta===0||beta===m||alpha===0||alpha===k){ // only original pure possible, B contiguous iff only one nonzero gap
 if(alpha===k&&beta===0&&g.filter(x=>x>0).length===1)c+=w;continue;}
 if(!isarc(b,m))continue;let i=0;while(!(b>>i&1)||(b>>((i+m-1)%m)&1))i++;let h=0;for(let j=0;j<beta-1;j++)h+=g[(i+j)%m];let R=alpha-h,A=g[(i+m-1)%m],B=g[(i+beta-1)%m];let q=Math.max(0,Math.min(A,R)-Math.max(0,R-B)+1);c+=q*w;}return c}
let cases=0,tests=0;for(let [p,k,m] of [[17,4,7],[19,4,8],[23,5,8],[37,6,8]]){for(let z=0;z<3000;z++){let g=gen(k,m,p);if(!g)continue;let [D,B]=g,T=table(D,B,p);cases++;for(let j=0;j<30;j++){let v=perm(Array(k).fill(-1).concat(Array(m).fill(-2)));let b=0,r=rnd(m);v=v.map(x=>x===-2?(b++ +r)%m:x);let c=cost(v,T),d=gapCost(v,T);if(c!==d)throw Error([p,k,m,v,c,d]);tests++}}}text({cases,tests,seed})
