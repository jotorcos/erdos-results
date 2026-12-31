'use strict';
function rem(x,m){return ((x%m)+m)%m}
function families(n,fixed){
 let m=n>>1,P=new Set([0]),E=[],O=[];
 for(let i=0;i<2*m;i++)(i%2?O:E).push(i);
 let enc=S=>S.reduce((a,i)=>a|(1<<i),0),add=S=>P.add(enc(S)),D=Math.ceil(Math.log2(m));
 for(let L of fixed?[E]:[E,O]){
  add(L);for(let b=0;b<D;b++)for(let v=0;v<2;v++)add(L.filter((_,k)=>Math.floor(k/2**b)%2===v))
 }
 if(!fixed){
  let join=S=>{let T=S.slice();for(let j of O)if(!S.includes(rem(j-1,n))&&!S.includes(rem(j+1,n)))T.push(j);add(T)};
  for(let b=0;b<D;b++)for(let v=0;v<2;v++)join(E.filter((_,k)=>Math.floor((k^(k>>1))/2**b)%2===v));
  if(n%2===0)join(E.slice(1,-1));else{
   add([n-1]);for(let L of [E,O])add([n-1,...L.filter(i=>i!==0&&i!==n-2)]);
  }
 }
 return [...P]
}
function validmask(n,m,fixed){for(let i=0;i<n;i++)if(m&(1<<i)){
 if(m&(1<<((i+1)%n)))return false;if(fixed&&(i%2||n%2&&i===n-1))return false;
 }return true}
function actualWord(n,m){return Array.from({length:n},(_,i)=>m&(1<<i)?rem(i-1,n):m&(1<<rem(i+1,n))?rem(i+1,n):i)}
function model(a,w,p,q){let b=Array(a.length),tot=0;for(let i of w){b[i]=Math.floor((tot+a[i])*p/q)-Math.floor(tot*p/q);tot+=a[i]}return b;}
function oracle(a,p,q,fixed,out){
 let n=a.length,F=families(n,fixed);if(F.some(m=>!validmask(n,m,fixed)))throw Error('pattern');let B=F.map(m=>model(a,actualWord(n,m),p,q));
 for(let m=0;m<2**n;m++)if(validmask(n,m,fixed)){
  let w=actualWord(n,m),s=0,A=w.map(i=>{let x=s;s=rem(s+a[i],q);return x});
  let C=B.map(b=>{let aSum=0,bSum=0;return w.map(i=>{let x=[rem(bSum,p),p*aSum-q*bSum];aSum+=a[i];bSum+=b[i];return x})});
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   let c=C.some(W=>Math.abs(W[i][1]-W[j][1])<q&&W[i].some((x,h)=>x!==W[j][h]));
   if(c!==(A[i]!==A[j]))throw Error('literal');
   out.pairs++;
  }
  out.words++;
 }
 out.inputs++;out.models+=B.length;
}
let out={inputs:0,models:0,words:0,pairs:0};
for(let q of [5,7,11,13])for(let set=1;set<2**(q-1);set++){
 let a=[];for(let i=1;i<q;i++)if(set&(1<<(i-1)))a.push(i);if(a.length<3||a.length>9||a.reduce((s,x)=>s+x,0)%q)continue;
 // a deterministic reordering, not same seeded primary.
 a.sort((x,y)=>rem(5*x,q)-rem(5*y,q)||x-y);
 for(let fixed of [true,false])oracle(a,3,q,fixed,out)
}
console.log(JSON.stringify(out));
