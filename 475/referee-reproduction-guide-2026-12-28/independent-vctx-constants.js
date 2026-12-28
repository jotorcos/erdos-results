console.log(JSON.stringify((()=>{// Independent general-degree certified interval arithmetic: upward rounding each operation.
const S=10n**18n;
function up(a,b){return (a+b-1n)/b}
const rat=(a,b=1)=>up(BigInt(a)*S,BigInt(b)),mul=(a,b)=>up(a*b,S),pow=(a,n)=>{let v=S;for(let i=0;i<n;i++)v=mul(v,a);return v};
function fac(n){let a=1n;for(let i=2;i<=n;i++)a*=BigInt(i);return a}
function C(n,r){return fac(n)/fac(r)/fac(n-r)}
// exp upper via 16 Taylor terms and geometric bound with ratio x/17.
function expUpper(num,den){let a=BigInt(num),b=BigInt(den),t=0n;for(let j=0;j<=15;j++)t+=rat(a**BigInt(j),b**BigInt(j)*fac(j));return t+rat(a**16n*17n*b,b**16n*fac(16)*(17n*b-a))}
let rows=[];for(let [K,d,v] of [[16,4,4],[18,6,3]])for(let r=4;r<=9;r++){let sum=0n,N=K*r,D=(K-6)*r;
for(let a=0;a<=r;a++)for(let b=0;b<=r-a;b++){let l=2*a+3*b;if(l===0||l>2*r+1)continue;sum+=rat(BigInt(N)*C(r,a)*BigInt(d*N)**BigInt(b)*fac(l),3n**BigInt(b)*fac(b)*BigInt(D)**BigInt(l))}
let base=mul(mul(rat(344,1000),rat(2*r+2,r)),rat(K*K,v*(K-2)**2));base=mul(base,expUpper(4*r+4,(K-6)*r));
let pref=mul(pow(rat(2*r+2,r),2),rat((K+1)*r*r,(K-2)**2));let factor=rat(fac(2*r+2),fac(r)*BigInt(2*r+2)**BigInt(r+2));let mid=mul(mul(pref,pow(base,r)),factor);if(sum+mid>=S)throw Error('general');rows.push([v,r,String(up(sum*1000000n,S)),String(up(mid*1000000n,S)),String(up((sum+mid)*1000000n,S))])}
let tests=[];function check(name,x,less){if(x>=less)throw Error(name);tests.push(name)}
// all upper-rounded except denominator bounds use explicit exact rational.
check('A1',rat(24,289)+rat(4006,13500)+rat(78000000,12997*12997),rat(842,1000));
check('A2',rat(84,81),rat(1038,1000));
check('A ratio',rat(2001*2001,36000000),rat(112,1000));
check('A tail',rat(1038,888000),rat(2,1000));
check('B1',rat(308,27),rat(11408,1000));
check('B ratio early',rat(44*253,3*9000),rat(413,1000));
check('B early',rat(11408,587000),rat(20,1000));
check('B late base',rat(22*1001,27000),rat(816,1000));
check('B late prefactor',rat(7*1001,3000),rat(3));
check('B late first',rat(3n*1007n*816n**126n*1000n,184n*1000n**126n),rat(1,1000));
check('B late ratio',rat(1015*816,1007*1000),rat(1));
check('density',rat(21*13,17*9),rat(2));
check('entropy',rat(17n**34n*9n**9n*22n**22n*4n**4n,13n**26n*3n**3n*19n**19n*21n**21n),rat(94n**3n,100n**3n));
check('middle',rat(4n*8002n**2n*1000n*94n**1000n,100n**1000n),rat(1,1000));
check('middle ratio',rat(94n*1001n**3n,100n*1000n**3n),rat(1));
check('A4',rat(320000,988975),rat(324,1000));
check('B4 global ratio',rat(130*23,300*10),rat(1));
check('B4',mul(rat(208,1000),rat(1)+rat(13,60)+mul(rat(8,100),mul(rat(13,6),rat(91,30)))),rat(4,10));
check('A3',rat(250,992),rat(253,1000));
check('B3 mean',rat(109*15,216*10),rat(1));
check('B3',mul(rat(2271,10000),rat(1)+rat(2524,10000)+mul(rat(8,100),mul(rat(2524,1000),rat(3533,1000)))),rat(45,100));
check('exp4',expUpper(44,100),rat(1553,1000));check('exp3',expUpper(44,120),rat(1443,1000));
check('base4',mul(mul(mul(rat(344,1000),rat(22,10)),rat(256,4*196)),expUpper(44,100)),rat(39,100));
check('base3',mul(mul(mul(rat(344,1000),rat(22,10)),rat(324,3*256)),expUpper(44,120)),rat(47,100));
check('middle4',mul(rat(42),pow(rat(39,100),10)),rat(1,100));
check('middle3',mul(rat(36),pow(rat(47,100),10)),rat(19,1000));
return {rows,tests};})()));
