
let seed=917311;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function sh(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
let stats=[];
for(let D of [3,4]){let cells=3**D,axis=Array.from({length:D},(_,i)=>3**i),coords=x=>axis.map(a=>Math.floor(x/a)%3);let ix=[],groups=Array.from({length:3},()=>[]);for(let x=0;x<cells;x++){let k=coords(x),arr=[];for(let i=0;i<(3*3**k.filter(x=>x===0).length);i++){arr.push(ix.length);groups[k[0]].push(ix.length);ix.push(x)}}
let reps=Array.from({length:cells},(_,x)=>ix.indexOf(x)),N=ix.length,labels=Array(N).fill(0n),base=BigInt(D+1),weight=1n,rows=0;
function add(terms){let m=new Map();for(let [i,c] of terms)m.set(i,(m.get(i)||0)+c);for(let [i,c] of m)labels[i]+=weight*BigInt(c);weight*=base;rows++}
for(let i=0;i<N;i++)if(i!==reps[ix[i]])add([[i,1],[reps[ix[i]],-1]]);
for(let x=0;x<cells;x++){let k=coords(x);if(k.filter(Boolean).length<2)continue;add([[reps[x],1],...axis.map((a,j)=>[reps[k[j]*a],-1]),[reps[0],D-1]])}
let P=(1n<<BigInt({3:1279,4:4423}[D]))-1n;if(P<=weight-1n)throw Error('prime bound');let mod=z=>(z%P+P)%P, A=labels.map(mod);if(new Set(A).size!==N||A.includes(0n))throw Error('unit');let largest=0;for(let i=0;i<D;i++)for(let v=0;v<3;v++){let s=0n,k=0;for(let y=0;y<N;y++)if(coords(ix[y])[i]===v){s+=labels[y];if(coords(ix[y])[0]===0)k++}if(s!==0n)throw Error('slice sum');if(i!==0)largest=Math.max(k,largest)}
if(largest*5!==groups[0].length*3)throw Error('not strict'); for(let i=0;i<D;i++)for(let j=0;j<D;j++)if(i!==j)for(let v=0;v<3;v++){let m=0,k=0;for(let y=0;y<N;y++){let c=coords(ix[y]);if(c[i]===v){m++;if(c[j]===0)k++}}if(5*k!==3*m)throw Error('alternate axis half cap');}let good=0,bad=0;
function check(arr){let s=0n,seen=new Set([0n]);for(let i=0;i<arr.length;i++){s=mod(s+A[arr[i]]);if(i===arr.length-1)return s===0n;if(seen.has(s))return false;seen.add(s)}}
for(let q=0;q<30;q++){let g=sh(groups).map(sh),o=g.flat(),i=0;for(let j=0;j<3;j++){i+=g[j].length;let u=i-1,v=i%N;[o[u],o[v]]=[o[v],o[u]]}if(!check(o))throw Error('cycle');good++;let weak=g.flat();if(check(weak))throw Error('mutation');bad++}
stats.push({D,N,rows,maxTrace:largest,nativeSizes:groups.map(g=>g.length),good,bad,degree:D,primeBits:P.toString(2).length,radixBits:weight.toString(2).length})
}
console.log(JSON.stringify(stats));
