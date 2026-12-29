// Independent projected Gibbs check by integer powers using rational z. 
let seed=83951;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function lcm(a,b){return a*b/gcd(a,b)}
let Z=[[1n,3n],[3n,5n],[1n,1n]],stats={tested:0,eligible:0,exceptional:0,marked:0,comparisons:0,rejected:0,augmented:0};
for(let p of [5,7,9,11,13,17,23,29,31,37,43])for(let t=0;t<1500;t++){
let n=4+rnd(8),A=Array.from({length:n-1},()=>1+rnd(p-1));let last=(p-A.reduce((a,b)=>(a+b)%p,0))%p;if(!last)continue;A.push(last);let W=rnd(1<<n);if(t%2===0)W|=1<<(n-1);let k=3+rnd(4),M=1<<n,ss=new Int16Array(M),atoms=[],zeros=[0],pop=new Uint8Array(M);
for(let m=1;m<M;m++){let b=m&-m;pop[m]=pop[m^b]+1;ss[m]=(ss[m^b]+A[31-Math.clz32(b)])%p;if(!ss[m]){zeros.push(m);if(!atoms.some(a=>(a&m)===a))atoms.push(m)}}
stats.tested++;let E=atoms.filter(m=>pop[m]===2);if(E.length>1)continue;let other=atoms.filter(m=>pop[m]!==2),U=(M-1)^W;if(other.some(m=>pop[m&U]<3))continue;let L=0;for(let m of other)if(pop[m&U]<k)L|=m&U;let deg=A.map((_,i)=>other.filter(m=>m>>i&1).length);stats.eligible++;stats.exceptional+=E.length;stats.marked+=pop[W];if(W>>(n-1)&1)stats.augmented++;
let denExp=lcm(3,k);
for(let [z,b] of Z){let F=zeros.reduce((a,m)=>a+z**BigInt(pop[m])*b**BigInt(n-pop[m]),0n);
function test(wrong){let num=1n,den=1n;for(let i=0;i<n;i++)if(U>>i&1){let e=(L>>i&1)&&!wrong?3:k,ep=BigInt(denExp/e),de=b**BigInt(e);num*=(de+BigInt(deg[i])*z**BigInt(e))**ep;den*=de**ep}if(E.length){num*=(b*b+z*z)**BigInt(denExp);den*=b**BigInt(2*denExp)}return F**BigInt(denExp)*den<=b**BigInt(n*denExp)*num}
if(!test(false))throw Error('Gibbs violation');stats.comparisons++;if(!test(true))stats.rejected++;
}}
console.log(JSON.stringify(stats));