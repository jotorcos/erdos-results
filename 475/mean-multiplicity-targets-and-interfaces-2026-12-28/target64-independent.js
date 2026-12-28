// Independent integer cross-multiplied arithmetic for weighted target n>=64q^2.
const K=[4,6,8,8,10,11,13,15,15,15,15,15,15,15],D=[7,7,7,8,8,8,8,8,9,9,10,11,12,13];
const out=[];
for(let i=0;i<14;i++){const q=BigInt(i+2),k=BigInt(K[i]),d=BigInt(D[i]),u=i===0?3n:2n,v=i===0?2n:1n,N=64n*q*q,m=N-2n*q*k;
const a=u*q,b=a+v,h=(4n*q*k*N+m-1n)/m,j=(N+d-1n)/d+k;
const bn=u*u*q*q*d,bd=v*v*N*(d-2n);
const gnum=2n*q*(d-1n)*bn**k,gden=(d-2n)*bd**k;
const badnum=4n*q*k*d*a**j,badden=N*b**j;
const lhs=(gnum*badden+badnum*gden)*N*b**h,rhs=gden*badden*m*a**h;
if(lhs>=rhs)throw 'nonstrict '+q;
out.push([Number(q),Number((1000000n*lhs+rhs-1n)/rhs)]);
}
let kLast=0,large=0;for(let q=16;q<=200000;q++){let k=2*Math.ceil(Math.log2(4*q));if(k>q||k<kLast||q*2**(-k/2)>1/4)throw 'dyadic';kLast=k;large++;}
if(!(72n*1n<31n*4n&&20n<31n&&64n*25n<64n*31n))throw 'const';
console.log(JSON.stringify({finite:out,dyadicControls:large}));
