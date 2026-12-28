// Phase126 high minimum atom size, explicit mean threshold.
let seed=126543;function rand(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k}
const ntest=3000;let sets=0,atoms=0,zeros=0,checks=0,counts={},planted=0;
for(let t=0;t<ntest;t++){
 let n=5+rand(7),m=19+rand(100),a=Array.from({length:n},()=>1+rand(m-1));if(t%5===0){ // one planted zero-total block, no claim of min size
 let s=a.slice(0,-1).reduce((x,y)=>x+y,0)%m;a[n-1]=(m-s)%m||1;planted++;
 }
 let L=1<<n,zero=new Uint8Array(L),sizes=new Uint8Array(L),sum=new Int32Array(L),deg=Array(n).fill(0),min=n+1;zero[0]=1;
 for(let b=1;b<L;b++){let bit=b&-b,i=31-Math.clz32(bit);sizes[b]=1+sizes[b^bit];sum[b]=(sum[b^bit]+a[i])%m;if(sum[b]===0){zero[b]=1;zeros++;let atom=true;for(let s=(b-1)&b;s;s=(s-1)&b)if(zero[s]){atom=false;break}if(atom){min=Math.min(min,sizes[b]);atoms++;for(let j=0;j<n;j++)if(b>>j&1)deg[j]++}}}
 for(let k=3;k<=Math.min(min,n);k++){
 counts[k]=(counts[k]||0)+1;
 for(let [u,v] of [[1n,4n],[1n,2n],[3n,4n]]){
 let F=0n;for(let b=0;b<L;b++)if(zero[b])F+=u**BigInt(sizes[b])*v**BigInt(n-sizes[b]);
 let C=deg.reduce((p,d)=>p*(v**BigInt(k)+BigInt(d)*u**BigInt(k)),1n);if(F**BigInt(k)>C)throw 'Gibbs';
 // Jensen AM-GM with exact rational mean D=(sum deg)/n:
 let D=BigInt(deg.reduce((a,b)=>a+b,0));if(F**BigInt(k)*BigInt(n)**BigInt(n)>(BigInt(n)*v**BigInt(k)+D*u**BigInt(k))**BigInt(n))throw 'mean';
 checks++;
 }
 }
 sets++;
}
let bins=0;for(let k=3;k<=200;k++){let K=BigInt(k); // exact worst ratio and first short term at 512k
if(!((10n*16n**K)<(4n**(K-1n)*15n**K)))throw 'ratio'; // ratio=4^{-(k-1)}(16/15)^k
if(!(100n*4n*16n**2n*64n**(K-2n)<4n*15n**2n*(15n*512n)**(K-2n)))throw 'short'; // require first <.04
for(let epsDen of [2n,3n,10n,100n,1000n]){let B=64n*K*epsDen,L=0n,p=1n;while(p<B){p*=2n;L++}let n=B*L;if(n<512n*K||n>2n*B*B||16n>=B**10n)throw 'tail';bins++}}
console.log(JSON.stringify({sets,planted,atoms,zeros,checks,counts,bins}));