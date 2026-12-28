const R=(a,b=1)=>[BigInt(a),BigInt(b)],M=(a,b)=>[a[0]*b[0],a[1]*b[1]],A=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]],N=a=>[-a[0],a[1]],S=(a,b)=>A(a,N(b)),D=(a,b)=>M(a,[b[1],b[0]]),P=(a,n)=>n<0?P([a[1],a[0]],-n):[a[0]**BigInt(n),a[1]**BigInt(n)],LT=(a,b)=>a[0]*b[1]<b[0]*a[1];
function expUp(x){if(x[0]<0n){let t=R(1),y=t;for(let i=1;i<=8;i++){t=D(M(t,N(x)),R(i));y=A(y,t)}return D(R(1),y)}if(!LT(x,R(1)))throw Error('exp bound needs x<1');let t=R(1),y=t;for(let i=1;i<=8;i++){t=D(M(t,x),R(i));y=A(y,t)}return A(y,M(D(M(t,x),R(9)),R(10,9)))}

const n=10000,Dbar=R(31,2),B=R(16,3),d=R(99,100),cut=R(1,100);
const slabs=[[1,4,80,5,10058],[4,10,130,20,10185],[10,20,186,50,10440],[20,30,317,175,11503],[30,40,363,245,12058],[40,45,384,280,12350],[45,50,403,315,12633]];
let rows=[];
for(let [lo,hi,z,s,c] of slabs){
let Z=R(z,1000),S0=R(s,10000),cap=R(c,10000),u=P(Z,3),Q=P(A(R(1),P(Z,2)),3),du=S(D(R(1),S0),D(R(1),u)),dp=S(A(R(1),D(R(1),M(R(2),S0))),D(Q,M(R(2),u)));
let uOK=LT(M(A(R(1),M(du,u)),expUp(M(S0,S(Dbar,du)))),P(cap,3));
let pOK=LT(M(A(Q,M(M(R(2),S(dp,R(1))),u)),expUp(M(M(R(2),S0),S(Dbar,dp)))),P(cap,6));
let endpoints=[lo,hi].map(t=>{let base=M(P(cap,100),M(P(R(t,100),t),M(P(R(100-t,100),100-t),P(Z,-t))));return LT(base,P(R(996,1000),100))});
rows.push({lo,hi,z,s,c,uOK,pOK,duOK:LT(R(0),du),dpOK:LT(R(1),dp),endpoints})
}
let rp=D(A(cut,R(1,n)),P(d,2)),rm=D(M(M(R(2),B),A(cut,R(2,n))),P(d,2));
let small=A(D(M(R(8),Dbar),M(P(d,3),R(n))),A(D(R(12),M(R(98,100),M(P(d,4),R(n)))),D(M(R(240),P(B,2)),M(R(88,100),M(P(d,5),R(n*n))))));
let long=M(R(4n*BigInt(n)**2n*BigInt(n+1)),P(R(996,1000),n));
let acceptance=S(S(R(1,3),R(1,n-1)),R(1,2*(n-2)));
let checks={small:LT(small,R(1,50)),rp:LT(rp,R(2,100)),rm:LT(rm,R(12,100)),long:LT(long,R(1,1000)),monotone:LT(M(R(996,1000),P(R(n+1,n),3)),R(1)),acceptance:LT(R(1,4),acceptance)};
if(rows.some(r=>!r.uOK||!r.pOK||!r.duOK||!r.dpOK||!r.endpoints.every(Boolean))||!Object.values(checks).every(Boolean))throw Error('exact verification failed');
console.log(JSON.stringify({rows,checks},null,2));

