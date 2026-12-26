// Exact rational validation of numerical bounds in degree-matching.md.
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a<0n?-a:a}
function F(n,d=1){n=BigInt(n);d=BigInt(d);let g=gcd(n,d);return [n/g,d/g]}
let add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>F(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),lt=(a,b)=>a[0]*b[1]<b[0]*a[1],le=(a,b)=>a[0]*b[1]<=b[0]*a[1],pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n)),num=a=>Number(a[0])/Number(a[1]);function expUpper(x){let term=F(1),sum=term;for(let i=1;i<=10;i++){term=div(mul(term,x),F(i));sum=add(sum,term)}let next=div(mul(term,x),F(11));return add(sum,div(next,sub(F(1),div(x,F(12)))))}
let alpha=F(5,8),M=F(43,125),D2=pow(alpha,2),D3=pow(alpha,3);
function check(label,value,bound){if(!lt(value,bound))throw Error(label);console.log(JSON.stringify({label,upper:num(value),claimed:num(bound),exact:true}))}
let A1=div(F(2),mul(F(16),D2)),Ar=F(4,100),As=div(A1,sub(F(1),Ar));
check("A sum",As,F(334,1000));let Br=div(mul(F(6),M),mul(F(8),D2));
let B1=r=>div(mul(F(6),M),mul(F(8*r),D3)),Bfirst=r=>div(mul(F(10),M),mul(F(8*r),D2)),Bsecond=r=>div(mul(F(14),M),mul(F(8*r),D2));
check("B ratio general",Br,F(661,1000));check("B1 r3",B1(3),F(353,1000));check("B ratio first r3",Bfirst(3),F(367,1000));check("B ratio second r3",Bsecond(3),F(514,1000));check("B1 r>=4",B1(4),F(265,1000));check("B ratio first r>=4",Bfirst(4),F(276,1000));
let base=(c,x)=>mul(mul(div(mul(M,c),F(8)),pow(F(16,14),2)),expUpper(x));
check("middle base r2",base(F(3),F(3,5)),F(308,1000));check("middle base r3",base(F(8,3),F(8,15)),F(256,1000));check("middle base r>=4",base(F(5,2),F(1,2)),F(232,1000));
let pref=(c,r)=>mul(mul(pow(c,2),F(17,196)),F(r*r));
let m2=mul(mul(pref(F(3),2),pow(F(308,1000),2)),F(5,18)),m3=mul(pref(F(8,3),3),pow(F(256,1000),3)),m4=mul(pref(F(5,2),4),pow(F(232,1000),4));
check("middle r2",m2,F(83,1000));check("middle r3",m3,F(94,1000));check("middle r>=4",m4,F(26,1000));check("r>=4 decreasing",mul(pow(F(5,4),2),F(232,1000)),F(1));
let s2=add(add(F(32,100),F(512,1000)),add(F(48,10000),F(512,10000)));
let s3=add(F(334,1000),mul(F(353,1000),add(F(1),add(F(367,1000),mul(F(367,1000),F(514,1000))))));
let s4=add(F(334,1000),mul(F(265,1000),add(F(1),div(F(276,1000),sub(F(1),F(661,1000))))));
check("small r3",s3,F(884,1000));check("small r>=4",s4,F(815,1000));
check("total r2",add(s2,m2),F(1));check("total r3",add(s3,m3),F(1));check("total r>=4",add(s4,m4),F(1));
