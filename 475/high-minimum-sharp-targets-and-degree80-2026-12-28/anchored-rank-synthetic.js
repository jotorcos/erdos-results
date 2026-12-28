
let seed=12634521;function rnd(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m}
function mod(x,p){return ((x%p)+p)%p}
function rank(A,p=0){if(!A.length)return 0;let a=A.map(r=>r.map(BigInt)),n=a[0].length,h=0,P=BigInt(p||1);for(let j=0;j<n&&h<a.length;j++){let i=h;while(i<a.length&&(p?a[i][j]%P===0n:a[i][j]===0n))i++;if(i===a.length)continue;[a[i],a[h]]=[a[h],a[i]];for(let k=h+1;k<a.length;k++){let x=a[k][j],y=a[h][j];for(let z=j;z<n;z++){a[k][z]=a[k][z]*y-a[h][z]*x;if(p)a[k][z]%=P}}h++}return h}
function blocks(B){let n=B[0].length;function split(rows){if(rows.length<=1)return [rows];for(let c=-1;c<n;c++){let left=new Set(rows),parts=[];while(left.size){let q=[left.values().next().value],cols=new Set();left.delete(q[0]);for(let k=0;k<q.length;k++){let i=q[k];for(let j=0;j<n;j++)if(j!==c&&B[i][j]!==0&&!cols.has(j)){cols.add(j);for(let r of left)if(B[r][j]!==0){left.delete(r);q.push(r)}}}parts.push(q)}if(parts.length>1)return parts.flatMap(split)}return [rows]}return split(B.map((r,i)=>i))}
function atom(A,p){let n=A.length,atoms=[],s=new Int32Array(1<<n);for(let m=1;m<(1<<n);m++){let b=m&-m;s[m]=(s[m-b]+A[31-Math.clz32(b)])%p;if(s[m]===0&&!atoms.some(a=>(a&m)===a))atoms.push(m)}return atoms.map(m=>A.map((_,j)=>(m>>j)&1))}
function compress(M,n){let adj=M.map(()=>[]),pin=M.map(()=>false),hi=[];for(let j=0;j<n;j++){let d=[];for(let i=0;i<M.length;i++)if(M[i][j])d.push(i);if(d.length>2)hi.push(j);if(d.length===1)pin[d[0]]=true;if(d.length===2){adj[d[0]].push(d[1]);adj[d[1]].push(d[0])}}let sig=M.map(()=>0),B=[];for(let i=0;i<M.length;i++)if(!sig[i]){let q=[i],ok=true;sig[i]=1;for(let k=0;k<q.length;k++){let a=q[k];if(pin[a])ok=false;for(let b of adj[a])if(!sig[b]){sig[b]=-sig[a];q.push(b)}else if(sig[b]===sig[a])ok=false}if(ok){let r=hi.map(j=>q.reduce((t,k)=>t+sig[k]*M[k][j],0));if(r.some(x=>x))B.push(r)}}return {B,hi}}

function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
function frac(n,d=1n){if(!d)throw Error('zero den');if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
function add(a,b){return frac(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function mul(a,b){return frac(a[0]*b[0],a[1]*b[1])}
function anchored(B,T,p) {
let n=B[0].length,bs=new Set(T),outside=Array.from({length:n},(_,i)=>i).filter(i=>!bs.has(i)),adj=Array.from({length:n},()=>[]),used=new Set();
for(let i=0;i<B.length;i++){let supp=outside.filter(j=>B[i][j]);if(supp.length>2)return null;for(let j of supp)if(B[i][j]%p===0)return null;if(supp.length===2){let [u,v]=supp;adj[u].push([v,i]);adj[v].push([u,i])}}
let pot=Array(n).fill(null),roots=[],component=Array(n).fill(-1),d=T.length;
for(let root of outside)if(!pot[root]){let c=roots.length;roots.push(root);component[root]=c;pot[root]=[frac(1n),...T.map(()=>frac(0n))];let q=[root];for(let k=0;k<q.length;k++){let u=q[k];for(let [v,i] of adj[u])if(!pot[v]){let R=B[i],g=frac(-BigInt(R[u]),BigInt(R[v])),w=pot[u].map(a=>mul(a,g));for(let l=0;l<d;l++)w[l+1]=add(w[l+1],frac(-BigInt(R[T[l]]),BigInt(R[v])));pot[v]=w;component[v]=c;used.add(i);q.push(v)}}}
let reduced=[],rationalRootRows=Array.from({length:roots.length},()=>[]),anchors=[],P=BigInt(p);
for(let i=0;i<B.length;i++)if(!used.has(i)){let R=B[i],supp=outside.filter(j=>R[j]),w=[frac(0n),...T.map(j=>frac(BigInt(R[j])))];
for(let j of supp)for(let l=0;l<=d;l++)w[l]=add(w[l],mul(frac(BigInt(R[j])),pot[j][l]));
// all denominators p-units by tree recurrence. clear product, not gcd, to preserve mod p.
let den=w.reduce((a,b)=>a*b[1],1n),v=w.map(x=>x[0]*(den/x[1]));if(supp.length){let c=component[supp[0]];rationalRootRows[c].push(v)}else anchors.push(v.slice(1))}
let pivotCount=0;
for(let rows of rationalRootRows){let nonzero=rows.filter(v=>v[0]!==0n);if(!nonzero.length){anchors.push(...rows.map(v=>v.slice(1)));continue}let pivot=nonzero.find(v=>v[0]%P!==0n);if(!pivot)return null; // root pivot would be a p-nonunit, insufficient.
pivotCount++;for(let v of rows)if(v!==pivot)anchors.push(v.slice(1).map((x,l)=>pivot[0]*x-v[0]*pivot[l+1]))}
let aq=rank(anchors),ap=rank(anchors,p),base=outside.length-roots.length+pivotCount;return {q:base+aq,p:base+ap,good:aq===ap,trees:used.size,pivots:pivotCount,anchorQ:aq,anchorP:ap}
}

let cases=0,passed=0,unstable=0,pivotReject=0,examples=[];
for(let p of [101,211,401,1009])for(let t=0;t<400;t++){let d=1+(t%3),k=3+rnd(4),n=d+k,sol=[];while(sol.length<n){let v=1+rnd(19);if(!sol.includes(v))sol.push(v)}let T=Array.from({length:d},(_,j)=>j),A=[];
for(let i=0;i<k;i++){let u=d+i,v=d+(i+1)%k,R=Array(n).fill(0);R[u]=sol[v]+sol[0];R[v]=-sol[u];R[0]=-sol[u];if(d>1){R[u]+=sol[1];R[1]=-sol[u]}if(d>2){R[u]+=sol[2];R[2]=-sol[u]}A.push(R)}
// Optional unary roots and anchor constraints, preserving planted solution.
if(t%2){let R=Array(n).fill(0);R[d]=sol[0];R[0]=-sol[d];A.push(R)}
if(d>1&&t%5===0){let R=Array(n).fill(0);R[0]=sol[1];R[1]=-sol[0];A.push(R)}
for(let R of A)if(R.reduce((a,x,j)=>a+x*sol[j],0))throw Error('sol');
let r=anchored(A,T,p);cases++;let q0=rank(A),m0=rank(A,p);if(!r)pivotReject++;else{if(r.q!==q0||r.p!==m0||r.good!==(q0===m0))throw Error('base');if(r.good)passed++;else unstable++;}
// Two independent rank-drop styles: append p times constraint on an anchor; alter one edge only.
let B=A.map(R=>R.slice()); if(t%2){let R=Array(n).fill(0);R[0]=p;B.push(R)}else{B[0][0]+=p}
let q=rank(B),m=rank(B,p),s=anchored(B,T,p);cases++;if(!s){pivotReject++;continue}if(s.q!==q||s.p!==m||s.good!==(q===m))throw Error('mutation');if(q!==m)unstable++;else passed++;
if(q!==m&&examples.length<2)examples.push({p,A:B,T,sol,info:s});
}
console.log(JSON.stringify({cases,passed,unstable,pivotReject,examples}));