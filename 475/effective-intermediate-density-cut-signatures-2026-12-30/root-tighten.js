
const B=BigInt;function fact(n){let r=1n;for(let i=2;i<=n;i++)r*=B(i);return r}
function pow(a,n){let r=1n;while(n){if(n%2)r*=a;n=Math.floor(n/2);if(n)a*=a;}return r}
function gcd(a,b){while(b){let r=a%b;a=b;b=r;}return a}
function params(D){let R=4*D-2,choose=fact(2*R)/pow(fact(R),2),M=pow(B(R+1),R),K=B(12*R+2)+2n*(pow(3n,2*R+1)-1n)+2n*B((4*R+1)*(4*R+2)),L=B(D+1)*(pow(B(4*R),D)+pow(B(R),2*D)*M*(1n+pow(choose,D))),C=2n**30n*B((D+1)**3);return {D,R,K,L,C}}
function log2(x){let s=x.toString(2);let z=s.slice(0,53);return s.length-z.length+Math.log2(parseInt(z,2))}
function logsum(x,y){return Math.max(x,y)+Math.log2(1+2**(-Math.abs(x-y)))}
function approximate(P,a,b,t){let beta=a/b,lv=logsum(-t*beta,2+log2(P.C)+Math.log2(t)/2-t/2);return logsum(log2(P.K)+lv,log2(P.L)+t+P.D*lv)}
function exact(P,a,b,t){let num=pow(2n,t/2-a*t/b)+4n*P.C*B(Math.ceil(Math.sqrt(t))),den=pow(2n,t*P.D/2);let A=P.K*num*pow(2n,t*(P.D-1)/2),BT=P.L*pow(2n,t)*pow(num,P.D);return {strict:A+BT<den,up:Number((1_000_000n*(A+BT)+den-1n)/den)}}
function solve(alphaNum,alphaDen){let a=alphaNum,b=alphaDen-alphaNum;if(2*a>=b){a=1;b=2}let g=gcd(a,b);a/=g;b/=g;let stride=2*b/gcd(2,b),best=null;for(let D=Math.floor(b/a)+1;D<=Math.ceil(3*b/a)+3;D++){let P=params(D),hi=1;while(approximate(P,a,b,hi*stride)>=-.01)hi*=2;let lo=0;while(hi-lo>1){let m=(hi+lo)>>1;if(approximate(P,a,b,m*stride)<-.01)hi=m;else lo=m}let t=hi*stride,e=exact(P,a,b,t);while(!e.strict){t+=stride;e=exact(P,a,b,t);}while(t>stride&&exact(P,a,b,t-stride).strict){t-=stride;e=exact(P,a,b,t);}if(!best||t<best.t)best={alpha:alphaNum+'/'+alphaDen,beta:a+'/'+b,D,R:P.R,t,upperMillion:e.up,strict:e.strict};}return best}

console.log(JSON.stringify([[2,5],[1,3],[1,4],[1,5],[1,10],[1,20]].map(([a,b])=>solve(a,b)),null,2));
