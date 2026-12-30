const text = console.log;
let seed=2918327;
const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
const pow=(b,e)=>BigInt(b)**BigInt(e);
let graphs=0,vertices=0,pairs=0,masks=0,checks=0,worst=0,variance=0;
for(let trial=0;trial<600;trial++){
 const N=3+rand(5),edges=[],seen=new Set();
 const raw=[];
 for(let a=0;a<N;a++)for(let b=0;b<N;b++)for(let c=0;c<N;c++)raw.push([a,b+N,c+2*N]);
 while(raw.length && edges.length<12){let i=rand(raw.length),e=raw.splice(i,1)[0];if(rand(4)===0)continue;let ks=[e[0]+','+e[1],e[0]+','+e[2],e[1]+','+e[2]];if(ks.some(k=>seen.has(k)))continue;for(let k of ks)seen.add(k);edges.push(e);}
 let inc=Array.from({length:3*N},(_,v)=>edges.flatMap((e,i)=>e.includes(v)?[i]:[])),d=inc.map(x=>x.length),D=Math.max(...d);
 graphs++;
 for(let v=0;v<3*N;v++){
 if(!d[v])continue;vertices++;
 let es=edges.filter(e=>e.includes(v)).map(e=>e.filter(u=>u!==v));
 let others=edges.filter(e=>!e.includes(v)),m=others.length,L=m+4*(D+1),den=pow(3,L);
 let list=[];
 for(let i=0;i<es.length;i++){list.push({vs:es[i],pair:false});for(let j=i+1;j<es.length;j++){list.push({vs:[...es[i],...es[j]],pair:true});pairs++}}
 let sums=list.map(()=>0n);
 for(let mask=0;mask<2**m;mask++){
 masks++;let hit=new Set(),on=0;
 for(let j=0;j<m;j++)if(mask>>j&1){on++;for(let u of others[j])hit.add(u)}
 let w=pow(2,m-on);
 for(let k=0;k<list.length;k++){let vs=list[k].vs;if(vs.some(u=>hit.has(u)))continue;let e=vs.reduce((s,u)=>s+D+1-d[u],0);sums[k]+=w*pow(2,e)*pow(3,L-m-e);}
 }
 let mean=0n,second=0n;
 for(let k=0;k<list.length;k++){
 let vs=list[k].vs,distinct=others.filter(e=>e.some(u=>vs.includes(u))).length;
 let total=distinct+vs.reduce((s,u)=>s+D+1-d[u],0),want=pow(2,total)*pow(3,L-total);
 if(sums[k]!==want)throw Error('enumeration mismatch');
 if(!list[k].pair){let e=2*D;if(want!==pow(2,e)*pow(3,L-e))throw Error('one edge mismatch');mean+=want;second+=want;}
 else second+=2n*want;
 checks++;
 }
 let test=pow(2,2*D)*pow(3,L-2*D)*BigInt(d[v]);if(mean!==test)throw Error('mean mismatch');
 let varNum=second*den-mean*mean;if(varNum<0)throw Error('variance negative');
 let denom=den*den;
 // Bound using actual mark and coin Bernoulli probabilities, overestimate each coin by 1
 // mark influences <=3, coin influences <=1; thus variance <=3*relevant_mark_count+2*d[v].
 let V=3*m+2*d[v];if(varNum>BigInt(V)*denom)throw Error('variance bound');
 variance++;worst=Math.max(worst,Number(varNum)/Number(denom)/V);
 }
}
text({graphs,vertices,pairs,masks,checks,variance,worst,seed});
