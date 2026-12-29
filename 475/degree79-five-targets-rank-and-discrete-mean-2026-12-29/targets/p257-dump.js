// exact coefficient enumerator + literal interpolation check (Node)
const C=Array.from({length:21},()=>Array(21).fill(0));for(let n=0;n<21;n++){C[n][0]=C[n][n]=1;for(let k=1;k<n;k++)C[n][k]=C[n-1][k-1]+C[n-1][k]}
const bc=(n,k)=>n>=0&&k>=0&&k<=n?C[n][k]:0;
function tri(a,b,i,j,k){if(i<0||j<0||k<0||i+j+k!==a+b||k>b)return 0;return bc(b,k)*bc(a+b-k,i)}
const perms=[];function rec(P,inv){if(P.length===6){perms.push([P,inv%2?-1:1]);return}for(let v=0;v<6;v++)if(!P.includes(v))rec(P.concat(v),inv+P.filter(x=>x>v).length)}rec([],0);
function cf(T,d){let out=0;for(let [P,sg] of perms){let E=T.map((t,i)=>t-P[i]);out+=sg*tri(d[0],d[1],E[0],E[1],E[2])*tri(d[2],d[3],E[4],E[5],E[3]);}return out}
const p=257,mod=x=>(x%p+p)%p;
function inv(x){x=mod(x);if(!x)throw Error('singular');let a=1;while(mod(x*a)!==1)a++;return a}
const chosen=[[{E:[4,6,6,6,5,6],K:-78050,R:208975},{E:[5,6,5,6,5,6],K:-6930,R:27225}],[{E:[3,6,6,6,5,6],K:31450,R:-52175},{E:[4,5,6,6,5,6],K:18390,R:-11385}],[{E:[2,6,6,6,5,6],K:-7600,R:-650},{E:[3,5,6,6,5,6],K:-12580,R:-46820}],[{E:[1,6,6,6,5,6],K:0,R:3000},{E:[2,5,6,6,5,6],K:5390,R:73195}],[{E:[0,6,6,6,5,6],K:0,R:-500}],[{E:[0,5,6,6,5,6],K:0,R:73185}]];
function terms(E){let q=35-E.reduce((a,b)=>a+b),out=[];function go(F,left){if(F.length===6){let gap=left;function def(D,rem){if(D.length===4){if(rem)return;let v=mod(cf(F,D.map(x=>5-x)));if(v)out.push([F.slice(),D.slice(),v]);return;}for(let k=0;k<=Math.min(5,rem);k++)def(D.concat(k),rem-k)}def([],gap);return;}let e=E[F.length];go(F.concat(e),left);for(let n=Math.max(2,7-e);n<=left;n++)go(F.concat(e+n),left-n)}go([],q);return out}
for(let group of chosen)for(let row of group)row.terms=terms(row.E);
function evalrow(row,K,R){let pol=[3,1,3,1].map((mu,i)=>Array.from({length:6},(_,j)=>{let x=0;for(let h=0;h<=j;h++)x=mod(x+bc(5-h,j-h)*mu**(j-h)*(i<2?1:(-1)**h)*K[h]);return mod((-1)**j*x)}));let pow=Array.from({length:14},(_,n)=>{let r=Array(7).fill(0);if(n<7)r[n]=1;return r});for(let n=7;n<14;n++)for(let j=1;j<=7;j++)for(let k=0;k<7;k++)pow[n][k]=mod(pow[n][k]+(-1)**(j+1)*R[j]*pow[n-j][k]);
let ans=0;for(let [F,D,v] of row.terms){for(let i=0;i<4;i++)v=mod(v*pol[i][D[i]]);for(let i=0;i<6;i++)v=mod(v*pow[F[i]][row.E[i]]);ans=mod(ans+v)}return ans}
function roots(e,n){let out=[];for(let x=0;x<p;x++){let v=1;for(let j=1;j<=n;j++)v=mod(v*x+(-1)**j*e[j]);if(!v)out.push(x)}return out}
let cntRoots=0,cntK=0,cntNoZero=0,all=[],split=[],dump=[];
for(let z=0;z<p;z++){let K=[1,z,0,0,0,0],R=[1,0,0,0,0,0,0,0];for(let d=2;d<=7;d++){let rows=chosen[d-2],w=rows.map(row=>mod(-evalrow(row,K,R)));if(d<=5){let [a,b]=rows,det=mod(a.K*b.R-a.R*b.K),di=inv(det);K[d]=mod((w[0]*b.R-a.R*w[1])*di);R[d]=mod((a.K*w[1]-w[0]*b.K)*di)}else R[d]=mod(w[0]*inv(rows[0].R));for(let row of rows)if(evalrow(row,K,R))throw Error('not zero after solve '+JSON.stringify({d,z,K,R,row:row.E}));}
let rr=roots(R,7),kk=roots(K,5);dump.push({z,K:K.slice(),R:R.slice(),rr,kk});if(rr.length===7){cntRoots++;split.push({z,K,R,rr,kk});if(!rr.includes(255)){cntNoZero++;if(kk.length===5){cntK++;all.push({z,K,R,rr,kk})}}}}
console.log(JSON.stringify(dump));console.log(JSON.stringify({cntRoots,cntNoZero,cntK,all,split,rowTerms:chosen.map(g=>g.map(r=>r.terms.length)),chosen:chosen.map(g=>g.map(({terms,...r})=>r))}));
