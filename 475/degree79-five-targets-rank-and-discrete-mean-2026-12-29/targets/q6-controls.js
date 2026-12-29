// Phase129 independent direct Boolean-lattice controls of q6 n12 and n11.
// Seeded positive-integer distinct subsets of prime field with sum<p,
// then unit dilation; hence ZSF guaranteed. Targets chosen randomly
// from subset sums; some focused on middle layers.
let seed=1292609; function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function sample(a,n){a=a.slice();for(let i=0;i<n;i++){let j=i+rnd(a.length-i);[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,n)}
const primes=[103,127,257,1009,5003];
function subset(R,p){let N=1<<R.length, s=new Int32Array(N),k=new Uint8Array(N);
 for(let m=1;m<N;m++){let b=m&-m,i=31-Math.clz32(b);s[m]=(s[m^b]+R[i])%p;k[m]=k[m^b]+1}
 return {s,k}}
function verify(R,p,K){let {s,k}=subset(R,p),N=s.length,F=N-1,B=new Set(K),dp=new Uint8Array(N);dp[0]=1;
 for(let m=1;m<N;m++)if(m===F||!B.has(s[m]))for(let l=m;l;l&=l-1){let bit=l&-l;if(dp[m^bit]){dp[m]=1;break}}
 if(!dp[F])return null;
 let m=F,a=[];while(m){for(let l=m;l;l&=l-1){let b=l&-l;if(dp[m^b]){a.push(R[31-Math.clz32(b)]);m^=b;break}}}a.reverse();
 let total=0;for(let i=0;i<a.length;i++){total=(total+a[i])%p;if(i<a.length-1&&B.has(total))throw Error("bad witness")}if(new Set(a).size!==R.length)throw Error("distinct");return a}
function analyze(n,trials){let out={n,trials,checks:0,byK:{},weak11:0,minSafe:Infinity,maxDeadL:0,maxDeadU:0,mutations:0};for(let z=0;z<trials;z++){let p=primes[rnd(primes.length)],max=Math.min(p-1,Math.floor((p-1)*1.75/n)),R; if(max<n)continue;do{R=sample(Array.from({length:max},(_,i)=>i+1),n)}while(R.reduce((a,b)=>a+b)>p-1);let u=1+rnd(p-1);R=R.map(x=>x*u%p);let {s,k}=subset(R,p),S=s[s.length-1];if(s.slice(1).includes(0))throw Error("not ZSF");
 for(let j=0;j<20;j++){let lo=j%4+1,hi=n-lo, vals=[...new Set(Array.from(s).filter((x,m)=>k[m]>=lo&&k[m]<=hi&&x&&x!==S))];if(vals.length<6)continue;let K=sample(vals,6),B=new Set(K),min=n;
 for(let m=1;m<s.length-1;m++)if(B.has(s[m])||B.has((S-s[m]+p)%p))min=Math.min(min,k[m]);out.byK[min]=(out.byK[min]||0)+1;out.checks++;if(!verify(R,p,K))throw Error("cut "+JSON.stringify({R,p,K}));if(n===11&&min===3)out.weak11++;
 if(n===12&&min>=4){let safe=0,deadL=0,deadU=0,F=s.length-1;
 function lower(m){for(let l=m;l;l&=l-1){let a=m^(l&-l);if(B.has(s[a]))continue;for(let r=a;r;r&=r-1)if(!B.has(s[a^(r&-r)]))return true}return false}
 function upper(m){for(let l=F^m;l;l&=l-1){let a=m|(l&-l);if(B.has(s[a]))continue;for(let r=F^a;r;r&=r-1)if(!B.has(s[a|(r&-r)]))return true}return false}
 for(let m=1;m<F;m++)if(k[m]===6&&!B.has(s[m])){safe++;if(!lower(m))deadL++;if(!upper(m))deadU++}
 if(safe<132||deadL>43||deadU>43)throw Error("bound");out.minSafe=Math.min(out.minSafe,safe);out.maxDeadL=Math.max(out.maxDeadL,deadL);out.maxDeadU=Math.max(out.maxDeadU,deadU)}
 }
 if(verify(R,p,R))throw Error("singleton mutation survived");out.mutations++
 }return out}
const result=[analyze(12,300),analyze(11,300)];text(JSON.stringify(result));
