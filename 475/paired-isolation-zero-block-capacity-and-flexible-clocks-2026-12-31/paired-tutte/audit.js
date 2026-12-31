// Independent direct disjoint-subset verification of Phase157 central symmetry and mixed-degree
let seed=291213;function rng(n){seed=(Math.imul(seed,1103515245)+12345)>>>0;return seed%n}
function distinct(p,k){let a=[];while(a.length<k){let x=1+rng(p-1);if(!a.includes(x))a.push(x);if(a.length===p-1)break}return a}
function check(p,A,st){
 const n=A.length,full=(1<<n)-1, inv=A.map(x=>A.indexOf(p-x)),U=inv.reduce((s,j,i)=>s|((j===-1)?1<<i:0),0),P=full^U;
 const sums=Array.from({length:full+1},(_,s)=>A.reduce((t,a,i)=>t+(s>>i&1)*a,0)%p);
 const zero=sums.map((sum,s)=>[sum,s]).filter(([sum,s])=>s&&sum===0).map(([_,s])=>s);
 const disjoint=(i,j,c)=>{let avail=full^(1<<i)^(1<<j);let hits=[];for(let s=avail;s;s=(s-1)&avail){if(sums[s]===c){for(let t of hits){st.disjointComparisons++;if(!(s&t))return true}hits.push(s)}}return false};
 const G=Array.from({length:n},()=>Array(n).fill(false));
 const fail=(m)=>{throw Error(JSON.stringify({m,p,A,inv,U,G}))};
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){G[i][j]=G[j][i]=!disjoint(i,j,p-A[i])&&!disjoint(i,j,p-A[j]);st.graphPairs++}
 st.sets++;
 for(let i=0;i<n;i++){let o=inv[i];if(o<0)continue;
   let J=0;for(let j=0;j<n;j++)if((U>>j&1)&&G[i][j])J|=1<<j;
   for(let j=0;j<n;j++)if(inv[j]>=0&&j!==o&&j!==i){st.centralComparisons++;if(G[i][j]!==G[o][inv[j]])fail("central");
    if(G[i][j]&&(!G[i][o]||!G[j][inv[j]]))fail("inverse necessity")}
   if(!G[i][o]){let di=G[i].filter(Boolean).length,dj=G[o].filter(Boolean).length;if(di&&dj)fail("isolation");
    if(di&&J){if(di!==J.toString(2).replace(/0/g,'').length)fail("paired neighbor");st.mixedActive++;
     if(!st.strictMixed)st.strictMixed={p,A,x:A[i],neighbor:A.filter((a,j)=>J>>j&1)};
     const hits=zero.filter(s=>(s&(1<<o))&&!(s&(1<<i)));
     for(let H of hits){st.zeroAvoidance++;if(H&J)fail("avoidance")}
     const pack=[];for(let s of hits)if(!pack.some(t=>t&s&~(1<<o)))pack.push(s); // lower-bound only; separate exact witness check
     let witnesses=hits.some((s,j)=>hits.slice(0,j).some(t=>(t&s)===(1<<o)));if(!witnesses)fail("no witness at opposite");
     for(let D of zero)if(!(D&P)&&(D&J)){st.zeroDBounds++;let left=D&~J,cap=left.toString(2).replace(/0/g,'').length;if(cap<2||cap<pack.length)fail("packing cap");if(cap===2)st.tightDBounds++;
       for(let H of hits)if(!(H&left))fail("transversal bound");
     }
    }
   }
 }
}
let st={sets:0,graphPairs:0,disjointComparisons:0,centralComparisons:0,mixedActive:0,zeroAvoidance:0,zeroDBounds:0,tightDBounds:0,strictMixed:null};
for(let p of [5,7,11])for(let s=1;s<(1<<(p-1));s++){let A=Array.from({length:p-1},(_,i)=>i+1).filter((a,i)=>s>>i&1);if(A.reduce((a,b)=>a+b,0)%p===0)check(p,A,st)}
for(let p of [13,17,19,23,29,31,37,41,43,47,53])for(let it=0;it<300;it++){let A=distinct(p,2+rng(8));let x=(p-A.reduce((a,b)=>a+b,0)%p)%p;if(x&&!A.includes(x))check(p,A.concat(x),st)}
console.log(JSON.stringify(st));
