
let seed=64512;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function sample(n,k){let s=new Set();while(s.size<k)s.add(rnd(n));return [...s]}
let trial=50000,eligible=0,labels=0,strict=0,wide=0,multiple=0,nodes=0,example=null;
for(let t=0;t<trial;t++){let q=17+rnd(70),N=4+rnd(9),U=sample(q,N),diff=new Set(U.flatMap(a=>U.map(b=>a-b)).filter(x=>x!==0)),classes=[],a=0,ok=true,better=false;
while(a<N){let k=1+rnd(Math.min(4,N-a)),items=Array.from({length:k},()=>({b:sample(q,1+rnd(3)),w:0,o:0,f:rnd(Math.min(a+1,3))})),D=0;
for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){const desired=new Set(items[i].b.flatMap(x=>items[j].b.map(y=>(y-x+q)%q)));let d=[...diff].filter(x=>desired.has((x+q)%q)).length;D=Math.max(D,d);items[i].w+=Math.floor(d/2);items[j].w+=Math.floor(d/2);items[i].o+=d%2;items[j].o+=d%2;}
if(items.some(x=>x.w+x.o+x.f>a)){k=1;items=[{b:sample(q,1+rnd(3)),w:0,o:0,f:0}];D=0}
else {let fs=items.map(x=>x.f).sort((a,b)=>b-a);if(fs.some((f,i)=>N-a-k+(D%2?(D+1)*(k-1)/2:D/2*(k-1)+i)+f>=N))better=true}
for(let b of items){let e=N-a-1+b.w+b.o;let domain=sample(N,e+1+b.f+rnd(N-e-b.f));let F=new Set(sample(N,b.f));b.allowed=domain.filter(x=>!F.has(x));}
classes.push(items);a+=k
}
const items=classes.flatMap((C,j)=>C.map(b=>({...b,C:j}))).sort((a,b)=>a.allowed.length-b.allowed.length);let seen=classes.map(c=>new Set());function dfs(i,m){nodes++;if(i===items.length)return true;let x=items[i],s=seen[x.C];for(let j of x.allowed){if(m>>j&1)continue;let ys=x.b.map(b=>(b+U[j])%q);if(ys.some(y=>s.has(y)))continue;for(let y of ys)s.add(y);if(dfs(i+1,m|1<<j))return true;for(let y of ys)s.delete(y)}return false}
if(!dfs(0,0))throw Error(JSON.stringify({q,U,classes}));eligible++;labels+=N;if(better){strict++;if(!example)example={q,U,classes}}if(Math.max(...U)-Math.min(...U)>=Math.floor((q+1)/2))wide++;if(classes.some(c=>c.length>1&&c.some(b=>b.b.length>1)))multiple++;
}
console.log(JSON.stringify({trial,eligible,labels,strict,wide,multiple,nodes,example}));