// Independent V4DKE5 checker: direct multiplicity recurrence, no binary splitting.
const fac=[1n]; for(let j=1;j<=28;j++)fac.push(fac[j-1]*BigInt(j));
function C(n,k){return k<0||k>n||n<0?0n:fac[n]/fac[k]/fac[n-k]}
function ordered(m,s,circle=false){let r=0n;for(let j=0;j<=s;j++)r+=(-2n)**BigInt(j)*C(s,j)*fac[m-j-(circle?1:0)];return r}
function solve(n,p,native,mutation=false){let R=n-2*p;let reserved=native.length>0, cache=new Map();
function terminal(x,y){let L=p-x+R-y,sum=0n;for(let a=L?0:2;a<=x&&2*(L+2*a)<=n;a++){let l=L+2*a,T=p-x,c=x-a, V=ordered(l,a)*ordered(n-l,c);if(T>0)V-=BigInt(2*T)*ordered(l-1,a)*ordered(n-l-1,c);if(T>=2)V+=BigInt(T*(T-1))*ordered(l-2,a)*ordered(n-l-2,c);sum+=BigInt(l*2===n?1:2)*C(x,a)*V;}return sum}
function F(x,y,b){let L=p-x+R-y;if(2*(L+3*b)>n)return 0n;if(!b)return terminal(x,y);let key=[x,y,b].join(",");if(cache.has(key))return cache.get(key);
let X=6*x,Y=(reserved&&!mutation?3:4)*y,prev=Array.from({length:X+1},()=>Array(Y+1).fill(0n));
for(let t=0;t<=x;t++)for(let u=0;u<=y;u++){
if(t+u<3||2*(L+t+u+3*(b-1))>n||t&&u===R||t===1&&u===R-1)continue;
if(!t&&reserved&&(native.length===1||u!==3))continue;
let w=F(x-t,y-u,b-1);if(!w)continue;
let N=Math.min(t?Math.floor(X/t):Infinity,u?Math.floor(Y/u):Infinity);if(t)N=Math.min(N,Number(C(x,t-1)*2n**BigInt(t-1)*C(y,u)/BigInt(t)));if(u)N=Math.min(N,Number(C(x,t)*2n**BigInt(t)*C(y,u-1)/BigInt(u)));
let dt=t,du=u;if(!u){dt*=2;w*=2n;N=Math.floor(N/2)}if(N<=0)continue;
let next=prev.map(r=>r.slice());for(let i=0;i<=X;i++)for(let j=0;j<=Y;j++)for(let k=1;k<=N&&k*dt<=i&&k*du<=j;k++){let v=prev[i-k*dt][j-k*du]+BigInt(k)*w;if(v>next[i][j])next[i][j]=v}prev=next;}
let z=prev[X][Y];for(let u of new Set(native)){let count=Math.min(native.filter(v=>v===u).length,Math.floor(y/u));if(count)z+=BigInt(count)*F(x,y-u,b-1)}cache.set(key,z);return z}
let val=0n;for(let b=0;b<=Math.floor(n/6);b++)val+=F(p,R,b)/fac[b];return [val,2n*ordered(n,p,true)]}
function run(){let rows=[],fail=0,mutIncreased=0;for(let n=20;n<=27;n++)for(let p=0;2*p<=n-3;p++){let R=n-2*p,parts=R===6?[[6],[3,3]]:R<=5?[[R]]:[[]];for(let part of parts){let [a,b]=solve(n,p,part),[m]=solve(n,p,part,true);if(a>=b)fail++;if(m>a)mutIncreased++;rows.push({n,p,part,a:String(a),b:String(b),ppm:Number(a*1000000n/b),mutationPPM:Number(m*1000000n/b)})}}let worst=rows.reduce((a,b)=>a.ppm>b.ppm?a:b);return {rows,fail,mutIncreased,worst}}

console.log(JSON.stringify(run()));
