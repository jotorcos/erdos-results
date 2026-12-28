
function mod(a,p){return (a%p+p)%p}
let seed=128312;function rand(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%k}
function perm(a){for(let j=a.length-1;j>0;j--){let i=rand(j+1);[a[i],a[j]]=[a[j],a[i]]}return a}
let stats={trials:0,prefixChecks:0,seamChecks:0,passes:0,failures:0,positions:0,acceptedCuts:0,mutations:0,allOddFull:0,sparseTwoBlocks:0};
for(let rep=0;rep<4000;rep++){let m=5+rand(120),D=[],E=[];for(let x=1;x<=m;x++)if(rand(11)===0)E.push(x);else D.push(x);let d=D.at(-1),n=D.length,h=n-1;if(n<2)continue;
let W=D.slice(0,-1).reverse(),V=[0];for(let j=0;j<h;j++)V.push(V.at(-1)+(j%2?-1:1)*W[j]);
function rank(v){return m-v-E.filter(x=>x>v).length}
function prefix(r){if(r===0)return 0;let lo=W[r-1],hi=d-1,ans=0,par=0;let cuts=E.filter(x=>x>=lo&&x<=hi).sort((a,b)=>b-a);for(let cut of [...cuts,lo-1]){let len=hi-cut;if(len>0){let s=len%2?hi-(len-1)/2:len/2;ans+=(par?-1:1)*s;par=(par+len)%2}hi=cut-1}return ans}
let k=2+rand(Math.min(6,n)-1),cut=perm(Array.from({length:n-1},(_,i)=>i+1)).slice(0,k-1).sort((a,b)=>a-b);
let trials=[[cut,perm(Array.from({length:k},(_,i)=>i)),rand(1<<k)]];
let r=rank(V[h]);if(W.includes(V[h])){trials.push([[r],[0,1],3]);if(E.length)stats.sparseTwoBlocks++}
if(!E.length&&n%2){let t=(n-1)/2;if(r!==t+1)throw Error('odd cut');stats.allOddFull++;}
for(let [cuts,order,flags] of trials){stats.trials++;let k=order.length,b=[0,...cuts,n],ends=[],offset=0,U=[],loc=new Map();for(let j of order){let a=b[j],z=b[j+1]-1,rev=(flags>>j)&1;ends.push([rev?z:a,rev?a:z,offset,j,rev]);U.push(...(rev?V.slice(a,z+1).reverse():V.slice(a,z+1)));offset+=z-a+1}
let needs=cuts.map(r=>W[r-1]),got=[];for(let j=0;j<ends.length;j++){let [a,b]=ends[j];for(let t of [a,b]){stats.prefixChecks++;if(prefix(t)!==V[t])throw Error('prefix mismatch')}if(j){let x=prefix(a)-prefix(ends[j-1][1]);got.push(x);stats.seamChecks++;if(x!==V[a]-V[ends[j-1][1]])throw Error('seam mismatch')}}
let w=U.slice(1).map((x,i)=>x-U[i]);let pass=got.map(Math.abs).sort((a,b)=>a-b).join(',')===needs.slice().sort((a,b)=>a-b).join(',');let direct=new Set(w.map(Math.abs)).size===h&&w.every(x=>W.includes(Math.abs(x)));if(pass!==direct)throw Error('seam criterion');if(!pass){stats.failures++;continue}stats.passes++;
for(let j=0;j<ends.length;j++){let [a,z,t,q,rev]=ends[j],l=b[q],u=b[q+1]-1;for(let r=l+1;r<=u;r++){let pos=t+(rev?u-r+1:r-l);if(w[pos-1]!==W[r-1]*(r%2?1:-1)*(rev?-1:1))throw Error('position');stats.positions++}if(j){if(w[t-1]!==got[j-1])throw Error('seam position');stats.positions++}}
let P=2*m+1,C=[...w,d,...w.slice().reverse().map(x=>-x),-d].map(x=>mod(x,P));let start=rand(C.length),del=1+rand(C.length-1),A=Array.from({length:C.length-del},(_,i)=>C[(start+del+i)%C.length]);let s=0,S=new Set([0]);for(let a of A){s=mod(s+a,P);if(S.has(s))throw Error('prefix order');S.add(s)}stats.acceptedCuts++;if(A.length>1){A[1]=A[0];if(new Set(A).size===A.length)throw Error('mutation');stats.mutations++}}
}
console.log(JSON.stringify(stats));
