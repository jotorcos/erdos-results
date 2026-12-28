// Arbitrary labelled multisets; fixed inverse-pair matching and exceptional edges.
let n=50000n,d=99n,P=52n;const Q=(a,b=1n)=>[BigInt(a),BigInt(b)],M=(x,y)=>[x[0]*y[0],x[1]*y[1]],A=(x,y)=>[x[0]*y[1]+y[0]*x[1],x[1]*y[1]],V=(x,y)=>M(x,[y[1],y[0]]),W=(x,k)=>[x[0]**BigInt(k),x[1]**BigInt(k)],lt=(x,y)=>x[0]*y[1]<x[1]*y[0];
let p=Q(52,100),B=Q(535,100),dd=Q(99,100),base=Q(9991,10000),z=Q(403,1000);let checks=[
lt(A(Q(1,n-1n),A(Q(1,2n*(n-2n)),Q(2n*n,50n*(n-1n)))),Q(1,12)),
lt(A(Q(31,6),Q(52,300)),B),
lt(V(M(Q(2),M(p,A(Q(1,100),Q(1,n)))),W(dd,2)),Q(2,100)),
lt(V(M(Q(2),M(B,A(Q(1,100),Q(2,n)))),W(dd,2)),Q(12,100)),
lt(A(V(Q(124),M(Q(n),W(dd,3))),A(V(M(Q(48),W(p,2)),M(Q(98,100),M(Q(n),W(dd,4)))),V(M(Q(240),W(B,2)),M(Q(88,100),M(Q(n*n),W(dd,5)))))),Q(2,100)),
lt(M(W(Q(996,1000),50),A(Q(1),W(z,2))),W(base,50)),
lt(M(Q(4n*n*n*(n+1n)),W(base,Number(n))),Q(1,1000)),
lt(M(base,W(Q(n+1n,n),3)),Q(1))];
if(!checks.every(Boolean))throw 'constants '+checks;
let seed=125777;function rand(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k}
let cases=0,zeros=0,atoms=0,gibbs=0,exceptional=0,maxe=0,partitions=0,mutation=0;
for(let trial=0;trial<1800;trial++){
 let m=3+rand(23),N=4+rand(7),a=Array.from({length:N},()=>1+rand(m-1)),L=1<<N,match=[],E=[],used=0;
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if((a[i]+a[j])%m===0){let s=(1<<i)|(1<<j);if(used&s)E.push(s);else{match.push([i,j]);used|=s}}
 if(E.length)exceptional++;maxe=Math.max(maxe,E.length);
 let zero=new Uint8Array(L),sizes=new Uint8Array(L),sum=new Int32Array(L),deg=Array(N).fill(0);zero[0]=1;
 for(let b=1;b<L;b++){let bit=b&-b,i=31-Math.clz32(bit);sizes[b]=1+sizes[b^bit];sum[b]=(sum[b^bit]+a[i])%m;if(sum[b]===0){zero[b]=1;zeros++;let min=true;for(let s=(b-1)&b;s;s=(s-1)&b)if(zero[s]){min=false;break}if(min){atoms++;for(let j=0;j<N;j++)if(b>>j&1)deg[j]++}}}
 for(let b=0;b<L;b++)if(zero[b]){let t=b,usedE=0;for(let E0 of E)if((t&E0)===E0){t^=E0;usedE|=E0}if(!zero[t]||E.some(s=>(t&s)===s)||(t&usedE)||(t|usedE)!==b)throw 'exceptional removal';partitions++}
 for(const [u,v] of [[1n,4n],[1n,2n],[3n,4n]]){let F=0n,Fr=0n;for(let b=0;b<L;b++)if(zero[b]){let w=u**BigInt(sizes[b])*v**BigInt(N-sizes[b]);F+=w;if(!E.some(s=>(b&s)===s))Fr+=w}
 let cap=1n;for(let [i,j] of match)cap*=((v*v+u*u)**3n+BigInt(deg[i]+deg[j]-2)*u**3n*v**3n);for(let i=0;i<N;i++)if(!(used>>i&1))cap*=v**3n+BigInt(deg[i])*u**3n;
 if(Fr**3n>cap)throw 'regular';if(F*v**BigInt(2*E.length)>Fr*(v*v+u*u)**BigInt(E.length))throw 'factor';if(F>Fr)mutation++;
 gibbs++}
 cases++;
}
console.log(JSON.stringify({checks,cases,zeros,atoms,exceptional,maxe,partitions,gibbs,mutation}));