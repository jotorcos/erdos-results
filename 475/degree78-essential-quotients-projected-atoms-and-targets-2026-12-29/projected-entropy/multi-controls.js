// Exact subset / local Gibbs controls (zero-total indexed groups).
let seed=20261229; function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n} const gcd=(a,b)=>b?gcd(b,a%b):a;
let out={attempts:0,eligible:0,exceptional:0,marked:0,checks:0,badCoverMutations:0,badExamples:0,atoms:0};
for(let it=0;it<24000;it++){
 let p=7+rnd(47),n=5+rnd(8),a=[],sum=0;for(let i=0;i<n-1;i++){let x=1+rnd(p-1);a.push(x);sum+=x;}let last=(p-sum%p)%p;if(!last)continue;a.push(last);out.attempts++;
 let m=1<<n,zs=[],atoms=[],sums=new Uint16Array(m),pc=new Uint8Array(m);
 for(let b=1;b<m;b++){let bit=b&-b,j=31-Math.clz32(bit);sums[b]=(sums[b^bit]+a[j])%p;pc[b]=pc[b^bit]+1;if(!sums[b]){zs.push(b);if(!atoms.some(e=>(e&b)===e))atoms.push(b)}}
 let W=rnd(m),k=4+rnd(3),exceptions=atoms.filter(e=>pc[e&~W]<3 || rnd(5)===0),exc=exceptions.length,E=atoms.filter(e=>!exceptions.includes(e));
 let L=0;for(let e of E)if(pc[e&~W]<k)L|=e&~W;let d=Array(n).fill(0);for(let e of E)for(let j=0;j<n;j++)if(e>>j&1)d[j]++;
 out.eligible++;out.exceptional+=exc;out.marked+=pc[W];out.atoms+=E.length;let K=3*k/gcd(3,k);
 for(let [x,y] of [[1n,4n],[2n,5n],[1n,1n]]){
 let F=y**BigInt(n);for(let e of zs)F+=x**BigInt(pc[e])*y**BigInt(n-pc[e]);let num=1n,den=1n;for(let j=0;j<n;j++)if(!(W>>j&1)){let q=L>>j&1?3:k;let u=BigInt(q);num*=(y**u+BigInt(d[j])*x**u)**BigInt(K/q);den*=y**BigInt(K)}if(exc){num*=(y*y+x*x)**BigInt(K*exc);den*=y**BigInt(2*K*exc)}
 if(F**BigInt(K)*den>num*y**BigInt(n*K))throw Error('cover');out.checks++;if(exc&&F**BigInt(K)*(den/y**BigInt(2*K*exc))>(num/(y*y+x*x)**BigInt(K*exc))*y**BigInt(n*K))out.badExamples++;
 // Mutation: omit low weight class; count rejected cases only.
 if(L){let nm=1n,dm=1n;for(let j=0;j<n;j++)if(!(W>>j&1)){nm*=(y**BigInt(k)+BigInt(d[j])*x**BigInt(k))**BigInt(K/k);dm*=y**BigInt(K)}if(exc){nm*=(y*y+x*x)**BigInt(K*exc);dm*=y**BigInt(2*K*exc)}if(F**BigInt(K)*dm>nm*y**BigInt(n*K))out.badCoverMutations++}
 }
}
console.log(JSON.stringify(out));