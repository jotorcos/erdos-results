// Phase138 Mixed sweep test. No deps.
const mod=(a,q)=>((a%q)+q)%q;
function block(x){let t=0,P=[];for(let i=0;i<x.length;i++){t+=x[i];if(i<x.length-1)P.push(t);}if(t<=0||!P.length||P.some(v=>v>=0)||new Set(P).size!==P.length)return null;return {x,s:t,D:-Math.min(...P),M:-Math.max(...P)};}
function solve(B,J,q,mode){B=B.slice().sort((a,b)=>b.D-a.D);let S=B.reduce((s,b)=>s+b.s,0)+J.reduce((s,v)=>s+v,0),P=0;
 // lane types 0 up,1 down. L/R in scan order, down reversed on output.
 let pool=new Map([['-1,-1,0,-1,-1',{L:[],R:[],l:0}]]);
 const f=(A,c,t)=>A.length?(mode[c]===0?B[A[0]].D:B[A[0]].D+B[A[0]].s-t):0;
 for(let i=0;i<B.length;i++){let b=B[i],next=new Map();for(let {L,R,l} of pool.values())for(let c=0;c<2;c++){let a=c?R:L,t=c?P-l:l,prev=a.at(-1),v=prev===undefined?null:B[prev];if(mode[c]===0){if(t>=b.M||(v&&b.D>=v.M+v.s))continue;}else if(v&&v.M<=b.D+b.s)continue;
 let U=c?L:L.concat(i),V=c?R.concat(i):R,nl=l+(c?0:b.s); // cap check at end: down depth decreases with appended smaller blocks
 let k=[U.at(-1)??-1,V.at(-1)??-1,nl,U[0]??-1,V[0]??-1].join(',');next.set(k,{L:U,R:V,l:nl});}
 pool=next;P+=b.s;if(!pool.size)return null;}
 for(let {L,R,l} of pool.values())if(S+f(L,0,l)+f(R,1,P-l)<q){let lane=(A,c)=>(mode[c]===0?A:A.slice().reverse()).flatMap(i=>B[i].x);return lane(L,0).concat(J,lane(R,1).reverse());}return null;
}
function oracle(B,J,q,mode){ // literal real-valued ranges and exact directional separation, independent assignment
 B=B.slice().sort((a,b)=>b.D-a.D);for(let z=0;z<2**B.length;z++){let A=[[],[]];B.forEach((b,i)=>A[(z>>i)&1].push(b));let good=true,min=[0,0],sum=[0,0];for(let c=0;c<2;c++){if(mode[c])A[c].reverse();let lo=0,hi=0,first=true;for(let b of A[c]){let t=sum[c],P=[];for(let x of b.x.slice(0,-1)){t+=x;P.push(t);}let u=Math.min(...P),v=Math.max(...P);if(v>=0||(!first&&(mode[c]?v>=lo:u<=hi))){good=false;break;}first=false;lo=u;hi=v;min[c]=Math.min(min[c],u);sum[c]+=b.s;}if(!good)break;}if(!good)continue;let T=J.reduce((a,b)=>a+b,0);if(sum[0]+sum[1]+T-min[0]-min[1]>=q)continue;return true;}return false;
}
function direct(A,q){let t=0,S=new Set([0]);for(let a of A){t=mod(t+a,q);if(S.has(t))return false;S.add(t);}return true;}
let seed=138019;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
let cases=60000,eligible=0,accept=0,strict=0,down=0,up=0,strictlong=0,labels=0,signed=0,example=null;
for(let it=0;it<cases;it++){
 let q=51+rand(440),r=2+rand(8),B=[],A=[],J=[],T=rand(16);
 if(T){let P=[0];for(let i=0;i<rand(4);i++){let t=1+rand(Math.max(1,T-1));if(t<T&&!P.includes(t))P.push(t);}P.push(T);J=P.slice(1).map((v,i)=>v-P[i]);A.push(...J);}
 for(let j=0;j<r;j++){let d=1+rand(Math.floor(q/3)),w=1+rand(20),n=2+rand(5),s=1+rand(15),P=[0];for(let i=1;i<n;i++){let t=-(d+rand(w));if(!P.includes(t))P.push(t);}P.push(s);let x=P.slice(1).map((v,i)=>v-P[i]);B.push(block(x));A.push(...x);}
 let R=A.map(x=>mod(x,q));if(B.some(x=>!x)||R.includes(0)||new Set(R).size!==R.length)continue;eligible++;
 let h=solve(B,J,q,[0,1]),d=solve(B,J,q,[1,1]),u=solve(B,J,q,[0,0]);if(!!h!==oracle(B,J,q,[0,1])||!!d!==oracle(B,J,q,[1,1])||!!u!==oracle(B,J,q,[0,0]))throw Error("oracle mismatch");
 for(let o of [h,d,u])if(o&&(!direct(o,q)||o.slice().sort((a,b)=>a-b).join()!=A.slice().sort((a,b)=>a-b).join()))throw Error("direct mismatch");
 down+=!!d;up+=!!u;if(h){accept++;labels+=A.length;signed+=J.some(x=>x<0);if(!d&&!u){strict++;strictlong+=B.some(b=>b.x.length>=4);if(!example)example={q,blocks:B.map(b=>b.x),bridge:J,ordering:h,prefixes:h.map((_,i)=>mod(h.slice(0,i+1).reduce((a,b)=>a+b,0),q))};}}
}
console.log(JSON.stringify({cases,eligible,accept,strict,down,up,strictlong,labels,signed,example}));