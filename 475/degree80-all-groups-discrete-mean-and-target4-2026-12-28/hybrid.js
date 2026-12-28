// Phase127 hybrid short-atom removal and long-atom Gibbs proof controls.
const Q=(a,b=1n)=>[BigInt(a),BigInt(b)],M=(x,y)=>[x[0]*y[0],x[1]*y[1]],A=(x,y)=>[x[0]*y[1]+y[0]*x[1],x[1]*y[1]],V=(x,y)=>M(x,[y[1],y[0]]),W=(x,k)=>[x[0]**BigInt(k),x[1]**BigInt(k)],lt=(x,y)=>x[0]*y[1]<x[1]*y[0],dec=x=>Number(x[0])/Number(x[1]);
let k=3n,n=1024n*k,beta=Q(1,96),d=Q(15,16),d2=Q(15,32);
let rhoA=V(beta,M(Q(8),W(d2,2))),rhoB=V(Q(1,16),W(d2,3)),pureLong=V(M(Q(4),V(M(Q(4),Q(4,1024)),W(d,3))),Q(9,10)); // 4*nB1 / .9
let nB=V(M(Q(4),Q(4,1024)),W(d2,3)),a1=V(M(Q(2),beta),M(W(d2,2),Q(n)));
let mixed=V(M(Q(4),M(a1,nB)),M(Q(9,10),Q(39,100)));
let pureShort1=V(M(Q(24),beta),M(W(d,3),Q(n)));
let pureShort2=V(M(Q(48),W(beta,2)),M(Q(9,10),M(W(d,4),Q(n))));
let total=A(A(pureLong,mixed),A(pureShort1,pureShort2));let checks=[lt(rhoA,Q(1,10)),lt(rhoB,Q(61,100)),lt(nB,Q(153,1000)),lt(total,Q(12,100))];if(!checks.every(Boolean))throw 'scalar';
let seed=12742;function rand(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%k}
let sets=0,atoms=0,zeroCount=0,shortAtoms=0,strip=0,checksG=0,mut=0,ks={};
for(let t=0;t<1400;t++){let n=5+rand(6),m=5+rand(61),a=Array.from({length:n},()=>1+rand(m-1)),L=1<<n,zero=new Uint8Array(L),sizes=new Uint8Array(L),sum=new Uint32Array(L),at=[];zero[0]=1;
for(let b=1;b<L;b++){let bit=b&-b,i=31-Math.clz32(bit);sizes[b]=1+sizes[b^bit];sum[b]=(sum[b^bit]+a[i])%m;if(sum[b]===0){zero[b]=1;zeroCount++;let min=true;for(let s=(b-1)&b;s;s=(s-1)&b)if(zero[s]){min=false;break}if(min){at.push(b);atoms++}}}
for(let k=3;k<=Math.min(n,6);k++){let H=at.filter(b=>sizes[b]<k),G=at.filter(b=>sizes[b]>=k),deg=Array(n).fill(0);ks[k]=(ks[k]||0)+1;shortAtoms+=H.length;for(let b of G)for(let i=0;i<n;i++)if(b>>i&1)deg[i]++;
for(let b=0;b<L;b++)if(zero[b]){let r=b,used=0;for(let h of H)if((r&h)===h){r^=h;used|=h}if(!zero[r]||H.some(h=>(r&h)===h)||(used&r)||(used|r)!==b)throw 'strip';strip++}
for(let [u,v] of [[1n,4n],[1n,2n],[3n,4n]]){let F=0n,Fr=0n;for(let b=0;b<L;b++)if(zero[b]){let w=u**BigInt(sizes[b])*v**BigInt(n-sizes[b]);F+=w;if(!H.some(h=>(b&h)===h))Fr+=w}
let cap=deg.reduce((p,d)=>p*(v**BigInt(k)+BigInt(d)*u**BigInt(k)),1n);if(Fr**BigInt(k)>cap)throw 'Gibbs';
let prod=H.reduce((p,b)=>p*(v**BigInt(sizes[b])+u**BigInt(sizes[b])),1n),den=H.reduce((p,b)=>p*v**BigInt(sizes[b]),1n);if(F*den>Fr*prod||F*v**BigInt(2*H.length)>Fr*(v*v+u*u)**BigInt(H.length))throw 'factor';if(F>Fr)mut++;checksG++}
}sets++}
console.log(JSON.stringify({scalars:{rhoA:dec(rhoA),rhoB:dec(rhoB),nB:dec(nB),pureLong:dec(pureLong),pureShort1:dec(pureShort1),pureShort2:dec(pureShort2),mixed:dec(mixed),total:dec(total)},sets,atoms,zeroCount,shortAtoms,strip,checksG,mut,ks}));