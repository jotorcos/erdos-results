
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
let s=157202;const r=n=>((s=(Math.imul(s,1664525)+1013904223)>>>0)>>>8)%n;
let results={valid:0,yes:0,no:0,words:0,overlap:0,forcedAnchor:0,emptyAfterRemoval:0};
for(let p of [7,11,13,17])for(let n=3;n<=Math.min(7,p-1);n++)for(let t=0;t<45;t++){
 let A=[];while(A.length<n-1){let x=1+r(p-1);if(!A.includes(x))A.push(x)}let a=mod(-A.reduce((x,y)=>x+y,0),p);if(!a||A.includes(a))continue;A.push(a);
 let m=2+r(5),anchor=r(p),T=[[anchor]];
 for(let i=1;i<m;i++){let b=r(p),c=r(p);T.push(t%3===0?[anchor]:t%3===1?[...new Set([anchor,b])]:[...new Set([b,c])])}
 let D=r(3),K=r(3),BD=r(4),BK=r(4),X=solve(T,A,p,D,K,BD,BK),Y=oracle(T,A,p,D,K,BD,BK);
 if(X.ok!==Y.ok)throw Error(JSON.stringify({p,A,T,D,K,BD,BK,X,Y}));
 results.valid++;results[X.ok?'yes':'no']++;results.words+=Y.words;if(T.slice(1).some(l=>l.includes(anchor)))results.overlap++;if(T.slice(1).some(l=>l.length===1&&l[0]===anchor))results.emptyAfterRemoval++;if(D===0&&T.slice(1).some(l=>l.length===1&&l[0]===anchor)){results.forcedAnchor++;if(X.ok)throw Error("repeated anchor allowed")}
}
console.log(JSON.stringify(results))
