// Phase125: block-interface gain criterion test (hosted V8)
let seed=12587123; function rnd(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m}
function rank(A,p=0){if(!A.length)return 0;let a=A.map(r=>r.map(BigInt)),n=a[0].length,h=0,P=BigInt(p||1);for(let j=0;j<n&&h<a.length;j++){let i=h;while(i<a.length&&(p?a[i][j]%P===0n:a[i][j]===0n))i++;if(i===a.length)continue;[a[i],a[h]]=[a[h],a[i]];for(let k=h+1;k<a.length;k++){let x=a[k][j],y=a[h][j];for(let z=j;z<n;z++){a[k][z]=a[k][z]*y-a[h][z]*x;if(p)a[k][z]%=P}}h++}return h}
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
function reduced(num,den){let g=gcd(num,den);return den<0n?[-num/g,-den/g]:[num/g,den/g]}
function pairInterfaces(A,groups,boundary,p){
let n=A[0].length,bs=new Set(boundary),owner=Array(n).fill(-1),edges=[],interiorRank=0;
for(let g=0;g<groups.length;g++){
let rows=groups[g].map(i=>A[i]),inside=[],out=[];
for(let j=0;j<n;j++)if(rows.some(r=>r[j])){if(bs.has(j))out.push(j);else{if(owner[j]>=0&&owner[j]!==g)throw Error('shared interior');owner[j]=g;inside.push(j)}}
let I=rows.map(r=>inside.map(j=>r[j])),Q=rank(rows),P=rank(rows,p),iQ=rank(I),iP=rank(I,p);
if(Q!==P||iQ!==iP||Q-iQ>1)return null;interiorRank+=iQ;
if(Q===iQ)continue;
let E=rows.map(r=>r.map(BigInt)),h=0;
for(let j of inside){let z=h;while(z<E.length&&E[z][j]===0n)z++;if(z===E.length)continue;[E[z],E[h]]=[E[h],E[z]];for(let k=h+1;k<E.length;k++){let x=E[k][j],y=E[h][j];for(let l=0;l<n;l++)E[k][l]=E[k][l]*y-E[h][l]*x;let d=E[k].reduce(gcd,0n);if(d)E[k]=E[k].map(v=>v/d)}h++}
let R=E.slice(h).find(r=>r.some(v=>v!==0n)); if(!R)throw Error('rank mismatch');let support=out.filter(j=>R[j]);if(support.length!==2)return null;let [u,v]=support;let [num,den]=reduced(-R[u],R[v]);if(num%BigInt(p)===0n||den%BigInt(p)===0n)return null;edges.push([u,v,num,den]);
}
let adj=Array.from({length:n},()=>[]);for(let [u,v,x,y] of edges){adj[u].push([v,x,y]);adj[v].push([u,y,x])}let potential=Array(n).fill(null),good=true,components=0,badComponents=0;
for(let s of boundary)if(!potential[s]){components++;potential[s]=[1n,1n];let q=[s],bad=false;for(let k=0;k<q.length;k++){let u=q[k],[a,b]=potential[u];for(let [v,x,y] of adj[u]){let w=reduced(a*x,b*y);if(!potential[v]){potential[v]=w;q.push(v)}else if(w[0]!==potential[v][0]||w[1]!==potential[v][1])bad=true}}if(bad){badComponents++;good=false}}
return {q:interiorRank+boundary.length-components+badComponents,p:interiorRank+boundary.length-components,good,edges:edges.length}
}
function blocks(B){let n=B[0].length;function split(rows){if(rows.length<=1)return [rows];for(let c=-1;c<n;c++){let left=new Set(rows),parts=[];while(left.size){let q=[left.values().next().value],cols=new Set();left.delete(q[0]);for(let k=0;k<q.length;k++){let i=q[k];for(let j=0;j<n;j++)if(j!==c&&B[i][j]!==0&&!cols.has(j)){cols.add(j);for(let r of left)if(B[r][j]!==0){left.delete(r);q.push(r)}}}parts.push(q)}if(parts.length>1)return parts.flatMap(split)}return [rows]}return split(B.map((r,i)=>i))}
function atom(A,p){let n=A.length,atoms=[],s=new Int32Array(1<<n);for(let m=1;m<(1<<n);m++){let b=m&-m;s[m]=(s[m-b]+A[31-Math.clz32(b)])%p;if(s[m]===0&&!atoms.some(a=>(a&m)===a))atoms.push(m)}return atoms.map(m=>A.map((_,j)=>(m>>j)&1))}
function compress(M,n){let adj=M.map(()=>[]),pin=M.map(()=>false),hi=[];for(let j=0;j<n;j++){let d=[];for(let i=0;i<M.length;i++)if(M[i][j])d.push(i);if(d.length>2)hi.push(j);if(d.length===1)pin[d[0]]=true;if(d.length===2){adj[d[0]].push(d[1]);adj[d[1]].push(d[0])}}let sig=M.map(()=>0),B=[];for(let i=0;i<M.length;i++)if(!sig[i]){let q=[i],ok=true;sig[i]=1;for(let k=0;k<q.length;k++){let a=q[k];if(pin[a])ok=false;for(let b of adj[a])if(!sig[b]){sig[b]=-sig[a];q.push(b)}else if(sig[b]===sig[a])ok=false}if(ok){let r=hi.map(j=>q.reduce((t,k)=>t+sig[k]*M[k][j],0));if(r.some(x=>x))B.push(r)}}return {B,hi}}

function partition(B,S){let left=new Set(B.map((r,i)=>i)),parts=[],bs=new Set(S);while(left.size){let q=[left.values().next().value],cols=new Set();left.delete(q[0]);for(let k=0;k<q.length;k++){let i=q[k];for(let j=0;j<B[0].length;j++)if(!bs.has(j)&&B[i][j]!==0&&!cols.has(j)){cols.add(j);for(let r of left)if(B[r][j]!==0){left.delete(r);q.push(r)}}}parts.push(q)}return parts}
let tested=0,eligible=0,strict=0,found=0,examples=[];
for(let p of [71,101,211,401,1009,2003,5003])for(let t=0;t<220;t++){let n=10+rnd(7),A=[];while(A.length<n){let x=1+rnd(p-1);if(!A.includes(x))A.push(x)}let M=atom(A,p),{B,hi}=compress(M,n);if(B.length<3||hi.length<4)continue;eligible++;let old=blocks(B);if(old.length>1||B.every(r=>r.filter(Boolean).length===2))continue;let cols=Array.from({length:hi.length},(_,j)=>j).sort((j,k)=>B.reduce((s,r)=>s+!!r[k]-!!r[j],0));let choices=[];for(let s=2;s<=Math.min(5,cols.length-1);s++)choices.push(cols.slice(0,s));for(let i=0;i<cols.length;i++)for(let j=i+1;j<cols.length;j++)for(let k=j+1;k<cols.length;k++){if(choices.length<80)choices.push([i,j,k])}
for(let S of choices){let G=partition(B,S);if(G.length<2||G.every(g=>g.length===1))continue;tested++;let info=pairInterfaces(B,G,S,p);if(!info)continue;if(info.q!==rank(B)||info.p!==rank(B,p))throw Error('real wrong');found++;if(info.good&&info.edges>=2){strict++;if(examples.length<3)examples.push({p,A,B,hi,S,G,info});break}}
}
console.log(JSON.stringify({eligible,tested,found,strict,examples}));