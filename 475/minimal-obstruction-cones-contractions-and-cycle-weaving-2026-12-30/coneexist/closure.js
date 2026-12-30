// independent closure/min-cut verifier for graph/signed-coordinate cone
let seed=150187;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
function brute(n,E,A,Z,Q){for(let j=1;j<3**n;j++){let v=[],a=j;for(let i=0;i<n;i++){v.push((a%3)===0?0:(a%3)===1?-1:1);a=Math.floor(a/3)}let sum=v.reduce((x,y)=>x+y,0);if(sum<=0&&A.every(i=>v[i]>=0)&&E.every(([i,j])=>v[i]+v[j]>=0)&&Z.every(i=>v[i]===0)&&Q.every(([i,j,s])=>v[i]===s*v[j]))return v}return null}
function maxClosure(n,E,A,Z,Q,u){
 let m=2*n+2,S=2*n,T=S+1,INF=10*n+1,C=Array.from({length:m},()=>Array(m).fill(0));
 const N=i=>i,P=i=>n+i, arc=(i,j,c=INF)=>{C[i][j]+=c}, eq=(a,b)=>{arc(a,b);arc(b,a)};
 for(let i=0;i<n;i++){arc(S,N(i),1);arc(P(i),T,1)}
 for(let [i,j] of E){arc(N(i),P(j));arc(N(j),P(i))}
 for(let i of A)arc(N(i),T);
 for(let i of Z){arc(N(i),T);arc(P(i),T)}
 for(let [i,j,s] of Q){if(s===1){eq(N(i),N(j));eq(P(i),P(j))}else{eq(N(i),P(j));eq(P(i),N(j))}}
 arc(S,N(u));arc(P(u),T);
 let flow=0;
 while(true){let prev=Array(m).fill(-1),q=[S];prev[S]=S;for(let z=0;z<q.length&&prev[T]===-1;z++){let a=q[z];for(let b=0;b<m;b++)if(prev[b]<0&&C[a][b]>0){prev[b]=a;q.push(b)}}if(prev[T]===-1){
 if(flow>n)return null;let v=Array.from({length:n},(_,i)=>(prev[P(i)]>=0?1:0)-(prev[N(i)]>=0?1:0));
 if(v[u]!==-1||v.reduce((a,b)=>a+b,0)>0||!A.every(i=>v[i]>=0)||!E.every(([i,j])=>v[i]+v[j]>=0)||!Z.every(i=>v[i]===0)||!Q.every(([i,j,s])=>v[i]===s*v[j]))throw Error("bad cut "+JSON.stringify({n,E,A,Z,Q,u,v,flow}));return v;}
 let f=Infinity;for(let b=T;b!==S;b=prev[b])f=Math.min(f,C[prev[b]][b]);flow+=f;for(let b=T;b!==S;b=prev[b]){C[prev[b]][b]-=f;C[b][prev[b]]+=f}
 if(flow>n)return null;
 }
}
let stats={plain:0,signed:0,negative:0,positive:0,checkCuts:0};
function check(n,E,A,Z,Q){let b=brute(n,E,A,Z,Q),v=null;for(let u=0;u<n;u++){stats.checkCuts++;v=maxClosure(n,E,A,Z,Q,u);if(v)break;}if(Boolean(b)!==Boolean(v))throw Error("brute mismatch "+JSON.stringify({n,E,A,Z,Q,b,v}));stats[v?"positive":"negative"]++}
for(let n=1;n<=5;n++){let all=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)all.push([i,j]);for(let m=0;m<2**all.length;m++){let E=all.filter((x,i)=>m&(1<<i));for(let a=0;a<2**n;a++){let A=Array.from({length:n},(_,i)=>i).filter(i=>a&(1<<i));check(n,E,A,[],[]);stats.plain++}}}
for(let t=0;t<10000;t++){let n=2+rnd(6),E=[],A=[],Z=[],Q=[];for(let i=0;i<n;i++){if(rnd(4)===0)A.push(i);if(rnd(10)===0)Z.push(i);for(let j=i+1;j<n;j++){if(rnd(3)===0)E.push([i,j]);if(rnd(8)===0)Q.push([i,j,rnd(2)?1:-1])}}check(n,E,A,Z,Q);stats.signed++}
text(stats)
