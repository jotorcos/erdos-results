const mod=(a,p)=>(a%p+p)%p;
let seed=82150;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function sample(p,k){let a=Array.from({length:p},(_,i)=>i);for(let i=0;i<k;i++){let j=i+rnd(p-i);[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,k)}
let sets=0,sumChecks=0,pollardChecks=0,matchChecks=0,dpNodes=0,universal=0;
for(let p of [7,11,13,17,19,23,29,31,37,41]){
 for(let z=0;z<1000;z++){let k=2+rnd(Math.min(10,(p-1)>>1)-1),m=k+rnd(p-2*k);
 let D=sample(p,k),U=sample(p,m),V=new Set(U);let r=Array(p).fill(0);for(let d of D)for(let u of U)r[mod(d+u,p)]++;
 let W=D.map(a=>D.map(b=>U.filter(u=>!V.has(mod(u+a-b,p))).length)),tot=W.flat().reduce((a,b)=>a+b,0)/2;
 if(2*tot!==r.reduce((s,x)=>s+x*(k-x),0))throw Error('energy');sumChecks++;
 for(let j=1;j<k;j++){if(r.reduce((s,x)=>s+Math.min(x,j),0)<j*(m+k-j))throw Error('pollard');pollardChecks++}
 if(6*tot<k*(k*k-1))throw Error('gain');
 // exact max pair matching recursion (allow one unmatched if odd)
 let memo=new Map();function dp(mask){if(mask===0)return 0;if(memo.has(mask))return memo.get(mask);dpNodes++;
 let i=0;while(!(mask>>i&1))i++;let rest=mask^(1<<i),ans=-Infinity;
 if(rest===0)return 0;let bits=0;for(let j=0;j<k;j++)bits+=(mask>>j&1);if(bits%2)ans=dp(rest);
 for(let j=i+1;j<k;j++)if(rest>>j&1)ans=Math.max(ans,W[i][j]+dp(rest^(1<<j)));memo.set(mask,ans);return ans}
 let gain=dp((1<<k)-1),den=k%2?k:k-1;if(gain*den<tot)throw Error('avg');matchChecks++;
 let bound=k%2?(k*k-1)/6:k*(k+1)/6;if(gain+1e-9<bound)throw Error('universal');if(k*m-bound<2*p&&k*m>=2*p)universal++;
 sets++;
 }
}
text({sets,sumChecks,pollardChecks,matchChecks,dpNodes,universal,seed})