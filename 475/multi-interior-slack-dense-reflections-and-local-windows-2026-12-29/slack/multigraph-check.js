// Phase140 multigraph check, independently expand exact polynomial for varying D_ij.
let seed=491140;function R(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function step(P,i,j){let R=new Map,bi=32n**BigInt(i),bj=32n**BigInt(j);for(let [n,c] of P){R.set(n+bi,(R.get(n+bi)||0n)+c);R.set(n+bj,(R.get(n+bj)||0n)-c)}for(let [n,c] of R)if(!c)R.delete(n);return R}
let configs=0,monomials=0,uniform=0,balanced=0,irregular=0;function check(k,D){let E=[];for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)E.push([i,j]);let P=new Map([[0n,1n]]),Q=new Map([[0n,1n]]),m=new Array(k).fill(k-1),odd=0;
for(let t=0;t<E.length;t++){let [i,j]=E[t],a=D[t]-1;for(let x=0;x<D[t]+1;x++)P=step(P,i,j);let h=Math.floor(a/2);m[i]+=h;m[j]+=h;if(a%2){Q=step(Q,i,j);odd++}}
let o=m.reduce((v,a,i)=>v+BigInt(a)*32n**BigInt(i),0n),s=0n,count=0;for(let [d,c] of Q){let C=P.get(o+d)||0n;s+=c*C;count+=C!==0n?1:0;monomials++}if(s===0n||!count)throw "zero norm";if(D.every(x=>x===D[0])){if(count!==Q.size)throw "uniform support fail";uniform++}else irregular++;if(!odd){if(Q.size!==1||count!==1)throw "balanced fail";balanced++}configs++}
for(let D=1;D<=8;D++)for(let k=2;k<=4;k++)check(k,new Array(k*(k-1)/2).fill(D));
for(let t=0;t<400;t++){let k=2+R(3),D=Array.from({length:k*(k-1)/2},()=>1+R(5));check(k,D)}
// all ternary edge-degree assignments k=4
for(let m=0;m<3**6;m++){let n=m,D=[];for(let i=0;i<6;i++){D.push(1+n%3);n=Math.floor(n/3)}check(4,D)}
console.log(JSON.stringify({configs,monomials,uniform,balanced,irregular}));