console.log(JSON.stringify((()=>{
const mod=(a,p)=>(a%p+p)%p;
function vertices(w,p){let s=0,v=[0];for(let i=0;i<w.length-1;i++){s=mod(s+w[i],p);v.push(s)}return v;}
function valid(w,p){return w.every(x=>x>0&&x<p)&&new Set(w).size===w.length&&w.reduce((a,b)=>a+b,0)%p===0&&new Set(vertices(w,p)).size===w.length;}
function expand(w,p,q,r){let V=vertices(w,p),U=V.map(x=>Math.floor((q*x+r)/p));return U.map((x,i)=>mod(U[(i+1)%U.length]-x,q))}
function intervals(w,p,q,A=null){
 const V=vertices(w,p),E=w.map((b,i)=>({b,l:Math.floor(q*b/p),rem:q*b%p,start:mod(-q*V[i],p)})).sort((a,b)=>a.b-b.b);
 const events=new Map([[0,0],[p,0]]); const add=(l,r)=>{if(l>=r)return;events.set(l,(events.get(l)||0)+1);events.set(r,(events.get(r)||0)-1)};
 const arcs=e=>{if(!e.rem)return [];let l=mod(e.start+p-e.rem,p),r=l+e.rem;return r<=p?[[l,r]]:[[l,p],[0,r-p]]};
 const compl=a=>{let c=[],l=0;for(let [x,y] of a.sort((a,b)=>a[0]-b[0])){if(l<x)c.push([l,x]);l=y;}if(l<p)c.push([l,p]);return c};
 let C=0,L=0,pairs=0;
 if(A){let t=[...A].sort((a,b)=>a-b); if(t.length!==w.length||new Set(t).size!==t.length)return {good:[],C,L,pairs};
  for(let i=0;i<E.length;i++){let e=E[i],a=arcs(e),d=t[i]-e.l;if(d===0){for(let [x,y] of a)add(x,y)}else if(d===1&&e.rem){for(let [x,y] of compl(a))add(x,y)}else return {good:[],C,L,pairs}}
 }else{
  for(let i=1;i<E.length;i++){let e=E[i-1],f=E[i]; if(f.b!==e.b+1)continue;L++;
   if(f.l!==e.l+1||!e.rem)continue;pairs++;
   for(let [x,y] of arcs(e))for(let [u,v] of compl(arcs(f))){let l=Math.max(x,u),r=Math.min(y,v);if(l<r){add(l,r);C+=r-l}}
  }
 }
 let count=0,good=[],prev=0;for(let [r,d] of [...events].sort((a,b)=>a[0]-b[0])){if(!count&&r>prev)good.push([prev,r]);count+=d;prev=r;}
 return {good,C,L,pairs};
}
function offsets(x){let out=[];for(let [a,b] of x)for(let r=a;r<b;r++)out.push(r);return out}
function orders(p){let out=[];for(let mask=1;mask<2**(p-1);mask++){let B=[];for(let j=1;j<p;j++)if(mask>>(j-1)&1)B.push(j);if(B.reduce((a,b)=>a+b,0)%p)continue;
 let seen=new Set([0]);function dfs(s,rem,w){if(!rem.length)return w;for(let j=0;j<rem.length;j++){let v=mod(s+rem[j],p);if(rem.length>1&&seen.has(v)||rem.length===1&&v!==0)continue;seen.add(v);let z=dfs(v,rem.filter((_,k)=>k!==j),w.concat(rem[j]));if(z)return z;seen.delete(v)}return null}
 let w=dfs(0,B,[]);if(w)out.push(w);else throw Error("missing "+p+":"+B)
}return out}
let seed=232351;function rng(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
function sample(p,n){let B=Array.from({length:p-1},(_,i)=>i+1);for(let i=B.length-1;i;i--){let j=rng(i+1);[B[i],B[j]]=[B[j],B[i]];}return B.slice(0,n)}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);let counts={cycles:0,moduli:0,offsets:0,prescribed:0,positive:0,negative:0,universal:0,strict:0,unionStrict:0,examples:[],fullFailures:[]};
for(let p of [3,5,7,11,13]){
 let W=orders(p);counts.cycles+=W.length;
 for(let w of W)for(let q=p+1;q<=2*p+2;q++){
  if(!valid(w,p))throw Error("source");counts.moduli++;
  let X=Array.from({length:p},(_,r)=>expand(w,p,q,r)),literal=[];for(let r=0;r<p;r++)if(valid(X[r],q))literal.push(r);
  let H=intervals(w,p,q);if(!same(literal,offsets(H.good)))throw Error("offset mismatch");counts.offsets+=p;
  if(H.L*Math.max(0,2*p-q)<2*p){counts.universal++;if(!literal.length)throw Error("criterion");if(H.L>0&&q<2*p){counts.strict++;if(counts.examples.length<4)counts.examples.push({p,q,w,L:H.L,r:literal[0],A:X[literal[0]]})}}
  if(H.C<p&&H.L*Math.max(0,2*p-q)>=2*p){counts.unionStrict++;if(!literal.length)throw Error("union count")}
  if(w.length===p-1&&!literal.length)counts.fullFailures.push({p,q,w});
  let targets=[sample(q,w.length)];if(literal.length)targets.push(X[literal[rng(literal.length)]]);
  for(let A of targets){let a=[...A].sort((x,y)=>x-y),br=[];for(let r=0;r<p;r++)if(same([...X[r]].sort((x,y)=>x-y),a))br.push(r);let got=offsets(intervals(w,p,q,A).good);if(!same(got,br))throw Error("target mismatch");counts.prescribed++;counts[br.length?"positive":"negative"]++}
 }
}
return counts;})(),null,2));
