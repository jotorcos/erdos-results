const text=x=>console.log(JSON.stringify(x));
// Independent exhaustive matching in a half arc of even cyclic groups.
function subsets(n,k){let out=[];function go(A,i){if(A.length===k){out.push(A);return}for(let j=i;j<=n-k+A.length;j++)go(A.concat(j),j+1)}go([],0);return out}
function match(q,A,T){let u=new Set(),v=new Set();function go(i){if(i===A.length)return true;for(let j=0;j<T.length;j++)if(!u.has(j)){let z=(A[i]+T[j])%q;if(!v.has(z)){u.add(j);v.add(z);if(go(i+1))return true;u.delete(j);v.delete(z)}}return false}return go(0)}
let stats=[];for(let q=2;q<=18;q+=2){let h=q/2,total=0;for(let k=1;k<=h;k++){for(let A of subsets(q,k))for(let T of subsets(h,k)){total++;if(!match(q,A,T))throw Error(JSON.stringify({q,A,T}))}}stats.push({q,total})}text(stats);
let seed=2026;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}let tested=0;for(let i=0;i<20000;i++){let q=20+2*rnd(90),k=1+rnd(12),A=new Set(),T=new Set(),off=rnd(q);k=Math.min(k,q/2);while(A.size<k)A.add(rnd(q));while(T.size<k)T.add((off+rnd(q/2))%q);if(!match(q,[...A],[...T]))throw Error("bad");tested++}text({tested})
