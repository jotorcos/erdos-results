"use strict";
let sd=321031;let rng=n=>((sd=(Math.imul(sd,1664525)+1013904223)>>>0)>>>8)%n;
const mod=(x,p)=>(x%p+p)%p,pop=m=>{let k=0;while(m){m&=m-1;k++}return k};
let C={sets:0,orders:0,assignments:0,gates:0,bothSimple:0,proper:0,strictNoAdj:0,strictNoAllSpan:0,strictNoInteriorJ:0,capFailures:0,mutationChecks:0,mutationFailures:0,fixture:null,noAllSpanFixture:null,noInteriorJFixture:null};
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
 const inputs=orders||[...Array.from({length:3},()=>shuffle(U))];
 for(let R of inputs){C.orders++;let impossibleAdj=G.pairs.some(P=>P.every(i=>!R.some((v,j)=>G.edge(i,A.indexOf(v))&&G.edge(i,A.indexOf(R[(j+1)%n])))));
   const options=G.pairs.map(P=>{let out=[];for(let i of P){let J=R.map((z,j)=>G.edge(i,A.indexOf(z))?j:-1).filter(j=>j>=0);for(let gap=1;gap<n;gap++)out.push({i,x:A[i],gap,left:J.some(j=>j<gap),right:J.some(j=>j>=gap),adj:J.includes(gap-1)&&J.includes(gap),J:J.map(j=>R[j])})}return out});
   let product=options.reduce((a,b)=>a*b.length,1);let num=Math.min(300,product);
   const simple=W=>{let seen=new Set([0]),s=0;for(let j of W){s=mod(s+j,p);if(seen.has(s))return false;seen.add(s)}return true};
   for(let j=0;j<num;j++){let path=options.map(O=>O[rng(O.length)]).sort((a,b)=>a.gap-b.gap||a.i-b.i);C.assignments++;
     if(!path[0].left||!path.at(-1).right)continue;C.gates++;
     let P=path.map(o=>o.x),W0=[R[0]];for(let g=1;g<n;g++){W0.push(...path.filter(o=>o.gap===g).map(o=>mod(-o.x,p)),R[g])}
     if(!simple(P)||!simple(W0))continue;C.bothSimple++;
     let W=[...P,...W0],S=[0];for(let z of W)S.push(mod(S.at(-1)+z,p));if(new Set(S.slice(0,-1)).size!==W.length||S.at(-1)!==0||new Set(W).size!==A.length)throw Error('endpoint failure '+JSON.stringify({p,A,R,path,W}));C.proper++;
     if(impossibleAdj){C.strictNoAdj++;if(!C.fixture)C.fixture={p,A,R,path,W}}
     if(path.some(o=>!o.left||!o.right)){C.strictNoAllSpan++;if(!C.noAllSpanFixture)C.noAllSpanFixture={p,A,R,path,W}}
     if(path.slice(1,-1).some(o=>!o.J.length)){C.strictNoInteriorJ++;if(!C.noInteriorJFixture)C.noInteriorJFixture={p,A,R,path,W}}
     if(m>1){let V=[...P].reverse().concat(W0),s=0,T=new Set([0]),ok=true;for(let i=0;i<V.length-1;i++){s=mod(s+V[i],p);if(T.has(s)){ok=false;break}T.add(s)}C.mutationChecks++;if(!ok)C.mutationFailures++;}
   }
 }
}
for(let p of [13,17,19,23,29,31,43,61])for(let t=0;t<1500;t++){let n=7+rng(7),A=new Set();while(A.size<n-1)A.add(1+rng(p-1));let z=mod(-[...A].reduce((a,b)=>a+b,0),p);if(z&&!A.has(z)){A.add(z);test([...A],p,null)}}
for(let p of [101,251,1009])for(let k=0;k<200;k++){let np=2+rng(3),A=new Set();while(A.size<2*np){let x=1+rng(p-1);A.add(x);A.add(p-x)}for(let i=0,b=1+rng(3);i<b;i++){let x=1+rng(p-1),y=1+rng(p-1),z=mod(-x-y,p);if(!z||new Set([x,y,z]).size!==3||[x,y,z].some(v=>A.has(v)||A.has(p-v)||[x,y,z].includes(p-v)))break;A.add(x);A.add(y);A.add(z)}if(A.size<=14)test([...A],p,null)}
console.log(JSON.stringify(C));