let seed=148004,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),mod=(x,p)=>(x%p+p)%p;
function sh(A){A=[...A];for(let i=A.length-1;i>0;i--){let j=Math.floor(rand()*(i+1));[A[i],A[j]]=[A[j],A[i]]}return A}
function pref(A,p){let P=[0];for(let a of A)P.push(mod(P.at(-1)+a,p));return P}
function path(A,p){return new Set(pref(A,p)).size===A.length+1}
function cyc(A,p){let P=pref(A,p);return P.at(-1)===0&&new Set(P.slice(0,-1)).size===A.length}
function suffix(D,p){let P=pref(D,p),T=mod(-P.at(-1),p);return new Set(P.slice(1,-1).map(z=>mod(T+z,p)))}
function feasible(B,V,H,p){for(let m=1;m<(1<<B.length);m++){let t=0,w=0;for(let i=0;i<B.length;i++)if(m>>i&1){t+=B[i];w+=V[i]}t=mod(t,p);if(t===0&&w!==0||H.has(t)&&w<0)return false}return true}
let ct={candidates:0,feasible:0,zero:0,nonzero:0,empty:0,construct:0,collisionTests:0,blockedCore:0},fixture=null;
for(let p of [13,17,19,23,29,31,37,41,53,101])for(let q=0;q<8000;q++){
 let k=1+Math.floor(rand()*Math.min(4,p-9)),n=Math.floor(rand()*5),L=sh(Array.from({length:p-1},(_,i)=>i+1)),D=L.slice(0,k),X=L.slice(k,k+n),Y=X.slice(1),x=X[0],N=L.slice(k+n,k+n+2),P=[L[k+n+2]];if(!path(D,p)||!path(Y,p))continue;
 let ss=X.reduce((a,b)=>a+b,0),T=mod(-D.reduce((a,b)=>a+b,0),p);P.push(mod(T-ss-N[0]-N[1]-P[0],p));let A=[...D,...X,...N,...P];if(!P[1]||new Set(A).size!==A.length)continue;
 ct.candidates++;let B=[...N,...X,...P],V=[-1,-1,...X.map(()=>0),1,1],H=suffix(D,p);if(!feasible(B,V,H,p))continue;ct.feasible++;
 if(X.length===0)ct.empty++;else if(mod(ss,p)===0)ct.zero++;else ct.nonzero++;
 let found=null,S=new Set;for(let i=0;i<2;i++)for(let j=0;j<2;j++){let z=mod(N[i]+P[j]+ss,p);S.add(z);ct.collisionTests++;if(z!==0&&(x===undefined||z!==x)){let word=[N[1-i],...(x===undefined?[]:[x]),N[i],...Y,P[j],P[1-j],...D];if(!cyc(word,p))throw Error('literal failure');found=word}}
 if(S.size<3||!found)throw Error('cross sum');ct.construct++;if(!path(X,p)){ct.blockedCore++;if(!fixture)fixture={p,D,X,N,P,word:found}}
}console.log(JSON.stringify({ct,fixture,seed}))