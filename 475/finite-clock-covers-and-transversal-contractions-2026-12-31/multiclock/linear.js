// Prime atom near half: linear lower bound and finite coverage checks.
function prime(n){for(let d=2;d*d<=n;d++)if(n%d===0)return false;return n>1}
function mod(a,q){return((a%q)+q)%q}
function pop(a){let k=0;while(a){a&=a-1;k++}return k}
let out=[];for(let n of [4,6,8,10,12,16]){
 let q=2*(n-1)**2+1;while(!prime(q))q+=2;
 let d=Array.from({length:n-1},(_,i)=>2*i+1).concat(-((n-1)**2)),r=d.map(x=>(q+x)/2),A=r.map(x=>mod((q+1)/2*x,q));if(new Set(A).size!==n||A.reduce((s,x)=>s+x,0)%q)throw Error('not atom total');
 let u=[],sums=[],both=[],valid=0,all=(1<<n)-1;
 for(let m=1;m<all;m++){let s=0;for(let i=0;i<n;i++)if(m&(1<<i))s+=d[i];let a=0,R=0;for(let i=0;i<n;i++)if(m&(1<<i)){a+=A[i];R+=r[i]}
 if(a%q===0)throw Error('proper zero');valid++;
 if(m<(1<<(n-1)))u.push({m,R,size:pop(m)});
 }
 // Full family over all balanced bit vectors only n<=12; larger test just all subsets.
 let row={n,q,A,properNonzeroSubsets:valid,provedLower:Math.ceil(n/4),strongBothLower:n/2};let U=[...Array(n/2).keys()],V=[0,1,...Array.from({length:n/2-2},(_,i)=>n/2+i)],Y=U.slice(),pathMasks=[sumMask(Y)],del=U.filter(x=>!V.includes(x)),add=V.filter(x=>!U.includes(x));function sumMask(arr){return arr.reduce((z,i)=>z|(1<<i),0)}for(let i=0;i<del.length;i++){Y[Y.indexOf(del[i])]=add[i];if(i%2===1||i===del.length-1)pathMasks.push(sumMask(Y))}if(pathMasks.length!==Math.ceil(n/4))throw Error('construct count');for(let m=1;m<all;m++){let A0=0;for(let i=0;i<n;i++)if(m&(1<<i))A0+=A[i];let pass=pathMasks.some(y=>{let b=0;for(let i=0;i<n;i++)if(m&(1<<i))b+=Math.floor(2*A[i]/q)+((y>>i)&1);let e=2*A0-q*b;return Math.abs(e)<q&&(e!==0||b%2!==0)});if(!pass)throw Error('literal sharp construction')}row.explicitSharpMasks=pathMasks;
 if(n<=12){let cover=[],maskAll=(1n<<BigInt(u.length))-1n;
 for(let y=0;y<=all;y++)if(pop(y)===n/2){let z=0n;for(let i=0;i<u.length;i++){let {m,R,size}=u[i],up=pop(y&m),E=R-q*up;if(Math.abs(E)<q){z|=1n<<BigInt(i);if(size%2===0&&up!==size/2&&up!==size/2+1)throw Error('even uncovered algebra')}}cover.push({y,z})}
 const popBig=x=>{let k=0;while(x){x&=x-1n;k++}return k};
 let missing=maskAll,chosen=[];while(missing){let best=null,count=0;for(let c of cover){let ct=popBig(c.z&missing);if(ct>count){count=ct;best=c}}if(!best)throw Error('no cover');chosen.push(best.y);missing&=~best.z}
 row.modelsExhausted=cover.length;row.greedyUpper=chosen.length;row.witnessMasks=chosen;
 // exact min via direct fixed K=1,2,3 combinations, cap 500k nodes and stop on hit.
 let min=null,nodes=0,cap=500000,exactWitness=[],path=[];function dfs(k,i,remaining){if(!remaining){exactWitness=path.slice();return true;}if(!k||i>=cover.length||nodes>=cap)return false;for(;i<cover.length&&nodes<cap;i++){nodes++;path.push(cover[i].y);if(dfs(k-1,i+1,remaining&~cover[i].z))return true;path.pop()}return false}
 for(let k=row.provedLower;k<=Math.min(3,chosen.length);k++){nodes=0;let hit=dfs(k,0,maskAll);if(hit){min=k;break}if(nodes>=cap)break}row.exactMinimumThrough3=min;row.exactWitness=exactWitness;row.lastSearchNodes=nodes;if(min!==null){for(let m=1;m<all;m++){let A0=0;for(let i=0;i<n;i++)if(m&(1<<i))A0+=A[i];let pass=exactWitness.some(y=>{let b=0;for(let i=0;i<n;i++)if(m&(1<<i))b+=Math.floor(2*A[i]/q)+((y>>i)&1);let e=2*A0-q*b;return Math.abs(e)<q&&(e!==0||b%2!==0)});if(!pass)throw Error('literal witness')}}
 }out.push(row)
}console.log(JSON.stringify(out,null,2))
