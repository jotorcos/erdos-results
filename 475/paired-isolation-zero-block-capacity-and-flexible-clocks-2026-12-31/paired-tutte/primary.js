// Phase157 paired-central-symmetry structural tests, Node >=18
let seed=157202; function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function shuffled(p){let a=Array.from({length:p-1},(_,i)=>i+1);for(let i=a.length-1;i>0;i--){let j=rng(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function check(p,A,stats){
let n=A.length,full=(1<<n)-1,opp=A.map(x=>A.indexOf(p-x)),U=0, P=0;
for(let i=0;i<n;i++)if(opp[i]<0)U|=1<<i;else P|=1<<i;
let sums=new Uint16Array(full+1),atoms=[];for(let s=1;s<=full;s++){let b=s&-s;sums[s]=(sums[s^b]+A[31-Math.clz32(b)])%p;if(sums[s]===0&&!atoms.some(a=>(a&s)===a))atoms.push(s)}
let req=Array(n).fill(full),wedge=Array(n).fill(false),prof=Array.from({length:n},()=>[]),uWedge=Array(n).fill(false);
for(let i=0;i<n;i++)if(opp[i]>=0){prof[i]=atoms.filter(s=>(s&(1<<i))&&!(s&(1<<opp[i])))}
for(let j=0;j<atoms.length;j++)for(let k=0;k<j;k++){let x=atoms[j]&atoms[k];if(x && !(x&(x-1))){let i=31-Math.clz32(x),s=atoms[j]|atoms[k];req[i]&=s;wedge[i]=true;if(!(s&P))uWedge[i]=true}}
const adj=(i,j)=>!!((req[i]&(1<<j))&&(req[j]&(1<<i)));
const fail=(msg)=>{throw Error(JSON.stringify({msg,p,A,atoms,req,opp}))};
stats.sets++;let nInvIncomp=0;
for(let i=0;i<n;i++){let o=opp[i];if(o<0)continue;
 for(let e of prof[o]){let h=U&~e;for(let j=0;j<n;j++)if(opp[j]>=0&&(e&(1<<j)))h|=1<<opp[j];stats.zeroMaps++;if(sums[h]||!(h&(1<<i))||(h&(1<<o)))fail("map");if(!atoms.some(f=>(f&h)===f&&(f&(1<<i))))fail("atom in H")}
 if((prof[i].length===0)!==(prof[o].length===0))fail("nonpair existence");
 if(i<o&&!adj(i,o)){nInvIncomp++;let di=0,do_=0;for(let j=0;j<n;j++){if(j!==i&&adj(i,j))di++;if(j!==o&&adj(o,j))do_++}if(di&&do_)fail("no isolated endpoint");stats.inverseIncompat++;if(di>0||do_>0)stats.oneIsolatedOnly++}
 for(let j=0;j<n;j++)if(j!==i&&j!==o){
 if(opp[j]>=0){stats.symmetryChecks++;if(adj(i,j)!==adj(o,opp[j]))fail("central symmetry");if(adj(i,j)){stats.pairedEdges++;if(U&&!stats.pairedSumBlocked&&A.includes((A[i]+A[j])%p)){stats.pairedSumBlocked={p,A,edge:[A[i],A[j]],sum:(A[i]+A[j])%p}}if(!adj(i,o)||!adj(j,opp[j]))fail("paired edge implies compatible inverses")}}
 else if(adj(i,j)){stats.mixedEdges++;if(uWedge[j])fail("U wedge");if(prof[o].some(e=>e&(1<<j)))fail("opposite omission")}
 }
}
if(nInvIncomp>0&&nInvIncomp*2===A.filter((x,i)=>opp[i]>=0).length){stats.noInverseEdges++;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(opp[i]>=0&&opp[j]>=0&&adj(i,j))fail("conditional P independent")}
}
let stats={sets:0,zeroMaps:0,inverseIncompat:0,oneIsolatedOnly:0,symmetryChecks:0,pairedEdges:0,mixedEdges:0,noInverseEdges:0};
for(let p of [5,7,11,13,17,19,23,29,31,37,41,43]){if(p<=13)for(let s=1;s<(1<<(p-1));s++){let A=[];for(let i=0;i<p-1;i++)if(s&(1<<i))A.push(i+1);if(A.reduce((a,b)=>a+b,0)%p===0)check(p,A,stats)}
else for(let it=0;it<2000;it++){let A=shuffled(p).slice(0,2+rng(11));let x=(p-A.reduce((a,b)=>a+b,0)%p)%p;if(x&&!A.includes(x))check(p,A.concat(x),stats)}}
console.log(JSON.stringify(stats));
