console.log(JSON.stringify((()=>{
function C(n,k){if(k<0||k>n)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n+1-i)/BigInt(i);return z}
function block(s,m){if(!m)return 1n;let z=0n;for(let a=1;a<s;a++)for(let b=1;a+b<=s;b++)z+=C(s,a)*C(s-a,b)*C(m-1,a-1)*C(m-1,b-1);return z}
function rest(u,m){let z=0n;for(let a=0;a<=u;a++)for(let b=0;b+a<=u;b++)z+=C(u,a)*C(u-a,b)*C(m,a)*C(m,b);return z}
function count(S,u,M){let a=Array(M+1).fill(0n);a[0]=1n;for(let s of S){let b=Array(M+1).fill(0n);for(let i=0;i<=M;i++)for(let j=0;i+j<=M;j++)b[i+j]+=a[i]*block(s,j);a=b}return a.reduce((z,x,m)=>z+x*rest(u,M-m),0n)}
function check(S,u){let r=u+S.reduce((a,b)=>a+b-1,0),den=C(2*u,u)*S.reduce((a,b)=>a*C(2*b-2,b-1),1n), vals=Array.from({length:r+3},(_,M)=>count(S,u,M));for(let j=0;j<r;j++)vals=vals.slice(1).map((x,i)=>x-vals[i]);if(vals.some(x=>x!==den))throw Error('volume');return {S,u,r,scaledVolume:String(den)}}
let rows=[];for(let u=1;u<=8;u++)rows.push(check([],u));function parts(left,lo,S=[]){if(!left){let s=S.reduce((a,b)=>a+b-1,0);for(let u=0;u<=8-s;u++)rows.push(check(S,u));return}for(let d=lo;d<=left;d++)parts(left-d,d,S.concat(d+1))}for(let d=1;d<=8;d++)parts(d,1);
return {count:rows.length,rows}
})(),null,2));
