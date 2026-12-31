// independent direct ternary compatibility and all proper contracted cycles; z need not compatible
let seed=0x9E9B18C1;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
let stats={sets:0,atomCliques:0,eligible:0,incompatibleZ:0,cycles:0,strictCycles:0,greedyChoices:0};let fixture=null;
function check(A,p){const n=A.length,all=(1<<n)-1,S=[];const sum=B=>B.reduce((a,b)=>a+b,0)%p;for(let i=0;i<=all;i++)S.push(A.filter((_,k)=>i&(1<<k)));let atoms=S.filter(B=>B.length>=2&&!sum(B)&&!S.some(C=>C.length&&C.length<B.length&&!sum(C)&&C.every(x=>B.includes(x))));const compat=(x,y)=>{let R=A.filter(z=>z!==x&&z!==y),bad=false;function ternary(k,a,b){if(bad)return;if(k===R.length){if(a===b&&(a===p-x||a===p-y))bad=true;return}ternary(k+1,a,b);ternary(k+1,(a+R[k])%p,b);ternary(k+1,a,(b+R[k])%p)}ternary(0,0,0);return !bad};
for(let D of atoms.filter(B=>B.length>=3&&B.every(x=>B.every(y=>x===y||compat(x,y))))){stats.atomCliques++;for(let z of A.filter(x=>!D.includes(x))){
if(S.some(B=>B.includes(z)&&B.every(x=>x===z||D.includes(x))&&!sum(B)))continue;
stats.eligible++;let strict=D.some(x=>!compat(x,z));if(strict)stats.incompatibleZ++;
let R=A.filter(x=>x!==z&&!D.includes(x));function go(w,s,O,R){if(!R.length){
stats.cycles++;if(strict)stats.strictCycles++;
let free=D.filter(d=>!O.has(d)&&!O.has((d+z)%p));if(!free.length)throw Error("no anchor");let d=free[0],P=[d,z],s=(d+z)%p,W=new Set([0,d,s]),B=D.filter(x=>x!==d);
while(B.length>1){let cand=B.filter(x=>!O.has((x+s)%p));if(!cand.length)throw Error("no continuation");let x=cand[0];s=(s+x)%p;if(W.has(s))throw Error("internal collision"); W.add(s);P.push(x);B=B.filter(y=>y!==x);stats.greedyChoices++}
P.push(B[0]);s=(s+B[0])%p;if(s!==z||W.has(z))throw Error("bad endpoint");
// literal direct verification of complete expanded order
let seen=new Set,v=0;for(let x of P.concat(w)){v=(v+x)%p;if(seen.has(v))throw Error("bad literal cycle");seen.add(v)}
if(strict&&!fixture)fixture={p,A,D,z,contracted:[z,...w],expanded:P.concat(w)};
return}
for(let x of R){let t=(s+x)%p;if(R.length===1?t!==0:O.has(t))continue;go([...w,x],t,new Set([...O,t]),R.filter(y=>y!==x))}}
go([],z,new Set([0,z]),R);
}}
stats.sets++}
for(let p of [7,11,13,17,19,23])for(let i=0;i<1200;i++){let A=[],n=Math.min(p-1,4+rnd()%6);while(A.length<n-1){let x=1+rnd()%(p-1);if(!A.includes(x))A.push(x)}let x=(p-A.reduce((a,b)=>a+b,0)%p)%p;if(x&&!A.includes(x)){A.push(x);check(A,p)}}
console.log(JSON.stringify({stats,fixture}));
