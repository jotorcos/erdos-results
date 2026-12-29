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

// Separate generator and direct construction with signed central bridge, 2..6-label blocks.
// Generate walk of negative distinct proper-prefix positions (not necessarily monotonically ordered).
let seed=712137;function rng(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
let eligible=0,accepted=0,long=0,signed=0,multipos=0,labels=0,cases=30000,strict=0;
function literalOracle(B,bridge,q){B=B.slice().sort((a,b)=>b.D-a.D||b.M-a.M);let total=B.reduce((s,b)=>s+b.s,0)+bridge.reduce((s,b)=>s+b,0);for(let m=0;m<2**B.length;m++){let lanes=[[],[]];for(let i=0;i<B.length;i++)lanes[(m>>i)&1].push(B[i]);if(total+lanes.reduce((s,A)=>s+(A[0]?.D??0),0)>=q)continue;let ok=true;for(let A of lanes){let cur=0,top=-Infinity;for(let b of A){let v=cur,min=Infinity,max=-Infinity;for(let z=0;z<b.x.length-1;z++){v+=b.x[z];min=Math.min(min,v);max=Math.max(max,v);}if(min<=top||max>=0){ok=false;break;}top=max;cur+=b.s;}if(!ok)break;}if(ok)return true;}return false;}
for(let k=0;k<cases;k++){let q=101+2*rng(600),r=2+rng(7),B=[],A=[],T=4+rng(20),bridge=[],seen=new Set;let Q=[0];for(let j=0;j<1+rng(4);j++){let z=1+rng(T-1);if(!Q.includes(z))Q.push(z);}Q.push(T);bridge=Q.slice(1).map((v,i)=>v-Q[i]);A.push(...bridge);
for(let j=0;j<r;j++){let d=1+rng(180),w=1+rng(25),len=2+rng(5),tot=1+rng(20),P=[0];for(let i=1;i<len;i++){let z=-(d+rng(w+1));if(!P.includes(z))P.push(z);}P.push(tot);let x=P.slice(1).map((v,i)=>v-P[i]),b=block(x);if(!b)break;B.push(b);A.push(...x);}
let res=A.map(x=>mod(x,q));if(B.length!=r||res.includes(0)||new Set(res).size!=res.length)continue;eligible++;let o=solve(B,bridge,q),v=literalOracle(B,bridge,q);if(!!o!==v)throw Error('literal oracle discrepancy');if(o){accepted++;if(!direct(o,q)||o.slice().sort((a,b)=>a-b).join()!=A.slice().sort((a,b)=>a-b).join())throw Error('direct mismatch');labels+=A.length;long+=B.some(b=>b.x.length>=4);signed+=bridge.some(x=>x<0);multipos+=B.some(b=>b.x.filter(x=>x>0).length>=2);strict+=!old(B,T,q);}}
console.log(JSON.stringify({cases,eligible,accepted,long,signed,multipos,labels,strict}));