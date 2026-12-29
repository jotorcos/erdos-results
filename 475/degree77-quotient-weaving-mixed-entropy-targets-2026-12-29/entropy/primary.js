
const rows=[{"T":1,"V":5,"d3":10,"K":4,"H":60,"den":16,"n":6200,"R":995,"z":[206,240,267,291,315,338,361]},{"T":1,"V":2,"d3":8,"K":4,"H":55,"den":16,"n":2900,"R":990,"z":[218,257,289,318,346,374,403]},{"T":1,"V":2,"d3":10,"K":5,"H":230,"den":32,"n":10900,"R":997,"z":[178,205,225,241,256,269,281,293,304,315,327,338,349,361,374]},{"T":1,"V":5,"d3":12,"K":6,"H":950,"den":64,"n":7900,"R":996,"z":[162,181,194,204,213,221,227,233,239,244,249,254,258,263,267,271,275,279,283,287,290,294,298,302,305,309,313,316,320,324,328]}];
const fac=[10,6,2,10], Q=10n**24n;
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
function E(j){let f=fac[j];return [[2,f,1000],[8,f,4],[12,8*f,1],[16,400*f,1]].map(([d,c,e])=>{let g=gcd(c,e);return [d,c/g,e/g]})}
function core(a,b){ const u=a-b,v=a+b;let l=0n,h=0n;for(let i=0;i<60;i++){let k=BigInt(2*i+1),n=2n*Q*u**k,d=k*v**k;l+=n/d;h+=(n+d-1n)/d} // remainder <=2*y^121/(121*(1-y²))
let n=2n*Q*u**121n*v*v,d=121n*v**121n*(v*v-u*u);return[l,h+(n+d-1n)/d]}
const L2=core(2n,1n);
function ln(a,b){let k=0n;while(a>=2n*b){b*=2n;k++}while(a<b){a*=2n;k--}let [l,h]=core(a,b);return k>=0n?[l+k*L2[0],h+k*L2[1]]:[l+k*L2[1],h+k*L2[0]]}
function check(r,j){let {T,V,d3,K,H,den,n,R,z}=r,ex=E(j);let L=[3*V,K*V,den,...ex.map(x=>x[2])].reduce(lcm,1),B=BigInt;let done=0,max=-(10n**30n);for(let i=1;i<den/2;i++)for(let a of [i,i+1])for(let t of [0,T]){let x=B(z[i-1]),q=1000n, A=B(a),D=B(den),e3=L*t/(3*V),eK=L*(V-t)/(K*V),el=L*a/den,er=L-el;let U=B(e3)*ln(q**3n+B(d3)*x**3n,q**3n)[1]+B(eK)*ln(q**B(K)+B(H)*x**B(K),q**B(K))[1]-B(el)*ln(x,q)[0]+B(el)*ln(A,D)[1]+B(er)*ln(D-A,D)[1]-B(L)*ln(B(R),1000n)[0];
for(let [d,c,e] of ex)U+=B(L*c/e)*ln(q**B(d)+x**B(d),q**B(d))[1];
if(U>=0n)throw Error('entropy '+JSON.stringify({j,i,a,t}));if(U/B(L)>max)max=U/B(L);done++}
let m=B(den),rho=m-1n,nn=B(n),h=B(H);
function rat(n,d){let g=gcd(n,d);return[n/g,d/g]}
function add([a,b],[c,d]){return rat(a*d+b*c,b*d)}
function factorial(n){let a=1n;for(let i=2n;i<=n;i++)a*=i;return a}
let b=[h*m,rho**3n],initial=[2n*h*m**3n,nn*rho**3n];
for(let [d,c,e]of ex){let k=B(d);b=add(b,[k*B(c)*m,B(e)*rho**k]);initial=add(initial,[B(c)*factorial(k)*m**k,B(e)*rho**k*nn**(k-2n)])}
let [bn,bd]=b,[in_,id]=initial;
if(bn>=bd||5n*in_*bd>=2n*id*(bd-bn))throw Error('short');
if(100n*nn*nn*(nn+1n)*B(R)**nn>=1000n**nn)throw Error('tail');
if(B(R)*(nn+1n)**3n>=1000n*nn**3n)throw Error('monotonic');
return {j,ex,L,done,short:Number(in_)/Number(id)/(1-Number(bn)/Number(bd)),tail:n*n*(n+1)*(R/1000)**n,maxLogGapUpper:String(max)}}
console.log(JSON.stringify(rows.map(check)));
