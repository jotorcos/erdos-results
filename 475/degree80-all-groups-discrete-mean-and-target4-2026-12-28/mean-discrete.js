const R=(a,b=1)=>[BigInt(a),BigInt(b)],M=(a,b)=>[a[0]*b[0],a[1]*b[1]],A=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]],N=a=>[-a[0],a[1]],S=(a,b)=>A(a,N(b)),D=(a,b)=>M(a,[b[1],b[0]]),P=(a,n)=>n<0?P([a[1],a[0]],-n):[a[0]**BigInt(n),a[1]**BigInt(n)],LT=(a,b)=>a[0]*b[1]<b[0]*a[1];
function expUp(x){if(x[0]<0n){let t=R(1),y=t;for(let i=1;i<=8;i++){t=D(M(t,N(x)),R(i));y=A(y,t)}return D(R(1),y)}if(!LT(x,R(1)))throw Error('exp bound needs x<1');let t=R(1),y=t;for(let i=1;i<=8;i++){t=D(M(t,x),R(i));y=A(y,t)}return A(y,M(D(M(t,x),R(9)),R(10,9)))}

function check(Dn,n,capn,rn,rd,block,blockN){
 const L=6000,fac=6,I=M(P(R(79,250),1896),P(R(487,1000),-3896)),Db=R(Dn,100);
 let slabs=[[25,65,150,true],[65,100,200,false],[100,160,260,false],[160,220,310,false],[220,343,380,false]],out=[];
 for(let [lo,hi,z,short] of slabs)for(let t of [lo,hi])for(let q of [0,1]){let Z=R(z,1000),Z2=A(R(1),P(Z,2)),Z3=A(R(1),P(Z,3)),m=short?315:1000;let B=M(P(R(t,m),fac*t),P(R(m-t,m),fac*(m-t)));if(!short)B=M(B,I);B=M(B,P(Z,-fac*t));B=M(B,q?M(P(Z2,L/2),P(Z3,20*(Dn-100))):P(Z3,20*Dn));out.push([t,z,q,LT(B,P(R(996,1000),L))])}
 let z=R(407,500),s=R(68111,500000),u=P(z,3),du=S(D(R(1),s),D(R(1),u)),dp=S(A(R(1),D(R(1),M(R(2),s))),D(P(A(R(1),P(z,2)),3),M(R(2),u))),cap=R(capn,1000000),r=R(rn,rd);
 let tangent=[5,6].map(d=>LT(M(A(R(1),M(R(d),u)),expUp(M(s,S(Db,R(d))))),P(cap,3))),pOK=LT(M(A(R(1),P(z,2)),expUp(D(M(R(2),M(s,S(Db,R(1)))),R(3)))),P(cap,2));let mid=[];for(let t of [342,658]){let B=M(I,M(P(R(t,1000),fac*t),P(R(1000-t,1000),fac*(1000-t))));B=M(B,M(P(cap,L),P(z,-fac*t)));mid.push([t,LT(B,P(r,L))])}
 let d=R(29,100),B=R(2*Dn+100,600),cut=R(1,40),rpCap=R(31,100),rmCap=R(96,100);
 let small=A(D(M(R(8),Db),M(P(d,3),R(n))),A(D(R(12),M(S(R(1),rpCap),M(P(d,4),R(n)))),D(M(R(240),P(B,2)),M(S(R(1),rmCap),M(P(d,5),R(BigInt(n)**2n))))));
 let rp=D(A(cut,R(1,n)),P(d,2)),rm=D(M(M(R(2),B),A(cut,R(2,n))),P(d,2)),baseOK=LT(P(r,blockN),block),long=M(R(200000n*BigInt(n)*BigInt(n+1)**2n),P(block,n/blockN)),monotone=LT(M(r,P(R(n+1,n),3)),R(1));let perturb=D(R(342,125),S(R(79,250),R(4,n))),densityOK=LT(M(R(4),M(P(expUp(R(867,1000)),10),P(R(658,487),4))),R(100000));
 let checks={small:LT(small,R(9,100)),rp:LT(rp,rpCap),rm:LT(rm,rmCap),baseOK,long:LT(long,R(5,1000)),monotone,sum:LT(A(small,long),R(1,10)),perturb:LT(perturb,R(867,100)),densityOK,du5:LT(R(5),du),du6:LT(du,R(6)),dpLT1:LT(dp,R(1)),pOK,du5OK:tangent[0],du6OK:tangent[1]};if(!Object.values(checks).every(Boolean)||!out.every(x=>x[3])||!mid.every(x=>x[1]))throw Error('failed exact '+JSON.stringify({Dn,checks,out,mid}));return {Dn,n,checks,slabs:out,mid}
}
console.log(JSON.stringify([check(427,50000,1495818,999,1000,R(46,125),1000),check(428,100000,1496497,99935,100000,R(2,1000),10000),check(429,300000,1497177,9998,10000,R(136,1000),10000)],null,2));
