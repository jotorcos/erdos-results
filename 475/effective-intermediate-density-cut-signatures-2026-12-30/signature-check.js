const r=(function(){function assert(c,m){if(!c)throw Error(m)}
function binom(n,k){let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-k+i)/BigInt(i);return x}
let seed=123456789;function rand(n){seed=(1664525*seed+1013904223)>>>0;return seed%n}
function rearrangements(n,b,R,callback){const p=Array.from({length:n},(_,i)=>i),used=new Array(n).fill(false);function rec(i){while(i<n&&used[i])i++;if(i===n){callback(p);return}used[i]=true;rec(i+1);for(let j=i+1;j<=Math.min(i+R,n-1);j++)if(!used[j]){p[i]=j;p[j]=i;used[j]=true;rec(i+1);used[j]=false;p[i]=i;p[j]=j}used[i]=false}rec(b+1)}
function maskRange(s,t){let m=0;for(let i=s;i<=t;i++)m|=1<<i;return m}
function image(p,mask){let z=0;for(let i=0;i<p.length;i++)if(mask&(1<<i))z|=1<<p[i];return z}
function sigtest(n,b,R,D,side){let c=b+R,queries=[],cuts=[];for(let j=0;j<D;j++){let y=b+1+rand(R),u=side?b+rand(y-b):b+1+rand(y-b),x=side?j:c+1+j;let m=side?maskRange(x,u):maskRange(u,x);if(Boolean(m&(1<<b))!==Boolean(m&(1<<y)))m^=(1<<b)|(1<<y);queries.push(m);cuts.push(x)}
let map=new Map(),locals=new Set(),cutsets=cuts.map(()=>new Set()),direct=new Set(),perms=0;
rearrangements(n,b,R,p=>{perms++;let L=p.slice(b+1,c+1).join(','),P=side?[]:cuts.map(x=>image(p,maskRange(0,x)));let sig=L+'|'+P.join(','),v=queries.map(m=>image(p,m)).join(',');assert(!map.has(sig)||map.get(sig)===v,'signature lost data');map.set(sig,v);locals.add(L);direct.add(v);P.forEach((v,j)=>cutsets[j].add(v))});
let ml=BigInt(R+1)**BigInt(R),mc=binom(2*R,R);assert(BigInt(locals.size)<=ml,'local factor');for(const cs of cutsets)assert(BigInt(cs.size)<=mc,'cut factor');assert(BigInt(map.size)<=ml*(side?1n:mc**BigInt(D)),'global');return {n,b,R,D,side,perms,local:locals.size,sig:map.size,direct:direct.size}}
let census=[];for(const [n,b,R,D] of [[11,2,2,1],[13,3,3,2],[14,2,4,2],[17,2,6,2],[16,5,4,3],[17,3,2,3]])for(let side of [0,1])for(let t=0;t<3;t++)census.push(sigtest(n,b,R,D,side));
// Independent literal-image equivalence check for local supports.
let subsetTests=0;for(let R=1;R<=10;R++){let right=[],left=[];for(let y=1;y<=R;y++){right[y]=[];left[y]=[];for(let s=1;s<=y;s++)right[y].push(maskRange(s,R)^(1<<y)^1);for(let t=0;t<y;t++)left[y].push(maskRange(0,t)^(1<<y)^1)}for(let i=1;i<=R;i++)for(let j=i+1;j<=R;j++){for(let a of right[i])for(let b of right[j]){assert(a!==b,'right distinctness');subsetTests++}for(let a of left[i])for(let b of left[j]){assert(a!==b,'left distinctness');subsetTests++}}}
function mods(x,p){return (x%p+p)%p}
function bad(A,p){let res=[];let pref=[0];for(let x of A)pref.push(mods(pref.at(-1)+x,p));for(let b=2;b<A.length;b++)for(let a=1;a<b;a++)if(pref[b+1]===pref[a]){res.push(b);break}return res}
function dis(A,p){let s=new Set([0]);for(let a of A){let T=[...s].map(x=>mods(x+a,p));for(let t of T)if(s.has(t))return false;for(let t of T)s.add(t)}return true}
function noInt(A,p){for(let i=0;i<A.length;i++){let x=0;for(let j=i;j<A.length;j++){x=mods(x+A[j],p);if(x===0)return false}}return true}
let controls=0,good0=0,good1=0,good2=0,processed=0,repairs=0,blocked=0,verified=0;for(let D of [1,2]){let R=4*D-2,n=10*R;for(let t=0;t<1500;t++){let p=D===1?1013:1000003,A=[],vals=new Set();while(A.length<n){let x=1+rand(p-1);if(!vals.has(x)){vals.add(x);A.push(x)}}controls++;let B=bad(A,p);if(B.some(b=>b>=n-1-6*R))continue;good1++;
if(B.some(b=>!dis(A.slice(b,b+2*R+1),p)||!noInt(A.slice(b,b+4*R+1),p)))continue;good0++;
if(B.some(b=>B.filter(c=>c>=b&&c<=b+4*R).length>D))continue;good2++;
let chosen=new Set(B),X=A.slice(),fail=false;for(let b of B.slice().reverse()){processed++;let free=[];for(let y=b+1;y<=b+R;y++)if(!chosen.has(y)){let Y=X.slice();[Y[b],Y[y]]=[Y[y],Y[b]];let pf=[0];for(let z of Y)pf.push(mods(pf.at(-1)+z,p));let isBlocked=false;for(let a=1;a<n&&!isBlocked;a++)for(let c=a+1;c<n;c++)if((a>b&&a<=y||c>=b&&c<y)&&pf[c+1]===pf[a]){isBlocked=true;break}if(!isBlocked)free.push([y,Y])}if(!free.length){blocked++;fail=true;break}let [y,Y]=free[0];X=Y;chosen.add(y);assert(bad(X,p).every(c=>c<b&&B.includes(c)),'repair invariant');repairs++}if(!fail){assert(bad(X,p).length===0,'final ordering');verified++}}}
return {census,censusPerms:census.reduce((s,x)=>s+x.perms,0),subsetTests,controls,good0,good1,good2,processed,repairs,blocked,verified};})(); console.log(JSON.stringify(r,null,2));
