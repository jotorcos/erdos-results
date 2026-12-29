// Phase137: independent constructive two upward-sweeping chains.
// Node or hosted JS; no dependencies.
const mod=(a,q)=>((a%q)+q)%q;
function block(x){let t=0,P=[];for(let i=0;i<x.length;i++){t+=x[i];if(i<x.length-1)P.push(t);}if(t<=0||!P.length||P.some(v=>v>=0)||new Set(P).size!==P.length)return null;return {x,s:t,D:-Math.min(...P),M:-Math.max(...P)};}
function direct(order,q){let t=0,z=new Set([0]);for(const x of order){t=mod(t+x,q);if(z.has(t))return false;z.add(t);}return true;}
function shape(B,L,R,T,bridge,q){
 let sum=B.reduce((t,b)=>t+b.s,0)+T;
 function chk(A){let t=0;for(let j=0;j<A.length;j++){let b=B[A[j]];if(t>=b.M)return false;if(j&&b.D>=B[A[j-1]].M+B[A[j-1]].s)return false;t+=b.s;}return true;}
 if(!chk(L)||!chk(R)||sum+(L.length?B[L[0]].D:0)+(R.length?B[R[0]].D:0)>=q)return null;
 return L.flatMap(i=>B[i].x).concat(bridge,R.slice().reverse().flatMap(i=>B[i].x.slice().reverse()));
}
function solve(input,bridge,q){const B=input.slice().sort((a,b)=>b.D-a.D||b.M-a.M);let T=bridge.reduce((a,b)=>a+b,0),sum=B.reduce((t,b)=>t+b.s,0)+T;
 // retain first indices for modular cap; state is lastL,lastR,loadL,firstL,firstR.
 let pool=new Map([['-1,-1,0,-1,-1',{L:[],R:[],l:0}]]),total=0;
 for(let i=0;i<B.length;i++){let b=B[i],next=new Map();for(let {L,R,l} of pool.values()){for(let c=0;c<2;c++){let a=c?R:L, load=c?total-l:l, prev=a.at(-1);if(load>=b.M||(prev!==undefined&&b.D>=B[prev].M+B[prev].s))continue;let U=c?L:L.concat(i),V=c?R.concat(i):R,nl=l+(c?0:b.s);if(sum+(U.length?B[U[0]].D:0)+(V.length?B[V[0]].D:0)>=q)continue;let k=[U.at(-1)??-1,V.at(-1)??-1,nl,U[0]??-1,V[0]??-1].join(',');next.set(k,{L:U,R:V,l:nl});}}total+=b.s;pool=next;if(!pool.size)return null;}
 let v=pool.values().next().value;return shape(B,v.L,v.R,T,bridge,q);
}
function oracle(input,bridge,q){let B=input.slice().sort((a,b)=>b.D-a.D||b.M-a.M),T=bridge.reduce((a,b)=>a+b,0);for(let m=0;m<2**B.length;m++){let L=[],R=[];B.forEach((b,i)=>((m>>i)&1?L:R).push(i));let o=shape(B,L,R,T,bridge,q);if(o)return o;}return null;}
function old(input,T,q){const B=input.slice().sort((a,b)=>a.M-b.M||a.D-b.D);for(let m=0;m<2**B.length;m++){let L=[],R=[];B.forEach((b,i)=>((m>>i)&1?L:R).push(b));let good=A=>A.every((b,j)=>!j||b.M>A[j-1].D+A[j-1].s);if(good(L)&&good(R)&&T+(L.length?L.at(-1).D+L.at(-1).s:0)+(R.length?R.at(-1).D+R.at(-1).s:0)<q)return true;}return false;}

// Product group C_q x C_5: two independent nonsymmetric classes and two H-excursion chains.
function outside(q,P,c){const X=P.map(([x,y])=>({x,y,u:mod(x+y,q)})).sort((a,b)=>a.x-b.x);let t=0;for(let p of X){p.h=p.x+t;t+=p.u;}if(t>=q||X.some(p=>!p.u))return null;if(!X.length)return [];let base=X[0].h,L=X.filter(p=>p.h<base+q),R=X.filter(p=>p.h>=base+q).reverse();return L.flatMap(p=>[[p.x,c],[p.y,5-c]]).concat(R.flatMap(p=>[[p.y,5-c],[p.x,c]]));}
let seed=697137;function rng(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
let eligible=0,accepted=0,labels=0,mixed=0,large=0,two=0,cycles=30000;
for(let it=0;it<cycles;it++){let q=101+2*rng(400),r=2+rng(6),B=[],A=[],outsideWords=[],T=0,hasMixed=false,hasLarge=false;for(let j=0;j<r;j++){let a=1+rng(Math.floor(q/3)),s=1+rng(12),u=1+rng(a),x=u===a?[-a,a+s]:[-u,-(a-u),a+s],b=block(x);if(!b)break;B.push(b);A.push(...x);}
let res=A.map(x=>mod(x,q));if(B.length!=r||res.includes(0)||new Set(res).size!=res.length)continue;
for(let c=1;c<=2;c++){let P=[],X=new Set,Y=new Set,n=3+rng(10);for(let i=0;i<n;i++){let x=rng(q),s=1+rng(8),y=mod(s-x,q);if(X.has(x)||Y.has(y))continue;X.add(x);Y.add(y);P.push([x,y]);T+=s;}let W=outside(q,P,c);if(!W)break;outsideWords.push(...W);hasMixed||=new Set(P.map(([x,y])=>mod(x+y,q))).size>1;hasLarge||=P.length>6;}
if(T>=q||!outsideWords.length)continue;eligible++;let o=solve(B,[T],q);if(!o)continue;
// reconstruct unique bridge by the exact solved partition, not search for a numeric token (which may equal a label)
let D=B.slice().sort((a,b)=>b.D-a.D||b.M-a.M),L=null,R=null;
for(let m=0;m<2**r;m++){let U=[],V=[];D.forEach((b,i)=>((m>>i)&1?U:V).push(i));if(shape(D,U,V,T,[T],q)){L=U;R=V;break;}}
if(!L)throw Error('partition');let W=L.flatMap(i=>D[i].x.map(x=>[mod(x,q),0])).concat(outsideWords,R.slice().reverse().flatMap(i=>D[i].x.slice().reverse().map(x=>[mod(x,q),0])));
let keys=W.map(([a,b])=>b*q+a);if(keys.includes(0)||new Set(keys).size!==keys.length)throw Error('labels');let a=0,b=0,S=new Set([0]);for(let [x,y] of W){a=(a+x)%q;b=(b+y)%5;let z=b*q+a;if(S.has(z))throw Error('mixed collision');S.add(z);}accepted++;labels+=W.length;mixed+=hasMixed;large+=hasLarge;two+=outsideWords.some(v=>v[1]===2||v[1]===3);
}
console.log(JSON.stringify({cycles,eligible,accepted,labels,mixed,large,two}));