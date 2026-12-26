function independent(kind,P){
const prime=BigInt(P), z=0n, E=Array.from({length:4},(_,j)=>Array.from({length:4},(_,i)=>BigInt(i===j))),[a,b,u,v]=E;
const plus=(x,y)=>x.map((a,i)=>a+y[i]), times=(x,k)=>x.map(a=>a*BigInt(k)),minus=(x,y)=>plus(x,times(y,-1)),neg=x=>times(x,-1);
let A,B;if(kind===0){A=[a,b,neg(plus(a,b))];B=A.map(x=>times(x,-2))}else if(kind===1){A=[a,times(a,4),times(a,-5)];B=[times(a,-2),b,minus(times(a,2),b)]}else{A=[a,times(b,-2),minus(times(b,2),a)];B=[times(a,-2),b,minus(times(a,2),b)]}
let labels=[...A,...B,u,v,neg(plus(u,v))],bad=labels.slice(),options=[];for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)bad.push(plus(labels[i],labels[j]),minus(labels[i],labels[j]));
for(let [x,y] of [[A,B],[B,A]])for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j)for(let f of [v,u])for(let e of x)options.push([minus(f,y[i]),minus(y[j],e)]);
let mod=x=>prime?(x%prime+prime)%prime:x,abs=x=>x<z?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},iszero=w=>!w.some(Boolean),fr=new Set(),fac=g=>{g=abs(g);for(let n=2n;n*n<=g;n++)if(g%n===z){fr.add(Number(n));while(g%n===z)g/=n;}if(g>1n)fr.add(Number(g));};
let vp=r=>r.findIndex(Boolean),unit=(x)=>{for(let i=1n;i<prime;i++)if(mod(i*x)===1n)return i;throw Error('inverse')};
function normal(r){if(iszero(r))return r;if(prime)return r.map(x=>mod(x*unit(r[vp(r)])));let g=r.reduce(gcd,z);fac(g);if(r[vp(r)]<z)g=-g;return r.map(x=>x/g)}
function remove(v,r){let i=vp(r),q=v[i];if(!prime)fac(r[i]);return v.map((x,j)=>mod(x*r[i]-q*r[j]))}
function reduce(v,rs){v=v.map(mod);for(let r of rs)v=remove(v,r);return v}
function extend(rs,w){w=normal(reduce(w,rs));if(iszero(w))throw Error('no rank increase');return [...rs.map(r=>normal(remove(r,w))),w].sort((a,b)=>vp(a)-vp(b))}
let cache=new Set(),nodes=0,opens=0;
function chooseMatching(es,k){if(k===0)return [];if(es.length<k||new Set(es.flat()).size<2*k)return null;for(let k0=es.length-1;k0>=0;k0--){let e=es[k0],m=chooseMatching(es.slice(0,k0).filter(f=>!e.includes(f[0])&&!e.includes(f[1])),k-1);if(m)return [...m,...e]}return null}
function cover(es,k){if(!es.length)return true;if(!k)return false;let degree=new Map();for(let x of es.flat())degree.set(x,(degree.get(x)||0)+1);let x=[...degree.entries()].sort((a,b)=>b[1]-a[1])[0][0],ys=es.filter(e=>e.includes(x)).map(e=>e.find(v=>v!==x));if(cover(es.filter(e=>!e.includes(x)),k-1))return true;if(ys.length>k)return false;return cover(es.filter(e=>!ys.some(y=>e.includes(y))),k-ys.length)}
function dfs(rs){nodes++;if(bad.some(w=>iszero(reduce(w,rs))))return;let key=rs.map(w=>w.join(',')).join(';');if(cache.has(key))return;cache.add(key);
let reps=[],keys=new Map(),edges=[],keysE=new Set();function id(f){let k=reduce(f,rs).join(',');if(!keys.has(k)){keys.set(k,reps.length);reps.push(f)}return keys.get(k)}
for(let [x,y] of options){let i=id(x),j=id(y);if(i===j)continue;if(i>j)[i,j]=[j,i];let k=i+','+j;if(!keysE.has(k)){keysE.add(k);edges.push([i,j])}}
let m=chooseMatching(edges,6);if(!m){if(cover(edges,5)){opens++;throw Error('OPEN')}m=[...new Set(edges.flat())]}
for(let i=0;i<m.length;i++)for(let j=i+1;j<m.length;j++)dfs(extend(rs,minus(reps[m[i]],reps[m[j]])))
}
dfs([]);return {kind,P,nodes,seen:cache.size,opens,factors:[...fr].sort((a,b)=>a-b)}
}
for(let p of [0,5,7,11,13,17,19,23,29,31,37,41,43,47])for(let k=0;k<3;k++)console.log(JSON.stringify(independent(k,p)));
