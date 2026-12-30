// independent literal oracle for one-of-d absorber. No previous checker reused.
const p=10007, mod=x=>(x%p+p)%p, orb=x=>Math.min(mod(x),mod(-x));
let tests=0, vertices=0, edges=0, blocked=0;
for(let d=1;d<=40;d++) for(let trial=0;trial<8;trial++){
 let used=new Set([0]), P=[];
 for(let i=1;i<=d;i++){let a=mod(17*i+53*trial); P.push([a,mod(-a)]);used.add(orb(a));}
 function allocate(f){
  for(let t=0;t<p;t++){
   const L=f(t).map(mod), O=L.map(orb);
   if(new Set(O).size===O.length&&O.every(x=>!used.has(x))){O.forEach(x=>used.add(x));return L}
   blocked++;
  }throw Error("out of labels");
 }
 const [u,...r]=allocate(t=>[t,...P.map(([a])=>-a-t)]);
 const [v,...z]=allocate(t=>[t,...P.map(([,b])=>-b-t)]);
 const T=r.map((x,i)=>[x,z[i]]);
 let gadgets=[];
 // For C pair input use aux A and B; triple written A,B,C
 for(let j=0;j<d-1;j++){
  const [a,b]=T[j],[c,e]=T[j+1];
  if(mod(a+b-c-e))throw Error("non equal sums");
  const [l,h,m,n]=allocate(t=>[t,t+a-e,-a-t,-c-t]);
  gadgets.push({L:[[l,m,a],[h,n,b]],R:[[l,n,c],[h,m,e]]});
 }
 let internal=[new Set(),new Set([u,v]),new Set(T.flat())];
 for(const g of gadgets){for(const [a,b,c] of g.L){internal[0].add(a);internal[1].add(b);}}
 if(internal.reduce((a,s)=>a+s.size,0)!==6*d-2)throw Error("size");
 for(let i=0;i<d;i++){
  const picked=[...gadgets.flatMap((g,j)=>j<i?g.L:g.R),[P[i][0],u,T[i][0]],[P[i][1],v,T[i][1]]];
  let got=[new Set(),new Set(),new Set()],expect=internal.map(x=>new Set(x)); P[i].forEach(x=>expect[0].add(x));
  for(const E of picked){if(mod(E.reduce((a,x)=>a+x,0)))throw Error("sum failed"); E.forEach((v,j)=>{if(got[j].has(v))throw Error("dup");got[j].add(v)});}
  for(let j=0;j<3;j++)if(got[j].size!==expect[j].size||[...expect[j]].some(v=>!got[j].has(v)))throw Error("cover failed");
  tests++; vertices+=3*picked.length; edges+=picked.length;
 }
}
console.log({tests,vertices,edges,blocked});