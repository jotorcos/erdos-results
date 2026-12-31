function exactNoLocal(n,cap=100000000){
 let all=(1<<n)-1,adj=Array.from({length:n},(_,i)=>(1<<i)|(1<<((i+1)%n))|(1<<((i+n-1)%n))),p=new Int16Array(n);p.fill(-1);let nodes=0,assignments=0,cyclePrunes=0,emptyPrunes=0,capHit=false,solutions=[],offsetBranches=[];
 function hasCycle(start){function walk(i,taken){let c=p[i];if(c<0)return false;for(let j of [c,(c+n-1)%n]){if(j===start)return true;if(taken&adj[j])continue;if(walk(j,taken|1<<j))return true}return false}return walk(start,1<<start)}
 for(let d0=4;d0<=n-3;d0+=2){if(capHit)break;let allowed=Array(n).fill(0);for(let i=0;i<n;i++)for(let d=d0;d<=n-3;d+=2)allowed[i]|=1<<((i+d)%n);let start=nodes,prune=cyclePrunes;p[0]=d0;
 function rec(assigned,used){if(++nodes>cap){capHit=true;return}if(assigned===all){solutions.push(Array.from(p));return}let choose=-1,avail=0,min=n+1;
  for(let i=1;i<n;i++)if(!(assigned>>i&1)){let a=allowed[i]&~used,b=0;for(let j=a;j;j&=j-1){let bit=j&-j,v=31-Math.clz32(bit),z=(v+n-1)%n;
    // immediate two-edge directed cycle with an assigned disjoint edge
    let bad=false;for(let k of [v,z])if(p[k]>=0&&!(adj[i]>>k&1)&&(p[k]===i||p[k]===(i+1)%n)){bad=true;break}if(!bad)b|=bit}
   let m=0;for(let j=b;j;j&=j-1)m++;if(!m){emptyPrunes++;return}if(m<min){min=m;choose=i;avail=b;if(m===1)break}}
  for(let j=avail;j&&!capHit;j&=j-1){let bit=j&-j,v=31-Math.clz32(bit);p[choose]=v;assignments++;if(hasCycle(choose))cyclePrunes++;else rec(assigned|1<<choose,used|bit);p[choose]=-1}
 }
 rec(1,1<<d0);p[0]=-1;offsetBranches.push({d0,nodes:nodes-start,cyclePrunes:cyclePrunes-prune})
 }
 return {n,nodes,assignments,cyclePrunes,emptyPrunes,capHit,solutions,offsetBranches}
}
for(let n of (process.argv.slice(2).length?process.argv.slice(2).map(Number):[7,9,11,13,15,17,19,21]))console.log(JSON.stringify(exactNoLocal(n,50000000)))
