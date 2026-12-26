// Exact zero-total degree-three cardinality bounds, Node >=18, no dependencies.
// run: node degree3-check.js; all arithmetic except integer indexes and capacities is BigInt.
const fact=[1n]; for(let i=1;i<=256;i++)fact[i]=fact[i-1]*BigInt(i);
const choose=(n,k)=>{if(k<0||k>n||n<0)return 0n; return fact[n]/(fact[k]*fact[n-k])};
const path=(n,p)=>{let s=0n; for(let j=0;j<=p;j++)s+=(-2n)**BigInt(j)*choose(p,j)*fact[n-j];return s};
const cycle=(n,p)=>{let s=0n;for(let j=0;j<=p;j++)s+=(-2n)**BigInt(j)*choose(p,j)*fact[n-1-j];return s};
const P=Array.from({length:41},(_,n)=>Array.from({length:Math.floor(n/2)+1},(_,p)=>path(n,p)));
const allowed=(n,p)=>{let R=n-2*p;return R!==1&&R!==2;};
const ratio=(x,y)=>(x*1000000n/y).toString();
const must=(x,m)=>{if(!x)throw Error(m)};
let checks=0,maxSmall=0n,maxSmallAt=[];
function recursive(n,p,partition=null){
 const R=n-2*p, special=R>=3&&R<=5, reserved=special||partition!==null;
 const native=partition??(special?[R]:[]);
 const memo=new Map();
 function W(pp,rr){let l0=p-pp+R-rr,w=0n;for(let a=l0===0?2:0;2*(l0+2*a)<=n&&a<=pp;a++){let l=l0+2*a;w+=BigInt(2*l===n?1:2)*P[l][a]*P[n-l][pp-a]*choose(pp,a)}return w}
 function F(pp,rr,b){
  const l0=p-pp+R-rr;if(2*(l0+3*b)>n)return 0n;if(!b)return W(pp,rr);
  const key=pp+','+rr+','+b;if(memo.has(key))return memo.get(key);
  const capR=(reserved?2:3)*rr, types=[];
  for(let t=0;t<=pp;t++)for(let u=Math.max(0,3-t);u<=rr;u++){
   if(2*(l0+t+u+3*(b-1))>n)break;
   if((t>0&&R>0&&u===R)||(t===1&&u===R-1))continue;
   if(t===0&&reserved&&(native.length===1||u>R-3||R===6&&u!==3))continue;
   const w=F(pp-t,rr-u,b-1);if(!w)continue;
   let cap=Math.min(t?Math.floor(4*pp/t):Infinity,u?Math.floor(capR/u):Infinity);
   if(t)cap=Math.min(cap,Number(choose(pp,t-1)*2n**BigInt(t-1)*choose(rr,u)/BigInt(t)));
   if(u)cap=Math.min(cap,Number(choose(pp,t)*2n**BigInt(t)*choose(rr,u-1)/BigInt(u)));
   if(!u){cap=Math.floor(cap/2);if(cap)types.push({t:2*t,u,w:2n*w,cap})}
   else if(cap)types.push({t,u,w,cap});
  }
  const dp=Array.from({length:4*pp+1},()=>Array(capR+1).fill(0n));
  for(let {t,u,w,cap} of types)for(let z=1;cap>0;z*=2){let qty=Math.min(z,cap);cap-=qty;const dt=t*qty,du=u*qty,dw=w*BigInt(qty);for(let i=4*pp;i>=dt;i--)for(let j=capR;j>=du;j--)if(dp[i-dt][j-du]+dw>dp[i][j])dp[i][j]=dp[i-dt][j-du]+dw;}
  let v=dp[4*pp][capR];
  for(let u of new Set(native)){let count=Math.min(native.filter(v=>v===u).length,Math.floor(rr/u));if(count)v+=BigInt(count)*F(pp,rr-u,b-1);}
  memo.set(key,v);return v;
 }
 let B=W(p,R);for(let b=1;6*b<=n;b++)B+=F(p,R,b)/fact[b];
 return [B,2n*cycle(n,p),memo.size];
}
for(let n=14;n<=19;n++)for(let p=0;2*p<=n;p++){
 if(!allowed(n,p)||2*p===n)continue; // symmetric case covered analytically.
 const partitions=n===14&&p===4?[[6],[3,3]]:[null];
 for(const part of partitions){let [B,Q,states]=recursive(n,p,part);must(B<Q,'recursive '+n+','+p+','+part);checks++;const r=B*1000000n/Q;if(r>maxSmall){maxSmall=r;maxSmallAt=[n,p,part]}}
}
console.log('recursive',checks,'worst ppm',maxSmall.toString(),JSON.stringify(maxSmallAt));
let mcheck=0,maxMid=0n,atMid=[];
for(let n=20;n<=40;n++)for(let p=0;2*p<=n;p++){
 if(!allowed(n,p))continue;
 let S=0n;
 for(let a=0;a<=p&&4*a<=n;a++)for(let b=0;4*a+6*b<=n;b++){
   if(!a&&!b||a===1&&!b)continue;
   let w=0n;for(let l=2*a+3*b;l<=Math.floor(n/2);l++){if(!b&&l!==2*a)break;const x=BigInt(2*l===n?1:2)*P[l][a]*P[n-l][Math.max(0,p+a-l)];if(x>w)w=x}
   const M=Math.floor((3*n-2*p-4*a)/3);let bound=1n;for(let j=0;j<b;j++)bound*=BigInt(Math.max(0,M-3*j));
   S+=choose(p,a)*(bound/fact[b])*w;
 }
 const Q=2n*cycle(n,p);must(S<Q,'mid '+n+','+p);mcheck++;const r=S*1000000n/Q;if(r>maxMid){maxMid=r;atMid=[n,p]}
}
console.log('canonical mid',mcheck,'worst ppm',maxMid.toString(),JSON.stringify(atMid));
let lcheck=0,maxLarge=0n,atLarge=[];
for(let n=41;n<256;n++){
 const den=BigInt((n-1)*(n-2)*(n-3));
 const inv=Array.from({length:Math.floor(n/2)+1},(_,l)=>BigInt(n)*fact[l]*fact[n-l]);
 for(let p=0;2*p<=n;p++){
  const M=Math.floor((3*n-2*p)/3);
  const q=den-2n*BigInt(p*(n-2)*(n-3))+4n*choose(p,2)*BigInt(n-3)-8n*choose(p,3);
  let B=0n;const P0=Array.from({length:p+1},(_,a)=>choose(p,a)),A0=Array.from({length:Math.floor(n/6)+1},(_,b)=>choose(M,b));
  for(let a=0;a<=p&&4*a<=n;a++)for(let b=0;4*a+6*b<=n;b++)if(a+b>0&&!(a===1&&!b))B+=inv[2*a+3*b]*P0[a]*A0[b];
  must(B*den<q*fact[n],'large finite '+n+','+p); lcheck++;const r=B*den*1000000n/(q*fact[n]);if(r>maxLarge){maxLarge=r;atLarge=[n,p]}
 }
}
console.log('large finite',lcheck,'worst ppm',maxLarge.toString(),JSON.stringify(atLarge));
// Exact uniform-tail checks at n=256, monotonic inequalities justified in manuscript.
// f2 bound uses m<=7n/6; after multiplying by n, bound 49*n^3/(3*(n-1)*(n-2)*(n-3)).
let n=256n;must(49n*n**3n<51n*(n-1n)*(n-2n)*(n-3n),'f2');
must(14n*n*(n+6n)*5n<3n*5n*n*(5n*n-6n),'ratio');
must(37n**12n*2n**12n*3n**11n>40n**12n*4n**14n,'entropy base');
function add(a,b){return [a[0]*b[1]+b[0]*a[1],a[1]*b[1]]}
let tail=add(add([99n,512n],[17n*3n**19n,4n*5n**19n]),[256n**2n*257n*37n**256n,2n*40n**256n]);
must(4n*tail[0]<tail[1],'tail');console.log('uniform tail ppm',ratio(tail[0],tail[1]));
