
const rows=[{"T":1,"V":5,"d3":10,"K":4,"H":60,"den":16,"n":6200,"R":995,"z":[206,240,267,291,315,338,361]},{"T":1,"V":2,"d3":8,"K":4,"H":55,"den":16,"n":2900,"R":990,"z":[218,257,289,318,346,374,403]},{"T":1,"V":2,"d3":10,"K":5,"H":230,"den":32,"n":10900,"R":997,"z":[178,205,225,241,256,269,281,293,304,315,327,338,349,361,374]},{"T":1,"V":5,"d3":12,"K":6,"H":950,"den":64,"n":7900,"R":996,"z":[162,181,194,204,213,221,227,233,239,244,249,254,258,263,267,271,275,279,283,287,290,294,298,302,305,309,313,316,320,324,328]}];
const E=[[[2,1,100],[8,5,2],[12,80,1],[16,4000,1]],[[2,3,500],[8,3,2],[12,48,1],[16,2400,1]],[[2,1,500],[8,1,2],[12,16,1],[16,800,1]],[[2,1,100],[8,5,2],[12,80,1],[16,4000,1]]],Q=10n**22n,B=BigInt;
function ceil(a,b){return(a+b-1n)/b}
function logCore(a,b){let u=a-b,v=a;let lower=0n,upper=0n;for(let i=1n;i<=100n;i++){let p=Q*u**i,q=i*v**i;lower+=p/q;upper+=ceil(p,q)}return[lower,upper+ceil(2n*Q*u**101n,101n*v**101n)]}
let log2=logCore(2n,1n);
function log(a,b){let shift=0;while(a>=2n*b){b*=2n;shift++}while(a<b){a*=2n;shift--}let [l,h]=logCore(a,b),k=B(shift);return k<0?[l+k*log2[1],h+k*log2[0]]:[l+k*log2[0],h+k*log2[1]]}
// divide signed positive coeff by integer, upper bound output
function upper(a,b){return a>=0n?ceil(a,b):a/b}
let out=[];
for(let [j,r] of rows.entries()){let{T,V,d3,K,H,den,n,R,z}=r,M=B(den),N=B(n),C=B(H),h=M-1n,done=0,worst=-(10n**30n);
for(let i=1;i<den/2;i++)for(let a of [i,i+1])for(let t of [0,T]){let x=B(z[i-1]),q=1000n,k=B(K),A=B(a),v=B(V),Tn=B(t);let S=upper(Tn*log(q**3n+B(d3)*x**3n,q**3n)[1],3n*v)+upper((v-Tn)*log(q**k+C*x**k,q**k)[1],k*v)+upper(A*(log(A,M)[1]-log(x,q)[0]),M)+upper((M-A)*log(M-A,M)[1],M)-log(B(R),q)[0];
for(let [d,c,e]of E[j])S+=upper(B(c)*log(q**B(d)+x**B(d),q**B(d))[1],B(e));if(S>=0n)throw Error('entropy '+[j,i,a,t]);if(S>worst)worst=S;done++}
let Rshort=ceil(Q*C*M,h**3n),init=ceil(Q*2n*C*M**3n,N*h**3n);
for(let[d,c,e]of E[j]){let k=B(d),c1=B(c),e1=B(e),f=1n;for(let i=2n;i<=k;i++)f*=i;Rshort+=ceil(Q*k*c1*M,e1*h**k);init+=ceil(Q*c1*f*M**k,e1*h**k*N**(k-2n))}
if(Rshort>=Q||5n*init>=2n*(Q-Rshort))throw Error('short');
if(100n*N*N*(N+1n)*B(R)**N>=1000n**N||B(R)*(N+1n)**3n>=1000n*N**3n)throw Error('tail');
out.push({j,done,shortRounded:String(ceil(Q*init,Q-Rshort)),logGapUpper:String(worst),Q:String(Q),ratioRounded:String(Rshort)});
}console.log(JSON.stringify(out));