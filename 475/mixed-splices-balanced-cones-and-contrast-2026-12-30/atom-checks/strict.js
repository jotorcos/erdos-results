function mod(x,p){return (x%p+p)%p}function atom(D,p){for(let m=1;m<(1<<D.length)-1;m++){let s=0;for(let i=0;i<D.length;i++)if(m>>i&1)s+=D[i];if(!mod(s,p))return false}return true}
let seed=198483553;function rand(p){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%p}
let ex=[],fail=[],tested=0;for(let p of [13,17,19,23,29,31,37,43])for(let k=4;k<=6;k++)for(let m=Math.ceil(2*p/k);m<=Math.min(p-k-1,15);m++)for(let it=0;it<2500;it++){
let P=Array.from({length:p-1},(_,i)=>i+1);for(let i=P.length-1;i>0;i--){let j=rand(i+1);[P[i],P[j]]=[P[j],P[i]]}
let D=P.slice(0,k-1),d=mod(-D.reduce((x,y)=>x+y,0),p);if(!d||D.includes(d))continue;D.push(d);if(!atom(D,p))continue;
let B=P.filter(x=>!D.includes(x)).slice(0,m-1),b=mod(-B.reduce((x,y)=>x+y,0),p);if(!b||D.includes(b)||B.includes(b))continue;B.push(b);
let U=new Set(),v=0;for(let x of B){U.add(v);v=mod(v+x,p)}if(U.size!==m)continue;tested++;
let W=[],w=0;for(let x of D){W.push(w);w=mod(w+x,p)}let C=Array.from({length:p},(_,t)=>W.filter(x=>U.has(mod(t+x,p))).length),min=Math.min(...C);
if(min===0&&ex.length<20)ex.push({p,D,B,min,C});
if(min>=2&&fail.length<20){let good=false;function perm(L,R){if(good)return;if(!R.length){let W=[],v=0;for(let x of L){W.push(v);v=mod(v+x,p)}for(let t=0;t<p;t++)if(W.filter(x=>U.has(mod(t+x,p))).length===1)good=true;return}for(let j=0;j<R.length;j++)perm([...L,R[j]],R.filter((_,i)=>i!==j))}perm([],D);if(!good)fail.push({p,D,B,min,C})}
}
console.log(JSON.stringify({tested,strict:ex.slice(0,3),noInsertion:fail.slice(0,3)}));