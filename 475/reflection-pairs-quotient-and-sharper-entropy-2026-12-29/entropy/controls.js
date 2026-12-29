let seed=417392;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}
const B=BigInt;function fact(n){let a=1n;for(let i=2;i<=n;i++)a*=B(i);return a}
function comb(n,k){return fact(n)/(fact(k)*fact(n-k))}
let stats={sets:0,shortAtoms:0,longAtoms:0,ordinaryMixed:0,counts:0,modeChecks:0};
for(let p of [5,7,9,13,17,29,53,101])for(let t=0;t<450;t++){let n=8+rnd(7),A=Array.from({length:n-1},()=>1+rnd(p-1));let last=(p-A.reduce((a,b)=>(a+b)%p,0))%p;if(!last)continue;A.push(last);
let W=rnd(1<<n),U=((1<<n)-1)^W,K=4+rnd(3),pop=new Uint8Array(1<<n),su=new Uint8Array(1<<n),atoms=[],ord=[],L=0;
for(let s=1;s<(1<<n);s++){let b=s&-s;pop[s]=pop[s^b]+1;su[s]=(su[s^b]+A[31-Math.clz32(b)])%p;if(su[s]||pop[s]>n/2||atoms.some(x=>(x&s)===x))continue;atoms.push(s);if(pop[s&U]>=3&&rnd(3)){ord.push(s);if(pop[s&U]<K)L|=s&U}}
let H=U&~L,h=0,l=0,short=0,long=0;
for(let s of ord){let u=s&U;h+=pop[u&H];l+=pop[u&L];if(pop[u]<K){short++;if(u&~L)throw Error('partition')}else long++}
if(3*short>l||K*long>h+l)throw Error('incidence');
stats.sets++;stats.shortAtoms+=short;stats.longAtoms+=long;if(short&&long)stats.ordinaryMixed++;stats.counts+=2;

}
for(let n=2;n<=180;n++)for(let k=1;k<=n/2;k++){let N=B(n),a=B(k),b=N-a,den=N**N,num=comb(n,k)*a**a*b**b;
// P(mode) >= 1/(4 sqrtN) equivalently 16 N num^2 >= den^2
if(16n*N*num*num<den*den)throw Error('mode bound');stats.modeChecks++;
}
console.log(JSON.stringify(stats));