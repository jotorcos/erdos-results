// independent literal finite diagnostics; no asymptotic inference
let seed=1491607;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function perm(a){for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
let attempts=0,candidateEdges=0,strict=0,valid=0,failed=0,unmatchedEnd=0,classes=[0,0,0,0],overlap=0,fourier=0;
function check(b,m){if(!b)throw Error(m)}
for(let p of [13,17,29,53,97,151])for(let t=0;t<500;t++){
let V=Array.from({length:p},(_,i)=>i),k=2+rnd(Math.floor(p*.75)-1),A=perm(V.slice()).slice(0,k),B=perm(V.slice()).slice(0,k),R=new Set(V.filter(()=>rnd(5)<3)),M=new Map,C=new Set();let mod=x=>(x+p)%p;
overlap+=A.filter(x=>B.includes(x)).length;
for(let a of A){let b=B.find(b=>![...M.values()].includes(b)&&!R.has(mod(b-a))&&!C.has(mod(b-a)));if(b!==undefined){M.set(a,b);C.add(mod(b-a))}}
const F=new Set([...R].filter(()=>rnd(11)==0));let maxAug=k;
while(M.size<k&&maxAug--){
attempts++;let a=A.find(x=>!M.has(x)),b=B.find(y=>![...M.values()].includes(y)),E=[...M],L=E.filter(([x,y])=>R.has(mod(y-a))&&!F.has(mod(y-a))),Q=E.filter(([x,y])=>R.has(mod(b-x))&&!F.has(mod(b-x))),s=Math.min(L.length,Q.length);L=perm(L).slice(0,s);Q=perm(Q).slice(0,s);
let edges=0,good=0,chosen=null,ct=[0,0,0,0];for(let [x1,y1] of L)for(let [x2,y2] of Q){let c1=mod(y1-a),c2=mod(y2-x1),c3=mod(b-x2);if(!R.has(c2)||F.has(c2))continue;edges++;let bad=[x1==x2,c1==c2,c3==c2,c1==c3];bad.forEach((v,i)=>{if(v)ct[i]++});let expected=!(bad.some(Boolean));let nM=new Map(M);nM.delete(x1);nM.delete(x2);nM.set(a,y1);nM.set(x1,y2);nM.set(x2,b);let literal=nM.size==M.size+1&&new Set(nM.values()).size==nM.size&&new Set([...nM].map(([x,y])=>mod(y-x))).size==nM.size;check(literal==expected,'literal discrepancy');if(expected){good++;chosen=[nM,[c1,c2,c3]]}}
for(let i=0;i<4;i++){check(ct[i]<=s,'bad class');classes[i]+=ct[i]}candidateEdges+=edges;if(edges>4*s){strict++;check(good>0,'4s implication')}
if(!chosen){failed++;break}M=chosen[0];for(let c of chosen[1])F.add(c);valid++;
}
unmatchedEnd+=k-M.size; 
// DFT exact over reals within safe numerical tolerance: operator upper bound vs literal edge deviation.
let rho=R.size/p,norm=0;for(let j of V){let re=0,im=0;for(let y of V){let v=(R.has(y)?1:0)-rho,theta=2*Math.PI*j*y/p;re+=v*Math.cos(theta);im+=v*Math.sin(theta)}norm=Math.max(norm,Math.hypot(re,im))}
let X=perm(V.slice()).slice(0,rnd(p)+1),Y=perm(V.slice()).slice(0,rnd(p)+1),ec=0;for(let x of X)for(let y of Y)if(R.has(mod(y-x)))ec++;check(Math.abs(ec-rho*X.length*Y.length)<=norm*Math.sqrt(X.length*Y.length)+1e-7,'Fourier inequality');fourier++;
}
console.log(JSON.stringify({attempts,candidateEdges,strict,valid,failed,unmatchedEnd,classes,overlap,fourier}));