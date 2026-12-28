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
let tests=0,mutations=0,stable=0,drop=0,example=null;
for(let p of [101,211,401,1009])for(let t=0;t<300;t++){
let k=3+rnd(4),labels=[];while(labels.length<k){let a=2+rnd(15);if(!labels.includes(a))labels.push(a)}
let A=[],groups=[],n=2*k;
for(let i=0;i<k;i++){let j=(i+1)%k,u=labels[i],v=labels[j],x=k+i;let a=Array(n).fill(0),b=Array(n).fill(0);a[i]=a[j]=a[x]=1;b[i]=1+v;b[j]=1-u;b[x]=1;groups.push([A.length,A.length+1]);A.push(a,b)}
let boundary=Array.from({length:k},(_,i)=>i),sol=[...labels,...labels.map((v,i)=>-v-labels[(i+1)%k])];
for(let r of A)if(r.reduce((s,x,i)=>s+x*sol[i],0)!==0)throw Error('planted');
let info=pairInterfaces(A,groups,boundary,p);if(!info||!info.good||info.q!==rank(A)||info.p!==rank(A,p))throw Error('stable');stable++;tests++;
if(!example&&new Set(sol.map(x=>(x+p)%p)).size===sol.length){example={p,A,groups,boundary,sol,info}}
let B=A.map(r=>r.slice());B[1][1]+=p;let r=pairInterfaces(B,groups,boundary,p);if(!r||r.good||r.q!==rank(B)||r.p!==rank(B,p))throw Error('mutated');mutations++;drop++;tests++
}
console.log(JSON.stringify({tests,mutations,stable,drop,example}));