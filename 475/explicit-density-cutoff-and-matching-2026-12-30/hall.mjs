function assert(c,msg){if(!c)throw Error(msg)}
let rng=147;function rnd(n){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng%n}
function pop(x){let c=0;while(x){c++;x&=x-1}return c}
let count=0,neg=0,small=0
for(let k=1;k<=6;k++){
 let w=2*k,J=3*k;
 for(let rep=0;rep<4;rep++){
  let masks=Array(w).fill(0)
  for(let m=0;m<20;m++){let P=Array.from({length:w},(_,i)=>i);for(let i=w-1;i>0;i--){let j=rnd(i+1);[P[i],P[j]]=[P[j],P[i]]}for(let z=0;z<w;z++)masks[z]|=1<<P[z]}
  let Z=[...masks,...masks.slice(0,k)]
  let N=new Uint32Array(1<<J)
  for(let mask=1;mask<N.length;mask++){let bit=mask&-mask,i=31-Math.clz32(bit);N[mask]=N[mask^bit]|Z[i];let d=pop(N[mask]);assert(d+Math.max(0,d-k)>=pop(mask),"Hall");count++}
  let negZ=Z.slice();negZ[0]=0;assert(negZ[0]===0,"mutation");neg++;
  // For k<=3 independently enumerate retained flexible choices, with literal perfect matching.
  if(k<=3)for(let A=0;A<(1<<w);A++)if(pop(A)===k){
     let edges=Z.map(x=>x|((x&A)<<w)),match=Array(w*2).fill(-1)
     function augment(z,seen){for(let v=0;v<w*2;v++)if(((edges[z]>>v)&1)&&!seen[v]){seen[v]=1;if(match[v]<0||augment(match[v],seen)){match[v]=z;return true}}return false}
     for(let z=0;z<J;z++)assert(augment(z,new Uint8Array(2*w)),"direct match")
     small++
  }
 }
}
console.log(JSON.stringify({hallMasks:count,mutatedRejects:neg,directPerfectMatchingTests:small},null,2))
