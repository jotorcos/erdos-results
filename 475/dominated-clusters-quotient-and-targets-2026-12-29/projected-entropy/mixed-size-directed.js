const rows=[[16,60,10000],[16,55,5000],[32,230,20000],[64,950,20000]], C=[[8,1,2],[12,15,1],[16,500,1]], Q=10n**18n;
function up(a,b){return(a*Q+b-1n)/b}let out=[];
for(let [s,c,e] of C){let d=BigInt(s),cc=BigInt(c),ee=BigInt(e);let dom=up(400n*cc*403n**(d-2n)*(1000000n+403n**2n),ee*1000n**d);if(dom>=Q)throw Error('dom');
for(let [m0,h0,n0] of rows){let m=BigInt(m0),h=BigInt(h0),N=BigInt(n0),r=m-1n;
let ff=Array.from({length:s},(_,i)=>BigInt(i+1)).reduce((a,b)=>a*b,1n);
let x=up(3n*h*m,r**3n),y=up(3n*d*cc*m,ee*r**d),z=up(6n*m,400n*r*r),A=up(2n*h*m**3n,N*r**3n),B=up(cc*ff*m**d,ee*N**(d-2n)*r**d),E=up(2n*m*m,400n*r*r);
let D=Q-x-y-z;if(D<=0n||2n*(A+B+E)>=D)throw Error('short');
out.push({d:s,c,e,m:m0,dom:String(dom),short:String(up(A+B+E,D))})}}
console.log(JSON.stringify(out,null,2));