let seed=148555,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),mod=(x,p)=>(x%p+p)%p;
function sh(A){A=[...A];for(let i=A.length-1;i>0;i--){let j=Math.floor(rand()*(i+1));[A[i],A[j]]=[A[j],A[i]]}return A}
function pref(A,p){let P=[0];for(let a of A)P.push(mod(P.at(-1)+a,p));return P}
function path(A,p){return new Set(pref(A,p)).size===A.length+1}
function cyc(A,p){let P=pref(A,p);return P.at(-1)===0&&new Set(P.slice(0,-1)).size===A.length}
function suffix(D,p){let P=pref(D,p),T=mod(-P.at(-1),p);return new Set(P.slice(1,-1).map(z=>mod(T+z,p)))}
function feasible(B,V,H,p){for(let m=1;m<(1<<B.length);m++){let t=0,w=0;for(let i=0;i<B.length;i++)if(m>>i&1){t+=B[i];w+=V[i]}t=mod(t,p);if(t===0&&w!==0||H.has(t)&&w<0)return false}return true}
const total=L=>L.reduce((s,x)=>s+x[1],0),group=L=>L.reduce((s,x)=>s+x[0],0);
function signed(L,R,g,p){if(!L.length||!R.length)return[L,R];if(total(L)<total(R)){let z=signed(R,L,g,p);return[z[1],z[0]]}if(L.length===1)return[L,R];let P=total(L),N=total(R),i=L.findIndex(x=>P-x[1]!==N);if(i>=0){let a=L[i],z=signed(L.filter((_,j)=>j!==i),R,g,p);return[[...z[0],a],z[1]]}let remain=[...L],out=[],t=0,rt=0,rg=0,j=0;while(remain.length){let w=remain[0][1],mass=(out.length+1)*w;while(j<R.length&&rt<mass){rg+=R[j][0];rt+=R[j++][1]}let u=remain.findIndex(a=>rt!==mass||mod(t+a[0]+rg,p)!==mod(g,p));if(u<0)throw Error('signed');let a=remain.splice(u,1)[0];out.push(a);t+=a[0]}return[out,R]}
function solve(D,N,P,X,p){let swapped=false,ss=X.reduce((a,b)=>a+b,0),x=X[0],Y=X.slice(1),T=mod(-D.reduce((a,b)=>a+b,0),p);
 let a=N.find(n=>P.some(z=>n[1]<z[1]));if(!a&&P.some(z=>N.some(n=>z[1]<n[1]))){[N,P]=[P,N];D=[...D].reverse();swapped=true;a=N.find(n=>P.some(z=>n[1]<z[1]))}
 let word;if(a){let b=P.find(z=>a[1]<z[1]);let [L,R]=signed(N.filter(n=>n!==a),P.filter(z=>z!==b),(x??0)-ss,p);word=[a[0],...(x===undefined?[]:[x]),...L.reverse().map(z=>z[0]),...Y,...R.map(z=>z[0]),b[0],...D]}
 else {let a,b;for(let n of N)for(let z of P)if(mod(n[0]+z[0]-T,p)!==0&&(x===undefined||mod(n[0]+z[0]-T+x,p)!==0)){a=n;b=z}if(!a)throw Error('outer');let L=N.filter(n=>n!==a),R=P.filter(z=>z!==b),o=[],r=[],t=0;while(L.length){let n=L.pop(),j=R.findIndex(z=>L.length===0||mod(t+n[0]+z[0]+ss-(x??0),p)!==0);if(j<0)throw Error('pair');let z=R.splice(j,1)[0];t+=n[0]+z[0];o.push(n[0]);r.push(z[0])}word=[a[0],...(x===undefined?[]:[x]),...o.reverse(),...Y,...r,b[0],...D]}
 if(swapped)word.reverse();
 return{word,swapped,equal:!a}}
let ct={candidate:0,feasible:0,equal:0,unequal:0,reverse:0,blockedCore:0,success:0,supports:{}},fixture=null;
for(let p of [13,17,19,23,29,31,37,41,53,101])for(let q=0;q<6000;q++){
 let r=1+Math.floor(rand()*3),u=1+Math.floor(rand()*3);if(r+u<3)continue;
 let max=4,neg=Array.from({length:r},()=>1+Math.floor(rand()*max)),pos=Array.from({length:u},()=>1+Math.floor(rand()*max)),sn=neg.reduce((a,b)=>a+b),sp=pos.reduce((a,b)=>a+b);neg=neg.map(x=>x*sp);pos=pos.map(x=>x*sn);
 if(q%4===0&&r===u)neg=neg.map(()=>1),pos=pos.map(()=>1);
 let n=Math.floor(rand()*5),k=1+Math.floor(rand()*3),L=sh(Array.from({length:p-1},(_,i)=>i+1));if(n+k+r+u>p-1)continue;
 let D=L.slice(0,k),X=L.slice(k,k+n),Y=X.slice(1),N=neg.map((w,i)=>[L[k+n+i],w]),P0=pos.map((w,i)=>[L[k+n+r+i],w]),B0=[...N,...P0].map(x=>x[0]);P0.at(-1)[0]=mod(-D.reduce((a,b)=>a+b,0)-X.reduce((a,b)=>a+b,0)-B0.slice(0,-1).reduce((a,b)=>a+b,0),p);
 let B=[...N.map(x=>x[0]),...X,...P0.map(x=>x[0])],A=[...D,...B],V=[...N.map(x=>-x[1]),...X.map(()=>0),...P0.map(x=>x[1])];if(A.includes(0)||new Set(A).size!==A.length||!path(D,p)||!path(Y,p))continue;
 ct.candidate++;if(!feasible(B,V,suffix(D,p),p))continue;ct.feasible++;let z=solve(D,N,P0,X,p);if(!cyc(z.word,p)||z.word.length!==A.length||new Set(z.word).size!==A.length)throw Error('literal failure '+JSON.stringify({D,N,P0,X,p,z}));ct.success++;ct[z.equal?'equal':'unequal']++;ct.reverse+=z.swapped;ct.supports[r+u]=(ct.supports[r+u]||0)+1;if(!path(X,p)){ct.blockedCore++;if(!fixture)fixture={D,N,P0,X,p,z}}
}console.log(JSON.stringify({ct,fixture,seed}))