let seed=150391;const R=n=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)%n,mod=(x,p)=>(x%p+p)%p;
function sh(a){for(let i=a.length-1;i;i--){let j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function path(a,p){let s=0,h=new Set([0]);for(let x of a){s=mod(s+x,p);if(h.has(s))return false;h.add(s)}return true}
let cnt={valid:0,windows:0,positive:0,adjHole:0,failedBoth:0,universal:0};
for(let p of [13,17,19,23,29,31,37,43,53,61,97])for(let t=0;t<5000;t++){
 let x=1+R(p-1),k=2+R(Math.min(12,p-3));let D=sh(Array.from({length:p-1},(_,i)=>i+1).filter(y=>y!==x&&y!==p-x)).slice(0,k);
 if(!path(D,p))continue;cnt.valid++;
 let P=[0],s=0;for(let d of D){s=mod(s+d,p);P.push(s)}let ix=new Map(P.map((v,i)=>[v,i]));let okBoth=false;
 for(let z of [x,p-x]){
  let f=P.map(v=>ix.get(mod(v+z,p))),holes=f.filter(y=>y===undefined).length,found=false;
  for(let i=0;i<k;i++){let hi=-1,lo=k+1;
   for(let j=i;j<=k;j++){if(f[j]!==undefined){hi=Math.max(hi,f[j]);lo=Math.min(lo,f[j])}
    if(j===i)continue;
    let predicted=lo>i&&hi<j;
    let Dp=[...D.slice(0,i),z,...D.slice(i,j),p-z,...D.slice(j)];let literal=path(Dp,p);cnt.windows++;
    if(predicted!==literal)throw Error('geometry mismatch');
    if(predicted){cnt.positive++;found=true;okBoth=true;if(j===i+1)cnt.adjHole++}
   }
  }
  if(!found){if(holes>Math.ceil((k+1)/2))throw Error('hole count');for(let i=0;i<k;i++)if(f[i]===undefined&&f[i+1]===undefined)throw Error('adjacent hole')}
 }
 if(!okBoth)cnt.failedBoth++;
}
text({cnt,seed})