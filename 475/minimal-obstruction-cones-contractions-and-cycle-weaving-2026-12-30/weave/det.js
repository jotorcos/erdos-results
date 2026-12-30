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

function choose(n,k){return k>=0&&k<=n?bin(n,k):0}
function cond(T,fix){let {k,m,n,scale,weights}=T,V=1<<m,full=(1<<n)-1,one=0,zero=0;for(let i=0;i<n;i++)if(fix[i]===1)one|=1<<i;else if(fix[i]===0)zero|=1<<i;let free=full^(one|zero), contiguous=[];for(let i=0;i<n;i++){let b=0;for(let j=0;j<m;j++)b|=1<<((i+j)%n);if((b&one)===one&&!(b&zero))contiguous.push(b)}
let M=choose(pop(free),m-pop(one))-contiguous.length;if(!M)return [0,0];let total=0;for(let [key,w] of weights){let l=Math.floor(key/V),b=key%V,beta=pop(b),alpha=l-beta;if(beta===0||beta===m||alpha===0||alpha===k||!isarc(b,m))continue;
for(let i=0;i<n;i++){let I=0;for(let j=0;j<l;j++)I|=1<<((i+j)%n);let count=choose(pop(free&I),beta-pop(one&I))*choose(pop(free&~I),m-beta-pop(one&~I));for(let c of contiguous)if(pop(c&I)===beta)count--;if(count<0)throw Error('negative');total+=count*w;}}
return [total,M*m*scale]}
function build(T){let {k,m,n}=T,fix=Array(n).fill(-1),v=cond(T,fix),a=avgGeneric(T);if(v[0]!==a[0]||v[1]!==a[1])throw Error('initial mismatch');for(let i=0;i<n;i++){fix[i]=0;let x=cond(T,fix);fix[i]=1;let y=cond(T,fix);if(!x[1]&&!y[1])throw Error('empty');if(x[0]+y[0]!==v[0]||x[1]+y[1]!==v[1])throw Error('partition');if(x[1]&&(!y[1]||x[0]*y[1]<=y[0]*x[1])){fix[i]=0;v=x}else v=y;}
let j=0,b=fix.map(x=>x===1?j++:-1),best=null,x=Infinity;for(let r=0;r<m;r++){let q=rot(b,m,r),c=cost(q,T);if(c<x){x=c;best=q}}if(x>=T.scale)throw Error('not strict');return best}

function fillD(D,B,v,p){let k=D.length,m=B.length,n=k+m,labels=D.concat(B),events=[],didx=[],q=0;for(let i=0;i<n;i++)if(v[i]<0)didx[i]=q++;
let z=new Int32Array(1<<n);for(let S=1;S<(1<<n)-1;S++){let bit=S&-S,i=31-Math.clz32(bit);z[S]=(z[S^bit]+labels[i])%p;if(z[S]||!(S&1))continue;let alpha=pop(S&((1<<k)-1)),beta=pop(S>>k),l=alpha+beta;for(let a=0;a<n;a++){let bm=0,dm=0;for(let j=0;j<l;j++){let i=(a+j)%n;if(v[i]>=0)bm|=1<<v[i];else dm|=1<<didx[i]}if(bm===S>>k&&pop(dm)===alpha)events.push([S&((1<<k)-1),dm])}}
function cap(fix){let r=k-fix.length,sc=1,usedm=0;for(let i=0;i<=r;i++){let b=bin(r,i);sc=sc/gcd(sc,b)*b}for(let a of fix)usedm|=1<<a;let value=0;for(let [sm,dm] of events){let ok=true;for(let i=0;i<fix.length;i++)if((sm>>fix[i]&1)!==(dm>>i&1)){ok=false;break}if(ok)value+=sc/bin(r,pop(sm&~usedm))}return [value,sc]}
let fix=[],used=new Set,prev=cap(fix);if(prev[0]>=prev[1])throw Error('not strict start');for(let i=0;i<k;i++){let best=Infinity,chosen=-1,capbest=null;for(let j=0;j<k;j++)if(!used.has(j)){let c=cap(fix.concat(j));if(c[0]<best){best=c[0];chosen=j;capbest=c}}if(capbest[0]*prev[1]>prev[0]*capbest[1])throw Error('expectation increased');prev=capbest;fix.push(chosen);used.add(chosen)}if(prev[0]!==0)throw Error('bad final');return fix.map(j=>D[j])}
let checked=0,cert=0,actual=0,witnesses=[];for(let [p,k,m] of [[43,5,9],[61,5,8],[97,6,9],[151,6,10]]){for(let z=0;z<1000;z++){let g=gen(k,m,p);if(!g)continue;let [D,B]=g,T=table(D,B,p);checked++;let [x,y]=avgGeneric(T);if(x>=y)continue;cert++;if(actual>=200)continue;let v=build(T),d=fillD(D,B,v,p);if(!literal(d,B,v,p))throw Error('no witness');let j=0,w=v.map(x=>x<0?d[j++]:B[x]);actual++;if(witnesses.length<3)witnesses.push({p,D,B,x,y,v,w})}}text({checked,cert,actual,witnesses,seed})
