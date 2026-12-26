// Exact zero-total degree-three cardinality bounds, Node >=18, no dependencies.
// run: node degree3-check.js; all arithmetic except integer indexes and capacities is BigInt.
const fact=[1n]; for(let i=1;i<=256;i++)fact[i]=fact[i-1]*BigInt(i);
const choose=(n,k)=>{if(k<0||k>n||n<0)return 0n; return fact[n]/(fact[k]*fact[n-k])};
const path=(n,p)=>{let s=0n; for(let j=0;j<=p;j++)s+=(-2n)**BigInt(j)*choose(p,j)*fact[n-j];return s};
const cycle=(n,p)=>{let s=0n;for(let j=0;j<=p;j++)s+=(-2n)**BigInt(j)*choose(p,j)*fact[n-1-j];return s};
const P=Array.from({length:57},(_,n)=>Array.from({length:Math.floor(n/2)+1},(_,p)=>path(n,p)));
const allowed=(n,p)=>{let R=n-2*p;return R!==1&&R!==2;};
const ratio=(x,y)=>(x*1000000n/y).toString();
const must=(x,m)=>{if(!x)throw Error(m)};
let checks=0,maxSmall=0n,maxSmallAt=[];
function recursive(n,p,partition=null){
 const R=n-2*p, special=R>=3&&R<=5, reserved=special||partition!==null;
 const native=partition??(special?[R]:[]);
 const memo=new Map();
 function W(pp,rr){let l0=p-pp+R-rr,w=0n;for(let a=l0===0?2:0;2*(l0+2*a)<=n&&a<=pp;a++){let l=l0+2*a;let T=p-pp,c=pp-a,v=P[l][a]*P[n-l][c];if(T)v-=2n*BigInt(T)*P[l-1][a]*P[n-l-1][c];if(T>=2)v+=BigInt(T*(T-1))*P[l-2][a]*P[n-l-2][c];w+=BigInt(2*l===n?1:2)*v*choose(pp,a)}return w}
 function F(pp,rr,b){
  const l0=p-pp+R-rr;if(2*(l0+3*b)>n)return 0n;if(!b)return W(pp,rr);
  const key=pp+','+rr+','+b;if(memo.has(key))return memo.get(key);
  const capR=(reserved?3:4)*rr, types=[];
  for(let t=0;t<=pp;t++)for(let u=Math.max(0,3-t);u<=rr;u++){
   if(2*(l0+t+u+3*(b-1))>n)break;
   if((t>0&&R>0&&u===R)||(t===1&&u===R-1))continue;
   if(t===0&&reserved&&(native.length===1||u>R-3||R===6&&u!==3))continue;
   const w=F(pp-t,rr-u,b-1);if(!w)continue;
   let cap=Math.min(t?Math.floor(6*pp/t):Infinity,u?Math.floor(capR/u):Infinity);
   if(t)cap=Math.min(cap,Number(choose(pp,t-1)*2n**BigInt(t-1)*choose(rr,u)/BigInt(t)));
   if(u)cap=Math.min(cap,Number(choose(pp,t)*2n**BigInt(t)*choose(rr,u-1)/BigInt(u)));
   if(!u){cap=Math.floor(cap/2);if(cap)types.push({t:2*t,u,w:2n*w,cap})}
   else if(cap)types.push({t,u,w,cap});
  }
  const dp=Array.from({length:6*pp+1},()=>Array(capR+1).fill(0n));
  for(let {t,u,w,cap} of types)for(let z=1;cap>0;z*=2){let qty=Math.min(z,cap);cap-=qty;const dt=t*qty,du=u*qty,dw=w*BigInt(qty);for(let i=6*pp;i>=dt;i--)for(let j=capR;j>=du;j--)if(dp[i-dt][j-du]+dw>dp[i][j])dp[i][j]=dp[i-dt][j-du]+dw;}
  let v=dp[6*pp][capR];
  for(let u of new Set(native)){let count=Math.min(native.filter(v=>v===u).length,Math.floor(rr/u));if(count)v+=BigInt(count)*F(pp,rr-u,b-1);}
  memo.set(key,v);return v;
 }
 let B=W(p,R);for(let b=1;6*b<=n;b++)B+=F(p,R,b)/fact[b];
 return [B,2n*cycle(n,p),memo.size];
}
let checks98=0,max98=0n,at98=[];for(let n=20;n<=27;n++){for(let p=0;2*p<=n;p++){if(!allowed(n,p)||2*p===n)continue;const partitions=n-2*p===6?[[6],[3,3]]:[null];for(const part of partitions){let [B,Q,states]=recursive(n,p,part);if(B>=Q)throw Error('fail '+n+','+p);let z=B*1000000n/Q;if(z>max98){max98=z;at98=[n,p,part]}checks98++}}}console.log(JSON.stringify({checks:checks98,worstPPM:Number(max98),at:at98}));
let mid=0,worst=0n,at=[];for(let n=28;n<=56;n++)for(let p=0;2*p<=n;p++){if(!allowed(n,p)||2*p===n)continue;let S=0n;for(let a=0;a<=p&&4*a<=n;a++)for(let b=0;4*a+6*b<=n;b++){if(!a&&!b||a===1&&!b)continue;let w=0n;for(let l=2*a+3*b;l<=Math.floor(n/2);l++){if(!b&&l!==2*a)break;const x=BigInt(2*l===n?1:2)*P[l][a]*P[n-l][Math.max(0,p+a-l)];if(x>w)w=x}const M=Math.floor((4*n-2*p-6*a)/3);let bound=1n;for(let j=0;j<b;j++)bound*=BigInt(Math.max(0,M-4*j));S+=choose(p,a)*(bound/fact[b])*w;}let Q=2n*cycle(n,p);if(S>=Q)throw Error('mid '+n+','+p);mid++;let z=S*1000000n/Q;if(z>worst){worst=z;at=[n,p]}}console.log(JSON.stringify({mid,worstPPM:Number(worst),at}));
