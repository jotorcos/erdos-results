function mod(x,p){return (x%p+p)%p}function assert(x,m){if(!x)throw Error(m)}
function V(D,t,p){let v=t,s=new Set();for(let x of D){s.add(v);v=mod(v+x,p)}assert(v===t&&s.size===D.length,'not simple');return s}
function sd(A,B){return [...A].filter(x=>!B.has(x)).length+[...B].filter(x=>!A.has(x)).length}
function count(A,U){return [...A].filter(x=>U.has(x)).length}
function atom(D,p){if(!D.length||D.includes(0)||new Set(D).size!==D.length)return false;for(let mask=1;mask<(1<<D.length)-1;mask++){let s=0;for(let i=0;i<D.length;i++)if(mask>>i&1)s+=D[i];if(!mod(s,p))return false}return true}
let seed=3673131;function rand(p){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%p}
let cases=0,one=0,steps=0,zeros=0,strict=0,full=0,cyclic=0,verified=0,atleast2=0,ex=[]
for(let p of [7,11,13,17,19,23,29,53,97,127,241])for(let k=2;k<=Math.min(7,p-2);k++)for(let it=0;it<800;it++){
let D=[];for(let i=0;i<k-1;i++){let x=1+rand(p-1);if(D.includes(x))break;D.push(x)}if(D.length!==k-1)continue;D.push(mod(-D.reduce((x,y)=>x+y,0),p));if(!atom(D,p))continue;let U=new Set(),B=[];
if(it%2===0){let m=2+rand(Math.min(20,p-k)-1);for(let i=0;i<m-1;i++){let x=1+rand(p-1);if(D.includes(x)||B.includes(x))break;B.push(x)}if(B.length!==m-1)continue;let x=mod(-B.reduce((s,x)=>s+x,0),p);if(!x||B.includes(x)||D.includes(x))continue;B.push(x);let u=0;for(let x of B){U.add(u);u=mod(u+x,p)}if(U.size!==m)continue;cyclic++}
else{for(let x=0;x<p;x++)if(rand(101)<1+(it%101))U.add(x);if(!U.size)continue}
cases++;
let a=D[0],C=Array.from({length:p},(_,t)=>count(V(D,t,p),U));assert(C.reduce((s,x)=>s+x,0)===k*U.size,'double count');
let best=Math.min(...C),lim=Math.max(1,Math.floor(k*U.size/p));assert(best<=lim,'average');let t=C.indexOf(best),E=D.slice(),F=V(E,t,p),f=best;
if(best===0){zeros++;let found=false;for(let j=0;j<p&&!found;j++){
let O=V(E,t,p);let x=E.shift();E.push(x);t=mod(t+x,p);assert(sd(O,V(E,t,p))===0,'reroot');
for(let h=k-1;h>0;h--){let G=V(E,t,p);[E[h-1],E[h]]=[E[h],E[h-1]];let J=V(E,t,p);assert(sd(G,J)===2,'swap footprint');let g=count(J,U);assert(Math.abs(g-count(G,U))<=1,'Lipschitz');steps++;if(g===1){F=J;f=g;found=true;break}}
}assert(found,'no meeting')}
assert(f>=1&&f<=lim,'defect cap');
if(f===1)one++;else atleast2++;
if(best===0&&k*U.size>=2*p){strict++;if(ex.length<8)ex.push({p,D,U:[...U]})}
if(B.length){let v=[...F].find(x=>U.has(x));let i=0,y=t;while(y!==v){y=mod(y+E[i],p);i++;assert(i<k,'atom rotate')}let j=0,z=0;while(z!==v){z=mod(z+B[j],p);j++;assert(j<B.length,'res rotate')}
let Q=[...B.slice(0,j),...E.slice(i),...E.slice(0,i),...B.slice(j)],P=new Set(),s=0;for(let x of Q){P.add(s);s=mod(s+x,p)}assert(s===0&&P.size===B.length+k-f,'literal merged defects');verified++}
}
console.log(JSON.stringify({cases,cyclic,verified,one,atleast2,zeros,strict,steps,examples:ex}))