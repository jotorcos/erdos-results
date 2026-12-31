function testPattern(n,p){let valid=0;for(let s=0;s<(1<<n);s++){let ok=true;for(let i=0;i<n;i++){let x=s>>p[i]&1,a=s>>i&1,b=s>>((i+1)%n)&1;if(a===b&&x!==a){ok=false;break}}if(ok)valid++}return valid}
let stats=[];for(let n of [3,5,7,9,11,13,15,17,19,21]){let row={n,pure:0,mixed:0,mixedCycle:0,booleanTests:0};for(let k=0;k<(n%3===0?8:2);k++){
 let plus=Array.from({length:n},(_,i)=>(k>>(n%3===0?i%3:0))&1),p=plus.map((b,i)=>(i+(b?2:n-1))%n);if(new Set(p).size!==n)throw Error('not permutation');
 if(plus.every(z=>z===plus[0])){row.pure++;if(testPattern(n,p)!==2)throw Error('nonconstant projection');row.booleanTests+=1<<n}
 else {row.mixed++;let i=plus.findIndex((b,i)=>b&&!plus[(i+2)%n]);if(i<0)throw Error('missing transition');let j=(i+2)%n,edges=new Set([i,(i+1)%n,j,(j+1)%n]);if(n>=5){if(edges.size!==4||!edges.has(p[i])||!edges.has(p[j]))throw Error('bad matching');row.mixedCycle++}}
 }stats.push(row)}
// Verify weave in direct product of cyclic groups, where zero-set decomposition is exact.
function proper(A,p){let s=0,V=new Set([0]);for(let i=0;i<A.length;i++){s=(s+A[i])%p;if(i===A.length-1)return s===0;if(V.has(s))return false;V.add(s)}return false}
let seed=202157;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function draw(p){let n=2+rng(Math.min(9,p-1)-1),a=[];while(a.length<n-1){let x=1+rng(p-1);if(!a.includes(x))a.push(x)}let x=(p-a.reduce((s,z)=>(s+z)%p,0))%p;if(!x||a.includes(x))return null;a.push(x);return proper(a,p)?a:null}
let tests=0,intervals=0;for(let t=0;t<10000;t++){let p=[7,11,17,31][rng(4)],q=[7,11,17,31][rng(4)],C=draw(p),R=draw(q);if(!C||!R)continue;let X=[[C[0],0],[0,R[0]],...C.slice(1).map(z=>[z,0]),...R.slice(1).map(z=>[0,z])],n=X.length;for(let i=0;i<n;i++){let x=0,y=0;for(let j=0;j<n-1;j++){x=(x+X[(i+j)%n][0])%p;y=(y+X[(i+j)%n][1])%q;intervals++;if(!x&&!y)throw Error('bad weave')}}tests++}
console.log(JSON.stringify({stats,tests,intervals}))
