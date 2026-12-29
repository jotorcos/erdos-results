const rows=[[16,60,10000],[16,55,5000],[32,230,20000],[64,950,20000]], C=[[2,1,1000,1,40],[8,1,4,1,40],[12,8,1,1,40],[16,400,1,1,40]],Q=10n**18n;
function up(a,b){return(a*Q+b-1n)/b}
let dom=0n;for(let [d,c,e] of C){dom+=up(200n*BigInt(c)*403n**BigInt(d-2)*(1000000n+403n**2n),BigInt(e)*1000n**BigInt(d))}if(dom>=Q)throw Error('dom');
let out=[];for(let [m,h,N] of rows){let M=BigInt(m),H=BigInt(h),n=BigInt(N),r=M-1n;
let ratio=up(10n*H*M,9n*r**3n),init=up(2n*H*M**3n,n*r**3n);
for(let [d,c,e,a,b] of C){let D=BigInt(d),cc=BigInt(c),ee=BigInt(e),aa=BigInt(a),bb=BigInt(b),fact=Array.from({length:d},(_,i)=>BigInt(i+1)).reduce((x,y)=>x*y,1n);ratio+=up(D*cc*M*bb,ee*r**D*aa);init+=up(cc*fact*M**D,ee*r**D*n**(D-2n));}
if(ratio>=Q||4n*init>=Q-ratio)throw Error('short');
out.push({m,H:h,N,dom:String(dom),short:String(up(init,Q-ratio)),ratio:String(ratio),init:String(init)})}
console.log(JSON.stringify(out,null,2));