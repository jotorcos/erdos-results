let seed=1234567; function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)} function sh(a){for(let i=a.length-1;i;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
let tested=0,swaps=0,pairChecks=0,stitching=0,skipped=0;let mod=(x,p)=>(x%p+p)%p;function sum(a,p){return mod([...a].reduce((x,y)=>x+y,0),p)}
for(let p of [211,257,503,1009,2003])for(let iter=0;iter<200;iter++){
let t=2+rnd(9),h=1+rnd(Math.floor(p/13)),S=new Set(sh(Array.from({length:p-1},(_,i)=>i+1)).slice(0,p-h));let x=rnd(p),y=mod(x+sum(S,p),p);if(y===x){S.delete(S.values().next().value);y=mod(x+sum(S,p),p);}
let s=S.size,ell=Math.floor((s+t)/(2*t)),w=s-(2*t*ell-t);
let visited=new Set([x]),used=new Set(),xp=x;for(let i=0;i<w;i++){let b=[...S].find(u=>!used.has(u)&&!visited.has(mod(xp+u,p))&&mod(xp+u,p)!==y);if(b===undefined)throw Error('greedy');used.add(b);xp=mod(xp+b,p);visited.add(xp);}
let target=[ell,ell,(t-1)*ell,(t-1)*(ell-1)],remain=Array.from({length:p},(_,i)=>i).filter(i=>!visited.has(i)||i===xp);
let zones=[new Set([xp]),new Set([y]),new Set(),new Set()];remain=sh(remain.filter(i=>i!==xp&&i!==y));for(let i=0;i<4;i++){let k=target[i]-zones[i].size;for(let a of remain.splice(0,k))zones[i].add(a);if(zones[i].size!==target[i])throw Error('zone')}
let cols=[new Set(),new Set()],original=[new Set(),new Set()];for(let i=0;i<p;i++)original[rnd(2)].add(i);
for(let z of S)if(!used.has(z)){cols[original[0].has(z)?0:1].add(z);}
while(cols[0].size!==t*ell){let i=cols[0].size>t*ell?0:1;let a=cols[i].values().next().value;cols[i].delete(a);cols[i^1].add(a);}
let d=mod(sum(zones[1],p)-sum(zones[0],p)-sum(cols[0],p),p);if(d){let a=[...cols[0]].find(a=>cols[1].has(mod(a+d,p)));if(a===undefined){skipped++;continue;}let b=mod(a+d,p);cols[0].delete(a);cols[1].delete(b);cols[0].add(b);cols[1].add(a);swaps++;}
if(mod(sum(zones[1],p)-sum(zones[0],p),p)!==sum(cols[0],p))throw Error('balance0');
if(mod(sum(zones[0],p)-xp-sum(zones[1],p)+y,p)!==sum(cols[1],p))throw Error('balance1');
if(cols[1].size!==t*(ell-1)||new Set([...cols[0],...cols[1],...used]).size!==s)throw Error('cover');
let l=[...zones[0]].filter(a=>a!==xp),r=sh([...zones[1]].filter(a=>a!==y));let f=new Map([[xp,r[0]??y]]),rev=new Map();for(let i=0;i<l.length;i++){rev.set(r[i],l[i]);f.set(l[i],r[i+1]??y);}
let cur=xp,seen=new Set([cur]);for(let i=0;i<2*ell-1;i++){cur=(i%2===0?f:rev).get(cur);if(seen.has(cur)||cur===undefined)throw Error('stitch');seen.add(cur);stitching++;}if(cur!==y||seen.size!==2*ell)throw Error('stitch end');
for(let j=0;j<20;j++){let d=1+rnd(p-1);let ends=new Set();for(let a of original[0]){let b=mod(a+d,p);if(original[1].has(b)){if(ends.has(a)||ends.has(b))throw Error('matching');ends.add(a);ends.add(b);}}pairChecks++;}
tested++;
}
console.log(JSON.stringify({tested,swaps,pairChecks,stitching,skipped}));