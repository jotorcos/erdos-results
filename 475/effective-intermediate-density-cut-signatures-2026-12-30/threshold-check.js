const r=(function(){function binom(n,k){let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-k+i)/BigInt(i);return x}
function params(D){let R=4*D-2, local=BigInt(R+1)**BigInt(R), Mplus=local*binom(2*R,R)**BigInt(D), Mminus=local; let K=2n*BigInt(6*R+1)+2n*(3n**BigInt(2*R+1)-1n)+2n*BigInt((4*R+1)*(4*R+2));let L=BigInt(D+1)*(BigInt(4*R)**BigInt(D)+BigInt(R)**BigInt(2*D)*(Mplus+Mminus));let C=64n*(2n**24n)*BigInt(D+1)**3n;return {R,K,L,C,Mplus,Mminus}}
function lg(x){let z=x.toString(2);return z.length-1+Math.log2(parseInt(z.slice(0,53),2)/2**(Math.min(53,z.length)-1))}
function logsum(x,y){let a=Math.max(x,y),b=Math.min(x,y);return a+Math.log2(1+2**(b-a))}
function approximate(L,a,b,D,P){let x=logsum(-L*a/b,2+lg(P.C)+Math.log2(Math.sqrt(L))-L/2);return logsum(lg(P.K)+x,lg(P.L)+L+D*x)}
function exact(L,a,b,D,P){if(L%2|| (a*L)%b)throw Error('integrality'); let n=1n<<BigInt(L),d=1n<<BigInt(L/2),u=(1n<<BigInt(L/2-a*L/b))+4n*P.C*BigInt(Math.ceil(Math.sqrt(L)));return P.K*u*d**BigInt(D-1)+P.L*n*u**BigInt(D)<d**BigInt(D)}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function optimize(a,b){let stride=2*b/gcd(2,b),best=null,iterations=0;for(let D=Math.floor(b/a)+1;D<=Math.ceil(3*b/a)+3;D++){let P=params(D),k=1;while(approximate(k*stride,a,b,D,P)>=-0.01)k*=2;let lo=0,hi=k;while(hi-lo>1){let m=(lo+hi)>>1;if(approximate(m*stride,a,b,D,P)<-0.01)hi=m;else lo=m}let L=hi*stride;while(!exact(L,a,b,D,P)){L+=stride;iterations++}while(L>stride&&exact(L-stride,a,b,D,P)){L-=stride;iterations++} if(!best||L<best.L)best={D,L,R:P.R,log2K:lg(P.K),log2L:lg(P.L),log2Mplus:lg(P.Mplus),valueLog2:approximate(L,a,b,D,P),exact:true};}
let d0=Math.ceil(3*b/a),old=Math.max((Math.log2(1e4)+40*d0)*b/a,Math.log2(d0+1)+d0+14*d0*d0*Math.log2(d0));return {alpha:a+'/'+b,...best,oldNecessaryLog2:old,improveBitFactor:old/best.L,iterations}}
return [ [2,5],[1,3],[1,4],[1,5],[1,10],[1,20] ].map(([a,b])=>optimize(a,b));})(); console.log(JSON.stringify(r,null,2));
