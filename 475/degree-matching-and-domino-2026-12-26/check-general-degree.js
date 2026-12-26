const gcd=(a,b)=>{while(b){let c=a%b;a=b;b=c}return a};function Q(a,b=1){a=BigInt(a);b=BigInt(b);let g=gcd(a<0n?-a:a,b);return[a/g,b/g]}const add=(a,b)=>Q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),pow=(a,b)=>Q(a[0]**BigInt(b),a[1]**BigInt(b)),sub=(a,b)=>add(a,Q(-b[0],b[1])),lt=(a,b)=>a[0]*b[1]<b[0]*a[1],ceilppm=x=>String((1000000n*x[0]+x[1]-1n)/x[1]);const f=[1n];function F(n){while(f.length<=n)f.push(f.at(-1)*BigInt(f.length));return f[n]}function C(n,k){return F(n)/(F(k)*F(n-k))}
function E(x){let s=Q(0);for(let j=0;j<=8;j++)s=add(s,div(pow(x,j),Q(F(j))));return add(s,div(div(pow(x,9),Q(F(9))),sub(Q(1),div(x,Q(10)))))}
let logs=[];for(let [k,d,v] of [[16,4,4],[18,6,3]])for(let r=4;r<=9;r++){let S=Q(0),N=k*r,D=(k-6)*r,m=Q(d*N,3);for(let a=0;a<=r;a++)for(let b=0;b<=r-a;b++){let l=2*a+3*b;if(!l||l>2*r+1)continue;let term=mul(Q(BigInt(N)*C(r,a)*F(l),F(b)*BigInt(D)**BigInt(l)),pow(m,b));S=add(S,term)}let c=Q(2*r+2,r),base=mul(mul(mul(Q(344,1000),c),Q(k*k,v*(k-2)**2)),E(Q(4*r+4,(k-6)*r)));let pref=mul(pow(c,2),Q((k+1)*r*r,(k-2)**2));let factor=Q(F(2*r+2),F(r)*BigInt(2*r+2)**BigInt(r+2));let Mid=mul(mul(pref,pow(base,r)),factor);let T=add(S,Mid);if(!lt(T,Q(1)))throw Error('fail');logs.push([v,r,ceilppm(S),ceilppm(Mid),ceilppm(T)])}
if(!lt(E(Q(44,100)),Q(1553,1000))||!lt(E(Q(44,120)),Q(1443,1000)))throw Error('exp');
if(!lt(mul(mul(mul(Q(344,1000),Q(22,10)),Q(256,4*196)),Q(1553,1000)),Q(39,100)))throw Error('base4');
if(!lt(mul(mul(mul(Q(344,1000),Q(22,10)),Q(324,3*256)),Q(1443,1000)),Q(47,100)))throw Error('base3');
if(!lt(mul(Q(42),pow(Q(39,100),10)),Q(1,100)))throw Error('middle4');
if(!lt(mul(Q(36),pow(Q(47,100),10)),Q(19,1000)))throw Error('middle3');
console.log(JSON.stringify({logs,pass:true}));
