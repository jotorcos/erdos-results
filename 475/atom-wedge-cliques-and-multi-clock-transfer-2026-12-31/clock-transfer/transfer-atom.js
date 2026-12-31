console.log(JSON.stringify((()=>{
const mod=(a,q)=>(a%q+q)%q;
const seq=(U,q)=>U.map((u,i)=>mod(U[(i+1)%U.length]-u,q));
const valid=(U,q)=>new Set(U).size===U.length&&U.length>1&&seq(U,q).every(x=>x>0)&&new Set(seq(U,q)).size===U.length;
function atom(X,q){if(X.length<2||new Set(X).size!==X.length||X.some(x=>x===0)||X.reduce((a,b)=>a+b,0)%q)return false;for(let s=1;s<(1<<X.length)-1;s++){let t=0;for(let i=0;i<X.length;i++)if(s>>i&1)t+=X[i];if(t%q===0)return false}return true}
function choices(a,k){let out=[];function go(i,b){if(b.length===k){out.push(b);return}for(let j=i;j<=a.length-(k-b.length);j++)go(j+1,b.concat(a[j]));}go(0,[]);return out}
function perms(a){let out=[];function go(rem,b){if(!rem.length){out.push(b);return}for(let i=0;i<rem.length;i++)go(rem.filter((_,k)=>i!==k),b.concat(rem[i]))}go(a,[]);return out}
const stats={shapes:0,assignments:0,candidates:0,matching:0,unbalanced:0,balanced:0};
const shapeCache=new Map();
function shapes(k){if(shapeCache.has(k))return shapeCache.get(k);let out=[];function go(f){if(f.length<k){for(let j=0;j<k;j++)if(j!==f.length)go(f.concat(j));return}
 let C=Array.from({length:k},()=>[]);for(let i=0;i<k;i++)C[f[i]].push(i);if(C.some(a=>a.length>2))return;
 let seen=new Set(),j=0;while(!seen.has(j)){seen.add(j);j=f[j]}let start=j,cyc=[start];j=f[start];while(j!==start){cyc.push(j);j=f[j]}cyc.reverse();let S=new Set(cyc);let reach=new Set(cyc);for(let ct=0;ct<k;ct++)for(let v of [...reach])for(let u of C[v])reach.add(u);if(reach.size!==k)return;
 out.push({C,cyc,S,branch:C.some(a=>a.length!==1)});
 }go([]);shapeCache.set(k,out);return out;}
function match(dom){let used=new Map();function aug(i,seen){for(let h of dom[i])if(!seen.has(h)){seen.add(h);if(!used.has(h)||aug(used.get(h),seen)){used.set(h,i);return true}}return false}
 for(let i=0;i<dom.length;i++)if(!aug(i,new Set()))return null;let H=[];for(let [h,i] of used)H[i]=h;return H}
function algorithm(U,X,q){if(!valid(U,q)||!atom(X,q))throw Error("domain");let B=seq(U,q),index=new Map(B.map((b,i)=>[b,i])),V=new Set(U),k=X.length;if(X.some(b=>index.has(b)))throw Error("domain");let balanced=null,unbalanced=null;
 for(let {C,cyc,S,branch} of shapes(k)){stats.shapes++;
  if(branch?unbalanced:balanced)continue;
  for(let XP of perms(X)){stats.assignments++;let Xs=[],offset=0;for(let j=0;j<k;j++){Xs.push(XP.slice(offset,offset+2-C[j].length));offset+=2-C[j].length}
   let value=Array(k),z=Array(k);
   function calc(i){if(value[i]!==undefined)return value[i];if(S.has(i))throw Error("tree");return value[i]=mod(Xs[i].reduce((a,b)=>a+b,0)+C[i].reduce((s,c)=>s+calc(c),0),q)}
   for(let j=0;j<k;j++)if(!S.has(j))calc(j);
   for(let j of cyc)z[j]=mod(Xs[j].reduce((a,b)=>a+b,0)+C[j].filter(c=>!S.has(c)).reduce((a,c)=>a+value[c],0),q);
   if(value.some((x,i)=>!S.has(i)&&!index.has(x)))continue;
   for(let b of B){stats.candidates++;value[cyc[0]]=b;for(let i=1;i<cyc.length;i++)value[cyc[i]]=mod(value[cyc[i-1]]-z[cyc[i-1]],q);
    if(mod(value[cyc.at(-1)]-z[cyc.at(-1)],q)!==b||new Set(value).size!==k||value.some(v=>!index.has(v)))continue;
    let dom=value.map((b,i)=>C[i].map(c=>value[c]).concat(Xs[i]).map(y=>mod(U[index.get(b)]+y,q)).filter(h=>!V.has(h)));
    let H=match(dom);if(!H)continue;stats.matching++;
    let next=new Map(value.map((b,i)=>[index.get(b),H[i]])),W=U.flatMap((u,i)=>next.has(i)?[u,next.get(i)]:[u]),A=seq(W,q);
    if(!valid(W,q)||A.length!==B.length+k||![...B,...X].every(x=>A.includes(x)))throw Error("bad witness");
    let r={value:[...value],H,W,A,C,Xs,branch};if(branch){unbalanced=r;stats.unbalanced++}else{balanced=r;stats.balanced++}break;
   }if(branch?unbalanced:balanced)break;
  }if(balanced&&unbalanced)break;
 }return{balanced,unbalanced}
}
function tripleOrPairBrute(U,X,q){let B=seq(U,q),V=new Set(U),H=Array.from({length:q},(_,i)=>i).filter(x=>!V.has(x)),target=new Set([...B,...X]),k=X.length;
 let found={balanced:false,unbalanced:false,oneEdge:false};
 for(let I of choices(B.map((_,i)=>i),k)){
  let used=new Set(I.map(i=>B[i])),allowed=new Set(X.concat([...used]));let seen=new Set(),holes=new Set();
  function dfs(t,branch){if(t===k){found[branch?"unbalanced":"balanced"]=true;return;}if(found.balanced&&found.unbalanced)return;let i=I[t];
   for(let w of H){if(holes.has(w))continue;let x=mod(w-U[i],q),y=mod(U[(i+1)%U.length]-w,q);if(x===y||!allowed.has(x)||!allowed.has(y)||seen.has(x)||seen.has(y))continue;
    holes.add(w);seen.add(x);seen.add(y);dfs(t+1,branch||Number(used.has(x))+Number(used.has(y))!==1);holes.delete(w);seen.delete(x);seen.delete(y)}
  }dfs(0,false);
 }
 if(k===2)for(let i=0;i<B.length;i++)for(let w of H)for(let z of H){if(w===z)continue;let W=U.flatMap((u,j)=>j===i?[u,w,z]:[u]);let A=seq(W,q);if(valid(W,q)&&A.every(a=>target.has(a)))found.oneEdge=true}
 return found;
}
function fastPair(U,X,q){let B=seq(U,q),V=new Set(U),J=new Map(B.map((b,i)=>[b,i])),x=X[0],found={balanced:false,unbalanced:false,oneEdge:false};
 for(let [b,i] of J){let c=mod(b-x,q),j=J.get(c);
  if(j!==undefined){let a=[mod(U[i]+x,q),mod(U[i]+c,q)].filter(h=>!V.has(h)),d=[mod(U[j]-x,q),mod(U[j]+b,q)].filter(h=>!V.has(h));if(a.some(u=>d.some(v=>u!==v)))found.balanced=true}
  for(let sign of [x,-x]){let h=mod(U[i]+sign,q),z=mod(U[(i+1)%U.length]+sign,q);if(!V.has(h)&&!V.has(z))found.oneEdge=true}
 }return found;
}
let seed=612128;function rng(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}function randomU(q,m){let U=[...Array(q).keys()];for(let i=q-1;i;i--){let j=rng(i+1);[U[i],U[j]]=[U[j],U[i]]}return U.slice(0,m)}

function src(p){let out=[];for(let mask=1;mask<2**(p-1);mask++){let B=[];for(let j=1;j<p;j++)if(mask>>(j-1)&1)B.push(j);if(B.reduce((a,b)=>a+b,0)%p)continue;
 function dfs(s,R,V,w){if(!R.length)return w;for(let i=0;i<R.length;i++){let b=R[i],t=mod(s+b,p);if(R.length>1&&V.includes(t)||R.length===1&&t!==0)continue;let ans=dfs(t,R.filter((_,j)=>j!==i),V.concat(t),w.concat(b));if(ans)return ans}return null}let w=dfs(0,B,[0],[]);if(w)out.push(w)}return out}
let count={decisions:0,negative:0,positive:0,strict:0,examples:[]};
for(let [p,q] of [[5,7],[5,11],[7,11],[7,13],[11,13],[11,17],[13,17]]){
 for(let w of src(p)){if(w.length<3||q-w.length<3)continue;
 let S=[0];for(let i=0;i<w.length-1;i++)S.push(mod(S.at(-1)+w[i],p));
 for(let r=0;r<p;r++){let U=S.map(x=>Math.floor((q*x+r)/p));if(!valid(U,q))continue;let B=seq(U,q);let R=Array.from({length:q-1},(_,i)=>i+1).filter(x=>!B.includes(x)),A=choices(R,3).filter(x=>atom(x,q));
 for(let X of A.slice(0,3)){let g=algorithm(U,X,q);let z=tripleOrPairBrute(U,X,q);if(Boolean(g.balanced)!==z.balanced||Boolean(g.unbalanced)!==z.unbalanced)throw Error('mismatch');
 count.decisions++;if(g.balanced||g.unbalanced)count.positive++;else count.negative++;
 if(!g.balanced&&g.unbalanced){count.strict++;if(count.examples.length<5)count.examples.push({p,q,w,S,r,U,B,X,witness:g.unbalanced});}
 if(count.decisions>=12000)return count;
 }}}}
return count;})(),null,2));
