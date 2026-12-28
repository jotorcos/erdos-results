// Explicit target barrier via full finite coset and zero-sum-free torsion labels.
let rows=[];for(let q=2;q<=10000;q++){let t=0;while((t+1)*(t+2)/2<q)t++;if(!(t*(t+1)/2<q&&(t+1)*(t+2)/2>=q))throw 't';if(q<=20||q%1000===0)rows.push({q,t,n:q+t})}
let permutations=0,examples=0,mutations=0;
for(let q=2;q<=7;q++){let t=0;while((t+1)*(t+2)/2<q)t++;let A=[...Array.from({length:t},(_,i)=>[0,i+1]),...Array.from({length:q},(_,i)=>[1,i])],n=A.length,L=1<<n;
for(let b=1;b<L;b++){let x=0,y=0;for(let i=0;i<n;i++)if(b>>i&1){x+=A[i][0];y+=A[i][1]}if(!x&&y%q===0)throw 'ZSF'}
function dp(missing){let allowed=new Uint8Array(L);allowed[0]=1;for(let b=1;b<L;b++){let x=0,y=0;for(let i=0;i<n;i++)if(b>>i&1){x+=A[i][0];y+=A[i][1]}if(x===1&&y%q!==missing)continue;for(let u=b;u;u&=u-1)if(allowed[b^(u&-u)]){allowed[b]=1;break}}return allowed[L-1]}
if(dp(-1))throw 'counterexample fail';for(let j=0;j<q;j++){if(!dp(j))throw 'mutation';mutations++}examples++;
if(n<=8){function dfs(b,x,y,hit){if(b===L-1){if(!hit)throw 'missed';permutations++;return}for(let i=0;i<n;i++)if(!(b>>i&1)){let X=x+A[i][0],Y=(y+A[i][1])%q;dfs(b|1<<i,X,Y,hit||X===1)}}dfs(0,0,0,false)}}
console.log(JSON.stringify({examples,permutations,mutations,rows}));