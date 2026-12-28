const rows=[[4,5,9,9,5],[5,6,10,9,5],[6,8,9,2,1],[7,8,10,2,1],[8,10,9,2,1],[9,12,9,2,1],[10,12,10,2,1],[11,13,10,2,1],[12,16,9,2,1],[13,17,9,2,1],[14,17,10,2,1],[15,18,10,2,1],[16,19,10,2,1],[17,20,10,2,1],[18,21,10,2,1],[19,23,10,2,1],[20,24,10,2,1],[21,25,10,2,1],[22,26,10,2,1],[23,27,10,2,1],[24,28,10,2,1],[25,29,10,2,1],[26,28,11,2,1],[27,29,11,2,1],[28,29,11,2,1],[29,28,12,2,1],[30,29,12,2,1],[31,29,12,2,1]];
let out=[];for(let rr of rows){let [q,k,d,u,v]=rr.map(BigInt),N=56n*q*q,m=N-2n*q*k,h=(4n*q*k*N+m-1n)/m,a=u*q,b=a+v,j=(N+d-1n)/d+k,bn=u*u*q*q*d,bd=v*v*N*(d-2n);
let gnum=2n*q*(7n*(d-2n)+10n)*bn**k,gden=10n*(d-2n)*bd**k, badnum=4n*q*k*d*a**j,badden=N*b**j;
let lhs=(gnum*badden+badnum*gden)*N*b**h,rhs=gden*badden*m*a**h;if(lhs>=rhs)throw 'nonstrict';out.push([Number(q),Number((1000000n*lhs+rhs-1n)/rhs)]);}
let qchecks=0;for(let q=32;q<=200000;q++){let k=3*Math.ceil(Math.log2(4*q));if(k>q||q*2**(-k/3)>1/4)throw 'dyadic';qchecks++}
if(!(5n**3n*2n<7n**3n&&56n*25n*7n+27n*25n<=56n*27n*7n))throw 'tail';
console.log(JSON.stringify({out,qchecks}));