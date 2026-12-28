// Exact directed log intervals: atanh expansion + exact rational stationarity.
const configs=[
{D:6900,n:50000,T:322,z:1000,s:80000,lo:900,hi:1000,d:330,cut:20,r:998000},
{D:5800,n:50000,T:322,z:1000,s:80000,lo:750,hi:1000,d:330,cut:20,r:998000},
{D:4500,n:50000,T:328,z:945,s:115000,lo:500,hi:1000,d:323,cut:20,r:998500},
{D:4400,n:100000,T:348,z:755,s:147000,lo:0,hi:10,d:283,cut:20,r:999300},
{D:4294,n:3000000,T:342,z:814,s:136222,lo:0,hi:1000,d:290,cut:25,r:999977}];
const B=BigInt,R=(a,b=1)=>[B(a),B(b)],A=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]],M=(a,b)=>[a[0]*b[0],a[1]*b[1]],N=a=>[-a[0],a[1]],S=(a,b)=>A(a,N(b)),D=(a,b)=>M(a,[b[1],b[0]]),P=(a,n)=>[a[0]**B(n),a[1]**B(n)],LT=(a,b)=>a[0]*b[1]<b[0]*a[1];
const U=10n**20n,fl=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ce=(a,b)=>-fl(-a,b);
const add=(...v)=>v.reduce((a,b)=>[a[0]+b[0],a[1]+b[1]],[0n,0n]);
function scale(v,q){let [a,b]=q;return a>=0n?[fl(v[0]*a,b),ce(v[1]*a,b)]:[fl(v[1]*a,b),ce(v[0]*a,b)]}
const rat=q=>[fl(q[0]*U,q[1]),ce(q[0]*U,q[1])];
function ln01(a,b){let t=a-b,q=a+b,lo=0n,hi=0n;if(t<0n||3n*t>q)throw Error('norm');for(let i=0;i<36;i++){let k=B(2*i+1),num=2n*U*t**k,den=k*q**k;lo+=fl(num,den);hi+=ce(num,den)}return [lo,hi+ce(2n*U*t**73n*q*q,73n*q**73n*(q*q-t*t))]}
const l2=ln01(2n,1n);
function ln(q){let [a,b]=q;if(a<=0n||b<=0n)throw Error('log domain');if(a<b)return scale(ln([b,a]),R(-1));let k=0;while(a>2n*b){b*=2n;k++}return add(ln01(a,b),scale(l2,R(k)))}
function cert(c){let n=c.n,T=R(c.T,1000),m=S(R(1),M(R(2),T)),w=S(R(1),M(R(3,2),T)),I=add(scale(ln(m),m),scale(ln(w),M(R(-4,3),w))),z=R(c.z,1000),s=R(c.s,1000000),Dbar=R(c.D,1000),u=P(z,3),bb=P(A(R(1),P(z,2)),3),du=S(D(R(1),s),D(R(1),u)),dp=S(A(R(1),D(R(1),M(R(2),s))),D(bb,M(R(2),u)));if(LT(dp,R(1)))dp=R(1);let k=du[0]/du[1];if(k<0n)k=0n;if(!LT(R(k-1n),du)||!LT(du,R(k+2n)))throw Error('du');
let gP=add(scale(ln(A(bb,M(M(R(2),S(dp,R(1))),u))),R(1,2)),rat(N(M(s,dp)))),gUs=[k,k+1n].map(j=>add(ln(A(R(1),M(R(j),u))),rat(N(M(s,R(j))))));let r=R(c.r,1000000),lr=ln(r),mid=[],med=[];let ent=(t,m)=>add(scale(ln(D(t,m)),t),scale(ln(D(S(m,t),m)),S(m,t)));const good=e=>{if(e[1]>=lr[0])throw Error('bound '+e[1]+' '+lr[0]);};
for(let q0 of [c.lo,c.hi])for(let gu of gUs){let q=R(q0,1000),cap=scale(add(scale(gu,S(R(1),q)),scale(gP,q),rat(M(s,Dbar))),R(1,3));for(let a of [T,S(R(1),T)]){let e=add(cap,I,scale(ln(z),N(a)),ent(a,R(1)));good(e);mid.push(String(e[1]))}}
let slabs=c.cut===25?[[25,65,150,c.T===342?315:1000],[65,100,200,1000],[100,160,260,1000],[160,220,310,1000],[220,c.T+1,380,1000]]:[[20,75,160,999-2*c.T],[75,100,220,1000],[100,160,280,1000],[160,220,330,1000],[220,c.T+1,390,1000]];
for(let [lo,hi,zz,mm] of slabs)for(let t of [lo,hi])for(let q0 of [c.lo,c.hi]){let a=R(t,1000),q=R(q0,1000),Z=R(zz,1000),M0=R(mm,1000);let gf=add(scale(ln(A(R(1),P(Z,2))),M(q,R(1,2))),scale(ln(A(R(1),P(Z,3))),M(S(Dbar,q),R(1,3)))),e=add(gf,scale(ln(Z),N(a)),ent(a,M0),mm===1000?I:[0n,0n]);good(e);med.push(String(e[1]))}
let den=S(m,R(4,n)),perturb=D(M(R(8),T),den),density=add(ln(R(4)),rat(perturb),scale(ln(D(S(R(1),T),w)),R(4)));if(density[1]>=ln(R(200000))[0])throw Error('density');let tail=add(ln(R(400000)),ln(R(n)),scale(ln(R(n+1)),R(2)),scale(lr,R(n)));if(tail[1]>=ln(R(1,100))[0])throw Error('tail '+tail[1]);if(!LT(M(r,P(R(n+1,n),3)),R(1)))throw Error('mono');
let d=R(c.d,1000),cut=R(c.cut,1000),Bcnt=A(D(Dbar,R(3)),R(1,6)),rp=D(A(cut,R(1,n)),P(d,2)),rm=D(M(M(R(2),Bcnt),A(cut,R(2,n))),P(d,2));if(!LT(rp,R(1))||!LT(rm,R(1))||LT(S(S(m,R(1,n)),cut),d))throw Error('short components');let small=A(D(M(R(8),Dbar),M(P(d,3),R(n))),A(D(R(12),M(S(R(1),rp),M(P(d,4),R(n)))),D(M(R(240),P(Bcnt,2)),M(S(R(1),rm),M(P(d,5),R(B(n)**2n))))));if(!LT(small,R(9,10)))throw Error('short');return {D:c.D,n,lo:c.lo,hi:c.hi,mid,med,density:String(density[1]),tail:String(tail[1]),small:Number(small[0])/Number(small[1]),units:'1e-20'}
}
for(let c of configs)console.log(JSON.stringify(cert(c)));