"use strict";
const mod=(a,p)=>(a%p+p)%p;
const valid=(w,q)=>{if(!w.length||new Set(w).size!==w.length||w.some(x=>x<=0||x>=q))return false;let s=0,S=new Set([0]);for(let i=0;i<w.length-1;i++){s=mod(s+w[i],q);if(S.has(s))return false;S.add(s)}return mod(s+w.at(-1),q)===0};
const prime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
function nextPrime(n){let r=Math.ceil(n);while(!prime(r))r++;return r}
function prevPrime(n){let r=Math.floor(n);while(r>=2&&!prime(r))r--;return r}
function threshold(m,f,p){return Math.ceil(p*(4*m+4*f+6)/(p-1))}
function model(m,f,p,q){let a=m+3,F=2*m+2*f+2,d=Math.floor((p*(q-2*a)+q)/(2*q)),tau1=Math.floor((2*q*d+p)/(2*p)),alpha=tau1+a,beta=q-alpha;if(d<1||d>=p-d||alpha<=F||beta<=F||alpha===beta)throw Error(JSON.stringify({m,f,p,q,d,tau1,alpha,beta,F}));return {d,tau1,alpha,beta,F,a}}
function construct(m,p,q,J,E,j=0){
 if(m<3||p<5||q<=p||q%2!==1||q<threshold(m,J.length,p)||j<0||j>3)throw Error("scope");
 const S=new Set(J),Z=new Set(E);if(S.size!==J.length||Z.size!==E.length||J.some(i=>i<3||i>m-2)||E.some(i=>!S.has(i)))throw Error("flags");
 const {d,tau1,alpha,beta,F,a}=model(m,J.length,p,q),A=Array(m).fill(4);
 for(let i=m-2;i>=0;i--)A[i]=A[i+1]+2+2*S.has(i+1);
 if(A[0]!==F)throw Error("F");
 let X=[],Y=[];for(let i=0;i<m;i++){X.push(i,i+A[i]);Y.push(i,i+A[i]+2*Z.has(i))}
 if(new Set(X).size!==2*m||new Set(Y).size!==2*m||X.some(x=>x>F)||Y.some(x=>x>F)||X.at(-1)!==a||Y.at(-1)!==a)throw Error("scaffold");
 if(j===1||j===2)X=X.filter((_,i)=>i!==1);if(j===2)Y=Y.filter((_,i)=>i!==1);if(j===3)X=X.filter((_,i)=>i!==2&&i!==3&&i!==4);
 const Va=Y.slice().reverse().map(v=>mod(v-a,q)),Vb=X.map(v=>mod(tau1+v,q)),V=[...Va,...Vb];
 if(new Set(V).size!==V.length)throw Error("vertex collision");
 const W=V.map((v,i)=>mod(V[(i+1)%V.length]-v,q));
 if(!valid(W,q)||W.length!==4*m-j||!W.includes(alpha)||!W.includes(beta))throw Error("literal");
 const Aset=new Set(W),signed=W.map(x=>x>q/2?x-q:x),recovered=signed.filter(x=>x>0&&x<=F&&x%2===0);
 if(j===1||j===2)recovered.push(F);if(j===3)recovered.push(F-2,F-4);recovered.sort((a,b)=>b-a);if(recovered.length!==m||recovered.some((x,i)=>x!==A[i]))throw Error("recover A");
 let R=[];for(let i=1;i<m;i++)if(recovered[i-1]-recovered[i]===4)R.push(i);if(R.join()!==J.slice().sort((a,b)=>a-b).join())throw Error("recover J");
 const RE=R.filter(i=>Aset.has(q-A[i]-2));if(RE.join()!==E.slice().sort((a,b)=>a-b).join())throw Error("recover eps");
 let asym=signed.some(x=>!Aset.has(mod(-x,q)));if(E.length&&!asym)throw Error("asym");
 return {W,V,d,tau1,alpha,beta,asym}
}
function binom(n,k){let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return Math.round(x)}
let stats={controls:0,labels:0,asym:0,familyCounts:0,census:[],primeClose:0,large:[]};
for(let p of [5,7,11,101])for(let m=3;m<=12;m++){
 let P=Array.from({length:Math.max(0,m-4)},(_,i)=>i+3),By=Array.from({length:P.length+1},()=>[]);
 for(let mask=0;mask<1<<P.length;mask++){let J=P.filter((x,i)=>mask>>i&1);By[J.length].push(J)}
 for(let f=0;f<=P.length;f++){
  let b=threshold(m,f,p);if(b<=p)b=p+1;if(!(b%2))b++;
  for(let q of [b,b+2,b+4])for(let j=0;j<=3;j++){
   let seen=new Set();for(let J of By[f])for(let mask=0;mask<1<<f;mask++){let E=J.filter((_,i)=>mask>>i&1),x=construct(m,p,q,J,E,j),key=x.W.slice().sort((a,b)=>a-b).join(",");if(seen.has(key))throw Error("duplicate");seen.add(key);stats.controls++;stats.labels+=x.W.length;stats.asym+=+x.asym}
   if(seen.size!==binom(P.length,f)*(1<<f))throw Error("count");stats.familyCounts++;
  }
 }
 if(m===12)stats.census.push({p,m})
}
let seed=20331677;const rng=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>8)%n;
function sample(P,k){let a=P.slice();for(let i=0;i<k;i++){let j=i+rng(a.length-i);[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,k).sort((a,b)=>a-b)}
for(let q=59;q<400;q++)if(prime(q)){let p=prevPrime(q-1);if(2*p<=q)throw Error("Bertrand");for(let m=3;4*m+9<=q;m++){let f=Math.min(Math.max(0,m-4),Math.floor((q-4*m-9)/4));let J=sample(Array.from({length:Math.max(0,m-4)},(_,i)=>i+3),f),E=J.filter(()=>rng(2));for(let j=0;j<=3;j++){construct(m,p,q,J,E,j);stats.primeClose++}}}
function logBinom(n,k){let a=0;for(let i=1;i<=k;i++)a+=Math.log10(n-i+1)-Math.log10(i);return a}
for(let q0 of [1009,10007,100003,1000003]){
 let q=nextPrime(q0),p=prevPrime(q-1);
 for(let K of [10,100,1000,"sqrt","const"]){
  let m=Math.floor(q/4),f;
  while(true){f=K==="sqrt"?Math.floor(Math.sqrt(q)/4):K==="const"?1:Math.floor((m-4)/K);if(f<=m-4&&q>=threshold(m,f,p))break;m--}
  let J=sample(Array.from({length:m-4},(_,i)=>i+3),f),E=J.filter(()=>rng(2));if(f&&!E.length)E=[J[0]];
  let x=construct(m,p,q,J,E,0),z=construct(m,p,q,J,E,3);
  stats.large.push({q,p,K,m,f,n:x.W.length,nMinus3:z.W.length,deficit:q-1-x.W.length,d:x.d,alpha:x.alpha,beta:x.beta,asym:x.asym,log10Family:logBinom(m-4,f)+f*Math.log10(2)})
 }
}
console.log(JSON.stringify(stats));
