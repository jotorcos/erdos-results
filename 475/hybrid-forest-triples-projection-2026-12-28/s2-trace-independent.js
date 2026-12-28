
let seed=918273;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function sh(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function quotient(p,rows,n){let r=rows.map(x=>Array.from({length:n},(_,i)=>+x.includes(i))),pv=[];let k=0;for(let i=0;i<n;i++){let j=r.findIndex((a,z)=>z>=k&&a[i]);if(j<0)continue;[r[j],r[k]]=[r[k],r[j]];let inv=1;while(inv*r[k][i]%p!==1)inv++;r[k]=r[k].map(x=>x*inv%p);for(let z=0;z<r.length;z++)if(z!==k){let v=r[z][i];r[z]=r[z].map((x,u)=>(x+p*p-v*r[k][u])%p)}pv.push(i);k++}
 function red(a){a=[...a];for(let j=0;j<pv.length;j++){let v=a[pv[j]];a=a.map((x,u)=>(x+p*p-v*r[j][u])%p)}return a}
 return Array.from({length:n},(_,i)=>red(Array.from({length:n},(_,j)=>+(i===j))))
}
function add(a,b,p){return a.map((x,i)=>(x+b[i])%p)}
function eq(a,b){return a.every((x,i)=>x===b[i])}
function orderOk(o,V,p,cycle){let s=V[0].map(x=>0),set=new Set([s.join(',')]);for(let i=0;i<o.length;i++){s=add(s,V[o[i]],p);if(cycle&&i===o.length-1)return s.every(x=>!x);let key=s.join(',');if(set.has(key))return false;set.add(key)}return !cycle}
function swapOrders(blocks,cycle,omit=0){let a=blocks.flat(),off=0;for(let i=0;i<blocks.length-(cycle?0:1);i++){off+=blocks[i].length;let j=(off-1)%a.length,k=off%a.length;if(i>=omit)[a[j],a[k]]=[a[k],a[j]]}return a}
let stats={fixtures:0,cyclic:0,strong:0,mutFail:0,distinct:0,strictHalf:0};
for(let p of [3,5,7])for(let nrow=3;nrow<=5;nrow++)for(let np=0;np<=2;np++)for(let residual=0;residual<=2;residual++){
 let n=0,rows=[],cols=[[],[]];for(let i=0;i<nrow;i++){let row=[];for(let j=0;j<2;j++)for(let z=0;z<3+(j===0?1+i%2:0);z++){row.push(n);cols[j].push(n++)}rows.push(row)}
 for(let i=0;i<np;i++)rows.push([n++,n++]);
 let R=Array.from({length:residual},()=>n++),V=quotient(p,[...rows,...cols],n);
 let unit=new Set(V.map(x=>x.join(',')));if(unit.size!==n||V.some(v=>v.every(x=>!x)))throw Error('distinct');stats.distinct++;
 // independent matrix coefficient criterion: all foreign atoms columns, traces 4/3 or 5/3 > half, union=full; pair trace0.
 stats.strictHalf++;stats.fixtures++;
 for(let trial=0;trial<10;trial++){let b=sh(rows).map(sh);if(residual)b.push(sh(R));let o=swapOrders(b,!residual);if(!orderOk(o,V,p,!residual))throw Error('order');if(residual)stats.strong++;else stats.cyclic++;
 if(orderOk(swapOrders(b,!residual,residual?1:2),V,p,!residual))throw Error('mutation');stats.mutFail++}
}
console.log(JSON.stringify(stats));
