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

function bothTables(D,B,p){let k=D.length,m=B.length,n=k+m,vals=D.concat(B),ss=new Int32Array(1<<n),weights=new Map;for(let s=1;s<(1<<n)-1;s++){let bit=s&-s,idx=31-Math.clz32(bit);ss[s]=(ss[s^bit]+vals[idx])%p;if(ss[s]||!(s&1))continue;let da=s&((1<<k)-1),bm=s>>k,a=pop(da),b=pop(bm);if(a===0||a===k||b===0||b===m||!isarc(da,k)||!isarc(bm,m))continue;let key=a*m+b;weights.set(key,(weights.get(key)||0)+1)}
return {k,m,n,weights}}
function bothBalance(T){let {k,m,n,weights}=T,c=0;for(let [key,w] of weights){let a=Math.floor(key/m),b=key%m;c+=w*Math.max(0,n-Math.abs(m*a-k*b))}return [c,k*m]}
function bothGeneric(T){let {k,m,n,weights}=T,den=bin(n,m)-n,c=0;for(let [key,w] of weights){let a=Math.floor(key/m),b=key%m,l=a+b;c+=w*n*(bin(l,b)*bin(n-l,m-b)-2)}return [c,den*k*m]}
function litRot(D,B,v,r,s,p){let sum=0,F=new Map([[0,1]]),cnt=0,j=0;for(let i=0;i<v.length-1;i++){sum=(sum+(v[i]<0?D[(j++ +r)%D.length]:B[(v[i]+s)%B.length]))%p;cnt+=(F.get(sum)||0);F.set(sum,(F.get(sum)||0)+1)}return cnt}
function gen2(k,m,p){let a=perm(Array.from({length:p-1},(_,i)=>i+1)),D=a.slice(0,k-1);let x=(p-D.reduce((s,v)=>(s+v)%p,0))%p;if(!x||D.includes(x))return null;D.push(x);if(!cyc(D,p))return null;let b=a.filter(x=>!D.includes(x)).slice(0,m-1),y=(p-b.reduce((s,v)=>(s+v)%p,0))%p;if(!y||D.includes(y)||b.includes(y))return null;b.push(y);if(!cyc(b,p))return null;return [D,b]}

function hist(X,p){let n=X.length,H=Array.from({length:n},()=>new Map);for(let i=0;i<n;i++){let s=0;for(let a=1;a<n;a++){s=(s+X[(i+a-1)%n])%p;H[a].set(s,(H[a].get(s)||0)+1)}}return H}
function hcaps(D,B,p){let k=D.length,m=B.length,n=k+m,HD=hist(D,p),HB=hist(B,p),bc=0,gc=0;for(let a=1;a<k;a++)for(let b=1;b<m;b++){let c=0;for(let [s,v] of HD[a])c+=v*(HB[b].get((p-s)%p)||0);bc+=c*Math.max(0,n-Math.abs(m*a-k*b));gc+=c*n*(bin(a+b,b)*bin(n-a-b,m-b)-2)}return [bc,gc]}
let tests=0,large=0;for(let [p,k,m] of [[17,4,7],[37,6,8],[61,7,10],[101,7,9],[401,6,8]]){for(let z=0;z<1000;z++){let g=gen2(k,m,p);if(!g)continue;let [D,B]=g,T=bothTables(D,B,p),[b,bd]=bothBalance(T),[g1,gd]=bothGeneric(T),[x,y]=hcaps(D,B,p);if(x!==2*b||y!==2*g1)throw Error('hist mismatch');tests++}}
text({tests})
