// Direct finite cyclic controls, distinct labels, exhaustive prefix permutations.
let rows=[];for(let [q,M] of [[4,5],[5,7],[6,7],[7,11]]){let t=0;while((t+1)*(t+2)/2<q)t++;let mod=q*M,K=Array.from({length:q},(_,i)=>1+M*i),R=[...Array.from({length:t},(_,i)=>M*(i+1)),...K],n=R.length,L=1<<n,s=new Int32Array(L);for(let b=1;b<L;b++){let bit=b&-b,i=31-Math.clz32(bit);s[b]=(s[b^bit]+R[i])%mod;if(!s[b])throw 'ZSF'}if(K.includes(s[L-1])||K.includes(0))throw 'targets';
function dp(K0){let a=new Uint8Array(L);a[0]=1;for(let b=1;b<L;b++){if(K0.includes(s[b]))continue;for(let c=b;c;c&=c-1)if(a[b^(c&-c)]){a[b]=1;break}}return a[L-1]}
if(dp(K))throw 'counter';for(let x of K)if(!dp(K.filter(y=>y!==x)))throw 'mutation';rows.push({mod,R,K,sets:L-1,mutations:q})}
console.log(JSON.stringify(rows));