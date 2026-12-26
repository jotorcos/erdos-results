// Independently implemented finite bound, from second mathematical worker.
function C(n,k){if(k<0||k>n||n<0)return 0n;let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n+1-i)/BigInt(i);return r}
let F=[1n];for(let i=1;i<=60;i++)F[i]=F[i-1]*BigInt(i);
function path(n,p){let s=0n;for(let j=0;j<=p;j++)s+=(-2n)**BigInt(j)*C(p,j)*F[n-j];return s}
function cycle(n,p){let s=0n;for(let j=0;j<=p;j++)s+=(-2n)**BigInt(j)*C(p,j)*F[n-1-j];return s}
function run(n,p,c=-1){let R=n-2*p,cache=new Map;
 function fun(b,pp,rr){let key=[b,pp,rr].join();if(cache.has(key))return cache.get(key);let l0=p-pp+R-rr,ret=0n;if(l0+3*b>n/2)return 0n;
 if(b===0){for(let a=l0===0?2:0;2*(l0+2*a)<=n&&a<=pp;a++){let l=l0+2*a;ret+=BigInt(2*l===n?1:2)*C(pp,a)*path(l,a)*path(n-l,pp-a)}return ret}
 let regular=(R<=5||c===0)?2:c>0?3-c:3;
 let dp=Array.from({length:4*pp+1},()=>Array(regular*rr+1).fill(0n));
 for(let t=0;t<=pp;t++)for(let u=0;u<=rr;u++){
  if(t+u<3||l0+t+u+3*(b-1)>n/2||t>0&&u===R||t===1&&u===R-1)continue;
  let w=fun(b-1,pp-t,rr-u);if(w===0n)continue;
  if(t===0&&(R<=5||c===0)){if(u===R&&rr===R)ret+=w;continue}
  if(t===0&&c>0){if(u===3){let cnt=rr===R?2*c:Math.min(c,Number(C(rr,2)/3n));ret+=BigInt(cnt)*w}continue}
  let k=Math.min(t?Number(C(pp,t-1)*2n**BigInt(t-1)*C(rr,u)/BigInt(t)):Infinity,u?Number(C(pp,t)*2n**BigInt(t)*C(rr,u-1)/BigInt(u)):Infinity);
  let T=t,U=u;if(u===0){k=Math.floor(k/2);T=2*t;w*=2n}
  // Direct repeated 0/1 items, unlike the binary-split main implementation.
  k=Math.min(k,T?Math.floor(4*pp/T):Infinity,U?Math.floor(regular*rr/U):Infinity);
  for(let z=0;z<k;z++)for(let i=4*pp;i>=T;i--)for(let j=regular*rr;j>=U;j--)if(dp[i-T][j-U]+w>dp[i][j])dp[i][j]=dp[i-T][j-U]+w;
 }
 ret+=dp[4*pp][regular*rr];cache.set(key,ret);return ret}
 let s=0n;for(let b=0;6*b<=n;b++)s+=fun(b,p,R)/F[b];let denom=2n*cycle(n,p);if(s>=denom)throw Error('OPEN '+[n,p,c]);return s*1000000n/denom;
}
let count=0,max=0n,at=[];
for(let n=14;n<=19;n++)for(let p=0;2*p<=n-3;p++){let R=n-2*p;for(let c of R===6?[0,1,2,3]:[-1]){let r=run(n,p,c);count++;if(r>max){max=r;at=[n,p,c]}}}
console.log('independent small',count,'max ppm',max.toString(),JSON.stringify(at));
// Distinct bound for medium sizes, select nonpair atoms first then pairs, optimizing exact pair-class occupancy.
count=0;max=0n;at=[];
for(let n=20;n<=40;n++)for(let p=0;2*p<=n-3;p++){
 let R=n-2*p,M=Math.floor((3*n-2*p)/3),s=0n;
 for(let a=0;a<=p&&4*a<=n;a++)for(let b=0;4*a+6*b<=n;b++){
  if(a+b===0||a===1&&b===0||b===1)continue;
  let w=0n;
  for(let l=2*a+3*b;2*l<=n;l++){if(!b&&l!==2*a)break;
   for(let t=0;t<=Math.min(l-2*a,p-a);t++){let u=l-2*a-t;if(u>R)continue;
    let v=BigInt(2*l===n?1:2)*path(l,a)*path(n-l,p-a-t)*C(p-t,a);if(v>w)w=v;
   }
  }
  let m=1n;for(let z=0;z<b;z++)m*=BigInt(Math.max(0,M-3*z));s+=m/F[b]*w;
 }
 let cap=R<=5?2*R:3*R,types=[];
 for(let L=3;2*L<=n;L++)for(let t=0;t<=Math.min(L,p);t++){
  let u=L-t;if(u>R)continue;
  let w=0n;for(let a=0;4*a+2*L<=n&&a<=p-t;a++){let l=2*a+L;w+=BigInt(2*l===n?1:2)*path(l,a)*path(n-l,p-a-t)*C(p-t,a)}
  if(R<=5&&t===0){if(L===R)s+=w;continue}
  types.push({t,u,w});
 }
 let dp=Array.from({length:4*p+1},()=>Array(cap+1).fill(0n));
 for(let i=0;i<=4*p;i++)for(let j=0;j<=cap;j++)for(let {t,u,w} of types)if(t<=i&&u<=j&&dp[i-t][j-u]+w>dp[i][j])dp[i][j]=dp[i-t][j-u]+w;
 s+=dp[4*p][cap];const q=2n*cycle(n,p);if(s>=q)throw Error('OPEN medium '+[n,p]);count++;let r=s*1000000n/q;if(r>max){max=r;at=[n,p]}
}
console.log('independent medium',count,'max ppm',max.toString(),JSON.stringify(at));
