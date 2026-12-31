let state=203;function rnd(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return (state>>>8)%n}function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
let stats={sets:0,zeroMasks:0,witnessEdges:0,partialPairCases:0,selfInverseSets:0,orders:0,assignments:0,certs:0,defectiveCerts:0,repeatedSpareCerts:0,multiPairs:0,multiRunCerts:0,maxDefect:0};
for(let dims of [[7],[9],[11],[12],[13],[15],[2,4],[2,5],[2,6],[3,3],[3,4],[2,2,3],[2,2,4]]){
 let N=dims.reduce((a,b)=>a*b,1),coords=Array.from({length:N},(_,x)=>dims.map(d=>{let y=x%d;x=Math.floor(x/d);return y})),enc=v=>{let z=0,m=1;for(let i=0;i<dims.length;i++){z+=v[i]*m;m*=dims[i]}return z},plus=Array.from({length:N},(_,a)=>Array.from({length:N},(_,b)=>enc(dims.map((d,i)=>(coords[a][i]+coords[b][i])%d)))),neg=coords.map(v=>enc(v.map((x,i)=>(dims[i]-x)%dims[i])));
 function good(w){let sum=0,s=new Set([0]);for(let i=0;i<w.length;i++){sum=plus[sum][w[i]];if(s.has(sum)&&!(i===w.length-1&&sum===0))return false;s.add(sum)}return sum===0&&new Set(w).size===w.length&&w.every(Boolean)}
 for(let mask=1;mask<(1<<(N-1));mask++){
  if(N>13&&rnd(5)!==0)continue;
  let A=Array.from({length:N-1},(_,i)=>i+1).filter(x=>mask>>(x-1)&1),sum=A.reduce((z,x)=>plus[z][x],0);if(sum||A.length<4||A.length>12)continue;
  let inv=A.map(x=>A.indexOf(neg[x])),pairs=[];for(let i=0;i<A.length;i++)if(inv[i]>i)pairs.push([i,inv[i]]);if(!pairs.length)continue;
  let allPairs=pairs.length;if(pairs.length>1&&rnd(3)===0)pairs.splice(rnd(pairs.length),1);
  let picked=new Set(pairs.flat()),U=A.map((x,i)=>i).filter(i=>!picked.has(i));if(U.length<2)continue;
  stats.sets++;if(pairs.length<allPairs)stats.partialPairCases++;if(U.some(i=>inv[i]===i))stats.selfInverseSets++;
  let sums=new Uint32Array(1<<A.length),zero=[],atoms=[];
  for(let b=1;b<sums.length;b++){let bit=b&-b,i=31-Math.clz32(bit);sums[b]=plus[sums[b-bit]][A[i]];if(!sums[b]){zero.push(b);if(!atoms.some(t=>(t&b)===t))atoms.push(b)}}stats.zeroMasks+=zero.length;
  function edge(x,y){for(let i=0;i<atoms.length;i++)for(let j=0;j<i;j++){let v=atoms[i]&atoms[j],w=atoms[i]|atoms[j];if(v===(1<<x)&&!(w>>y&1))return false;if(v===(1<<y)&&!(w>>x&1))return false;}return true;}
  let neigh=A.map((_,x)=>U.filter(y=>edge(x,y)));
  for(let pair of pairs)for(let x of pair)for(let y of neigh[x]){stats.witnessEdges++;for(let b of zero){if((b>>x&1)&&!(b>>inv[x]&1)&&!(b>>y&1))throw Error('mandatory positive');if(!(b>>x&1)&&(b>>inv[x]&1)&&(b>>y&1))throw Error('mandatory negative')}}
  if(pairs.some(pair=>pair.every(x=>neigh[x].length<2)))continue;
  for(let trial=0;trial<4;trial++){
   let Q=shuffle(U.slice()),r=Q.length,v=[0];for(let x of Q)v.push(plus[v.at(-1)][A[x]]);let d=r-new Set(v.slice(0,-1)).size;stats.maxDefect=Math.max(stats.maxDefect,d);stats.orders++;
   for(let rot=0;rot<r;rot++){
    let L=Q.slice(rot).concat(Q.slice(0,rot)),V=[0];for(let x of L)V.push(plus[V.at(-1)][A[x]]);
    let repeat=[];for(let i=0;i<V.length;i++){let j=V.indexOf(V[i],i+1);if(j>=0&&!(i===0&&j===r))repeat.push([i,j]);}
    if(repeat.length!==d+(V.slice(1,-1).includes(0)?1:0))throw Error('repeat count');
    let C=pairs.map(pair=>pair.flatMap(x=>Array.from({length:r-1},(_,i)=>i+1).filter(g=>neigh[x].includes(L[g-1])&&neigh[x].includes(L[g])).map(g=>({x,g}))));
    if(C.some(c=>!c.length))continue;
    let chosen=[];
    function dfs(i){
     if(i<C.length){for(let t of C[i]){chosen.push(t);dfs(i+1);chosen.pop()}return;}
     stats.assignments++;if(repeat.some(([a,b])=>!chosen.some(t=>a<t.g&&t.g<b)))return;
     let B=Array.from({length:r+1},()=>[]);for(let t of chosen)B[t.g].push(t.x);for(let g=1;g<r;g++)shuffle(B[g]);
     let pos=B.flat(),w=[];for(let j=0;j<r;j++){w.push(A[L[j]],...B[j+1].map(x=>A[inv[x]]))}if(!d)shuffle(pos);w.push(...pos.map(x=>A[x]));
     if(!good(w)||w.length!==A.length)throw Error(JSON.stringify({dims,A,L,V,repeat,chosen,w}));stats.certs++;if(d)stats.defectiveCerts++;if(V.slice(1,-1).includes(0))stats.repeatedSpareCerts++;if(pairs.length>1)stats.multiPairs++;if(B.some(x=>x.length>1))stats.multiRunCerts++;
    }dfs(0);
   }
  }
 }
}
console.log(JSON.stringify(stats))
