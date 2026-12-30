// Independent HP enumeration; hosted JS (no packages)
// Flow by leaf elimination, not prior checker. 
const P=1009, mod=x=>(x%P+P)%P;
const per=[[6,3,5,4,7,2,1,0],[0,4,3,6,2,1,7,5],[3,7,4,2,1,0,5,6]];
let edges=[], terminals=[];
for(let c=0;c<3;c++)for(let u=0;u<8;u++){let v=8+per[c][u];if((c===0&&u===3)||(c===1&&u===6)||(c===2&&u===5)){terminals.push([u,c],[v,c]);continue;}edges.push([u,v,c])}
let cnt=[0,0,0], terminalMask=0;for(let mask=1;mask<65535;mask++){let cut=edges.filter(([u,v])=>((mask>>u)&1)!==((mask>>v)&1)).length;if(cut<3)cnt[cut]++;if(cut===2&&!terminals.some(([u])=>mask===(1<<u)||mask===(65535^(1<<u))))throw 'nonterminal cut'}
let seen=new Set([0]),tree=[],free=[];
while(seen.size<16){let i=edges.findIndex(([u,v])=>seen.has(u)!==seen.has(v));if(i<0)throw 'disconnected';tree.push(i);seen.add(edges[i][0]);seen.add(edges[i][1]);}
for(let i=0;i<edges.length;i++)if(!tree.includes(i))free.push(i);
function solve(labels,fs){const b=Array(16).fill(0),x=Array(21).fill(0),T=[...tree];for(let j=0;j<labels.length;j++)b[terminals[j][0]]=mod(-labels[j]);b[0]=mod(labels.reduce((a,b)=>a+b,0));
 for(let k=0;k<free.length;k++){let i=free[k],[u,v]=edges[i],w=mod(fs[k]);x[i]=w;b[u]=mod(b[u]-w);b[v]=mod(b[v]+w)}
 while(T.length){let leaf=-1;for(let v=1;v<16;v++)if(T.filter(i=>edges[i][0]===v||edges[i][1]===v).length===1){leaf=v;break;}if(leaf<0)throw 'leaf';let j=T.findIndex(i=>edges[i][0]===leaf||edges[i][1]===leaf),i=T.splice(j,1)[0],[u,v]=edges[i];x[i]=mod((leaf===u?1:-1)*b[leaf]);b[u]=mod(b[u]-x[i]);b[v]=mod(b[v]+x[i]);}
 if(b.some(v=>v))throw 'divergence';return x
}
const base=solve([0,0,0,0,0,0],Array(6).fill(0)),basis=free.map((_,j)=>solve([0,0,0,0,0,0],free.map((_,k)=>+(k===j))));
if(base.some(Boolean))throw 'base';
let constant=[],variable=0;for(let i=0;i<21;i++){if(basis.every(b=>b[i]===0))throw 'fixed coordinate';for(let j=i+1;j<21;j++)for(let sign of [-1,1]){if(basis.every(b=>mod(b[i]+sign*b[j])===0))constant.push([i,j,sign]);else variable++}}
let tested=0,divtests=0;for(let it=0;it<3000;it++){let lab=Array.from({length:6},(_,j)=>1+(it*37+j*97+j*j*it)%1008);let f=free.map((_,j)=>(it*it+313*j+41*it*j)%P),x=solve(lab,f);for(let [i,j,s] of constant){if(mod(x[i]+s*x[j])===0)throw 'const zero';tested++}let sums=Array(16).fill(0);for(let i=0;i<21;i++){let [u,v]=edges[i];sums[u]=mod(sums[u]+x[i]);sums[v]=mod(sums[v]-x[i]);}terminals.forEach(([u],j)=>sums[u]=mod(sums[u]+lab[j]));if(sums[0]!==mod(lab.reduce((a,b)=>a+b,0))||sums.slice(1).some(Boolean))throw 'bad triple';divtests+=16}
let switchChecks=0;for(let p of [7,11,17,29]){let M=x=>(x%p+p)%p;for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(a!==b)for(let c=1;c<p;c++){let d=M(a+b-c);if(!d||new Set([a,b,c,d]).size!==4)continue;for(let t=0;t<p;t++){let u=t,v=M(t+a-d),r=M(-a-t),z=M(-c-t);if([a+u+r,b+v+z,c+u+z,d+v+r].some(x=>M(x)))throw 'switch';switchChecks++}}}
text({cuts:65534,cut_lt3:cnt,tree:tree.length,free:free.length,constant,variable,constantNonzeroTests:tested,divergenceNodeTests:divtests,switchChecks});