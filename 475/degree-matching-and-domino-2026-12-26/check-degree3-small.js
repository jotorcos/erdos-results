const F=[1n];function fac(n){while(F.length<=n)F.push(F.at(-1)*BigInt(F.length));return F[n]}
function C(n,k){if(k<0||k>n)return 0n;return fac(n)/(fac(k)*fac(n-k))}
function calc(r,n,J){let D=BigInt(n-3*J),N=BigInt(n),Q=fac(r)*D**BigInt(J+1),S=0n; for(let a=0;a<=r;a++)for(let b=0;b<=r-a;b++){let l=2*a+3*b;if(l===0||l>J+1)continue;S+=N*C(r,a)*N**BigInt(b)*(fac(r)/fac(b))*fac(l)*D**BigInt(J+1-l)}
let U=N,V=N-BigInt(J);for(let i=0;i<J;i++){U*=BigInt(n-J-i);V*=BigInt(n-2*J-i-1)}U*=BigInt((n+1)*r)*C(n+Math.floor(r/3),r);V*=C(n+1,J+2);return [S*V+U*Q,Q*V]}
const rows=[[8,88,12],[9,97,13],[10,105,15],[11,113,16],[12,122,17],[13,129,19],[14,137,20],[15,146,21],[16,153,23],[17,161,24],[18,169,25],[19,177,26],[20,185,28],[21,193,29],[22,200,30],[23,208,32],[24,216,33],[25,225,34],[26,234,35]];for(let r=27;r<100;r++)rows.push([r,9*r,Math.floor(4*r/3)]);
let max=0n,at=null;for(let [r,n,J] of rows){let[a,b]=calc(r,n,J);if(a>=b)throw Error('fail '+r);let ppm=a*1000000n/b;if(ppm>max){max=ppm;at=[r,n,J]}}
console.log(JSON.stringify({rows:rows.length,maxppm:String(max),at,pass:true}));
