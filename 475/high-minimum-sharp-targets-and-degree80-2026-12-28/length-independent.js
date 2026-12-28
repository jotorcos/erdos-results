// Independent exact averaged read-three inequality, weighted local incidence.
let seed=126906;function rand(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k}
const DD=2520n;let stats={cases:0,atoms:0,long:0,zeros:0,checks:0,extra:0,weightedLoss:0};
for(let t=0;t<1700;t++){
 let m=7+rand(43),n=5+rand(6),a=Array.from({length:n},()=>1+rand(m-1)),L=1<<n,zero=new Uint8Array(L),sizes=new Uint8Array(L),sums=new Uint32Array(L),at=[],pairs=[],used=0,E=[];zero[0]=1;
 for(let b=1;b<L;b++){let bit=b&-b,i=31-Math.clz32(bit);sizes[b]=1+sizes[b^bit];sums[b]=(sums[b^bit]+a[i])%m;if(sums[b]===0){zero[b]=1;stats.zeros++;let atom=true;for(let s=(b-1)&b;s;s=(s-1)&b)if(zero[s]){atom=false;break}if(atom){at.push(b);stats.atoms++;if(sizes[b]>=4)stats.long++}}}
 for(let b of at)if(sizes[b]===2){if(used&b)E.push(b);else{pairs.push(b);used|=b}}
 if(E.length)stats.extra++;let classes=[...pairs,...Array.from({length:n},(_,i)=>1<<i).filter(b=>!(used&b))];
 for(let [u,v] of [[1n,4n],[1n,2n],[3n,4n]]){let Fr=0n;for(let b=0;b<L;b++)if(zero[b]&&!E.some(e=>(b&e)===e))Fr+=u**BigInt(sizes[b])*v**BigInt(n-sizes[b]);
 // local cap scaled uniformly by DD*v^n per class, compare with Fr^3/v^(3n).
 let cap=1n,capDen=1n,raw=1n;
 for(let c of classes){let paired=(c&(c-1))!==0,scale=DD*v**BigInt(n),base=paired?DD*(v*v+u*u)**3n*v**BigInt(Math.max(0,n-6)):scale; // n>=5; n=5 denominator adjust below
 if(n<6&&paired){base=DD*(v*v+u*u)**3n;scale=DD*v**6n}
 let actual=base,unweighted=base,N=Math.max(n,paired?6:0);
 for(let b of at)if(sizes[b]>=3&&(b&c)){let k=sizes[b];actual+=(DD*3n/BigInt(k))*u**BigInt(k)*v**BigInt(N-k);unweighted+=DD*u**3n*v**BigInt(N-3)}
 cap*=actual;raw*=unweighted;capDen*=scale}
 if(Fr**3n*capDen>cap*v**BigInt(3*n))throw 'weighted';if(cap<raw)stats.weightedLoss++;stats.checks++
 }stats.cases++;
}
console.log(JSON.stringify(stats));