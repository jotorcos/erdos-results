// Independent full-assignment test of half-arc representative lemma. 
const mod=(x,q)=>((x%q)+q)%q;
function match(q,offs,labels){let used=Array(q).fill(false),assigned=Array(labels.length).fill(false);function dfs(i){if(i===offs.length)return true;for(let j=0;j<labels.length;j++)if(!assigned[j]){let x=mod(offs[i]+labels[j],q);if(!used[x]){used[x]=true;assigned[j]=true;if(dfs(i+1))return true;used[x]=false;assigned[j]=false;}}return false;}return dfs(0);}
function choose(q,k,fn){function f(i,a){if(a.length===k){fn(a);return;}for(let j=i;j<=q-k+a.length;j++)f(j+1,a.concat(j));}f(0,[]);}
function pairs(q,d){let out=[];for(let i=0;i<q;i++){let j=mod(d-i,q);if(i<j)out.push([i,j]);}return out;}
function reps(q,d,P){let h=q/2,b=Math.floor(d/2);return P.map(p=>{let a=p.filter(x=>{let y=mod(x-b,q);return y>=1&&y<=(d%2?h:h-1);});if(a.length!==1)throw Error('representative failure');return a[0];});}
let exhaustive=0,large=0,labels=0,odd=0,even=0;
for(let q=2;q<=16;q+=2)for(let d=0;d<q;d++){let P=pairs(q,d);for(let m=0;m<2**P.length;m++){let L=reps(q,d,P.filter((_,i)=>m>>i&1));choose(q,L.length,T=>{if(!match(q,T,L))throw Error(JSON.stringify({q,d,L,T}));exhaustive++;labels+=L.length;d%2?odd++:even++;});}}
let seed=302371;let rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};for(let z=0;z<20000;z++){let q=18+2*rnd(130),d=rnd(q),P=pairs(q,d);let k=Math.min(P.length,1+rnd(12)),S=[];while(S.length<k){let i=rnd(P.length);if(!S.includes(i))S.push(i);}let L=reps(q,d,S.map(i=>P[i])),T=[];while(T.length<k){let t=rnd(q);if(!T.includes(t))T.push(t);}if(!match(q,T,L))throw Error('random failure');large++;labels+=k;}
console.log(JSON.stringify({exhaustive,odd,even,large,labels}));