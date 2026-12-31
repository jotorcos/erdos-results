"use strict";
let sd=321031;let rng=n=>((sd=(Math.imul(sd,1664525)+1013904223)>>>0)>>>8)%n;
const mod=(x,p)=>(x%p+p)%p,pop=m=>{let k=0;while(m){m&=m-1;k++}return k};
let C={sets:0,orders:0,eligible:0,properParents:0,improperParents:0,dpYes:0,dpNo:0,distributed:0,noCommonSpare:0,noSpareFixture:null,strictImproper:0,strictImproperFixture:null,properChecks:0,randomChecked:0,randomCovered:0,randomUncoveredGood:0,randomUncoveredBad:0,maxIntervals:0,maskEquivalences:0,maskVertexChecks:0,fixture:null};
function graph(A,p){
 let n=A.length,fs=(1<<n)-1,inv=A.map(x=>A.indexOf(mod(-x,p))),U=A.reduce((m,x,i)=>inv[i]<0?m|1<<i:m,0),s=new Int32Array(fs+1),Z=[],atoms=[];
 if(!U||U===fs)return;
 for(let m=1;m<=fs;m++){let b=m&-m;s[m]=(s[m-b]+A[31-Math.clz32(b)])%p;if(s[m]===0){Z.push(m);if(!atoms.some(z=>(z&m)===z))atoms.push(m)}}
 if(s[fs])return;let M=Array(n).fill(fs);
 for(let i=0;i<atoms.length;i++)for(let j=0;j<i;j++){let v=atoms[i]&atoms[j];if(v&&!(v&(v-1)))M[31-Math.clz32(v)]&=atoms[i]|atoms[j]}
 const edge=(x,y)=>x!==y&&Boolean((M[x]>>y&1)&&(M[y]>>x&1));
 const pairs=[];for(let i=0;i<n;i++)if(inv[i]>i)pairs.push([i,inv[i]]);
 return {U,atoms,edge,pairs};
}

function shuffle(A){A=A.slice();for(let i=A.length-1;i>0;i--){let j=rng(i+1);[A[i],A[j]]=[A[j],A[i]]}return A}
function test(A,p,orders=null){let G=graph(A,p);if(!G)return;C.sets++;let U=A.filter((v,j)=>G.U>>j&1),n=U.length,m=G.pairs.length;if(n<3||m<2||m>5)return;
 function atomOrder(){let rem=G.U,W=[];while(rem){let B=G.atoms.find(z=>(z&rem)===z);if(!B)throw Error('partition');W.push(...shuffle(A.filter((a,j)=>B>>j&1)));rem^=B}return W}
 for(let R of (orders||[shuffle(U),atomOrder()])){
  C.orders++;let S=[0];for(let z of R)S.push(mod(S.at(-1)+z,p));let intervals=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(S[i]===S[j])intervals.push([i,j]);let d=intervals.length;C.maxIntervals=Math.max(d,C.maxIntervals);if(d>18)continue;let target=(1<<d)-1;C[d?'improperParents':'properParents']++;
  let negOpts=G.pairs.map(P=>{let out=[];for(let i of P){let x=A[i];for(let g=0;g<n;g++)if(G.edge(i,A.indexOf(R[mod(g-1,n)]))&&G.edge(i,A.indexOf(R[g])))out.push({x,g})}return out});
  if(negOpts.some(O=>!O.length))continue;C.eligible++;
  let hasSpare=Array.from({length:n},(_,i)=>i).some(s=>negOpts.every(O=>O.some(o=>o.g!==s)));if(!hasSpare)C.noCommonSpare++;
  function commonSpareCover(){for(let s=0;s<n;s++){let cuts=[...R.slice(s),...R.slice(0,s)],v=[0];for(let x of cuts)v.push(mod(v.at(-1)+x,p));let defs=[],last=new Map;for(let i=0;i<=n;i++){if(last.has(v[i])){let j=last.get(v[i]);if(j!==0||i!==n)defs.push([j,i]);}last.set(v[i],i)}let target=(1<<defs.length)-1,states=new Set([0]);for(let O of negOpts){let next=new Set;for(let o of O){let g=mod(o.g-s,n);if(!g)continue;let mask=0;for(let j=0;j<defs.length;j++)if(defs[j][0]<g&&g<defs[j][1])mask|=1<<j;for(let old of states)next.add(old|mask)}states=next}if(states.has(target))return true}return false}
  const options=negOpts.map(O=>O.flatMap(o=>Array.from({length:n},(_,h)=>h).filter(h=>h!==o.g).map(h=>{let mask=0;for(let j=0;j<d;j++){let[a,b]=intervals[j],inside=g=>a<g&&g<b,outside=g=>g<a||g>b;if(inside(o.g)&&outside(h)||inside(h)&&outside(o.g))mask|=1<<j}return {...o,h,mask}})));
  let states=new Map([[0,[]]]);for(let O of options){let next=new Map;for(let [s,path] of states)for(let o of O){let v=s|o.mask;if(!next.has(v))next.set(v,[...path,o]);}states=next}
  const chosen=states.get(target);C[chosen?'dpYes':'dpNo']++;
  function word(path){let G=Array.from({length:n},()=>[]);for(let o of path){G[o.g].push(mod(-o.x,p));G[o.h].push(o.x)}return R.flatMap((z,i)=>[...shuffle(G[i]),z])}
  function proper(W){let seen=new Set([0]),s=0,actual=true;const ids=new Map();for(let i=0;i<G.pairs.length;i++)for(let j of G.pairs[i])ids.set(A[j],i);
 let mask=0,u=0,K=new Set(['0:0']),abstract=true;
 for(let i=0;i<W.length;i++){let x=W[i];s=mod(s+x,p);if(ids.has(x))mask^=1<<ids.get(x);else u=mod(u+x,p);if(i===W.length-1){if(s!==0||mask||u)throw Error('total');break}
  if(seen.has(s))actual=false;seen.add(s);let key=u+':'+mask;if(K.has(key))abstract=false;K.add(key);C.maskVertexChecks++;
 }
 C.maskEquivalences++;if(actual!==abstract)throw Error('mask equivalence');return actual;}
  if(chosen){let W=word(chosen);if(!proper(W))throw Error('separation failed');C.properChecks++;if(new Set(chosen.map(o=>o.h)).size>=2){C.distributed++;if(!C.fixture)C.fixture={p,A,R,chosen,intervals,W}}
    if(!hasSpare&&!C.noSpareFixture)C.noSpareFixture={p,A,R,chosen,intervals,W};
    if(d&&!commonSpareCover()){C.strictImproper++;if(!C.strictImproperFixture)C.strictImproperFixture={p,A,R,chosen,intervals,W}}
  }
  for(let k=0;k<8;k++){let path=options.map(O=>O[rng(O.length)]),covered=path.reduce((s,o)=>s|o.mask,0)===target,W=word(path),ok=proper(W);C.randomChecked++;if(covered){C.randomCovered++;if(!ok)throw Error('random covered invalid');}else C[ok?'randomUncoveredGood':'randomUncoveredBad']++}
 }
}
for(let p of [13,17,19,23,29,31,43,61])for(let t=0;t<1000;t++){let n=7+rng(7),A=new Set();while(A.size<n-1)A.add(1+rng(p-1));let z=mod(-[...A].reduce((a,b)=>a+b,0),p);if(z&&!A.has(z)){A.add(z);test([...A],p,null)}}
for(let p of [101,251,1009])for(let k=0;k<250;k++){let np=2+rng(3),A=new Set();while(A.size<2*np){let x=1+rng(p-1);A.add(x);A.add(p-x)}for(let i=0,b=1+rng(3);i<b;i++){let x=1+rng(p-1),y=1+rng(p-1),z=mod(-x-y,p);if(!z||new Set([x,y,z]).size!==3||[x,y,z].some(v=>A.has(v)||A.has(p-v)||[x,y,z].includes(p-v)))break;A.add(x);A.add(y);A.add(z)}if(A.size<=14)test([...A],p,null)}
console.log(JSON.stringify(C));