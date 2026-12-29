let seed=1234567;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}
let stat={tested:0,eligible:0,largeIgnored:0,exceptions:0,comparisons:0,rejected:0};function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(let p of [5,7,9,11,13,17,23,29,31,37,43])for(let t=0;t<1400;t++){
let n=6+rnd(7),A=Array.from({length:n-1},()=>1+rnd(p-1)),last=(p-A.reduce((a,b)=>(a+b)%p,0))%p;if(!last)continue;A.push(last);
let W=rnd(1<<n),U=((1<<n)-1)^W,K=3+rnd(4),d=2+rnd(4),pop=new Uint8Array(1<<n),ss=new Int16Array(1<<n),atoms=[],zeros=[0];
for(let m=1;m<(1<<n);m++){let b=m&-m;pop[m]=pop[m^b]+1;ss[m]=(ss[m^b]+A[31-Math.clz32(b)])%p;if(ss[m]===0){if(pop[m]<=n/2)zeros.push(m);if(!atoms.some(a=>(a&m)===a))atoms.push(m)}}
stat.tested++;let large=atoms.filter(m=>pop[m]>n/2),small=atoms.filter(m=>pop[m]<=n/2),E=small.filter(m=>pop[m]>=d&&(pop[m&U]<3||rnd(3)===0)),other=small.filter(m=>!E.includes(m));if(other.some(m=>pop[m&U]<3))continue;
stat.eligible++;stat.largeIgnored+=large.length;stat.exceptions+=E.length;let L=0;for(let m of other)if(pop[m&U]<K)L|=m&U;let deg=A.map((_,i)=>other.filter(m=>m>>i&1).length),lcm=3*K/gcd(3,K),exp=BigInt(lcm);
for(let [z,b] of [[1n,3n],[2n,5n],[1n,1n]]){let F=zeros.reduce((a,m)=>a+z**BigInt(pop[m])*b**BigInt(n-pop[m]),0n);
function good(omit){let num=1n,den=1n;for(let i=0;i<n;i++)if(U>>i&1){let e=L>>i&1?3:K,ep=BigInt(lcm/e),de=b**BigInt(e);num*=(de+BigInt(deg[i])*z**BigInt(e))**ep;den*=de**ep}if(!omit){num*=(b**BigInt(d)+z**BigInt(d))**BigInt(lcm*E.length);den*=b**BigInt(d*lcm*E.length)}return F**exp*den<=b**BigInt(n*lcm)*num}
if(!good(false))throw Error('truncated Gibbs');stat.comparisons++;if(!good(true))stat.rejected++;
}}
console.log(JSON.stringify(stat));