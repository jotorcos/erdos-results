'use strict';
const mod=(a,q)=>(a%q+q)%q;
function word(a,x){let w=a.map((_,i)=>i);for(let i=0;i+1<a.length;i+=2)if(x&(1<<(i>>1)))[w[i],w[i+1]]=[w[i+1],w[i]];return w}
function rounding(a,w,p,q){let b=Array(a.length),s=0;for(let i of w){let t=s+a[i];b[i]=(p*t-mod(p*t,q)-p*s+mod(p*s,q))/q;s=t;}return b;}
function checker(a,p,q,out){let n=a.length,k=n>>1,full=2**k-1,base=word(a,0),alt=word(a,full),b0=rounding(a,base,p,q),b1=rounding(a,alt,p,q);
 // Derive sign types from actual per-label differences, not floor formula.
 let U=0,V=0;for(let i=0;i+1<n;i+=2){
  let d=b0[i]-b1[i];if(d!==b1[i+1]-b0[i+1]||Math.abs(d)>1)throw Error('type');
  if(d===1)U|=1<<(i>>1);if(d===-1)V|=1<<(i>>1);
 }
 let model=[b0,b1,rounding(a,word(a,U),p,q),rounding(a,word(a,V),p,q)];
 for(let m=0;m<=full;m++){let w=word(a,m),s=0,T=w.map(i=>{let v=mod(s,q);s+=a[i];return v;});
 let P=model.map(b=>{let s=0,z=0;return w.map(i=>{let rc=[mod(z,p),p*s-q*z];s+=a[i];z+=b[i];return rc;})});
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 let ok=P.some(W=>Math.abs(W[i][1]-W[j][1])<q&&W[i].some((v,k)=>v!==W[j][k]));
 if(ok!==(T[i]!==T[j]))throw Error('pair');
 out.pairs++;
 }
 out.words++;
 }
 out.inputs++;
}
let out={inputs:0,pairs:0,words:0};
for(let q of [5,7,11,13,17])for(let set=1;set<2**(q-1);set++){
 let a=[];for(let i=1;i<q;i++)if(set&(1<<(i-1)))a.push(i);if(a.length<3||a.length>9||a.reduce((s,x)=>s+x,0)%q)continue;
 a.sort((x,y)=>mod(7*x,q)-mod(7*y,q)||x-y);
 for(let p of [2,3])checker(a,p,q,out);
}
console.log(JSON.stringify(out));
