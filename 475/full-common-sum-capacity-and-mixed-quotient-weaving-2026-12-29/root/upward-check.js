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
let seed=137001;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
let cases=0,eligible=0,accept=0,strict=0,multi=0,labels=0,example=null,mutations=0,oldOnly=0;
for(let it=0;it<42000;it++){let q=31+2*rnd(185),r=2+rnd(8),B=[],A=[],bridge=[];for(let j=0;j<r;j++){let a=1+rnd(Math.floor(q/3)),s=1+rnd(12),x;if(rnd(2)&&a>2){let u=1+rnd(a-1);x=[-u,-(a-u),a+s]}else{x=[-a,a+s]};let b=block(x);if(!b)break;B.push(b);A.push(...x);}
 if(rnd(3)==0){let a=1+rnd(8),b=1+rnd(6);bridge=[a,b];A.push(...bridge);}cases++;let residues=A.map(x=>mod(x,q));if(B.length!=r||residues.includes(0)||new Set(residues).size!=residues.length)continue;eligible++;let o=solve(B,bridge,q),v=oracle(B,bridge,q),prev=old(B,bridge.reduce((a,b)=>a+b,0),q);if(!!o!==!!v)throw Error('DP mismatch');if(o){if(!direct(o,q)||o.length!==A.length||o.slice().sort((a,b)=>a-b).join()!=A.slice().sort((a,b)=>a-b).join())throw Error('direct mismatch');accept++;labels+=A.length;if(B.some(b=>b.x.length>2))multi++;if(!prev){strict++;if(!example)example={q,blocks:B.map(b=>b.x),bridge,ordering:o,prefixes:o.map((_,i)=>mod(o.slice(0,i+1).reduce((a,b)=>a+b,0),q))};}let mut=o.slice();mut[0]=0;if(direct(mut,q))throw Error('mut');mutations++;}else if(prev)oldOnly++;
}
console.log(JSON.stringify({cases,eligible,accept,strict,multi,labels,mutations,oldOnly,example}));
