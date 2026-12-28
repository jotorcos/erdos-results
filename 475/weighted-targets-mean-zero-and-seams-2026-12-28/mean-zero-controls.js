
let seed=147632983;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let nChecks=0,exact={};function perm(a,i,cb){if(i===a.length)return cb(a);for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];perm(a,i+1,cb);[a[i],a[j]]=[a[j],a[i]]}}
for(let n=3;n<=10;n++){let q=n>>1;let counts=Array(q+1).fill(0),N=0;perm(Array.from({length:n},(_,i)=>i),1,a=>{N++;let adjacency=Array(q).fill(false);for(let j=0;j<n;j++){let v=a[j],w=a[(j+1)%n];if(v<2*q&&(v^1)===w)adjacency[v>>1]=true;}let hit=false;for(let i=0;i<=q;i++){if(i>0)hit||=adjacency[i-1];if(!hit)counts[i]++}});for(let i=0;i<=q;i++){let c=BigInt(counts[i]),N0=BigInt(N);let sum=N0;let f=1n;for(let j=1;j<=i;j++){f=f*BigInt(i-j+1)/BigInt(j);let k=N0*2n**BigInt(j);for(let l=0;l<j;l++)k/=BigInt(n-1-l);sum+=(j%2?-1n:1n)*f*k;}if(sum!==c)throw Error(`${n},${i} ${sum} ${c}`);nChecks++}exact[n]={N,counts};}
let sets=0,totalZero=0,checks=0,zeroCount=0;for(let rep=0;rep<1000;rep++){
let mod=7+rnd(47),n=3+rnd(Math.min(10,mod-3)),a=[];while(a.length<n){let v=1+rnd(mod-1);if(!a.includes(v))a.push(v)}
let m=1<<n,s=Array(m).fill(0),w=Array(m).fill(0),zeros=[],atoms=[];for(let i=1;i<m;i++){let b=i&-i,j=31-Math.clz32(b);s[i]=(s[i^b]+a[j])%mod;w[i]=w[i^b]+1;if(!s[i]){zeros.push(i);if(!atoms.some(t=>(t&i)===t))atoms.push(i)}}
let used=new Set,cls=[];for(let i=0;i<n;i++)if(!used.has(i)){let j=a.indexOf(mod-a[i]);if(j!==i&&j>=0){cls.push([(1<<i)|(1<<j),true]);used.add(i);used.add(j)}else{cls.push([1<<i,false]);used.add(i)}}
let nonpair=atoms.filter(x=>w[x]>=3);for(let z of [1n,2n,3n]){let q=4n;let F=q**BigInt(n);for(let x of zeros)F+=z**BigInt(w[x])*q**BigInt(n-w[x]);let rhs=1n,deg=0;for(let [cl,pair] of cls){let d=BigInt(nonpair.filter(x=>(x&cl)!==0).length);if(pair){rhs*=(q*q+z*z)**3n+d*z**3n*q**3n;deg+=6;}else{rhs*=q**3n+d*z**3n;deg+=3;}}if(deg!==3*n||F**3n>rhs)throw Error('Gibbs violation');checks++}
sets++;zeroCount+=zeros.length;if(s[m-1]===0){totalZero++;for(let x of zeros)if(x!==m-1&&s[(m-1)^x]!==0)throw Error('zero complement mismatch')}
}
console.log(JSON.stringify({nChecks,exact,sets,totalZero,checks,zeroCount},null,2))

