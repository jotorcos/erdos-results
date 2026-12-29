console.log(JSON.stringify((() => {
let seed=123456789;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n} const n=8,full=255;const mod=(a,p)=>(a%p+p)%p;
function inspect(A,p,stats){
let S=new Array(256).fill(0);for(let m=1;m<=full;m++)S[m]=mod(S[m&(m-1)]+A[Math.log2(m&-m)],p);if(S.slice(1).includes(0))return;
let T=S[full],bad=new Set([0,T,...A,...A.map(x=>mod(T-x,p))]),reps=new Map;
for(let m=1;m<full;m++)if(!bad.has(S[m])){if(!reps.has(S[m]))reps.set(S[m],[]);reps.get(S[m]).push(m);}
const ps=Array.from({length:255},(_,i)=>i+1).filter(m=>!(m&(m-1)&((m&(m-1))-1))&&(m&(m-1)));
let W=new Set(ps.flatMap(P=>[S[P],S[full^P]])),D=new Map;
for(let [t,L] of reps){let d=new Set;for(let P of ps){if(!L.some(m=>(m&P)===P&&m!==P))d.add(S[P]);if(!L.some(m=>!(m&P)&&m!==(full^P)))d.add(S[full^P]);}D.set(t,d);}
let V=new Map;for(let t of reps.keys()){let K=new Set([t]);for(let u of K){for(let v of D.get(u)||[])K.add(v);if(K.size>6)break;}if(K.size<=6&&[...K].every(v=>D.has(v)))V.set(t,K);}
let seen=new Set;
function test(K){stats.closed++;let arr=[...K],L=arr.map(t=>reps.get(t));let dp=new Uint8Array(256);dp[0]=1;for(let m=1;m<=full;m++)if(m===full||!K.has(S[m]))for(let x=m;x;x&=x-1)if(dp[m^(x&-x)]){dp[m]=1;break;}if(!dp[full])throw Error('direct DP cut'); stats.direct++;let good=true;for(let i=0;i<8;i++)for(let j=0;j<8;j++)if(i!==j&&L.some(ls=>!ls.some(m=>(m>>i&1)&&!(m>>j&1))))good=false;
if(!good){stats.boundary11++;return;}if(arr.some((t,k)=>W.has(t)&&L[k].length===5)){stats.five++;return;}let hit=false;
for(let P of ps)if(!K.has(S[P]))for(let y=1;y<=128;y*=2)if(!(P&y)){
let inactive=L.filter(ls=>!ls.some(m=>(m&P)===P&&!(m&y))).length;if(inactive>=2)hit=true;
}
for(let Q of ps)if(!K.has(S[full^Q]))for(let x=1;x<=128;x*=2)if(!(Q&x)){
let inactive=L.filter(ls=>!ls.some(m=>(m&x)&&!(m&Q))).length;if(inactive>=2)hit=true;
}
if(hit){stats.boundary21++;return;}
for(let P of ps)if(!K.has(S[P]))for(let Q of ps)if(!(P&Q)&&!K.has(S[full^Q])){
let inactive=L.filter(ls=>!ls.some(m=>(m&P)===P&&!(m&Q))).length;if(inactive>=3)hit=true;
}
if(hit){stats.boundary22++;return;}
stats.residual++;if(!stats.example)stats.example={p,A,arr};
}
function extend(K){let key=[...K].sort((a,b)=>a-b).join(",");if(seen.has(key))return;seen.add(key);if(K.size===6){test(K);return;}for(let v of V.values()){let U=new Set([...K,...v]);if(U.size>K.size&&U.size<=6)extend(U);}}
for(let t of W)if(V.has(t))extend(V.get(t));
stats.sets++;
}
let out=[];for(let p of [59,67,101,257,1009]){let stats={p,sets:0,closed:0,direct:0,boundary11:0,five:0,boundary21:0,boundary22:0,cut:0,residual:0,example:null};for(let k=0;k<2000;k++){
let A=new Set;let lim=k<1000?Math.floor(p/5):p;while(A.size<8)A.add(rnd(lim-1)+1);let a=[...A];if(k<1000&&a.reduce((s,x)=>s+x,0)>=p)continue;inspect(a,p,stats);
}out.push(stats)}return out;
})(),null,2));
