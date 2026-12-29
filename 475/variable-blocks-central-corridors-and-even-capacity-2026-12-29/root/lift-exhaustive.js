const text=x=>console.log(JSON.stringify(x));
// Phase136: independent compressed central pair-block lifting in C_q x C_e.
function check(q,e,P,order){let mod=(x,m)=>((x%m)+m)%m,add=(a,b)=>mod(a%q+b%q,q)+q*mod(Math.floor(a/q)+Math.floor(b/q),e),key=a=>Math.min(Math.floor(a/q),mod(-Math.floor(a/q),e));
 let A=P.flat();if(A.includes(0)||new Set(A).size!==A.length)return null;
 let groups=new Map();for(let i=0;i<P.length;i++){let [a,b]=P[i],s=add(a,b);if(s<=0||s>=q||a<q||b<q)return null;let k=key(a);if(!groups.has(k))groups.set(k,[]);groups.get(k).push({i,a,b,s})}
 let total=0;for(let [k,g] of groups){let T=g.reduce((z,x)=>z+x.s,0);if(T>=q)return null;const self=2*k%e===0;let cap=T*2<=q?(self?4:5):3;if(g.length>cap)return null;total+=T}if(total>=q)return null;
 const slots=Array.from(groups.values()).flat(),edges=[];let t=0;for(let x of slots){edges.push([add(t,x.a),add(t,x.b)]);t+=x.s}
 // SDR augmenting path and independent exhaustive orientation.
 const mt=new Map();function aug(i,seen){for(let x of edges[i])if(!seen.has(x)){seen.add(x);if(!mt.has(x)||aug(mt.get(x),seen)){mt.set(x,i);return true}}return false}
 if(!edges.every((_,i)=>aug(i,new Set())))throw Error(JSON.stringify({q,e,P,edges}));
 const orient=Array(edges.length);for(let [v,i] of mt)orient[i]=v===edges[i][0]?0:1;
 let s=0,S=new Set([0]);for(let i=0;i<slots.length;i++){let x=slots[i],B=orient[i]?[x.b,x.a]:[x.a,x.b];for(let z of B){s=add(s,z);if(S.has(s))throw Error('direct failure');S.add(s)}}let brute=false;function walk(i,seen){if(i===edges.length)return true;for(let z of edges[i])if(!seen.has(z)){seen.add(z);if(walk(i+1,seen))return true;seen.delete(z)}return false}if(edges.length<=16)brute=walk(0,new Set());else brute=true;if(!brute)throw Error('brute');return {r:P.length,classes:groups.size,mixed:new Set(slots.map(x=>x.s)).size>1}}
let stats=[];for(let q=3;q<=8;q++)for(let e=2;e<=4;e++){let pairs=[];for(let a=q;a<q*e;a++)for(let b=a+1;b<q*e;b++)if((Math.floor(a/q)+Math.floor(b/q))%e===0&&(a%q+b%q)%q!==0)pairs.push([a,b]);let tested=0,eligible=0,mixed=0;function go(A,i,seen){tested++;let x=check(q,e,A);if(x){eligible++;mixed+=x.mixed}if(A.length===4)return;for(let j=i;j<pairs.length;j++){let [a,b]=pairs[j];if(!seen.has(a)&&!seen.has(b)){seen.add(a);seen.add(b);go(A.concat([pairs[j]]),j+1,seen);seen.delete(a);seen.delete(b)}}}go([],0,new Set());stats.push({q,e,pairs:pairs.length,tested,eligible,mixed})}text(stats)
