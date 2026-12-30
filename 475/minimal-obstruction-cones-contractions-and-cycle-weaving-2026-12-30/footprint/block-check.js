const mod=(a,p)=>(a%p+p)%p;
let seed=345150;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function verts(a,p){let s=0;return a.map(x=>{let v=s;s=mod(s+x,p);return v})}
function atom(a,p){let m=a.length;for(let mask=1;mask<(1<<m)-1;mask++){let s=0;for(let i=0;i<m;i++)if(mask>>i&1)s+=a[i];if(s%p===0)return false}return a.reduce((x,y)=>x+y,0)%p===0}
function zeroSet(pool,n,p){const a=shuffle(pool.slice()).slice(0,n-1),s=mod(-a.reduce((x,y)=>x+y,0),p);return pool.includes(s)&&!a.includes(s)?[...a,s]:null}
function bin(mask){let c=0;while(mask){c++;mask&=mask-1}return c;}
function dpBlock(D,t,U,p){let N=1<<D.length,S=Array(N).fill(0),f=Array(N).fill(Infinity),prev=Array(N).fill(-1);f[0]=0;
 for(let mask=1;mask<N;mask++){let i=0;while(!(mask>>i&1))i++;S[mask]=mod(S[mask^(1<<i)]+D[i],p);let hit=mask===N-1?0:+U.has(mod(t+S[mask],p));for(let j=0;j<D.length;j++)if(mask>>j&1){let v=f[mask^(1<<j)]+hit;if(v<f[mask]){f[mask]=v;prev[mask]=j}}}
 let a=[],x=N-1;while(x){let j=prev[x];a.unshift(D[j]);x^=1<<j}return [f[N-1]+(+U.has(t)),a]
}
function verify(D,B,p){let U=new Set(verts(B,p)),k=D.length,m=B.length;
 let W=D.map(a=>D.map(b=>[...U].filter(x=>!U.has(mod(x+a-b,p))).length)),memo=new Map();function matching(mask){if(!mask)return 0;if(memo.has(mask))return memo.get(mask);let i=0;while(!(mask>>i&1))i++;let r=mask^(1<<i),ans=bin(mask)%2?matching(r):-1;for(let j=i+1;j<k;j++)if(r>>j&1)ans=Math.max(ans,W[i][j]+matching(r^(1<<j)));memo.set(mask,ans);return ans}
 let bestPair=k*m-matching((1<<k)-1);
 // chunk 3 or 4, test minimum in independent literal enumeration
 let blocks=[];for(let i=0;i<k;){let h=Math.min(k-i,4);if(k-i===5)h=3;blocks.push(D.slice(i,i+h));i+=h}
 let total=0,best=Infinity,wit,bcount=0;
 for(let t=0;t<p;t++){let s=t,r=0,a=[];for(let block of blocks){let [c,w]=dpBlock(block,s,U,p);r+=c;bcount++;a.push(...w);s=mod(s+block.reduce((x,y)=>x+y),p);if(checkLiteral){let v=Infinity;function rec(b,i){if(i===b.length){let z=verts(b,p).filter(x=>U.has(mod(x+mod(s-b.reduce((x,y)=>x+y),p),p))).length;v=Math.min(v,z);return}for(let j=i;j<b.length;j++){[b[j],b[i]]=[b[i],b[j]];rec(b,i+1);[b[j],b[i]]=[b[i],b[j]]}}
 rec(block.slice(),0);if(v!==c)throw Error('min');}}
 if(verts(a,p).filter(x=>U.has(mod(t+x,p))).length!==r)throw Error('word');total+=r;if(r<best){best=r;wit=[a,t]}
 }
 return {total,bestPair,best,wit,bcount}
}
let tests=0,strict=0,lit=0,states=0,fixtures=[],checkLiteral=true;
for(let p of [13,17,19,23,29,31,37,41,53,71,97]){let pool=Array.from({length:p-1},(_,i)=>i+1);
 for(let z=0;z<2000;z++){
 let k=4+rnd(Math.min(9,p-4)-3),m=3+rnd(p-k-3),D=zeroSet(pool,k,p);if(!D||!atom(D,p))continue;let B=zeroSet(pool.filter(x=>!D.includes(x)),m,p);if(!B)continue;let tries=0;while(new Set(verts(B,p)).size!==m&&tries++<50)shuffle(B);if(new Set(verts(B,p)).size!==m)continue;
 checkLiteral=tests<200;let r=verify(D,B,p);tests++;states+=r.bcount;if(checkLiteral)lit+=r.bcount;if(r.total<2*p&&r.bestPair>=2*p){strict++;if(fixtures.length<3)fixtures.push({p,D,B,...r})}
 }}
text({tests,strict,lit,states,fixtures,seed});