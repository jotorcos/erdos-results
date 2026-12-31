// Phase157 compatible transversal clique checks. Node.js, deterministic.
let seed=157202; function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
const out={sets:0,partitions:0,transversals:0,zsf:0,unpaired:0,subsetSums:0,existingProper:0,localized:0,closed:0,localCapacity:0,maxH:0,planted:[]};
function check(A,p,limit=20,planted=false){
 const n=A.length,full=(1<<n)-1, s=new Int32Array(full+1),cnt=new Uint8Array(full+1), index=new Map(A.map((x,i)=>[x,i])),atom=[],contains=new Uint8Array(full+1);
 for(let m=1;m<=full;m++){const b=m&-m,i=31-Math.clz32(b);s[m]=(s[m^b]+A[i])%p;cnt[m]=cnt[m^b]+1;}
 if(s[full])return;
 // An atom is a zero mask none of whose immediate deletions contains any zero submask.
 for(let m=1;m<=full;m++){let has=false;for(let v=m;v;v&=v-1){if(contains[m^(v&-v)]){has=true;break;}}if(!s[m]&&!has)atom.push(m);contains[m]=has||!s[m]?1:0;}
 const compat=Array(n).fill(full);for(let i=0;i<atom.length;i++)for(let j=i+1;j<atom.length;j++){let v=atom[i]&atom[j];if(v&&!(v&(v-1))){let x=31-Math.clz32(v), bad=full^(atom[i]|atom[j]);compat[x]&=~bad;for(let k=bad;k;k&=k-1)compat[31-Math.clz32(k&-k)]&=~v;}}
 out.sets++; let pc=0; const here={h:0,transversals:0};
 function part(rest,blocks){
  if(pc>=limit)return;
  if(rest){const b=rest&-rest;for(const e of atom)if((e&b)&&((rest&e)===e))part(rest^e,[...blocks,e]);return;}
  pc++;out.partitions++;
  function tr(j,C,allowed){
   if(j===blocks.length){
    const h=cnt[C];if(h<2)return;out.transversals++;
    // Zero-sum-free check, exact against precomputed zero-mask closure.
    if(contains[C])return;out.zsf++;here.transversals++;out.maxH=Math.max(out.maxH,h);here.h=Math.max(here.h,h);
    if([...A.keys()].filter(i=>C>>i&1).every(i=>!index.has(p-A[i])))out.unpaired++;
    let sums=new Set(),closed=true;for(let S=C;;S=(S-1)&C){if(sums.has(s[S]))throw Error("noninjective");sums.add(s[S]);out.subsetSums++;if(S){let i=index.get(s[S]);if(i===undefined)closed=false;else if(cnt[S]<=Math.max(1,h-2)){out.existingProper++;let u=0;for(let B of blocks)if(B&S)u|=B;if(!(u>>i&1))throw Error("not localized");out.localized++;}}if(!S)break;}
    if(closed){out.closed++;if((1<<h)>n)throw Error("global capacity");} for(let J=C;J;J=(J-1)&C){let d=0,allPresent=true;for(let S=J;S;S=(S-1)&J)if(cnt[S]<=Math.max(1,h-2)){d++;if(!index.has(s[S]))allPresent=false;}if(allPresent){let U=0;for(let B of blocks)if(B&J)U|=B;if(cnt[U]<d+1)throw Error('local strict capacity');out.localCapacity++;}}
    return;
   }
   tr(j+1,C,allowed);for(let v=blocks[j]&allowed;v;v&=v-1){let bit=v&-v,i=31-Math.clz32(bit);tr(j+1,C|bit,allowed&compat[i]);}
  }tr(0,0,full);
 }
 part(full,[]);if(planted)out.planted.push({n,atoms:atom.length,...here});
}
for(const p of [5,7,11,13])for(let t=1;t<(1<<(p-1));t++){let A=[];for(let i=1;i<p;i++)if(t>>(i-1)&1)A.push(i);if(A.reduce((a,b)=>a+b,0)%p===0)check(A,p,50)}
for(let j=0;j<1800;j++){let p=[17,19,23,29][rng(4)],n=3+rng(9),A=[];while(A.length<n-1){let x=1+rng(p-1);if(!A.includes(x))A.push(x)}let x=(p-A.reduce((a,b)=>a+b,0)%p)%p;if(x&&!A.includes(x))check([...A,x],p,15)}
for(let k=3;k<=6;k++){let p=1000003,A=[];for(let i=0;i<k;i++){let b=7**i;A.push(b,2*b,p-3*b)}check(A,p,1,true)}
console.log(JSON.stringify(out));