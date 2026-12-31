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
let counts={cycles:0,tests:{2:0,3:0,4:0},balanced:{2:0,3:0,4:0},unbalanced:{2:0,3:0,4:0},strict:{2:0,3:0,4:0},negative:{2:0,3:0,4:0},pairOneOnly:0,fixture:null,primeFixture:null,shapeCounts:{}};
for(let q of [7,9,11,13,15,17,19,23])for(let attempt=0;attempt<3500;attempt++){let m=2+rng(Math.min(q-3,8)),U=randomU(q,m);if(!valid(U,q))continue;counts.cycles++;let B=seq(U,q),remain=Array.from({length:q-1},(_,i)=>i+1).filter(x=>!B.includes(x));for(let k of [2,3,4]){if(q-m<k||m<k||counts.tests[k]>=(k===4?400:3500))continue;
 let all=choices(remain,k).filter(x=>atom(x,q));if(!all.length)continue;let X=all[rng(all.length)];
 let a=algorithm(U,X,q),z=tripleOrPairBrute(U,X,q);if(Boolean(a.balanced)!==z.balanced||Boolean(a.unbalanced)!==z.unbalanced)throw Error("mismatch:"+JSON.stringify({U,X,q,a,z}));
 if(k===2){let y=fastPair(U,X,q);if(JSON.stringify(y)!==JSON.stringify(z))throw Error("pair mismatch");if(y.oneEdge&&!y.balanced)counts.pairOneOnly++}
 counts.tests[k]++;if(a.balanced)counts.balanced[k]++;if(a.unbalanced){counts.unbalanced[k]++;if(!a.balanced){counts.strict[k]++;if(!counts.fixture)counts.fixture={U,X,q,B,witness:a.unbalanced};if([7,11,13,17,19,23].includes(q)&&!counts.primeFixture)counts.primeFixture={U,X,q,B,witness:a.unbalanced}}}if(!a.balanced&&!a.unbalanced)counts.negative[k]++;
 }}
for(let [k,S] of shapeCache)counts.shapeCounts[k]=S.length;
return{counts,stats};
})(),null,2));
