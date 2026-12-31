
function exactNoLocalAudit(n){
 const ALL=(1<<n)-1, M=Array.from({length:n},()=>[]);
 for(let mask=1;mask<=ALL;mask++){
  if((mask&(mask<<1))||((mask&1)&&(mask>>(n-1)&1))||!(mask&(mask-1)))continue;
  const endpoints=mask|((mask<<1)&ALL)|(mask>>(n-1));
  for(let m=mask;m;m&=m-1)M[31-Math.clz32(m&-m)].push([mask,endpoints]);
 }
 let nodes=0,assignments=0,closedPrunes=0,emptyPrunes=0,solutions=[],offsetBranches=[];
 for(let d0=4;d0<=n-3;d0+=2){
  const allowed=Array(n).fill(0),values=new Int16Array(n);values.fill(-1);
  for(let color=0;color<n;color++)for(let d=d0;d<=n-3;d+=2)allowed[color]|=1<<((color+n-d)%n);
  const fixed=(n-d0)%n;values[fixed]=0;
  let start=nodes,prunes=closedPrunes,ass=assignments;
  function closes(row,rows){for(const [mask,endpoints] of M[row]){
   if((rows&mask)!==mask)continue;
   let all=true;for(let m=mask;m;m&=m-1){const edge=31-Math.clz32(m&-m);if(!(endpoints>>values[edge]&1)){all=false;break}}
   if(all)return true;
  }return false}
  function rec(colors,rows){
   nodes++;if(colors===ALL){solutions.push(Array.from(values));return}
   let chosen=-1,avail=0,min=n+1;
   for(let color=1;color<n;color++)if(!(colors>>color&1)){
    let a=allowed[color]&~rows;if(!a){emptyPrunes++;return}
    let k=0;for(let m=a;m;m&=m-1)k++;if(k<min){min=k;chosen=color;avail=a;if(k===1)break}
   }
   for(let a=avail;a;a&=a-1){
    const bit=a&-a,row=31-Math.clz32(bit);values[row]=chosen;assignments++;
    if(closes(row,rows|bit))closedPrunes++;else rec(colors|1<<chosen,rows|bit);
    values[row]=-1;
   }
  }
  rec(1,1<<fixed);
  offsetBranches.push({d0,nodes:nodes-start,assignments:assignments-ass,closedPrunes:closedPrunes-prunes});
 }
 return {n,nodes,assignments,closedPrunes,emptyPrunes,solutions,offsetBranches};
}
console.log(JSON.stringify([7,9,11,13,15,17].map(n=>exactNoLocalAudit(n))));