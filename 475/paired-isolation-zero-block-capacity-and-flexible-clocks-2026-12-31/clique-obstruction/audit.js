// Phase157 second checker: no atom enumeration; zero-set pair oracle, random zero blocks.
let state=912202;function pick(n){state^=state<<13;state^=state>>>17;state^=state<<5;return (state>>>0)%n}
const results={sets:0,zeroPartitions:0,mergedBlocks:0,pairTests:0,zeroPairComparisons:0,transversals:0,cliques:0,atomCase:0,subsetComparisons:0,localChecks:0,capacities:0,negativeCollision:0,negativeLocalization:0};
function run(A,p){
 const n=A.length, N=2**n, all=N-1, sum=m=>A.reduce((s,a,i)=>(s+((m>>i&1)?a:0))%p,0), sz=m=>m.toString(2).replaceAll("0","").length;
 const sums=Array.from({length:N},(_,m)=>sum(m)),zero=[];
 for(let m=1;m<N;m++)if(sums[m]===0)zero.push(m);
 if(sums[all])throw Error("bad set");
 results.sets++;
 let G=Array(n).fill(all);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  const bi=1<<i,bj=1<<j;let good=true;results.pairTests++;
  for(const [x,y] of [[bi,bj],[bj,bi]]){
   const F=zero.filter(m=>(m&x)&&!(m&y));
   outer:for(let u=0;u<F.length;u++)for(let v=u+1;v<F.length;v++){results.zeroPairComparisons++;if((F[u]&F[v])===x){good=false;break outer;}}
  }if(!good){G[i]&=~bj;G[j]&=~bi;}
 }
 for(let r=0;r<6;r++){
  let rem=all,B=[];
  while(rem){let a=rem&-rem,L=zero.filter(m=>(m&a)&&((m&rem)===m));if(!L.length)throw Error("partition");
   // sometimes smallest zero block, sometimes arbitrary merge
   let e=r%2?L[pick(L.length)]:L.reduce((a,b)=>sz(a)<sz(b)?a:b);
   if(zero.some(m=>m!==e&&(m&e)===m))results.mergedBlocks++;
   B.push(e);rem^=e;
  }
  results.zeroPartitions++;
  for(let C=1;C<N;C++){
   if(B.some(b=>sz(b&C)>1)||sz(C)<2)continue;
   results.transversals++;
   let clique=true;for(let i=0;i<n;i++)if((C>>i&1)&&((G[i]&C)!==C)){clique=false;break;}
   let h=sz(C);if(clique)results.cliques++;
   let map=new Map(),cnt=0,localBad=false,diffBad=false,closed=true;
   for(let S=C;;S=(S-1)&C){
    const t=sums[S];if(map.has(t)&&!((S===0)&&(map.get(t)===C)&&t===0)){diffBad=true;}
    map.set(t,S);cnt++;if(clique)results.subsetComparisons++;
    if(S){let i=A.indexOf(t);if(i<0){closed=false;}else if(sz(S)<=Math.max(1,h-2)){if(clique)results.localChecks++;let allowed=B.filter(b=>(b&S)!==0).reduce((x,y)=>x|y,0);if(!(allowed>>i&1))localBad=true;}}
    if(!S)break;
   }
   if(!clique){if(diffBad)results.negativeCollision++;if(localBad)results.negativeLocalization++;continue;}
   if(diffBad||localBad)throw Error("theorem violation");
   if(sums[C]===0){results.atomCase++;if(map.size!==cnt-1)throw Error("atom image");}else if(map.size!==cnt)throw Error("ZSF image");
   if(closed&&sums[C]!==0){
    results.capacities++;if(map.size>n)throw Error("global");
    for(let J=C;J;J=(J-1)&C){let U=B.filter(b=>b&J).reduce((a,b)=>a|b,0),d=0;for(let S=J;S;S=(S-1)&J)if(sz(S)<=Math.max(1,h-2))d++;if(sz(U)<d+1)throw Error("local capacity");}
   }
  }
 }
}
for(let j=0;j<620;j++){let p=[11,13,17,19,23,29][pick(6)],n=3+pick(Math.min(p-1,12)-2),A=[];while(A.length<n-1){let x=1+pick(p-1);if(!A.includes(x))A.push(x)}let x=(p-A.reduce((a,b)=>a+b,0)%p)%p;if(x&&!A.includes(x))run([...A,x],p)}
console.log(JSON.stringify(results));