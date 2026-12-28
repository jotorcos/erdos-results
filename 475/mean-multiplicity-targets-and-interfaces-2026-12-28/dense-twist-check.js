
const mod=(a,p)=>(a%p+p)%p;
function partitions(a){let out=[];if(!a.length)return [[]];for(let k=1;k<=a.length;k++)for(let tail of partitions(a.slice(k)))out.push([a.slice(0,k),...tail]);return out}
function verify(A,ord,p){if(ord.length!==A.length||new Set(ord).size!==A.length||ord.some(x=>!A.includes(x)))return false;let s=0,S=new Set([0]);for(let i=0;i<ord.length;i++){s=mod(s+ord[i],p);if(S.has(s)&&!(i===ord.length-1&&s===0))return false;S.add(s)}return true}
function base(E,p){let m=(p-1)/2,D=[];for(let j=m;j>0;j--)if(!E.has(j))D.push(j);if(!D.length)return [];let d=D.shift(),W=D.map((v,i)=>mod(i%2?-v:v,p));return [...W,d,...W.slice().reverse().map(v=>mod(-v,p)),p-d]}
function construct(C,E,blocks,p){let cyc=base(E,p),output=[],skip=new Set(),replacement=new Map(),del=null;let target=new Set();for(let x of E){if(!C.includes(x))target.add(x);if(!C.includes(p-x))target.add(p-x)}for(let [B,drop] of blocks){let beg=cyc.indexOf(B[0]);if(beg<0||B.some((x,i)=>cyc[(beg+i)%cyc.length]!==x||skip.has((beg+i)%cyc.length)))return null;for(let i=0;i<B.length;i++)skip.add((beg+i)%cyc.length);if(drop){if(del!==null)return null;del=beg+B.length}else{if(B.length<2)return null;let s=mod(B.reduce((a,b)=>a+b,0),p);if(!target.delete(s))return null;replacement.set(beg,s)}}if(target.size)return null;
let start=del===null?0:del;for(let k=0;k<cyc.length;k++){let i=(start+k)%cyc.length;if(replacement.has(i))output.push(replacement.get(i));else if(!skip.has(i))output.push(cyc[i])}
let A=Array.from({length:p-1},(_,i)=>i+1).filter(x=>!C.includes(x));return verify(A,output,p)?output:null}

function cyclicParts(a){if(!a.length)return [[]];let out=[];for(let i=0;i<a.length;i++)out.push(...partitions([...a.slice(i),...a.slice(0,i)]));return out}
function seam(C,p){const c=C.length,mag=x=>Math.min(x,p-x),t=mod(C.reduce((a,b)=>a+b,0),p),m=(p-1)/2;for(let u=0;u<1<<c;u++){let U=C.filter((x,i)=>(u>>i)&1),R=C.filter((x,i)=>!((u>>i)&1));for(let dguess of [0,...new Set(R.map(mag))]){let V=R.filter(x=>mag(x)!==dguess);for(let a=0;a<1<<V.length;a++){let L=V.filter((x,i)=>(a>>i)&1).sort((x,y)=>mag(y)-mag(x)),Q=V.filter((x,i)=>!((a>>i)&1)).sort((x,y)=>mag(x)-mag(y));let O=[...L,...(R.includes(dguess)?[dguess]:[]),...Q,...(R.includes(p-dguess)?[p-dguess]:[])];for(let all of cyclicParts(O)){for(let del of t===0?[-1]:all.map((_,i)=>i)){if(all.some((B,i)=>B.length===1&&i!==del))continue;let E=new Set(U.map(mag)),seen=new Set(),ok=true;for(let i=0;i<all.length;i++)if(i!==del){let s=mod(all[i].reduce((a,b)=>a+b,0),p);if(!s||seen.has(s)){ok=false;break}seen.add(s);E.add(mag(s))}
if(!ok||C.some(x=>E.has(mag(x))!==U.includes(x)))continue;let d=m;while(E.has(d))d--;if(!d||(dguess!==0?d!==dguess:R.some(x=>mag(x)===d)))continue;
let targets=[...E].flatMap(x=>[x,p-x]).filter(x=>!C.includes(x));if(targets.length!==seen.size||targets.some(x=>!seen.has(x)))continue;
let h=m-E.size-1,N=2*h+2;let pos=new Map([[d,h],[p-d,2*h+1]]);for(let [list,half] of [[L,0],[Q,1]])for(let x of list){let v=mag(x),rank=m-v-[...E].filter(e=>e>v).length;let positive=rank%2===1;if(rank<=0||x!==(positive===!half?v:p-v)){ok=false;break}pos.set(x,half?2*h+1-rank:rank-1)}
if(!ok||all.some(B=>B.some((x,i)=>i>0&&mod(pos.get(x)-pos.get(B[i-1]),N)!==1)))continue;
let res=construct(C,E,all.map((B,i)=>[B,i===del]),p);if(!res)throw Error('construct mismatch');return res}}}}}return null}
function bruteSeam(C,p){let m=(p-1)/2,t=mod(C.reduce((a,b)=>a+b,0),p);for(let e=0;e<1<<m;e++){let E=new Set(Array.from({length:m},(_,i)=>i+1).filter((x,i)=>(e>>i)&1));let cyc=base(E,p);if(!cyc.length)continue;let start=cyc.findIndex(x=>!C.includes(x)),runs=[];
if(start<0){for(let done of cyclicParts(cyc))for(let del of t===0?[-1]:done.map((_,i)=>i)){let y=construct(C,E,done.map((B,i)=>[B,i===del]),p);if(y)return y}continue}
for(let j=1;j<=cyc.length;j++){let i=(start+j)%cyc.length;if(C.includes(cyc[i])){if(!C.includes(cyc[(i-1+cyc.length)%cyc.length]))runs.push([]);runs.at(-1).push(cyc[i])}}
function recurse(i,done){if(i===runs.length){for(let del of t===0?[-1]:done.map((_,i)=>i)){let y=construct(C,E,done.map((B,i)=>[B,i===del]),p);if(y)return y}return null}for(let P of partitions(runs[i])){let y=recurse(i+1,[...done,...P]);if(y)return y}return null}let y=recurse(0,[]);if(y)return y}return null}
function fpt(C,p){const c=C.length,mag=x=>Math.min(x,p-x),t=mod(C.reduce((a,b)=>a+b,0),p),m=(p-1)/2;for(let u=0;u<1<<c;u++){let U=C.filter((x,i)=>(u>>i)&1),R=C.filter((x,i)=>!((u>>i)&1));for(let a=0;a<1<<R.length;a++){let L=R.filter((x,i)=>(a>>i)&1).sort((x,y)=>mag(y)-mag(x)),Q=R.filter((x,i)=>!((a>>i)&1)).sort((x,y)=>mag(x)-mag(y));for(let P of partitions(L))for(let T of partitions(Q)){let all=[...P,...T];for(let del of t===0?[-1]:all.map((_,i)=>i)){if(all.some((B,i)=>B.length===1&&i!==del))continue;let E=new Set(U.map(mag)),seen=new Set(),ok=true;for(let i=0;i<all.length;i++)if(i!==del){let s=mod(all[i].reduce((a,b)=>a+b,0),p);if(!s||seen.has(s)){ok=false;break}seen.add(s);E.add(mag(s))}
if(!ok||C.some(x=>E.has(mag(x))!==U.includes(x)))continue;let d=m;while(E.has(d))d--;if(!d||R.some(x=>mag(x)===d))continue;
for(let [list,half] of [[P,0],[T,1]])for(let B of list){let last=null;for(let x of B){let v=mag(x),rank=m-v-[...E].filter(e=>e>v).length;let pos=rank>0&&(rank%2===1);if(rank<=0||x!==(pos===!half?v:p-v)||last!==null&&rank-last!==(half?-1:1))ok=false;last=rank}}
if(!ok)continue;let res=construct(C,E,all.map((B,i)=>[B,i===del]),p);if(res)return res}}}}return null}

function twizzled(p){let m=(p-1)/2;if(m%3)return null;let t=m/3,V=[0];for(let j=m-1,i=0;j>=1;j--,i++)V.push(V.at(-1)+(i%2?-j:j));V=[...V.slice(0,2*t).reverse(),...V.slice(2*t)];let W=V.slice(1).map((v,i)=>mod(v-V[i],p));return [...W,m,...W.slice().reverse().map(v=>mod(-v,p)),p-m]}
let stats={checked:0,strict:0,strictDilated:0,examples:[],exampleD:[]};
for(let p of [7,13,19]){let T=twizzled(p);for(let i=0;i<T.length;i++)for(let k=3;k<=4;k++){
let C=Array.from({length:k},(_,j)=>T[(i+j)%T.length]).sort((a,b)=>a-b),A=T.filter(x=>!C.includes(x)),O=Array.from({length:T.length-k},(_,j)=>T[(i+k+j)%T.length]);if(!verify(A,O,p))throw Error("bad order");stats.checked++;if(!bruteSeam(C,p)){stats.strict++;if(stats.examples.length<8)stats.examples.push({p,C,O});let found=false;for(let u=1;u<p;u++){if(bruteSeam(C.map(x=>mod(x*u,p)).sort((a,b)=>a-b),p)){found=true;break}}if(!found){stats.strictDilated++;if(stats.exampleD.length<8)stats.exampleD.push({p,C,O})}}
}}console.log(JSON.stringify(stats))
let large={cycles:0,labels:0,positionChecks:0,cuts:0,mutations:0,eligibleSparse:0,sparseCycles:0,sparseCuts:0};
for(let t=1;t<=167;t++){let p=6*t+1,m=3*t,T=twizzled(p),A=Array.from({length:p-1},(_,i)=>i+1);
if(!verify(A,T,p))throw Error("cycle");large.cycles++;large.labels+=T.length;
for(let r=1;r<m;r++){let v=m-r,x=mod((r%2?1:-1)*v,p),pos=r-1;if(r<2*t){x=mod(-x,p);pos=2*t-1-r}else if(r===2*t)x=mod(-x,p);if(T[pos]!==x||T[2*m-2-pos]!==mod(-x,p))throw Error("position");large.positionChecks+=2}
for(let i of [0,t,2*t,m,p-2])for(let k of [1,2,Math.min(5,p-2)]){let C=Array.from({length:k},(_,j)=>T[(i+j)%T.length]),O=Array.from({length:T.length-k},(_,j)=>T[(i+k+j)%T.length]),B=A.filter(x=>!C.includes(x));if(!verify(B,O,p))throw Error("cut");large.cuts++;if(O.length>1){let M=O.slice();M[1]=M[0];if(verify(B,M,p))throw Error("mutation");large.mutations++}}
}
let rng=123456789;function rand(){rng=(Math.imul(1664525,rng)+1013904223)>>>0;return rng}
for(let rep=0;rep<3000;rep++){let p=7+2*(rand()%100),m=(p-1)/2,E=new Set();for(let i=1;i<=m;i++)if(rand()%7===0)E.add(i);let D=Array.from({length:m},(_,i)=>m-i).filter(i=>!E.has(i));if(D.length<3)continue;
let d=D.shift(),V=[0];for(let i=0;i<D.length;i++)V.push(V.at(-1)+(i%2?-1:1)*D[i]);let k=2*Math.floor(d/3)-1;if(k<1||k+1>=V.length||V[k]!==2*V[k+1])continue;
large.eligibleSparse++;let U=[...V.slice(0,k+1).reverse(),...V.slice(k+1)],W=U.slice(1).map((v,i)=>mod(v-U[i],p)),T=[...W,d,...W.slice().reverse().map(v=>mod(-v,p)),p-d],B=[d,p-d,...D.flatMap(x=>[x,p-x])];if(!verify(B,T,p))throw Error("sparse cycle");large.sparseCycles++;let i=rand()%T.length,k2=1+rand()%Math.min(5,T.length-1),C=Array.from({length:k2},(_,j)=>T[(i+j)%T.length]),O=Array.from({length:T.length-k2},(_,j)=>T[(i+k2+j)%T.length]);if(!verify(B.filter(x=>!C.includes(x)),O,p))throw Error("sparse delete");large.sparseCuts++
}
console.log(JSON.stringify(large));
