"use strict";
const mod=(a,p)=>(a%p+p)%p,mag=(x,p)=>Math.min(x,p-x),pop=x=>{let k=0;while(x){x&=x-1;k++}return k}
function base(E,p){let m=(p-1)/2,D=[];for(let j=m;j>0;j--)if(!(E>>(j-1)&1))D.push(j);if(!D.length)return [];let d=D.shift(),W=D.map((v,i)=>mod(i%2?-v:v,p));return [...W,d,...W.slice().reverse().map(v=>mod(-v,p)),p-d]}
function valid(O,p){if(!O.length||O.some(x=>x===0)||new Set(O).size!==O.length)return false;let s=0,S=new Set([0]);for(let i=0;i<O.length;i++){s=mod(s+O[i],p);if(S.has(s)&&!(i===O.length-1&&s===0))return false;S.add(s)}return true}
function maskC(O,p){let a=0;for(let x of O)a|=1<<(x-1);return ((1<<(p-1))-1)^a}
function inverseFree(C,p){for(let j=1;j<=((p-1)/2);j++)if((C>>(j-1)&1)&&(C>>(p-j-1)&1))return false;return true}
function setstr(C,p){return Array.from({length:p-1},(_,i)=>i+1).filter(x=>C>>(x-1)&1)}
function internal(p){
 let all=new Map(),rest=new Map(),Etested=0,partitions=0,validOrders=0, m=(p-1)/2;
 for(let E=0;E<1<<m;E++){
  let b=pop(E);if(2*b>7)continue;let B=base(E,p),h=B.length/2-1;if(!B.length)continue;Etested++;
  let edges=[];for(let i=0;i<B.length-1;i++)if(i!==h-1&&i!==h&&i!==B.length-2)edges.push(i);
  // merge boundary i between B[i] and B[i+1]; anchors h and 2h+1 never touched
  function go(k,loss,mask){
    if(2*b+loss>7)return;
    if(k===edges.length){
      if(2*b+loss<3)return;partitions++;
      let O=[],restrict=true;
      for(let i=0;i<B.length;){let j=i,s=B[i];while(mask>>j&1){j++;s=mod(s+B[j],p)}O.push(s);if(j>i&&!(E>>(mag(s,p)-1)&1))restrict=false;i=j+1;}
      if(!valid(O,p))return;let C=maskC(O,p);if(pop(C)!==2*b+loss||!inverseFree(C,p))return;validOrders++;
      if(!all.has(C))all.set(C,{p,C:setstr(C,p),O,E:setstr(E,m+1),mask});
      if(restrict&&!rest.has(C))rest.set(C,true);
      return;
    }
    go(k+1,loss,mask);go(k+1,loss+1,mask|(1<<edges[k]));
  }go(0,0,0);
 }
 const by={};for(let c=3;c<=7;c++){by[c]={broad:[...all.keys()].filter(x=>pop(x)===c).length,restricted:[...rest.keys()].filter(x=>pop(x)===c).length}}
 return {p,Etested,partitions,validOrders,count:all.size,restricted:rest.size,by,example:all.get([1,5,9,11].reduce((m,x)=>m|1<<(x-1),0))??null}
}
function seam(p){
 let m=(p-1)/2,all=new Map(),rest=new Map(),partitions=0,validOrders=0;
 for(let E=0;E<1<<m;E++){
  let e=pop(E);if(2*e>5)continue;let B=base(E,p),N=B.length;if(!N)continue;
  // A cut at vertex i starts a block; non-singleton consecutive blocks contract
  for(let C=1;C<1<<N;C++){
   let k=pop(C);if(k<1||2*e+N-k>5)continue;partitions++;
   let starts=[];for(let i=0;i<N;i++)if(C>>i&1)starts.push(i);
   let O=[],restr=[];
   for(let j=0;j<k;j++){let i=starts[j],next=starts[(j+1)%k],len=(next-i+N)%N||N,s=0;for(let a=0;a<len;a++)s=mod(s+B[(i+a)%N],p);O.push(s);restr.push(len===1 || Boolean(E>>(mag(s,p)-1)&1));}
   // no drop or exactly one block; dropped-block zero is allowed only if full, which leaves empty and rejected.
   for(let drop=-1;drop<k;drop++){
    let c=2*e+N-k+Number(drop>=0);if(c<1||c>5||k===1&&drop>=0)continue;
    let W=drop<0?O:[...O.slice(drop+1),...O.slice(0,drop)];if(!valid(W,p))continue;
    let M=maskC(W,p);if(pop(M)!==c)throw Error('deficit');if(M===((1<<(p-1))-1))continue;
    let sum=W.reduce((a,b)=>mod(a+b,p),0);if((drop<0)!==(sum===0))throw Error('deletion total');validOrders++;
    if(!all.has(M))all.set(M,{p,C:setstr(M,p),W,base:B,starts,drop});
    if(restr.every((r,j)=>r||j===drop))rest.set(M,true);
   }
  }
 }
 return {p,partitions,validOrders,count:all.size,restricted:rest.size,example:all.get(7)??null}
}
const i=[11,13,17,19,23].map(internal),s=[7,9,11,13].map(seam);
console.log(JSON.stringify({internal:i,internalTotal:i.reduce((x,v)=>x+v.count,0),internalRestricted:i.reduce((x,v)=>x+v.restricted,0),seam:s,seamTotal:s.reduce((x,v)=>x+v.count,0),seamRestricted:s.reduce((x,v)=>x+v.restricted,0)}))
