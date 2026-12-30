// Independent cut formula and literal circular checks.
let seed=1472026;function rnd(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m}
function assert(a,msg){if(!a)throw Error(msg)}
const F=[1n];for(let i=1;i<=40;i++)F.push(F[i-1]*BigInt(i));
function counts(A,p){let d=Array.from({length:A.length+1},()=>new Float64Array(p));d[0][0]=1;let i=0;for(let x of A){for(let k=++i;k>0;k--)for(let s=0;s<p;s++)d[k][(s+x)%p]+=d[k-1][s]}return d}
function cut(A,p,W){let n=A.length,l=W.length,r=n-l,ws=new Set(W),L=counts(W.map(i=>A[i]),p),R=counts(A.filter((a,i)=>!ws.has(i)),p),ord=0n,tot=0n,energy=0;for(let a=0;a<=l;a++)for(let b=0;b<=r;b++){let k=a+b;if(k<2||k>n-2)continue;let c=0;for(let z=0;z<p;z++)c+=L[a][z]*R[b][(p-z)%p];let C=BigInt(c);let w=F[k]*F[n-k];ord+=C*w;tot+=C*(BigInt(a*b)*F[k-1]*F[n-k]+BigInt((l-a)*(r-b))*F[k]*F[n-k-1]+BigInt(a*(r-b)+(l-a)*b)*F[k-1]*F[n-k-1]);energy+=c*Number(w)/(2*Number(F[n-1]))*(a-k/2)**2/(k*(n-k));}
let U=Number(ord)/Number(2n*F[n-1]),V=Number(tot)/Number(2n*F[n-2]*BigInt(l*r));if(l===r)assert(Math.abs(V-(U*(1+(n-2)/n**2)-4*(n-1)*(n-2)*energy/n**2))<1e-10,"balanced energy");return {U,V,ord:ord.toString(),tot:tot.toString(),den:(2n*F[n-2]*BigInt(l*r)).toString()}}
function collision(A,p){let v=new Int32Array(p),s=0,z=0;for(let a of A){z+=v[s]++;s=(s+a)%p}return z}
function eachPerm(A,cb,i=0){if(i===A.length){cb(A);return}for(let j=i;j<A.length;j++){[A[i],A[j]]=[A[j],A[i]];eachPerm(A,cb,i+1);[A[i],A[j]]=[A[j],A[i]]}}
function forced(A,p,i,j){let n=A.length,rest=A.filter((a,k)=>k!==i&&k!==j),num=0,den=0;eachPerm(rest,B=>{num+=collision([A[i],A[j],...B],p);den++});return [num,den]}
function shuffle(n){let a=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function gen(n,p){let B=[],S=new Set();for(let i=0;i<n-1;i++){let x;do{x=1+rnd(p-1)}while(S.has(x)||S.has(p-x));B.push(x);S.add(x)}let last=(p-B.reduce((x,y)=>(x+y)%p,0))%p;if(!last||S.has(last)||S.has(p-last))return null;return [...B,last]}



function gramFull(A,p){
const n=A.length,D=counts(A,p),H=Array.from({length:n},()=>Array(n).fill(0n));
function divide(D,x){let E=D.map(r=>Float64Array.from(r));for(let k=1;k<D.length;k++)for(let r=0;r<p;r++)E[k][r]-=E[k-1][(r-x+p)%p];return E}
for(let i=0;i<n;i++){let E=divide(D,A[i]);for(let k=2;k<=n-2;k++)H[i][i]+=BigInt(E[k-1][(p-A[i])%p])*F[k-1]*F[n-k-1];
for(let j=i+1;j<n;j++){let G=divide(E,A[j]),a=0n;for(let k=2;k<=n-2;k++)a+=BigInt(G[k-2][(2*p-A[i]-A[j])%p])*F[k-1]*F[n-k-1];H[i][j]=H[j][i]=a}}
return H}
function quad(H,s){let a=0n;for(let i=0;i<s.length;i++)for(let j=0;j<s.length;j++)a+=BigInt(s[i]*s[j])*H[i][j];return a}
function literalH(A,p){let n=A.length,H=Array.from({length:n},()=>Array(n).fill(0n));for(let mask=1;mask<(1<<n)-1;mask++){let I=[];for(let i=0;i<n;i++)if(mask>>i&1)I.push(i);let k=I.length;if(k<2||k>n-2||I.reduce((s,i)=>s+A[i],0)%p)continue;let w=F[k-1]*F[n-k-1];for(let i of I)for(let j of I)H[i][j]+=w}return H}
function sumW(V,W){let q=0n;for(let ai=0;ai<V.length;ai++)for(let bi=ai+1;bi<V.length;bi++)q+=W[V[ai]][V[bi]];return q}
function perfect(W,maximize){let V=W.map((_,i)=>i),out=[];if(V.length%2)throw Error('even');while(V.length){let r=V.length,best=null,score;for(let ai=0;ai<r;ai++)for(let bi=ai+1;bi<r;bi++){let i=V[ai],j=V[bi],R=V.filter(x=>x!==i&&x!==j),q=r>2?W[i][j]*BigInt(r-3)+sumW(R,W):W[i][j];if(!best||(maximize?q>score:q<score)){best=[i,j];score=q}}
out.push(best);V=V.filter(x=>!best.includes(x));}return out}
function improve(W,P,maximize){let changed=true;while(changed){changed=false;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let [a,b]=P[i],[c,d]=P[j],old=W[a][b]+W[c][d];for(let q of [[[a,c],[b,d]],[[a,d],[b,c]]]){let z=W[q[0][0]][q[0][1]]+W[q[1][0]][q[1][1]];if(maximize?z>old:z<old){P[i]=q[0];P[j]=q[1];changed=true;break}}if(changed)break}if(changed)break}return P}
function recursive(B){
let m=B.length,groups=B.map((_,i)=>[[i,1]]),M=B,rounds=[];
while(M.length>1){let k=M.length,abs=x=>x<0n?-x:x,W=M.map(r=>r.map(abs)),Q=perfect(k%2?[...W.map(r=>[...r,0n]),Array(k+1).fill(0n)]:W,true),newG=Q.map(([i,j])=>i===k?[[j,1]]:j===k?[[i,1]]:[[i,1],[j,M[i][j]>=0n?1:-1]]),mu=M.reduce((s,r,i)=>s+r[i],0n),d=BigInt(k%2?k:k-1),lb=mu*d+2n*sumW(M.map((_,i)=>i),W),newM=newG.map(a=>newG.map(b=>a.reduce((s,[i,u])=>s+b.reduce((z,[j,v])=>z+BigInt(u*v)*M[i][j],0n),0n)));let nu=newM.reduce((s,r,i)=>s+r[i],0n);assert(nu*d>=lb,'recursive gain');rounds.push([k,nu.toString()]);groups=newG.map(g=>g.flatMap(([i,u])=>groups[i].map(([j,v])=>[j,u*v])));M=newM;
}
let x=Array(m).fill(0);for(let [i,u] of groups[0])x[i]=u;assert(quad(B,x)===M[0][0],'recursive quad');return {x,score:M[0][0],rounds}
}
function universal(H){let n=H.length,m=n/2,trace=H.reduce((s,r,i)=>s+r[i],0n),W=H.map((_,i)=>i),sum=sumW(W,H),delta=0n,abs=x=>x<0n?-x:x;function b(a,b,c,d){return abs(H[a][c]-H[a][d]-H[b][c]+H[b][d])}
for(let a=0;a<n;a++)for(let b0=a+1;b0<n;b0++)for(let c=b0+1;c<n;c++)for(let e=c+1;e<n;e++)delta+=b(a,b0,c,e)+b(a,c,b0,e)+b(a,e,b0,c);
let denom=BigInt((m%2?m:m-1)*(n-1)*(n-3));let num=(trace*BigInt(n-1)-2n*sum)*BigInt((m%2?m:m-1)*(n-3))+2n*delta;return {num,denom}
}
function expected(H,P,R){let n=H.length,m=n/2,d=BigInt(m%2?m:m-1),r=R.length,trace=H.reduce((s,row,i)=>s+row[i],0n),cost=P.reduce((s,[a,b])=>s+H[a][b],0n),abs=x=>x<0n?-x:x;
function delta(a,b,c,e){return abs(H[a][c]-H[a][e]-H[b][c]+H[b][e])}
let fixed=0n,one=0n,two=0n;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)fixed+=delta(...P[i],...P[j]);
for(let [a,b] of P)for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)one+=delta(a,b,R[i],R[j]);
for(let ai=0;ai<r;ai++)for(let bi=ai+1;bi<r;bi++)for(let ci=bi+1;ci<r;ci++)for(let ei=ci+1;ei<r;ei++){let [a,b,c,e]=[R[ai],R[bi],R[ci],R[ei]];two+=delta(a,b,c,e)+delta(a,c,b,e)+delta(a,e,b,c)}
let d1=BigInt(Math.max(1,r-1)),d2=BigInt(Math.max(1,r-3)),den=d*d1*d2;
return {den,num:((trace-2n*cost)*d1*d2-2n*sumW(R,H)*d2)*d+2n*(fixed*d1*d2+one*d2+two)}
}
function chooseUniversal(H){let P=[],R=H.map((_,i)=>i),initial=expected(H,P,R),u=universal(H);assert(initial.num*u.denom===u.num*initial.den,'initial');while(R.length){let i=R[0],best=null,v;for(let j of R.slice(1)){let X=R.filter(k=>k!==i&&k!==j),q=expected(H,[...P,[i,j]],X);if(!best||q.num*v.den>v.num*q.den){best=[j,X];v=q}}assert(v.num*initial.den>=initial.num*v.den,'universal conditioning');P.push([i,best[0]]);R=best[1];initial=v}return P}
function solve(H,univ=false){let n=H.length,P=univ?chooseUniversal(H):improve(H,perfect(H,false),false),m=P.length;
let B=P.map(([i,j])=>P.map(([k,l])=>H[i][k]-H[i][l]-H[j][k]+H[j][l]));
let abs=x=>x<0n?-x:x,W=B.map(r=>r.map(abs)),mu=B.reduce((s,r,i)=>s+r[i],0n),V=B.map((_,i)=>i),Q=perfect(m%2?[...W.map(r=>[...r,0n]),Array(m+1).fill(0n)]:W,true),groups=Q.map(([i,j])=>i===m?[[j,1]]:j===m?[[i,1]]:[[i,1],[j,B[i][j]>=0n?1:-1]]),lb=mu+2n*Q.reduce((s,[i,j])=>s+(i===m||j===m?0n:abs(B[i][j])),0n);
let denom=BigInt(m%2?m:m-1),analytic_num=mu*denom+2n*sumW(V,W);assert(lb*denom>=analytic_num,'avg match');
let x=Array(m).fill(0);for(let g of groups){let h=g.reduce((s,[i,a])=>s+x.reduce((z,b,j)=>z+BigInt(a*b)*B[i][j],0n),0n),o=h>=0n?1:-1;for(let [i,a] of g)x[i]=a*o}
let recur=recursive(B);if(recur.score>quad(B,x))x=recur.x;let s=Array(n).fill(0);for(let i=0;i<m;i++){s[P[i][0]]=x[i];s[P[i][1]]=-x[i]}let final=quad(H,s);assert(final>=lb,'conditional expectation');return {s,P,Q,mu,lb,final,analytic_num,denom,recur}}
function allMatch(V,cb,P=[]){if(!V.length){cb(P);return}let i=V[0];for(let j of V.slice(1))allMatch(V.filter(x=>x!==i&&x!==j),cb,[...P,[i,j]])}
function checkUniversal(H){let n=H.length,m=n/2,d=BigInt(m%2?m:m-1),sum=0n,count=0n;
allMatch(H.map((_,i)=>i),P=>{let B=P.map(([i,j])=>P.map(([k,l])=>H[i][k]-H[i][l]-H[j][k]+H[j][l])),trace=B.reduce((s,r,i)=>s+r[i],0n),W=B.map(r=>r.map(x=>x<0n?-x:x));sum+=trace*d+2n*sumW(B.map((_,i)=>i),W);count++});let u=universal(H);assert(sum*u.denom===u.num*count*d,'universal exact');return Number(count)}
let chk={cases:0,gramEntries:0,matchings:0};for(let k=0;k<200;k++){let n=4+2*rnd(4),p=31,A=gen(n,p);if(!A)continue;let H=gramFull(A,p),J=literalH(A,p);for(let i=0;i<n;i++)for(let j=0;j<n;j++){assert(H[i][j]===J[i][j],'literal matrix');chk.gramEntries++}chk.matchings+=checkUniversal(H);let z=solve(H,true),V=cut(A,p,z.s.map((s,i)=>s===1?i:-1).filter(i=>i>=0)),U=V.U;let qq=Number(z.final)/(8*Number(F[n-1]));assert(Math.abs(V.V-(U*(1+(n-2)/n**2)-4*(n-1)*(n-2)*qq/n**2))<1e-10,"energy");chk.cases++}
console.log(JSON.stringify({chk}));
function test(A,p){let n=A.length,H=gramFull(A,p),z=solve(H),W=z.s.map((s,i)=>s===1?i:-1).filter(i=>i>=0),v=cut(A,p,W),
den=8n*F[n-1],thnum=BigInt(n*n+n-2)*BigInt(v.ord)-BigInt(n*n)*2n*F[n-1],thden=8n*BigInt((n-1)*(n-2))*F[n-1]; // threshold compare q=final/den vs thnum/thden
let uni=universal(H),uc=uni.num*thden>thnum*den*uni.denom;if(uc){let b=solve(H,true);assert(b.final*thden>thnum*den,'universal construct');}let c1=z.analytic_num*thden>thnum*den*z.denom,c2=z.lb*thden>thnum*den;
assert((z.final*thden>thnum*den)===(BigInt(v.tot)<BigInt(v.den)),'threshold exact');
return {A,p,W,U:v.U,V:v.V,universal:uc,analytic:c1,twoLayer:c2,recur:z.recur.rounds,mu:Number(z.mu)/Number(den),lower:Number(z.lb)/Number(den),actual:Number(z.final)/Number(den),P:z.P,Q:z.Q}}
let pilot={draws:0,fail:0,universal:0,analytic:0,twoLayer:0,actual:0},rows=[];for(let i=0;i<500;i++){let A=gen(24,241);if(!A)continue;pilot.draws++;let U=cut(A,241,Array.from({length:12},(_,i)=>i)).U;if(U<1)continue;pilot.fail++;let r=test(A,241);if(r.universal)pilot.universal++;if(r.analytic)pilot.analytic++;if(r.twoLayer)pilot.twoLayer++;if(r.V<1)pilot.actual++;rows.push(r)}console.log(JSON.stringify({pilot,rows}));
function pairDP(A,p,i,j){let n=A.length,rest=A.filter((_,k)=>k!==i&&k!==j),D=counts(rest,p),z=0n;for(let k=0;k<=n-2;k++)for(let mask=0;mask<4;mask++){let a=mask&1,b=(mask>>1)&1,h=k+a+b;if(h<2||h>n-2)continue;let c=BigInt(D[k][(2*p-a*A[i]-b*A[j])%p]);let w=a===b?(a?F[h-1]*F[n-h]:F[h]*F[n-h-1]):F[h-1]*F[n-h-1];z+=c*w}return z}
function rank(A,p){let n=A.length,q=1009,rows=[];function add(I){if(I.reduce((s,i)=>s+A[i],0)%p)return;let r=Array(n).fill(0);for(let i of I)r[i]=1;rows.push(r)}for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){add([i,j,k]);for(let m=k+1;m<n;m++)add([i,j,k,m])}let R=0;for(let j=0;j<n;j++){let i=R;while(i<rows.length&&!rows[i][j])i++;if(i===rows.length)continue;[rows[i],rows[R]]=[rows[R],rows[i]];let u=rows[R][j];for(let k=R+1;k<rows.length;k++){let v=rows[k][j];for(let h=j;h<n;h++)rows[k][h]=(rows[k][h]*u-rows[R][h]*v+q*q)%q}R++}return R}


let direct=[];for(let h of rows.filter(x=>x.V<1)){let {A,W}=h,p=241,n=A.length,S=new Set(W),sum=0n,found=null,cert=cut(A,p,W);assert(BigInt(cert.tot)<BigInt(cert.den),"strict exact");for(let i of W)for(let j=0;j<n;j++)if(!S.has(j)){let z=pairDP(A,p,i,j);sum+=z;if(z<2n*F[n-2]&&found===null)found=[i,j]}assert(sum.toString()===cert.tot,"exact cross check");assert(found,"strict pair");let [i,j]=found,B=A.filter((_,k)=>k!==i&&k!==j),word=null;for(let k=0;k<1000;k++){let C=[A[i],A[j],...shuffle(n-2).map(i=>B[i])];if(!collision(C,p)){word=C;break}}assert(word,"literal");direct.push({A,rank:rank(A,p),pair:[A[i],A[j]],word,cert})}
console.log(JSON.stringify({direct}));
