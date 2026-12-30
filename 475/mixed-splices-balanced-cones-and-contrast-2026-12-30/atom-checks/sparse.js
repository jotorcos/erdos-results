function mod(x,p){return (x%p+p)%p}function assert(x,m){if(!x)throw Error(m)}
function inv(a,p){let x=1,b=0,c=a,d=p;while(d){let q=Math.floor(c/d);[c,d]=[d,c-q*d];[x,b]=[b,x-q*b]}assert(c===1,'inv');return mod(x,p)}
let seed=17531;function rand(p){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%p}
function W(D,p,t=0){let s=t,R=[];for(let x of D){R.push(s);s=mod(s+x,p)}assert(s===t&&new Set(R).size===D.length,'simple');return R}
function atom(D,p){if(!D.every(x=>x)&&D.length===new Set(D).size)return false;if(D.includes(0)||new Set(D).size!==D.length)return false;for(let i=1;i<(1<<D.length)-1;i++){let s=0;for(let j=0;j<D.length;j++)if(i>>j&1)s+=D[j];if(!mod(s,p))return false}return true}
let count=0,zcount=0,steps=0,strict=0,large=0,witness=null;
function run(D,U,p){let w=W(D,p),C=new Map();for(let x of U)for(let y of w){let t=mod(x-y,p);C.set(t,(C.get(t)||0)+1)}
let min=p,mt=0;for(let [t,c] of C)if(c<min){min=c;mt=t}
if(C.size<p){min=0;mt=0;while(C.has(mt))mt++}
assert(min<=w.length*U.size/p,'average');let f=min, t=mt,E=D.slice();
if(min===0){zcount++;if(w.length*U.size>=2*p)strict++;let a=E[0],ia=inv(a,p),j=p;for(let x of C.keys()){let r=mod((x-mt)*ia,p);if(r<j)j=r}assert(j>0&&j<p,'first meeting');t=mod(mt+(j-1)*a,p);assert(!C.has(t)&&C.has(mod(t+a,p)),'transition');let old=W(E,p,t);E.push(E.shift());t=mod(t+a,p);assert(W(E,p,t).every(x=>old.includes(x)),'reroot');for(let h=E.length-1;h>0;h--){[E[h-1],E[h]]=[E[h],E[h-1]];f=W(E,p,t).filter(x=>U.has(x)).length;steps++;if(f===1)break}assert(f===1,'one')}
assert(W(E,p,t).filter(x=>U.has(x)).length===f,'literal');assert(f>=1&&f<=Math.max(1,Math.floor(w.length*U.size/p)),'cap');count++;if(p>1e5)large++;return {E,t,f,intersection:W(E,p,t).filter(x=>U.has(x))}}
for(let p of [13,17,29,53,97,241,1009,100003,1000003])for(let i=0;i<2000;i++){let k=2+rand(5),D=[];for(let j=0;j<k-1;j++){let x=1+rand(p-1);if(D.includes(x))break;D.push(x)}if(D.length!==k-1)continue;D.push(mod(-D.reduce((x,y)=>x+y,0),p));if(!atom(D,p))continue;let U=new Set(),m=1+rand(Math.min(100,p));while(U.size<m)U.add(rand(p));run(D,U,p)}
let B=[8,1,6,12,4,11,7,3],U=new Set(W(B,13));witness=run([5,9,10,2],U,13);
console.log(JSON.stringify({count,zcount,strict,steps,large,witness}));