function independent(kind,P){
const prime=BigInt(P), z=0n, E=Array.from({length:5},(_,j)=>Array.from({length:5},(_,i)=>BigInt(i===j))),[x,d,b,c,t]=E;
const plus=(x,y)=>x.map((a,i)=>a+y[i]), times=(x,k)=>x.map(a=>a*BigInt(k)),minus=(x,y)=>plus(x,times(y,-1)),neg=x=>times(x,-1);
let A=[minus(x,d),x,plus(x,d)],B,u,v;if(kind===0){B=[b,plus(b,d),neg(plus(times(b,2),d))];u=c;v=t}else if(kind===1){B=[b,c,neg(plus(b,c))];u=t;v=plus(t,d)}else{B=[b,c,neg(plus(b,c))];u=plus(b,d);v=t}let labels=[...A,...B,u,v,neg(plus(u,v))],bad=labels.slice(),options=[];for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)bad.push(plus(labels[i],labels[j]),minus(labels[i],labels[j]));
for(let [x,y] of [[A,B],[B,A]])for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j)for(let f of [v,u])for(let e of x)options.push([minus(f,y[i]),minus(y[j],e)]);
let iszero=w=>!w.some(Boolean),fr=new Set(),vp=r=>r.findIndex(Boolean); function floorDiv(a,b){let q=a/b;if(a%b<0n)q--;return q} function H(rows){rows=rows.map(r=>r.slice());let i=0;for(let j=0;j<5;j++){let v=rows.findIndex((r,k)=>k>=i&&r[j]!==0n);if(v<0)continue;[rows[i],rows[v]]=[rows[v],rows[i]];for(let k=i+1;k<rows.length;k++)while(rows[k][j]!==0n){let t=rows[i][j]/rows[k][j], u=minus(rows[i],times(rows[k],t));rows[i]=rows[k];rows[k]=u}if(rows[i][j]<0n)rows[i]=neg(rows[i]);for(let k=0;k<i;k++)rows[k]=minus(rows[k],times(rows[i],floorDiv(rows[k][j],rows[i][j])));i++}return rows.slice(0,i)} function reduce(w,rs){w=w.slice();for(let r of rs){let j=vp(r);w=minus(w,times(r,floorDiv(w[j],r[j])))}return w} function extend(rs,w){rs=H([...rs,w]);outer:while(true){for(let p of [2n]){let m=Number(p)**rs.length;for(let n=1;n<m;n++){let v=[0n,0n,0n,0n,0n],c=n;for(let r of rs){v=plus(v,times(r,c%Number(p)));c=Math.floor(c/Number(p))}if(v.every(x=>x%p===0n)){v=v.map(x=>x/p);if(!iszero(reduce(v,rs))){rs=H([...rs,v]);continue outer}}}}return rs}}
let cache=new Set(),nodes=0,opens=0;let af=[];for(let m=1;m<512;m++){let n=m.toString(2).replaceAll('0','').length;if(n>=3&&n<=5){let w=Array(5).fill(0n);for(let i=0;i<9;i++)if(m>>i&1)w=plus(w,labels[i]);af.push([m,w])}}
function chooseMatching(es,k){if(k===0)return [];if(es.length<k||new Set(es.flat()).size<2*k)return null;for(let k0=es.length-1;k0>=0;k0--){let e=es[k0],m=chooseMatching(es.slice(0,k0).filter(f=>!e.includes(f[0])&&!e.includes(f[1])),k-1);if(m)return [...m,...e]}return null}
function cover(es,k){if(!es.length)return true;if(!k)return false;let degree=new Map();for(let x of es.flat())degree.set(x,(degree.get(x)||0)+1);let x=[...degree.entries()].sort((a,b)=>b[1]-a[1])[0][0],ys=es.filter(e=>e.includes(x)).map(e=>e.find(v=>v!==x));if(cover(es.filter(e=>!e.includes(x)),k-1))return true;if(ys.length>k)return false;return cover(es.filter(e=>!ys.some(y=>e.includes(y))),k-ys.length)}
function dfs(rs){nodes++;if(nodes>500000)throw Error('CAP');if(bad.some(w=>iszero(reduce(w,rs))))return;let key=rs.map(w=>w.join(',')).join(';');if(cache.has(key))return;cache.add(key);let atom=[];for(let [m,w] of af){if(iszero(reduce(w,rs))){if(atom.some(h=>{let v=h&m;return v&(v-1)}))return;atom.push(m)}};let h=labels.map(x=>reduce(minus(x,labels[0]),rs));let H=new Set(h.map(x=>x.join(',')));if(H.size===9&&h.every(x=>iszero(reduce(times(x,3),rs))&&h.every(y=>H.has(reduce(plus(x,y),rs).join(','))))){++opens;return;}
let reps=[],keys=new Map(),edges=[],keysE=new Set();function id(f){let k=reduce(f,rs).join(',');if(!keys.has(k)){keys.set(k,reps.length);reps.push(f)}return keys.get(k)}
for(let [x,y] of options){let i=id(x),j=id(y);if(i===j)continue;if(i>j)[i,j]=[j,i];let k=i+','+j;if(!keysE.has(k)){keysE.add(k);edges.push([i,j])}}
let m=chooseMatching(edges,6);if(!m){if(cover(edges,5)){throw Error('OPEN '+key)}m=[...new Set(edges.flat())]}
for(let i=0;i<m.length;i++)for(let j=i+1;j<m.length;j++)dfs(extend(rs,minus(reps[m[i]],reps[m[j]])))
}
dfs([times(x,3)]);return {kind,P,nodes,seen:cache.size,opens,factors:[...fr].sort((a,b)=>a-b)}
}
for(let k=0;k<3;k++)console.log(JSON.stringify(independent(k,0)));


