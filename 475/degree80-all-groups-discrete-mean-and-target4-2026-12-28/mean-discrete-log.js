// Independent directed fixed-point log interval verifier, 10^-18 units, rational atanh series.
const U=10n**18n;
function fl(a,b){if(b<=0n)throw Error('den');return a>=0n?a/b:-((-a+b-1n)/b)}
function ce(a,b){return -fl(-a,b)}
function add(...vs){return vs.reduce((a,b)=>[a[0]+b[0],a[1]+b[1]],[0n,0n])}
function mul(v,n,d=1){n=BigInt(n);d=BigInt(d);return n>=0n?[fl(v[0]*n,d),ce(v[1]*n,d)]:[fl(v[1]*n,d),ce(v[0]*n,d)]}
function rat(n,d=1){n=BigInt(n);d=BigInt(d);return [fl(n*U,d),ce(n*U,d)]}
function ln01(a,b){let t=a-b,q=a+b;if(t<0n||t*3n>q)throw Error('normal');let lo=0n,hi=0n;for(let i=0;i<30;i++){let k=BigInt(2*i+1),num=2n*U*t**k,den=k*q**k;lo+=fl(num,den);hi+=ce(num,den)}let tail=ce(2n*U*t**61n*q*q,61n*q**61n*(q*q-t*t));return [lo,hi+tail]}
let l2=ln01(2n,1n);function ln(a,b=1){a=BigInt(a);b=BigInt(b);if(a<=0n||b<=0n)throw Error('domain');if(a<b)return mul(ln(b,a),-1);let k=0;while(a>2n*b){b*=2n;k++}return add(ln01(a,b),mul(l2,k))}
function lt(v,w){return v[1]<w[0]}const I=add(mul(ln(79,250),79,250),mul(ln(487,1000),-487,750));
for(let [Dn,nn,cn,rn,rd] of [[427,50000,1495818,999,1000],[428,100000,1496497,99935,100000],[429,300000,1497177,9998,10000]]){
 let slabs=[[25,65,150,315],[65,100,200,1000],[100,160,260,1000],[160,220,310,1000],[220,343,380,1000]],max=-10n*U,rows=0;
 for(let [l,h,z,m] of slabs)for(let t of [l,h])for(let q of [0,1]){let zB=BigInt(z),a=ln(1000000000n+zB**3n,1000000000n),b=ln(1000000n+zB*zB,1000000n);let f=q?add(mul(a,Dn-100,300),mul(b,1,2)):mul(a,Dn,300);let e=add(f,mul(ln(z,1000),-t,1000),mul(ln(t,m),t,1000),mul(ln(m-t,m),m-t,1000),m===1000?I:[0n,0n]);if(!lt(e,ln(996,1000)))throw Error('slab '+t);max=max>e[1]?max:e[1];rows++}
 let z=814n,sA=68111n,sB=500000n,un=z**3n,ud=1000n**3n,cap=ln(cn,1000000);for(let d of [5n,6n]){let xu=add(ln(ud+d*un,ud),rat(sA*(BigInt(Dn)-100n*d),100n*sB));if(!lt(mul(xu,1,3),cap))throw Error('integer tangent')}let xp=add(mul(ln(1000000n+z*z,1000000n),1,2),rat(sA*BigInt(Dn-100),300n*sB));if(!lt(xp,cap))throw Error('paired tangent');
 let mid=[];for(let t of [342,658]){let e=add(cap,I,mul(ln(z,1000),-t,1000),mul(ln(t,1000),t,1000),mul(ln(1000-t,1000),1000-t,1000));if(!lt(e,ln(rn,rd)))throw Error('mid');mid.push(e.map(String))}
 let density=add(ln(4),rat(867,100),mul(ln(658,487),4));if(!lt(density,ln(100000)))throw Error('density');let tail=add(ln(200000),ln(nn),mul(ln(nn+1),2),mul(ln(rn,rd),nn));if(!lt(tail,ln(5,1000)))throw Error('tail');
 console.log(JSON.stringify({Dn,nn,rows,maxLogUpper:String(max),mid,densityUpper:String(density[1]),tailUpper:String(tail[1]),units:'1e-18'}));}
