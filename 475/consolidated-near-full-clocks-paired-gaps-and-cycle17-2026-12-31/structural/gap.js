"use strict";
let sd=321031;let rng=n=>((sd=(Math.imul(sd,1664525)+1013904223)>>>0)>>>8)%n;
const mod=(x,p)=>(x%p+p)%p,pop=m=>{let k=0;while(m){m&=m-1;k++}return k};
let C={sets:0,orders:0,spares:0,repeatedSpareChecks:0,noUniqueSpareOrders:0,properParents:0,improperParents:0,eligibleSpare:0,dpYes:0,dpNo:0,properDP:0,improperDP:0,repeatedSpareYes:0,noUniqueSpareYes:0,bruteSpare:0,bruteAssignments:0,bruteCapped:0,coveragePositive:0,coverageNegative:0,intervalChecks:0,reverseFailures:0,maxDefects:0,fixture:null,reverseFixture:null,noUniqueFixture:null};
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
function test(A,p,orders,forceBrute=false){
 let g=graph(A,p);if(!g)return;C.sets++;
 let U=A.filter((v,j)=>g.U>>j&1),n=U.length,m=g.pairs.length;if(n<3||m<1||n>18)return;
 function atomOrder(){let rem=g.U,W=[];while(rem){let B=g.atoms.find(z=>(z&rem)===z);if(!B)throw Error('partition');W.push(...shuffle(A.filter((a,j)=>B>>j&1)));rem^=B}return W}
 let inputs=orders||[...Array.from({length:3},()=>shuffle(U)),atomOrder()];
 for(let input of inputs){
  C.orders++;let prefix=[0];for(let z of input)prefix.push(mod(prefix.at(-1)+z,p));
  let proper=new Set(prefix.slice(0,-1)).size===n;
  C[proper?'properParents':'improperParents']++;
  let multiplicity=new Map;for(let q of prefix.slice(0,-1))multiplicity.set(q,(multiplicity.get(q)||0)+1);
  let noUnique=[...multiplicity.values()].every(k=>k>=2);if(noUnique)C.noUniqueSpareOrders++;
  for(let spare=0;spare<n;spare++){
   C.spares++;let R=[...input.slice(spare),...input.slice(0,spare)],verts=[0];for(let z of R)verts.push(mod(verts.at(-1)+z,p));
   let repeated=verts.slice(1,-1).includes(0);if(repeated)C.repeatedSpareChecks++;
   let last=new Map,defects=[];for(let j=0;j<=n;j++){let v=verts[j];if(last.has(v)){let k=last.get(v);if(k!==0||j!==n)defects.push([k,j])}last.set(v,j)}
   let d=defects.length;C.maxDefects=Math.max(d,C.maxDefects);if(d>20)continue;
   let masks=Array(n).fill(0);for(let gap=1;gap<n;gap++)for(let k=0;k<d;k++)if(defects[k][0]<gap&&gap<defects[k][1])masks[gap]|=1<<k;
   let options=g.pairs.map(P=>{let a=[];for(let i of P){let x=A[i];for(let gap=1;gap<n;gap++)if(g.edge(i,A.indexOf(R[gap-1]))&&g.edge(i,A.indexOf(R[gap])))a.push({x,gap,mask:masks[gap]})}return a});
   if(options.some(v=>!v.length))continue;C.eligibleSpare++;
   const target=(1<<d)-1;let states=new Map([[0,[]]]);
   for(let O of options){let next=new Map;for(let [s,path] of states)for(let o of O){let z=s|o.mask;if(!next.has(z))next.set(z,[...path,o]);}states=next}
   const chosen=states.get(target);C[chosen?'dpYes':'dpNo']++;
   function make(path,reverse=false){let groups=Array.from({length:n},()=>[]);for(let o of path)groups[o.gap].push(o.x);let positives=groups.flat();if(reverse)positives.reverse();let W=[...positives,R[0]];for(let j=1;j<n;j++){W.push(...groups[j].map(x=>mod(-x,p)),R[j]);}return W}
   function literal(W,all=false){if(new Set(W).size!==A.length||W.length!==A.length||W.some(x=>!A.includes(x)))throw Error('bad labels');
     let prefix=[0];for(let z of W)prefix.push(mod(prefix.at(-1)+z,p));if(prefix.at(-1)!==0)throw Error('total');
     let ok=new Set(prefix.slice(0,-1)).size===W.length;
     if(all){for(let i=0;i<W.length;i++)for(let j=i+1;j<=W.length;j++)if(i!==0||j!==W.length){C.intervalChecks++;if(prefix[i]===prefix[j]&&ok)throw Error('literal interval disagree')}}
     return ok;
   }
   if(chosen){let W=make(chosen);if(!literal(W,true))throw Error('dp invalid '+JSON.stringify({p,A,R,chosen,defects,W}));
     C[proper?'properDP':'improperDP']++;if(repeated){C.repeatedSpareYes++;if(!C.fixture)C.fixture={p,A,R,chosen,defects,W};}
     if(noUnique){C.noUniqueSpareYes++;if(!C.noUniqueFixture)C.noUniqueFixture={p,A,R,chosen,defects,W};}
     if(!literal(make(chosen,true))){C.reverseFailures++;if(!C.reverseFixture)C.reverseFixture={p,A,R,chosen,defects,W,reversed:make(chosen,true)}}
   }
   let product=options.reduce((a,b)=>a*b.length,1);
   if(forceBrute||product<=200&&rng(4)===0){C.bruteSpare++;let ok=false,capped=false,nodes=0;
     function rec(k,path,M){if(nodes++>5000){capped=true;return;}if(k===options.length){C.bruteAssignments++;let expected=M===target,W=make(path),actual=literal(W);if(actual!==expected)throw Error('iff mismatch');C[expected?'coveragePositive':'coverageNegative']++;if(actual)ok=true;return}for(let o of options[k]){rec(k+1,[...path,o],M|o.mask);if(capped)return}}
     rec(0,[],0);if(capped){C.bruteCapped++;}else if(ok!==Boolean(chosen))throw Error('DP brute mismatch');
   }
  }
 }
}
for(let p of [13,17,19])for(let t=0;t<5000;t++){let n=6+rng(7),A=new Set();while(A.size<n-1)A.add(1+rng(p-1));let z=mod(-[...A].reduce((a,b)=>a+b,0),p);if(z&&!A.has(z)){A.add(z);test([...A],p,null)}}
for(let p of [23,31,43,61,101,251,1009])for(let k=0;k<800;k++){let np=1+rng(3),A=new Set();while(A.size<2*np){let x=1+rng(p-1);A.add(x);A.add(p-x)}for(let i=0,b=1+rng(3);i<b;i++){let x=1+rng(p-1),y=1+rng(p-1),z=mod(-x-y,p);if(!z||new Set([x,y,z]).size!==3||[x,y,z].some(v=>A.has(v)||A.has(p-v)||[x,y,z].includes(p-v)))break;A.add(x);A.add(y);A.add(z)}if(A.size<=14)test([...A],p,null)}
for(let p of [1000000007,2147483647]){
 for(let r of [2,3]){let U=[];for(let i=0;i<r;i++){let a=11**(i+1);U.push(a,2*a,mod(-3*a,p))}let P=[];for(let i=0;i<r;i++){let a=11**(r+1+i);P.push(a,p-a)}test([...U,...P],p,[U,shuffle(U)],true);}
 // two cycles on same five-vertex set, all cyclic vertices repeated, U not inverse paired
 let V=[0,1,7,30,125],U=[];for(let step of [1,2]){let at=0;for(let i=0;i<5;i++){let j=mod(at+step,5);U.push(mod(V[j]-V[at],p));at=j}}
 let P=[];for(let i=0;i<2;i++){let a=10000*11**i;P.push(a,p-a)}test([...U,...P],p,[U],true)
}
console.log(JSON.stringify(C));