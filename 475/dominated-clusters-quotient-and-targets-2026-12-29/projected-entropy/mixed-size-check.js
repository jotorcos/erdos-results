const rows=[{"T":1,"V":5,"d3":10,"K":4,"H":60,"den":16,"n":10000,"R":995,"z":[206,240,267,291,315,338,361]},{"T":1,"V":2,"d3":8,"K":4,"H":55,"den":16,"n":5000,"R":990,"z":[218,257,289,318,346,374,403]},{"T":1,"V":2,"d3":10,"K":5,"H":230,"den":32,"n":20000,"R":997,"z":[178,205,225,241,256,269,281,293,304,315,327,338,349,361,374]},{"T":1,"V":5,"d3":12,"K":6,"H":950,"den":64,"n":20000,"R":996,"z":[162,181,194,204,213,221,227,233,239,244,249,254,258,263,267,271,275,279,283,287,290,294,298,302,305,309,313,316,320,324,328]}];


const cases=[[8,1,2],[12,15,1],[16,500,1]];const add=([a,b],[c,d])=>[a*d+b*c,b*d],sub=([a,b],[c,d])=>[a*d-b*c,b*d];let out=[];
for(let [d,c,e] of cases){
let B=BigInt,dd=B(d),C=B(c),E=B(e),x=403n,q=1000n;
if(400n*C*x**(dd-2n)*(q*q+x*x)>E*q**dd)throw Error('entropy factor domination');
for(let r of rows){
let m=B(r.den),rho=m-1n,nn=B(r.n),D=B(r.H);
let fact=1n;for(let i=1n;i<=dd;i++)fact*=i;
let ratR=[3n*D*m,rho**3n],ratS=[6n*m,400n*rho**2n],ratT=[3n*dd*C*m,E*rho**dd];
let firstR=[2n*D*m**3n,nn*rho**3n],firstS=[2n*m*m,400n*rho**2n],firstT=[C*fact*m**dd,E*rho**dd*nn**(dd-2n)];
let rem=sub(sub(sub([1n,1n],ratR),ratS),ratT),F=add(add(firstR,firstS),firstT);
if(rem[0]<=0n||2n*F[0]*rem[1]>=F[1]*rem[0])throw Error('short');
let val=Number(F[0])/Number(F[1])/(Number(rem[0])/Number(rem[1]));
out.push({d,c,e,K:r.K,shortUpper:val,shortNumer:String(F[0]*rem[1]),shortDenom:String(F[1]*rem[0])});
}}
console.log(JSON.stringify(out,null,2));