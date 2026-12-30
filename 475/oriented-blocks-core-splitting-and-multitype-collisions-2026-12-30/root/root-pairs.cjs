console.log(JSON.stringify((()=>{const mod=(a,p)=>(a%p+p)%p;
function fac(n){let a=1n;for(let i=2;i<=n;i++)a*=BigInt(i);return a}
function dp(A,p,K){let g=Array.from({length:K+1},()=>new Float64Array(p));g[0][0]=1;let i=0;for(let a of A){i++;for(let k=Math.min(i,K);k>=1;k--)for(let s=0;s<p;s++)g[k][(s+a)%p]+=g[k-1][s]}return g}
function remove(g,a,p){let K=g.length-1,h=Array.from({length:K+1},()=>new Float64Array(p));h[0].set(g[0]);for(let k=1;k<=K;k++)for(let s=0;s<p;s++)h[k][s]=g[k][s]-h[k-1][mod(s-a,p)];return h}
function C(n,k){if(k<0||k>n)return 0n;return fac(n)/fac(k)/fac(n-k)}
function plain(g,n){let K=g.length-1,D=2n*fac(n-1),U=0n;for(let k=2;k<=K;k++){let z=BigInt(g[k][0]);U+=(n===2*k?1n:2n)*z*BigInt(n)*fac(n-1)/C(n,k)}return [U,D]}
function pair(g,n,p,a,b){let K=g.length-1,h=remove(remove(g,a,p),b,p),m=n-1,D=2n*fac(m-1),U=0n;for(let k=2;k<=K;k++){let f=n===2*k?1n:2n;
 let zz=BigInt(h[k][0]),oo=BigInt(h[k-2][mod(-a-b,p)]),one=BigInt(h[k-1][mod(-a,p)]+h[k-1][mod(-b,p)]);
 U+=f*(zz*BigInt(m)*fac(m-1)/C(m,k)+oo*BigInt(m)*fac(m-1)/C(m,k-1)+one*fac(m-1)/C(m-1,k-1));}
return [U,D]}
function compare(a,b){return a[0]*b[1]<b[0]*a[1]}
function val(a){return Number(a[0])/Number(a[1]);}
let seed=83214;function rng(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/2**32*k)}
function draw(p,n){let A=[],s=0;while(A.length<n-1){let x=1+rng(p-1);if(!A.includes(x)&&!A.includes(p-x)){A.push(x);s=(s+x)%p}}let x=mod(-s,p);if(!x||A.includes(x)||A.includes(p-x))return null;A.push(x);return A}
function rank(A,p){let q=1009,n=A.length,B=Array(n).fill(null),r=0;function inv(a){let x=1,k=q-2;while(k){if(k&1)x=x*a%q;a=a*a%q;k>>=1}return x}
function add(I){let v=Array(n).fill(0);for(let i of I)v[i]=1;for(let i=0;i<n;i++)if(v[i]){if(B[i]){let t=v[i];for(let j=i;j<n;j++)v[j]=mod(v[j]-t*B[i][j],q)}else{let t=inv(v[i]);for(let j=i;j<n;j++)v[j]=v[j]*t%q;B[i]=v;r++;return}}}
for(let k=2;k<=5&&r<n;k++){function rec(I,j,s){if(r===n)return;if(I.length===k){if(!s)add(I);return}for(let i=j;i<=n-(k-I.length);i++)rec([...I,i],i+1,(s+A[i])%p)}rec([],0,0)}return r}
let report={},hits=[];for(let [n,p] of [[16,101],[18,151],[20,191],[22,211],[24,241],[26,307]]){let r={draws:0,plainFail:0,hit:0,rigid:0,near:0};for(let z=0;z<80;z++){let A=draw(p,n);if(!A)continue;r.draws++;let g=dp(A,p,Math.floor(n/2)),u=plain(g,n);if(u[0]<u[1])continue;r.plainFail++;if(val(u)>1.3)continue;r.near++;let best=null,ab=null;for(let a of A)for(let b of A)if(a<b){let v=pair(g,n,p,a,b);if(!best||compare(v,best)){best=v;ab=[a,b]}}if(best[0]<best[1]){r.hit++;let rr=rank(A,p);if(rr===n)r.rigid++;if(rr===n&&(hits.length<12||val(u)>1.12))hits.push({A,p,n,ab,u:u.map(String),best:best.map(String),U:val(u),B:val(best),rank:rr});}}report[n+","+p]=r;}return {report,hits};})(),null,2));
