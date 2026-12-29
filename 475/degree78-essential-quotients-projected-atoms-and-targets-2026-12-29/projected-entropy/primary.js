const rows=[{"T":1,"V":5,"d3":10,"K":4,"H":60,"den":16,"n":10000,"R":995,"z":[206,240,267,291,315,338,361]},{"T":1,"V":2,"d3":8,"K":4,"H":55,"den":16,"n":5000,"R":990,"z":[218,257,289,318,346,374,403]},{"T":1,"V":2,"d3":10,"K":5,"H":230,"den":32,"n":20000,"R":997,"z":[178,205,225,241,256,269,281,293,304,315,327,338,349,361,374]},{"T":1,"V":5,"d3":12,"K":6,"H":950,"den":64,"n":20000,"R":996,"z":[162,181,194,204,213,221,227,233,239,244,249,254,258,263,267,271,275,279,283,287,290,294,298,302,305,309,313,316,320,324,328]}];
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
function check(r){let {T,V,d3,K,H,den,n,R,z}=r;let L=[3*V,K*V,den].reduce(lcm,1),B=BigInt;let done=0;for(let i=1;i<den/2;i++)for(let a of [i,i+1])for(let t of [0,T]){let x=B(z[i-1]),q=1000n, A=B(a),D=B(den),e3=L*t/(3*V),eK=L*(V-t)/(K*V),el=L*a/den,er=L-el;let N=(q**3n+B(d3)*x**3n)**B(e3)*(q**B(K)+B(H)*x**B(K))**B(eK)*q**B(el)*A**B(el)*(D-A)**B(er)*1000n**B(L);let P=q**B(3*e3+K*eK)*x**B(el)*D**B(L)*B(R)**B(L);if(N>=P)throw Error('entropy '+JSON.stringify({r,i,a,t}));done++}let d=B(den-1),D=B(den),h=B(H),nn=B(n);let rn=h*D,rd=d**3n;if(rn>=rd)throw Error('short ratio'); // ratio H/(den²*(1−1/den)^3)=H*den/(den−1)^3
// short first=2 H den³ / ((den−1)^3*n); divide by 1−rn/rd
if(8n*(h*D**3n+D**2n*d)>=nn*(rd-rn))throw Error('short >= 1/4');
if(200n*nn*nn*(nn+1n)*B(R)**nn>=1000n**nn)throw Error('tail >= 1/100');
if(B(R)*(nn+1n)**3n>=1000n*nn**3n)throw Error('nondecreasing tail');
return {K,d3,H,T,V,n,R,den,L,done,shortApprox:2*(H*den**3+den**2*(den-1))/(n*((den-1)**3-H*den)),tailApprox:2*n*n*(n+1)*(R/1000)**n}}
console.log(JSON.stringify(rows.map(check)));
