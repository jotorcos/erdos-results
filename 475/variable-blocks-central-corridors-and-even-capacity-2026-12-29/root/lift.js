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
let seed=20261229;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
let stats={trials:0,eligible:0,mixed:0,labels:0,many:0};for(let z=0;z<100000;z++){let q=7+rnd(93),e=2+rnd(9),P=[],k=1+rnd(Math.floor(e/2)),r=1+rnd(8);for(let j=0;j<r;j++){let c=z%2?k:1+rnd(e-1),a=rnd(q),s=1+rnd(Math.max(1,Math.floor(q/6))),b=(s-a+q)%q;P.push([a+c*q,b+((e-c)%e)*q])}stats.trials++;let v=check(q,e,P);if(v){stats.eligible++;stats.mixed+=v.mixed;stats.labels+=2*v.r;stats.many+=v.r>=4}}
text(stats);
