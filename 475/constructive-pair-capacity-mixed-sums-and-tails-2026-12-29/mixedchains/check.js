function solve(p, pairs) {
 const h=(p-1)/2;
 const a=pairs.map(([a,s])=>[a,s]).sort((x,y)=>x[0]-y[0]);
 if(a.some(([x,s])=>x<=s||x>h||s<1)) return null;
 const n=a.length,b=new Map([['-1,-1',[-1,-1,'']]]);
 let states=b;
 for(let i=0;i<n;i++) {
   let next=new Map;const [x,s]=a[i];
   for(const [u,v,path] of states.values()) {
      if(u<0?x>s:x-a[u][0]>s) next.set(i+','+v,[i,v,path+'L']);
      if(v<0?x>s:x-a[v][0]>s) next.set(u+','+i,[u,i,path+'R']);
   }
   states=next;if(!states.size)return null;
 }
 const [,,path]=states.values().next().value;
 const L=[],R=[];
 for(let i=0;i<n;i++) {let [x,s]=a[i],y=p+s-x; (path[i]==='L'?L:R).push(path[i]==='L'?[y,x]:[x,y]);}
 return L.concat(R.reverse()).flat();
}
function proper(p,pairs,out){
 if(!out)return false;let vals=pairs.flatMap(([a,s])=>[a,(p+s-a)%p]).sort((a,b)=>a-b);
 if(vals.join()!=out.slice().sort((a,b)=>a-b).join())throw Error('labels');
 let q=0,seen=new Set([0]); for(const x of out){q=(q+x)%p;if(seen.has(q))return false;seen.add(q)}return true;
}
const rows=[]; for(let p=5;p<=31;p+=2){const h=(p-1)/2;let n=0,accept=0,mixed=0,maccept=0,examples=[];function rec(a,used,pairs){if(a>h){if(!pairs.length)return;n++;const mix=new Set(pairs.map(x=>x[1])).size>1;if(mix)mixed++;let q=solve(p,pairs);if(q){accept++;if(mix)maccept++;if(!proper(p,pairs,q))throw Error(JSON.stringify({p,pairs,q}));}else if(mix&&examples.length<2)examples.push(pairs.map(x=>x.slice()));return;}rec(a+1,used,pairs);for(let s of [1,2]){if(a<=s)continue;let b=p+s-a;if(used.has(b))continue;used.add(b);pairs.push([a,s]);rec(a+1,used,pairs);pairs.pop();used.delete(b)}}rec(2,new Set,[]);rows.push({p,n,accept,mixed,maccept,examples})};console.log(JSON.stringify(rows));
console.log(JSON.stringify((()=>{function splitBrute(p,pairs){let n=pairs.length;for(let mask=0;mask<2**n;mask++){let prev=[0,0],ok=true;for(let i=0;i<n;i++){let k=(mask>>i)&1,[a,s]=pairs[i];if(a-prev[k]<=s){ok=false;break;}prev[k]=a;}if(ok&&prev[0]+prev[1]<p)return true;}return false}
let z=246813579;function rand(n){z=(Math.imul(z,1664525)+1013904223)>>>0;return z%n;}
let total=0,accepted=0,mutationRejected=0,checks=0,maxs=0;
for(let it=0;it<24000;it++){let p=7+rand(200),h=Math.floor((p-1)/2),pairs=[],used=new Set,desired=1+rand(12);for(let t=0;t<100&&pairs.length<desired;t++){let a=2+rand(h-1),s=1+rand(a-1),b=p+s-a;if(used.has(a)||used.has(b))continue;used.add(a);used.add(b);pairs.push([a,s]);}pairs.sort((x,y)=>x[0]-y[0]);let out=solve(p,pairs);if(!!out!==splitBrute(p,pairs))throw Error("DP mismatch");total++;if(out){accepted++;checks+=out.length;if(!proper(p,pairs,out))throw Error("bad");let changed=out.slice();changed[0]=changed[1];try{proper(p,pairs,changed)}catch(e){mutationRejected++}for(let [a,s] of pairs)maxs=Math.max(maxs,s);}}
return {total,accepted,mutationRejected,checks,maxs}})()));
