
const mod=(a,p)=>(a%p+p)%p;
function combos(a,k,visit){function go(i,S){if(!k||S.length===k){visit(S);return}for(let j=i;j<=a.length-(k-S.length);j++)go(j+1,[...S,a[j]])}go(0,[])}

function localCheck(m,E,L){let d=m;while(E.includes(d))d--;let n=m-E.length,h=n-1;if(n%L||2*L>n||L%2)return false;
function rank(v){return m-v-E.filter(x=>x>v).length}
function mag(r){let v=d-r;while(v>0&&(E.includes(v)||rank(v)!==r))v--;return v}
function sum(l,r){let hi=mag(l),lo=mag(r),br=E.filter(x=>x>lo&&x<hi).sort((a,b)=>b-a),ans=0,par=(l-1)%2;for(let cut of [...br,lo-1]){let len=hi-cut;if(len>0){let s=len%2?hi-(len-1)/2:len/2;ans+=par?-s:s;par=(par+len)%2}hi=cut-1}return ans}
let seams=new Set();for(let x of E){if(x>=d)continue;let i=rank(x)-1;if(i<1||i>=h)continue;for(let r of [L*Math.floor(i/L),L*(Math.floor(i/L)+1)])if(r>=L&&r<=n-L)seams.add(r)}
for(let r of seams)if(sum(r-L+1,r+L-1)!==mag(r))return false;
return true
}
function directSeam(m,E,L){let D=Array.from({length:m},(_,i)=>m-i).filter(v=>!E.includes(v));if(D.length%L||2*L>D.length||L%2)return false;D.shift();let V=[0];for(let i=0;i<D.length;i++)V.push(V.at(-1)+(i%2?-1:1)*D[i]);for(let r=L;r<V.length;r+=L)if(V[r+L-1]-V[r-L]!==D[r-1])return false;return true}
function checkPositions(m,E,L,B,p){let d=m;while(E.includes(d))d--;let h=m-E.length-1,D=Array.from({length:m},(_,i)=>m-i).filter(v=>!E.includes(v));D.shift();for(let r=1;r<=h;r++){let q=Math.floor(r/L),a=r%L,wpos=a===0?r-1:q*L+L-1-a,x=mod((r%2?-1:1)*D[r-1],p);if(B[wpos]!==x||B[2*h-wpos]!==mod(-x,p))throw Error("pos mismatch")}}

function bases(p,E){let m=(p-1)/2,D=Array.from({length:m},(_,i)=>m-i).filter(v=>!E.includes(v));if(!D.length)return [];let d=D.shift(),V=[0];for(let i=0;i<D.length;i++)V.push(V.at(-1)+(i%2?-1:1)*D[i]);let N=V.length,R=[];
function cycle(U,kind,par){let W=U.slice(1).map((v,i)=>v-U[i]);if(W.length!==D.length||new Set(W.map(Math.abs)).size!==D.length||W.some(w=>!D.includes(Math.abs(w))))throw Error("bad graceful");let B=[...W,d,...W.slice().reverse().map(v=>-v),-d].map(v=>mod(v,p));if(!verify(B,p))throw Error("bad base");return {B,kind,par}}
R.push(cycle(V,"ordinary",0));
for(let k=1;k+1<N;k++)if(V[k]===2*V[k+1])R.push(cycle([...V.slice(0,k+1).reverse(),...V.slice(k+1)],"one",k));
for(let L=4;2*L<=N;L+=2)if(N%L===0){
if(localCheck(m,E,L)!==directSeam(m,E,L))throw Error("local discrepancy");if(!localCheck(m,E,L))continue;let U=[];for(let j=0;j<N;j+=L)U.push(...V.slice(j,j+L).reverse());
let W=U.slice(1).map((x,i)=>x-U[i]);if(W.every((w,i)=>D.includes(Math.abs(w)))&&new Set(W.map(Math.abs)).size===D.length){let z=cycle(U,"multi",L);checkPositions(m,E,L,z.B,p);R.push(z)}
}return R}
function verify(A,p){if(!A.length||new Set(A).size!==A.length||A.includes(0))return false;let s=0,S=new Set([0]);for(let i=0;i<A.length;i++){s=mod(s+A[i],p);if(S.has(s)&&!(i===A.length-1&&s===0))return false;S.add(s)}return true}
function key(A,p){let S=new Set(A);return Array.from({length:p-1},(_,i)=>i+1).filter(x=>!S.has(x)).join(',')}
function enumerate(B,p,cap,out,meta){let N=B.length;
for(let start=0;start<N;start++){
let seq=Array.from({length:N},(_,i)=>B[(start+i)%N]),visited=0;
function rec(i,left,A,blocks){if(i===N){if(A.length&&A.length!==p-1){let C=key(A,p);if(!out.has(C)){if(!verify(A,p))throw Error("bad order");out.set(C,{...meta,A,blocks})}}return}
if(A.length+N-i<p-1-cap)return;let s=0;for(let j=i;j<N&&j-i<=left;j++){s=mod(s+seq[j],p);if(s&&!A.includes(s))rec(j+1,left-(j-i),[...A,s],[...blocks,seq.slice(i,j+1)])}
}
rec(0,cap-(p-1-N),[],[]);for(let len=1;len<=cap-(p-1-N)&&len<N;len++){rec(len,cap-(p-1-N)-len,[],[["delete",...seq.slice(0,len)]])}
}}
function closure(S,p){let out=new Set(),gcd=(a,b)=>b?gcd(b,a%b):a;for(let C of S)for(let u=1;u<p;u++)if(gcd(u,p)===1)out.add(C.split(',').map(x=>mod(+x*u,p)).sort((a,b)=>a-b).join(','));return out}
for(let p of [17,19,21,25]){let old=new Map(),nu=new Map(),multiBases=0,oneBases=0,ordinaryBases=0;for(let e=0;e<=2;e++)combos(Array.from({length:(p-1)/2},(_,i)=>i+1),e,E=>{for(let {B,kind,par} of bases(p,E)){if(kind==="multi")multiBases++;else if(kind==="one")oneBases++;else ordinaryBases++;enumerate(B,p,5,kind==="multi"?nu:old,{E,kind,par})}});
let oldD=closure(old.keys(),p),multiD=closure(nu.keys(),p),strict=[...nu.keys()].filter(x=>!oldD.has(x));console.log(JSON.stringify({p,ordinaryBases,oneBases,multiBases,old:old.size,nu:nu.size,oldDilated:oldD.size,multiDilated:multiD.size,strict:strict.length,example:strict.length?{C:strict[0],...nu.get(strict[0])}:null}))}

function maskEnum(B,p,cap,out){let N=B.length;for(let mask=1;mask<1<<N;mask++){let bits=0;for(let z=mask;z;z&=z-1)bits++;if(bits<p-1-cap)continue;let i=0;while(!(mask>>i&1))i++;let blocks=[];for(let j=0;j<N;j++){let v=(i+j)%N;if(mask>>v&1)blocks.push([]);blocks.at(-1).push(B[v])}let sums=blocks.map(b=>mod(b.reduce((a,x)=>a+x,0),p));for(let d=-1;d<blocks.length;d++){let A=d<0?sums:sums.slice(d+1).concat(sums.slice(0,d));if(p-1-A.length<=cap&&A.length!==p-1&&verify(A,p))out.add(key(A,p))}}}
let p=17,c=5,a=new Set(),b=new Set(),a2=new Map(),b2=new Map();for(let e=0;e<=2;e++)combos(Array.from({length:8},(_,i)=>i+1),e,E=>{for(let {B,kind,par} of bases(p,E)){maskEnum(B,p,c,kind==="multi"?b:a);enumerate(B,p,c,kind==="multi"?b2:a2,{})}});if(a.size!==a2.size||b.size!==b2.size||[...a].some(x=>!a2.has(x))||[...b].some(x=>!b2.has(x)))throw Error("independent census discrepancy");console.log(JSON.stringify({independentP17:{ordinaryOrOne:a.size,multi:b.size,strict:[...b].filter(x=>!closure(a,p).has(x)).length}}))
let rng=123456789,stats={tests:0,passes:0,failures:0,positionChecks:0,cuts:0,mutations:0};function rnd(){rng=(Math.imul(1664525,rng)+1013904223)>>>0;return rng}
for(let rep=0;rep<1500;rep++){let m=8+(rnd()%180),E=[];for(let j=1;j<=m;j++)if(rnd()%13===0)E.push(j);let n=m-E.length;for(let L=4;2*L<=n;L+=2)if(n%L===0){stats.tests++;let x=localCheck(m,E,L),y=directSeam(m,E,L);if(x!==y)throw Error("local discrepancy");if(!x){stats.failures++;continue}stats.passes++;let z=bases(2*m+1,E).find(z=>z.kind==="multi"&&z.par===L);if(!z)throw Error("missing multi");stats.positionChecks+=2*(n-1);let B=z.B,i=rnd()%B.length,k=1+rnd()%Math.min(5,B.length-1),A=Array.from({length:B.length-k},(_,j)=>B[(i+k+j)%B.length]);if(!verify(A,2*m+1))throw Error("bad cut");stats.cuts++;if(A.length>1){A[1]=A[0];if(verify(A,2*m+1))throw Error("bad mutation");stats.mutations++}}}console.log(JSON.stringify(stats))
