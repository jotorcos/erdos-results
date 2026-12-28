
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
let eligible=0,tried=0,passed=0,strict=0,byD={},examples=[];
for(let p of [71,101,211,401,1009,2003,5003])for(let t=0;t<270;t++){let n=10+rnd(7),A=[];while(A.length<n){let x=1+rnd(p-1);if(!A.includes(x))A.push(x)}let M=atom(A,p),{B,hi}=compress(M,n);if(B.length<3||hi.length<4)continue;eligible++;let old=blocks(B);if(old.length>1||B.every(r=>r.filter(Boolean).length<=2))continue;let cols=Array.from({length:hi.length},(_,j)=>j).sort((j,k)=>B.reduce((s,r)=>s+!!r[k]-!!r[j],0));let choices=cols.map(j=>[j]);for(let i=0;i<cols.length;i++)for(let j=i+1;j<cols.length;j++)choices.push([i,j]);for(let i=0;i<Math.min(7,cols.length);i++)for(let j=i+1;j<Math.min(7,cols.length);j++)for(let k=j+1;k<Math.min(7,cols.length);k++)if(cols.length>5)choices.push([i,j,k].map(z=>cols[z]));let before=0;
for(let T of choices){tried++;let info=anchored(B,T,p);if(!info)continue;if(info.q!==rank(B)||info.p!==rank(B,p))throw Error('actual');passed++;if(info.good&&info.trees>=1){strict++;byD[T.length]=(byD[T.length]||0)+1;if(examples.length<5)examples.push({p,A,hi,B,T,info});break}}
}
console.log(JSON.stringify({eligible,tried,passed,strict,byD,examples}));