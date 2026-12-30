const mod=(x,p)=>(x%p+p)%p;
function prefixes(a,p){let s=0;return a.map(x=>{let b=s;s=(s+x)%p;return b})}
function defect(a,p){return a.length-new Set(prefixes(a,p)).size}
function fast(a,p){let n=a.length,V=prefixes(a,p),m={swap:0,reverse:0,block:0},first={};let dup=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(V[i]==V[j])dup=[i,j];if(dup.length!==2)return null;let [u,v]=dup;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 // swap labels i,j: shift vertex indices i+1..j by delta
 if((u>i&&u<=j)==(v>i&&v<=j))continue;
 let S=new Set(V.filter((_,k)=>k<=i||k>j)),d=mod(a[j]-a[i],p);if(V.slice(i+1,j+1).every(x=>!S.has(mod(x+d,p)))){m.swap++;first.swap??=[i,j]}
}
 // reverse block labels i..j (endpoints fixed), interior vertices i+1..j reflected about V[i]+V[j+1].
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 if((u>i&&u<=j)==(v>i&&v<=j))continue;
 let S=new Set(V.filter((_,k)=>k<=i||k>j)),c=mod(V[i]+V[(j+1)%n],p);if(V.slice(i+1,j+1).every(x=>!S.has(mod(c-x,p)))){m.reverse++;first.reverse??=[i,j]}
}
 // rotate two adjacent blocks [i,j),[j,k) and test literal translated sets
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<=n;k++){
  // changed footprint: half-open interior except start, endpoints outside; preserve individual block sets via translation.
  let L=V.slice(i,j),R=V.slice(j,k),O=V.slice(0,i).concat(V.slice(k));if(new Set(L).size!==L.length||new Set(R).size!==R.length||new Set(O).size!==O.length)continue;
  let x=mod(V[j]-V[i],p),y=mod(V[k%n]-V[j],p),LL=L.map(z=>mod(z+y,p)),RR=R.map(z=>mod(z-x,p));if(new Set([...O,...LL,...RR]).size===n){m.block++;first.block??=[i,j,k]}
 }
return {m,first}}
function literal(a,p){let n=a.length,m={swap:0,reverse:0,block:0};for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let b=a.slice();[b[i],b[j]]=[b[j],b[i]];if(!defect(b,p))m.swap++;b=a.slice(0,i).concat(a.slice(i,j+1).reverse(),a.slice(j+1));if(!defect(b,p))m.reverse++;}for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<=n;k++){let b=a.slice(0,i).concat(a.slice(j,k),a.slice(i,j),a.slice(k));if(!defect(b,p))m.block++;}return m}
function audit(a,p){let f=fast(a,p);if(!f)throw Error('not defect');let l=literal(a,p);if(JSON.stringify(f.m)!==JSON.stringify(l))throw Error(JSON.stringify({p,a,f,l}));return f}
let seed=1234567;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/2**32*n)};
let table=[],fails=[],sample=[];
for(let p of [7,11,13,17,19,23,29,31,53,97]){let row={p,draw:0,defects:0,noSwap:0,noReverse:0,noBoth:0,noBlock:0,noAll:0,ind:0};for(let n=5;n<=Math.min(p-1,18);n++)for(let z=0;z<300;z++){let labels=Array.from({length:p-1},(_,i)=>i+1);for(let i=0;i<n-1;i++){let j=i+rnd(labels.length-i);[labels[i],labels[j]]=[labels[j],labels[i]]}let a=labels.slice(0,n-1),b=mod(-a.reduce((s,x)=>s+x,0),p);if(!b||a.includes(b))continue;a.push(b);row.draw++;if(defect(a,p)!==1)continue;row.defects++;let f=audit(a,p),m=f.m;if(!m.swap)row.noSwap++;if(!m.reverse)row.noReverse++;if(!m.swap&&!m.reverse)row.noBoth++;if(!m.block)row.noBlock++;if(!m.swap&&!m.reverse&&!m.block){row.noAll++;if(fails.length<100)fails.push({p,a})}if(!m.swap&&m.reverse&&sample.length<5)sample.push({p,a,f});}table.push(row)}
const sampled={table,fails,sample};
function any(a,p){let n=a.length,V=prefixes(a,p),pair=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(V[i]==V[j])pair=[i,j];let [u,v]=pair;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if((u>i&&u<=j)==(v>i&&v<=j))continue;let T=new Set(V.filter((_,k)=>k<=i||k>j)),L=V.slice(i+1,j+1);if(L.every(x=>!T.has(mod(x+a[j]-a[i],p))))return 1;if(L.every(x=>!T.has(mod(V[i]+V[(j+1)%n]-x,p))))return 2;}for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<=n;k++){let x=mod(V[j]-V[i],p),y=mod(V[k%n]-V[j],p),S=new Set();for(let z=0;z<n;z++)S.add(mod(V[z]+(z>=i&&z<j?y:z>=j&&z<k?-x:0),p));if(S.size===n)return 3;}return 0}
let failures=[],rows=[];for(let p of [7,11]){let row={p,n0:0,defects:0,swap:0,reverse:0,block:0,fail:0};for(let start=1;start<p;start++){let a=[start];function dfs(mask,s){if(a.length>=5&&s===0){row.n0++;if(defect(a,p)===1){row.defects++;let op=any(a,p);if(op===1)row.swap++;else if(op===2)row.reverse++;else if(op===3)row.block++;else{row.fail++;if(failures.length<10000)failures.push({p,a:a.slice()})}}}for(let j=start+1;j<p;j++)if(!(mask&(1<<j))){a.push(j);dfs(mask|(1<<j),(s+j)%p);a.pop();}}dfs(1<<start,start);}rows.push(row)}const exhaustive={rows,failures};
const fixtures=require('./fixtures.json'); const fixtureStats=fixtures.map(x=>({...x,...audit(x.a,x.p)})); const data=exhaustive.failures.concat(sampled.fails,fixtureStats.filter(x=>!x.m.swap&&!x.m.reverse&&!x.m.block));
function second(a,p){let n=a.length;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let b=a.slice();[b[i],b[j]]=[b[j],b[i]];if(defect(b,p)===1&&any(b,p)){let l=literal(b,p);if(!l.swap&&!l.reverse&&!l.block)throw Error('direct check');return {i,j,b}}}return null}let summary={n:0,success:0,fail:0},bad=[],witnesses=[];for(let {p,a} of data){summary.n++;let r=second(a,p);if(r){summary.success++;if(witnesses.length<10)witnesses.push({p,a,r})}else{summary.fail++;if(bad.length<40)bad.push({p,a})}}console.log(JSON.stringify({sampled:sampled.table,exhaustive:exhaustive.rows,fixtureStats,twoStep:{summary,bad,witnesses}},null,2));