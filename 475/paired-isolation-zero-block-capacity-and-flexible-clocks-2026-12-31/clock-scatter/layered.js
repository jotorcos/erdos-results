
'use strict';
const mod=(x,q)=>(x%q+q)%q;
const rr=(v,p,q)=>[...new Set([Math.floor(q*v/p),Math.ceil(q*v/p)].map(x=>mod(x,q)))];
const labels=(V,q)=>V.map((v,i)=>mod(V[(i+1)%V.length]-v,q));
const uniq=a=>new Set(a).size===a.length;
const valid=(V,q)=>uniq(V)&&V.every(x=>x>=0&&x<q)&&uniq(labels(V,q))&&labels(V,q).every(x=>x!==0);
function solve(T,A,q,D,K,BD,BK){
 const m=T.length,n=A.length;
 let metrics={opts:0,states:0,width:0,candidates:0,reused:0};
 for(const a of T[0]){
  let TT=T.map(x=>x.slice()); TT[0]=[a];TT.push([a]);
  const options=Array.from({length:m},()=>[]);
  const ids=new Map(), first=[],last=[];
  function rid(t,v){let x=t+':'+v;if(!ids.has(x)){ids.set(x,ids.size);first.push(m);last.push(-1)}return ids.get(x)}
  const aset=new Set(A);
  for(let i=0;i<m;i++)for(let j=i+1;j<=Math.min(m,i+D+1);j++)for(const u of TT[i])for(const v of TT[j]){
   if(u===v&&!(i===0&&j===m))continue;
   function rec(x,ls,vs){
    metrics.candidates++;
    const f=mod(v-x,q); if(aset.has(f)&&!ls.includes(f)){
     const labs=[...ls,f], verts=j<m?[...vs,v]:vs;
     if(uniq(verts)&&!verts.includes(u)&&!verts.includes(a)){
      const R=[...labs.map(l=>rid('l',l)),...verts.map(w=>rid('v',w))];
      let mask=0n;for(const z of R){first[z]=Math.min(first[z],i);last[z]=Math.max(last[z],i);mask|=1n<<BigInt(z)}
      options[i].push({i,j,u,v,labs,vs:[...vs],mask});
      metrics.opts++;
     }
    }
    if(ls.length===K)return;
    for(const l of A)if(!ls.includes(l)){
     const w=mod(x+l,q);
     if(w!==u&&w!==v&&w!==a&&!vs.includes(w))rec(w,[...ls,l],[...vs,w])
    }
   }
   rec(u,[],[]);
  }
  const F=Array(m+1).fill(0n);
  for(let i=0;i<=m;i++){let count=0;for(let z=0;z<first.length;z++)if(first[z]<i&&i<=last[z]){F[i]|=1n<<BigInt(z);count++}metrics.width=Math.max(metrics.width,count)}
  const dp=Array.from({length:m+1},()=>new Map());
  dp[0].set('0,'+a+',0,0',{s:0n,x:a,c:0,d:0,prev:null});
  for(let i=0;i<m;i++)for(const st of dp[i].values())for(const o of options[i]){
   if(st.x!==o.u||(st.s&o.mask)!==0n)continue;
   const c=st.c+o.labs.length,d=st.d+o.j-i-1;
   if(c>n||d>BD||c-o.j+d>BK)continue;
   const s=(st.s|o.mask)&F[o.j],k=s+','+o.v+','+c+','+d;
   if(!dp[o.j].has(k)) {dp[o.j].set(k,{s,x:o.v,c,d,prev:st,o});metrics.states++}
  }
  for(const st of dp[m].values())if(st.c===n){
   let o=[],s=st;while(s.prev){o.push(s.o);s=s.prev}o.reverse();
   const W=[a];for(const z of o){W.push(...z.vs);if(z.j<m)W.push(z.v)}
   if(!valid(W,q)||[...labels(W,q)].sort((a,b)=>a-b).join()!==[...A].sort((a,b)=>a-b).join())throw Error('wrong witness');
   return {ok:true,W,keep:o.map(z=>z.i),metrics}
  }
 }
 return {ok:false,metrics}
}
function oracle(T,A,q,D,K,BD,BK){
 let words=0,m=T.length,n=A.length,found=false;
 for(const a of T[0]){
  function match(W){
   function walk(i,j,d,k){
    if(i===m)return j===n;
    for(let i2=i+1;i2<=Math.min(m,i+D+1);i2++)for(let j2=j+1;j2<=Math.min(n,j+K+1);j2++){
      if((i2===m)!==(j2===n))continue;
      if(d+i2-i-1>BD||k+j2-j-1>BK)continue;
      if(i2<m&&!T[i2].includes(W[j2]))continue;
      if(walk(i2,j2,d+i2-i-1,k+j2-j-1))return true;
    }
    return false;
   }
   return walk(0,0,0,0)
  }
  function perm(x,ls,W){
   if(ls.length===n){words++; if(x!==a)throw Error('total');if(match(W)){found=true;return true}return false}
   for(const l of A)if(!ls.includes(l)){
    const y=mod(x+l,q),closed=ls.length===n-1;
    if(closed?y!==a:W.includes(y))continue;
    if(perm(y,[...ls,l],closed?W:[...W,y]))return true;
   }
   return false;
  }
  if(perm(a,[],[a]))break;
 }
 return {ok:found,words}
}
function allBalanced(V,p,q,A,D,K,BD,BK){
 let seen=new Set(),words=0;
 for(let r=0;r<p;r++){
  const U=V.map(v=>mod(Math.floor((q*v+r)/p),q)),k=U.join();
  if(seen.has(k))continue;seen.add(k);
  for(let i=0;i<U.length;i++){const T=[...U.slice(i),...U.slice(0,i)].map(v=>[v]),o=oracle(T,A,q,D,K,BD,BK);words+=o.words;if(o.ok)return{ok:true,words,offsets:seen.size}}
 }
 return{ok:false,words,offsets:seen.size}
}
let seed=853613137;
const rng=n=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return ((seed>>>8)%n)};
const sample=(n,k)=>{let a=Array.from({length:n},(_,i)=>i);for(let i=0;i<k;i++){let j=i+rng(n-i);[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,k)};
let totals={controls:0,yes:0,no:0,planted:0,strict:0,strictEdited:0,words:0,balancedWords:0,opts:0,states:0,width:0},fixtures=[],negative=[];
for(let t=0;t<7000;t++){
 const [p,q]=[[5,7],[7,11],[11,13],[11,17],[13,17],[17,19],[17,23],[19,31]][rng(8)];
 const m=3+rng(Math.min(p,7)-2),V=sample(p,m);
 if(!valid(V,p))continue;
 const T=V.map(v=>rr(v,p,q));let D=rng(2),K=rng(2),BD=D*(1+rng(2)),BK=K*(1+rng(2));let n=m+ (rng(3)-1);
 if(n<3||n>7)continue;
 let W,A,planted=t%2===0;
 if(planted){
  let U=T.map(xs=>xs[rng(xs.length)]);
  if(!uniq(U))continue;
  if(D&&BD&&U.length>3&&rng(2)){const i=1+rng(U.length-1);U.splice(i,1)}
  if(K&&BK&&U.length<7&&rng(2)){const z=sample(q,q).find(a=>!U.includes(a));if(z!==undefined)U.splice(1+rng(U.length),0,z)}
  W=U;A=labels(W,q);
  if(!valid(W,q))continue;
 }else{
  A=sample(q-1,n).map(x=>x+1); if(A.reduce((a,b)=>a+b,0)%q!==0)continue;
 }
 const r=solve(T,A,q,D,K,BD,BK),o=oracle(T,A,q,D,K,BD,BK);
 if(r.ok!==o.ok)throw Error(JSON.stringify({p,q,V,T,A,D,K,BD,BK,r,o}));
 totals.controls++;totals.yes+=r.ok;totals.no+=!r.ok;totals.words+=o.words;totals.planted+=planted;
 totals.opts+=r.metrics.opts;totals.states+=r.metrics.states;totals.width=Math.max(totals.width,r.metrics.width);
 if(r.ok){let b=allBalanced(V,p,q,A,D,K,BD,BK);totals.balancedWords+=b.words;if(!b.ok){
  totals.strict++;if(r.keep.length<V.length&&r.W.length>r.keep.length)totals.strictEdited++;
  if(fixtures.length<8 || (r.keep.length<V.length&&r.W.length>r.keep.length&&!fixtures.some(z=>z.keep.length<z.V.length&&z.W.length>z.keep.length)))fixtures.push({p,q,V,A,D,K,BD,BK,W:r.W,keep:r.keep,b})
 }}
}
console.log(JSON.stringify({totals,fixtures}));
