const gcd=(a,b)=>{while(b){let c=a%b;a=b;b=c}return a};function Q(a,b=1){a=BigInt(a);b=BigInt(b);let g=gcd(a<0n?-a:a,b);return[a/g,b/g]}const add=(a,b)=>Q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),pow=(a,b)=>Q(a[0]**BigInt(b),a[1]**BigInt(b)),sub=(a,b)=>add(a,Q(-b[0],b[1])),lt=(a,b)=>a[0]*b[1]<b[0]*a[1];const tests=[];function check(name,a,b){if(!lt(a,b))throw Error(name);tests.push(name)}
// r>=1000, n=7r, J<=4r/3 (scaled by r)
let pair=mul(Q(2),add(add(div(Q(4,3),pow(Q(17,3),2)),div(add(Q(4,3),Q(2,1000)),Q(9))),div(Q(13,3),pow(sub(Q(13,3),Q(1,1000)),2))));
check('pair',pair,Q(842,1000));
check('A2 initial coefficient',Q(84,81),Q(1038,1000));
check('A ratio',div(pow(Q(2001,2000),2),Q(9)),Q(112,1000));
check('A tail',div(Q(1038,1000000),sub(Q(1),Q(112,1000))),Q(2,1000));
check('B1 coefficient',Q(308,27),Q(11408,1000));
check('B early ratio',div(mul(mul(Q(2),Q(22,3)),add(Q(1,4),Q(3,1000))),Q(9)),Q(413,1000));
check('B early mass',div(Q(11408,1000000),Q(587,1000)),Q(20,1000));
check('late base',mul(Q(22,27),Q(1001,1000)),Q(816,1000));
check('late prefactor',mul(Q(7,3),Q(1001,1000)),Q(3));
check('late at first block',div(mul(Q(3*1007),pow(Q(816,1000),126)),Q(184,1000)),Q(1,1000));
check('late ratio',mul(Q(1015,1007),Q(816,1000)),Q(1));
check('density prefactor',mul(Q(21,17),Q(13,9)),Q(2));
check('entropy base cubed',Q(17n**34n*9n**9n*22n**22n*4n**4n,13n**26n*3n**3n*19n**19n*21n**21n),pow(Q(94,100),3));
check('middle',mul(Q(4n*8002n**2n*1000n),pow(Q(94,100),1000)),Q(1,1000));
check('middle ratio',mul(Q(94,100),pow(Q(1001,1000),3)),Q(1));
// general degree estimates at r=10 (monotone afterwards)
check('A4',div(Q(32,100),sub(Q(1),Q(11025,1000000))),Q(324,1000));
check('B4 global ratio',mul(Q(130,300),Q(23,10)),Q(1));
let B4=mul(Q(208,1000),add(add(Q(1),Q(13,60)),mul(Q(8,100),mul(Q(13,6),Q(91,30)))));
check('B4',B4,Q(4,10));
check('A3',div(Q(25,100),sub(Q(1),Q(8,1000))),Q(253,1000));
check('B3 mean',Q(109*15,216*10),Q(1));
let B3=mul(Q(2271,10000),add(add(Q(1),Q(2524,10000)),mul(Q(8,100),mul(Q(2524,1000),Q(3533,1000)))));
check('B3',B3,Q(45,100));
console.log(JSON.stringify({tests,pass:true}));
