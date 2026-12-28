// Independent search of relaxed q-target covers via uncovered permutations and path DP.
function pc(x){let c=0;while(x){x&=x-1;c++}return c}
function run(n,q){
let all=(1<<n)-1,sub=Array.from({length:all-1},(_,i)=>i+1),fam=[];
function compatible(a,b){return (a&b)!==a&&(a&b)!==b&&!(pc(a)===pc(b)&&pc(a^b)===2)}
function rec(i,chosen,bits){fam.push({chosen:[...chosen],bits});for(let j=i;j<sub.length;j++)if(chosen.every(a=>compatible(a,sub[j])))rec(j+1,[...chosen,sub[j]],bits|(1<<(sub[j]-1)))}
rec(0,[],0);
let perms=[];function dfs(x,prefix){if(x===all){perms.push(prefix);return}for(let j=0;j<n;j++)if(!(x>>j&1)){let y=x|1<<j;dfs(y,y===all?prefix:prefix|1<<(y-1))}}dfs(0,0);
let lists=perms.map(p=>[]),covers=[];for(let i=0;i<fam.length;i++){let c=0n;for(let j=0;j<perms.length;j++)if(fam[i].bits&perms[j]){c|=1n<<BigInt(j);lists[j].push(i)}covers.push(c)}
const ALL=(1n<<BigInt(perms.length))-1n;
function noOrder(bits){let ok=new Uint8Array(all+1);ok[0]=1;for(let b=1;b<=all;b++){if(b!==all&&(bits>>(b-1)&1))continue;for(let s=b;s;s&=s-1)if(ok[b^(s&-s)]){ok[b]=1;break}}return !ok[all]}
function relationWitness(ids){let V=[];for(let id of ids){let a=fam[id].chosen;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){let v=Array.from({length:n},(_,k)=>((a[i]>>k)&1)-((a[j]>>k)&1));V.push(v,v.map(x=>-x))}}for(let x of V)for(let y of V){let z=x.map((v,k)=>v+y[k]);if(z.filter(t=>t===1).length===1&&z.filter(t=>t===-1).length===1&&z.every(t=>Math.abs(t)<=1))return {x,y,z}}for(let x of V)for(let y of V)for(let w of V)for(let a of [1,2]){let z=x.map((v,k)=>a*v+y[k]+w[k]),nz=z.filter(Boolean);if(nz.length===2&&nz[0]===-nz[1]&&Math.abs(nz[0])<=3)return {x,y,w,a,z}}return null}
let found=0,pairs=0,lastTrials=0,witnesses=[];for(let i=0;i<fam.length;i++)for(let j=i;j<fam.length;j++){if(fam[i].bits&fam[j].bits)continue;pairs++;let used=fam[i].bits|fam[j].bits,cv=covers[i]|covers[j];if(q===2){if(cv===ALL){if(!noOrder(used))throw 'DP';found++;witnesses.push([i,j])}continue}
let unc=ALL^cv;let best=null;for(let p=0;p<perms.length;p++)if(unc>>BigInt(p)&1n){if(best===null||lists[p].length<best.length)best=lists[p]}if(best===null)best=Array.from({length:fam.length},(_,k)=>k);
for(let k of best){if(k<j||(fam[k].bits&used))continue;lastTrials++;if((cv|covers[k])!==ALL)continue;let ids=[i,j,k];if(!noOrder(used|fam[k].bits))throw 'DP';let w=relationWitness(ids);if(!w)throw 'missing relation witness';found++;witnesses.push({families:ids.map(x=>fam[x].chosen),w})}
}return{n,q,families:fam.length,perms:perms.length,pairs,lastTrials,found,witnesses}}
console.log(JSON.stringify([run(4,3)]));