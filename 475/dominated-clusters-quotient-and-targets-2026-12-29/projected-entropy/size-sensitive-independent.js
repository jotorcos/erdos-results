const rows=[[16,60,10000],[16,55,5000],[32,230,20000],[64,950,20000]], C=[[8,1],[12,30],[16,1000]], Q=10n**18n;
function up(a,b){return(a*Q+b-1n)/b}let out=[];
for(let [s,c] of C){let d=BigInt(s),e=BigInt(c);let dom=up(200n*e*403n**(d-2n)*(1000000n+403n**2n),1000n**d);if(dom>=Q)throw Error('dom');
for(let [m0,h0,n0] of rows){let m=BigInt(m0),h=BigInt(h0),N=BigInt(n0),r=m-1n;
let ff=Array.from({length:s},(_,i)=>BigInt(i+1)).reduce((a,b)=>a*b,1n);
let x=up(2n*h*m,r**3n),y=up(2n*d*e*m,r**d),A=up(2n*h*m**3n,N*r**3n),B=up(e*ff*m**d,N**(d-2n)*r**d);
let D=Q-x-y;if(D<=0n||4n*(A+B)>=D)throw Error('short');
out.push({d:s,c,m:m0,dom:String(dom),short:String(up(A+B,D))})}}
console.log(JSON.stringify(out,null,2));