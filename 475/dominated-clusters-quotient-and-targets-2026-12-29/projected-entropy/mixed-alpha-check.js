// Exact rational mixed exceptional budgets. Node/V8.
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function rat(n,d=1n){n=BigInt(n);d=BigInt(d);let g=gcd(n,d);return[n/g,d/g]}
function add([a,b],[c,d]){return rat(a*d+b*c,b*d)}
function mul([a,b],[c,d]){return rat(a*c,b*d)}
function div([a,b],[c,d]){return rat(a*d,b*c)}
function pow([a,b],n){return rat(a**BigInt(n),b**BigInt(n))}
function lt([a,b],[c,d]){return a*d<c*b}
function f(n){let a=1n;for(let i=2;i<=n;i++)a*=BigInt(i);return a}
let E=[[2,rat(1,1000),rat(1,40)],[8,rat(1,4),rat(1,40)],[12,rat(8),rat(1,40)],[16,rat(400),rat(1,40)]],alpha0=rat(9,10),z=rat(403,1000),entropy=rat(0);for(let[d,c]of E)entropy=add(entropy,mul(mul(rat(200),c),mul(pow(z,d-2),add(rat(1),pow(z,2)))));if(!lt(entropy,rat(1)))throw Error('entropy');let rows=[];for(let [H,m,N]of [[60,16,10000],[55,16,5000],[230,32,20000],[950,64,20000]]){let rho=rat(m-1,m),R=div(rat(H),mul(alpha0,mul(rat(m*m),pow(rho,3)))),I=div(rat(2*H),mul(rat(N),pow(rho,3)));for(let[d,c,alpha]of E){R=add(R,div(mul(rat(d),c),mul(alpha,mul(pow(rat(m),d-1),pow(rho,d)))));I=add(I,div(mul(c,rat(f(d))),mul(pow(rho,d),pow(rat(N),d-2))))}let denom=add(rat(1),rat(-R[0],R[1]));let bound=div(I,denom);if(!lt(R,rat(1))||!lt(bound,rat(1,4)))throw Error('short');rows.push({H,m,N,R:R.map(String),I:I.map(String),bound:bound.map(String),approx:Number(bound[0])/Number(bound[1])})}console.log(JSON.stringify({entropy:entropy.map(String),entropyApprox:Number(entropy[0])/Number(entropy[1]),rows}));