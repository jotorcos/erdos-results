// Node 20+/V8; exact finite inequality audit, not a simulation of huge fields.
const assert=(x,s)=>{if(!x)throw Error(s)};
const choose=(n,k)=>{let r=1n;for(let i=1n;i<=k;i++)r=r*(n-i+1n)/i;return r};
const D=6n,R=4n*D-2n,C=2n**24n,CD=64n*C*(D+1n)**3n;
const K=2n*(6n*R+1n)+2n*(3n**(2n*R+1n)-1n)+2n*(4n*R+1n)*(4n*R+2n);
const M0=(R+1n)**R,M1=M0*choose(2n*R,R)**D;
const L=(D+1n)*((4n*R)**D+R**(2n*D)*(M0+M1));
const t=335n,n=2n**t,a=5n*(1n+4n*CD*19n),b=7n*(2n**167n);
const num=K*a*b**(D-1n)+L*n*a**D,den=b**D;
const millionth=(num*1000000n+den-1n)/den;
assert(num<den,'sparse cutoff'); assert(19n**2n>335n,'sqrt bound');
assert(7n**2n<2n*5n**2n,'sqrt 2 lower bound');
const mid=(8n*29999n)**2n,P=10n**19n;
assert(2n*P>3n*mid,'middle overlap'); assert(mid>=4096n,'middle applicability');
assert(P>3500000n,'moderate applicability'); assert(P<2n**343n,'improvement');
assert(335n*2n**334n<2n**343n,'determinant cutoff');
console.log(JSON.stringify({sparseMillionth:String(millionth),midExponent:String(mid),pExponent:String(P),dichotomy:'p<2^(10^19) OR n<2^335',absoluteCardinality:'2^(10^19)'}));
