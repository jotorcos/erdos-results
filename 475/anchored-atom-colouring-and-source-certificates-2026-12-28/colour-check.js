
let seed=712915;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function sh(a){let b=[...a];for(let i=b.length-1;i>0;i--){let j=rnd(i+1);[b[i],b[j]]=[b[j],b[i]]}return b}
function choose(n,k){let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n+1-i)/BigInt(i);return k<0||k>n?0n:r}
function pop(m){let z=0;while(m){m&=m-1;z++}return z}
let prime=(1n<<2203n)-1n,mod=x=>(x%prime+prime)%prime;let LL=4n;for(let i=0;i<2201;i++)LL=(LL*LL-2n)%prime;if(LL!==0n)throw Error('prime');
let report=[];
for(let h of [11,12])for(let r of [10,11]){let pos=r*h+2,N=pos+h,rad=BigInt(4*r*N+1),A=[],pairs=[],core=[1,-1,2,-2,3,-3,4,-4];for(let i=0;i<N;i++){let M=rad**BigInt(i+1),j=A.length;A.push(M+(i<pos?1n:-BigInt(r)),-M);pairs.push([j,j+1])}let R=core.map(x=>{let i=A.length;A.push(BigInt(x));return i});if(A.reduce((a,b)=>a+b,0n)!==2n||A.reduce((a,b)=>a+(b<0n?-b:b),0n)>=prime)throw Error('bounds');if(new Set(A.map(mod)).size!==A.length||A.map(mod).includes(0n))throw Error('distinct');
let cand=[];for(let m=0;m<256;m++){let s=core.reduce((a,b,i)=>a+((m&(1<<i))?b:0),0);for(let y=0;y<=h;y++){let x=r*y-s;if(x<0||x>pos||(!x&&!y&&!m))continue;cand.push({x,y,m,len:2*(x+y)+pop(m)})}}cand.sort((a,b)=>a.len-b.len||a.m-b.m||a.x-b.x);let atoms=[];for(let c of cand){if(!atoms.some(z=>z.x<=c.x&&z.y<=c.y&&(z.m&c.m)===z.m))atoms.push(c)}let count=atoms.reduce((s,z)=>s+choose(pos,z.x)*choose(h,z.y),0n);if(atoms.some(z=>z.y>1))throw Error('classification');let degree=[];for(let [i,x] of core.entries()){let d=atoms.filter(z=>z.m&(1<<i)).reduce((s,z)=>s+choose(pos,z.x)*choose(h,z.y),0n);degree.push(d.toString());if(d<3n)throw Error('degree')}
let good=0,bad=0;function check(o){let s=0n,S=new Set([0n]);for(let i of o){s=mod(s+A[i]);if(S.has(s))return false;S.add(s)}return true}for(let trial=0;trial<50;trial++){let P=sh(pairs).map(sh),a=P.shift(),b=P.pop(),L=[a[0],...sh([...R.filter((_,i)=>core[i]>0),...P.map(x=>x[0])]),b[0]],Q=[a[1],...sh([...R.filter((_,i)=>core[i]<0),...P.map(x=>x[1])]),b[1]],o=L.concat(Q);if(!check(o))throw Error('prefix');good++;let m=[R[0],R[1],...o.filter(i=>i!==R[0]&&i!==R[1])];if(check(m))throw Error('mut');bad++}
report.push({h,r,n:A.length,profiles:atoms.length,atoms:count.toString(),ordinary:(BigInt(h)*choose(pos,r)).toString(),coreDegreeMin:degree.reduce((a,b)=>BigInt(a)<BigInt(b)?a:b),good,bad})
}
console.log(JSON.stringify(report));
