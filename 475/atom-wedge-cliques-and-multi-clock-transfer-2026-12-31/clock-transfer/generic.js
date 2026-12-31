console.log(JSON.stringify((()=>{
const mod=(a,q)=>(a%q+q)%q;
const seq=(U,q)=>U.map((u,i)=>mod(U[(i+1)%U.length]-u,q));
const valid=(U,q)=>new Set(U).size===U.length&&U.length>1&&seq(U,q).every(x=>x>0)&&new Set(seq(U,q)).size===U.length;
function atom(X,q){if(X.length<2||new Set(X).size!==X.length||X.some(x=>x===0)||X.reduce((a,b)=>a+b,0)%q)return false;for(let s=1;s<(1<<X.length)-1;s++){let t=0;for(let i=0;i<X.length;i++)if(s>>i&1)t+=X[i];if(t%q===0)return false}return true}
function choices(a,k){let out=[];function go(i,b){if(b.length===k){out.push(b);return}for(let j=i;j<=a.length-(k-b.length);j++)go(j+1,b.concat(a[j]));}go(0,[]);return out}
function perms(a){let out=[];function go(rem,b){if(!rem.length){out.push(b);return}for(let i=0;i<rem.length;i++)go(rem.filter((_,k)=>i!==k),b.concat(rem[i]))}go(a,[]);return out}
function match(dom){let used=new Map();function aug(i,seen){for(let h of dom[i])if(!seen.has(h)){seen.add(h);if(!used.has(h)||aug(used.get(h),seen)){used.set(h,i);return true}}return false}
 for(let i=0;i<dom.length;i++)if(!aug(i,new Set()))return null;let H=[];for(let [h,i] of used)H[i]=h;return H}

function generic(U,A,q){let B=seq(U,q),J=new Map(B.map((b,i)=>[b,i])),V=new Set(U),AS=new Set(A),M=B.filter(x=>!AS.has(x)),X=A.filter(x=>!J.has(x)),k=A.length-B.length,r=M.length,candidateCount=0;
 if(k<1||r>k||new Set(A).size!==A.length||A.some(x=>x<=0||x>=q)||A.reduce((a,b)=>a+b,0)%q||q-U.length<k)return null;
 function shape(f){if(f.length<k){for(let j=-1;j<k;j++)if(j!==f.length){let ok=shape(f.concat(j));if(ok)return ok}return null}
 let roots=f.map((x,i)=>x===-1?i:-1).filter(i=>i>=0);if(roots.length!==r)return null;
 let C=Array.from({length:k},()=>[]);for(let i=0;i<k;i++)if(f[i]>=0)C[f[i]].push(i);if(C.some(a=>a.length>2))return null;
 let cyc=[],S=new Set();for(let i=0;i<k;i++){let trail=[],j=i;while(j!==-1&&!trail.includes(j)){trail.push(j);j=f[j]}if(j>=0&&!S.has(j)){let z=trail.slice(trail.indexOf(j)).reverse();cyc.push(z);for(let v of z)S.add(v)}}
 for(let XP of perms(X)){let offset=0,slot=C.map(c=>{let a=XP.slice(offset,offset+2-c.length);offset+=2-c.length;return a});
  let value=Array(k),z=Array(k);
  function calc(i){if(value[i]!==undefined)return value[i];return value[i]=mod(slot[i].reduce((a,b)=>a+b,0)+C[i].reduce((a,c)=>a+calc(c),0),q)}
  for(let i=0;i<k;i++)if(!S.has(i))calc(i);
  if(new Set(roots.map(i=>value[i])).size!==r||roots.some(i=>!M.includes(value[i])))continue;
  if(value.some((b,i)=>!S.has(i)&&(!J.has(b)||(f[i]>=0&&M.includes(b)))))continue;
  for(let i of S)z[i]=mod(slot[i].reduce((a,b)=>a+b,0)+C[i].filter(c=>!S.has(c)).reduce((a,c)=>a+value[c],0),q);
  if(cyc.some(a=>a.reduce((s,i)=>s+z[i],0)%q))continue;
  function assign(t){if(t<cyc.length){let v=cyc[t];for(let b of B){if(M.includes(b))continue;value[v[0]]=b;for(let i=1;i<v.length;i++)value[v[i]]=mod(value[v[i-1]]-z[v[i-1]],q);if(v.some(i=>!J.has(value[i])||M.includes(value[i])))continue;let ok=assign(t+1);if(ok)return ok}return null}
   candidateCount++;if(new Set(value).size!==k)return null;
   let D=value.map((b,i)=>C[i].map(c=>value[c]).concat(slot[i]).map(y=>mod(U[J.get(b)]+y,q)).filter(h=>!V.has(h))),H=match(D);if(!H)return null;
   let Hmap=new Map(value.map((b,i)=>[J.get(b),H[i]])),W=U.flatMap((u,i)=>Hmap.has(i)?[u,Hmap.get(i)]:[u]),target=seq(W,q);
   if(!valid(W,q)||target.length!==A.length||!target.every(x=>AS.has(x)))throw Error("bad generic witness");
   return{W,target,C,slot,roots,cyc,values:[...value],candidateCount}
  }
  let ok=assign(0);if(ok)return ok;
 }return null;}
 return shape([]);
}
function brute(U,A,q){let B=seq(U,q),AS=new Set(A),H=Array.from({length:q},(_,i)=>i).filter(x=>!U.includes(x)),k=A.length-B.length;if(k<1||H.length<k)return false;
 for(let I of choices(B.map((_,i)=>i),k)){let retained=B.filter((_,i)=>!I.includes(i));if(!retained.every(a=>AS.has(a)))continue;
 let D=new Set(A.filter(a=>!retained.includes(a))),used=new Set();
 function dfs(t){if(t===k)return true;let i=I[t];for(let h of H){if(used.has(h))continue;let x=mod(h-U[i],q),y=mod(U[(i+1)%U.length]-h,q);if(x===y||!D.has(x)||!D.has(y))continue;D.delete(x);D.delete(y);used.add(h);if(dfs(t+1))return true;D.add(x);D.add(y);used.delete(h)}return false;}
 if(dfs(0))return true;
 }return false;}
let seed=423531;function rng(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}function shuffle(A){let V=[...A];for(let i=V.length-1;i;i--){let j=rng(i+1);[V[i],V[j]]=[V[j],V[i]]}return V}
function zsf(X,q){for(let s=1;s<(1<<X.length);s++){let t=0;for(let i=0;i<X.length;i++)if(s>>i&1)t+=X[i];if(t%q===0)return false}return true}
let count={cases:0,positive:0,negative:0,rootOnly:0,rootOnlyPositive:0,byK:{1:0,2:0,3:0},examples:[],multiples:0};
for(let q of [7,9,11,13,17,19,23])for(let t=0;t<6000;t++){let m=2+rng(Math.min(q-3,7)),U=shuffle(Array.from({length:q},(_,i)=>i)).slice(0,m);if(!valid(U,q))continue;let B=seq(U,q),k=1+rng(Math.min(3,q-1-m,m)),A;
 if(t%2===0){let holes=shuffle(Array.from({length:q},(_,i)=>i).filter(x=>!U.includes(x))).slice(0,k),I=shuffle(B.map((_,i)=>i)).slice(0,k),W=U.flatMap((u,i)=>I.includes(i)?[u,holes[I.indexOf(i)]]:[u]);if(!valid(W,q))continue;A=seq(W,q)}
 else{A=shuffle(Array.from({length:q-1},(_,i)=>i+1)).slice(0,m+k);if(A.reduce((a,b)=>a+b,0)%q)continue}
 let g=generic(U,A,q),h=brute(U,A,q);if(Boolean(g)!==h)throw Error("generic mismatch "+JSON.stringify({U,A,q,g,h}));count.cases++;count.byK[k]++;count[g?"positive":"negative"]++;
 let X=A.filter(x=>!B.includes(x));if(zsf(X,q)){count.rootOnly++;if(g){if(g.cyc.length)throw Error("unexpected cycle");count.rootOnlyPositive++;if(count.examples.length<3&&k>1)count.examples.push({U,A,q,B,X,g})}}
 if(g&&g.cyc.length>1)count.multiples++;
}
return count;})(),null,2));
