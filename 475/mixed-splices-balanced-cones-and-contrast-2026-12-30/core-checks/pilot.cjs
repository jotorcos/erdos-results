let seed=148,s=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),mod=(x,p)=>(x%p+p)%p;
function pref(A,p){let P=[0];for(let a of A)P.push(mod(P.at(-1)+a,p));return P}
function path(A,p){return new Set(pref(A,p)).size===A.length+1}
function cyclic(A,p){let P=pref(A,p);return P.at(-1)===0&&new Set(P.slice(0,-1)).size===A.length}
function shuffled(A){A=[...A];for(let i=A.length-1;i>0;i--){let j=Math.floor(s()*(i+1));[A[i],A[j]]=[A[j],A[i]]}return A}
function feasible(B,V,H,p){for(let m=1;m<(1<<B.length);m++){let t=0,w=0;for(let i=0;i<B.length;i++)if(m>>i&1){t+=B[i];w+=V[i]}t=mod(t,p);if(t===0&&w!==0||H.has(t)&&w<0)return false}return true}
function suffix(D,p){let P=pref(D,p),T=mod(-P.at(-1),p);return new Set(P.slice(1,-1).map(z=>mod(T+z,p)))}
let counts={trials:0,feasible:0,oldBlocked:0,new:0,strict:0},fixture=null;
for(let p of [13,17,19,23,29,31,37,41,53])for(let q=0;q<18000;q++){let k=3+Math.floor(s()*Math.min(7,p-7));let L=shuffled(Array.from({length:p-1},(_,i)=>i+1)),D=L.slice(0,k);if(!path(D,p))continue;let T=mod(-D.reduce((a,b)=>a+b,0),p),H=suffix(D,p);let x=L[k],X=[x,p-x];if(X.some(z=>D.includes(z)))continue;let a=L.find(z=>!D.includes(z)&&!X.includes(z)),b=mod(T-a,p);if(!b||a===b||D.includes(b)||X.includes(b))continue;let B=[a,b,...X],V=[-1,1,0,0];counts.trials++;if(!feasible(B,V,H,p))continue;counts.feasible++;
let old=X.some(z=>z!==T&&(!H.has(z)||!H.has(mod(T-z,p))));if(old)continue;counts.oldBlocked++;
for(let leader of X){for(let i=1;i<k;i++){let DD=[...D.slice(0,i),leader,...D.slice(i)];if(!path(DD,p))continue;let Y=X.filter(z=>z!==leader),BB=[a,...Y,b],HH=suffix(DD,p);if(!feasible(BB,[-1,0,1],HH,p)||!cyclic([...BB,...DD],p))throw Error('new proof');counts.new++;if(!fixture)fixture={p,D,T,H:[...H],X,a,b,leader,i,order:[...BB,...DD]};break}}
}
console.log(JSON.stringify({counts,fixture,seed}))