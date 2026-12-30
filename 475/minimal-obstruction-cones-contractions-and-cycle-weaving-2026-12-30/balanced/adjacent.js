let seed=150234; const R=n=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)%n;
const mod=(u,p)=>(u%p+p)%p;
function sh(a){for(let i=a.length-1;i;i--){let j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function path(a,p){let s=0,h=new Set([0]);for(let x of a){s=mod(s+x,p);if(h.has(s))return false;h.add(s)}return true}
function cyclic(a,p){let s=0,h=new Set();for(let x of a){s=mod(s+x,p);if(h.has(s))return false;h.add(s)}return s===0}
function sum(a,p){return mod(a.reduce((s,x)=>s+x,0),p)}
function perms(a){if(a.length===0)return [[]];return a.flatMap((x,i)=>perms(a.slice(0,i).concat(a.slice(i+1))).map(w=>[x,...w]))}
function insert(D,Z,i){return [...D.slice(0,i),...Z,...D.slice(i)]}
function feasible(D,X,a,b,p){let T=mod(a+b+sum(X,p),p),H=new Set();let s=T;for(let i=0;i<D.length-1;i++){s=mod(s+D[i],p);H.add(s)}
if(!T||!path(D,p))return false;
let ss=[0];for(let x of X)ss=ss.concat(ss.map(z=>mod(z+x,p)));
return ss.every(z=>mod(z+a,p)!==0&&mod(z+b,p)!==0&&!H.has(mod(z+a,p)))}
let c={draws:0,valid:0,eligible:0,singleObstructed:0,multiFixed:0,multiTries:0,twoFixed:0};let examples=[];
for(let p of [13,17,19,23,29,31,37,43,53,61]){
 for(let t=0;t<50000;t++){c.draws++;let k=3+R(Math.min(9,p-6)),m=2;if(k+m+2>=p)continue;
 let L=sh(Array.from({length:p-1},(_,i)=>i+1)),X=L.slice(0,m-1),x=mod(-sum(X,p),p);if(!x||X.includes(x))continue;X.push(x);if(!cyclic(X,p))continue;
 L=L.filter(z=>!X.includes(z));let a=L[0],b=L[1],D=L.slice(2,k+1),d=mod(-a-b-sum(D,p),p);
 if(!d||D.includes(d)||X.includes(d)||d===a||d===b)continue;D.push(d);D=sh(D);if(!feasible(D,X,a,b,p))continue;c.valid++;
 let E=X.filter(x=>path(X.filter(y=>y!==x),p));if(!E.length)continue;c.eligible++;
 if(E.some(x=>Array.from({length:D.length+1},(_,i)=>path(insert(D,[x],i),p)).some(Boolean)))continue;c.singleObstructed++;
 let found=null;
 for(let mask=1;mask<(1<<m)-1&&!found;mask++){let Z=X.filter((_,i)=>mask>>i&1),Y=X.filter((_,i)=>!(mask>>i&1));if(Z.length<2)continue;
 for(let z of perms(Z)){if(!path(z,p))continue;for(let y of perms(Y)){if(!path(y,p))continue;for(let i=0;i<=D.length;i++){c.multiTries++;let Dp=insert(D,z,i);if(!path(Dp,p))continue;
 // a,y,b,Dp proper by feasibility and balanced support
 let w=[a,...y,b,...Dp]; if(!cyclic(w,p))throw Error('invalid '+JSON.stringify({p,D,X,a,b,z,y,i,w}));found={p,D,X,a,b,z,y,i,w};break}if(found)break}if(found)break}}
 if(!found){for(let z of [X,[...X].reverse()]){for(let i=0;i<D.length;i++){for(let j=i+1;j<=D.length;j++){c.multiTries++;let Dp=[...D.slice(0,i),z[0],...D.slice(i,j),z[1],...D.slice(j)];if(path(Dp,p)){let w=[a,b,...Dp]; if(!cyclic(w,p))throw Error('invalid pair');found={p,D,X,a,b,z,i,j,w};break}}if(found)break}if(found)break}}
 if(!found){
c.adjacentCases=(c.adjacentCases||0)+1;let other=false;
for(let q=0;q<D.length-1&&!other;q++){let D0=[...D];[D0[q],D0[q+1]]=[D0[q+1],D0[q]];
if(!feasible(D0,X,a,b,p))continue;
for(let x of E){for(let i=0;i<=D0.length;i++){let Dp=insert(D0,[x],i),Y=X.filter(y=>y!==x);if(path(Dp,p)&&path(Y,p)){let w=[a,...Y,b,...Dp];if(!cyclic(w,p))throw Error('adj single');other=true; if(examples.length<10)examples.push({p,D,X,a,b,q,D0,x,i,w});break}}if(other)break}
if(other)break;
for(let z of X){for(let i=0;i<D0.length;i++){for(let j=i+1;j<=D0.length;j++){let Dp=[...D0.slice(0,i),z,...D0.slice(i,j),mod(-z,p),...D0.slice(j)];
if(path(Dp,p)){let w=[a,b,...Dp];if(!cyclic(w,p))throw Error('adj pair');other=true;if(examples.length<10)examples.push({p,D,X,a,b,q,D0,z,i,j,w});break}}if(other)break}if(other)break}}
if(other)c.adjacentFixed=(c.adjacentFixed||0)+1;else c.adjacentFail=(c.adjacentFail||0)+1}if(found){c.multiFixed++;if(found.z.length===2)c.twoFixed++;if(false)examples.push(found)}
 }
}
text({c,examples,seed})