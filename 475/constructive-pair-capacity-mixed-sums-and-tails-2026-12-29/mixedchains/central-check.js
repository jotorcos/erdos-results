function solve(p, pairs, singles=[]) {
 const h=p-1;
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
 const tau=singles.reduce((a,b)=>a+b,0);const state=[...states.values()].find(([u,v])=>(u<0?0:a[u][0])+(v<0?0:a[v][0])+tau<p);if(!state)return null;const [,,path]=state;
 const L=[],R=[];
 for(let i=0;i<n;i++) {let [x,s]=a[i],y=p+s-x; (path[i]==='L'?L:R).push(path[i]==='L'?[y,x]:[x,y]);}
 return L.flat().concat(singles,R.reverse().flat());
}
function proper(p,pairs,out){
 if(!out)return false;let vals=pairs.flatMap(([a,s])=>[a,(p+s-a)%p]).sort((a,b)=>a-b);
 if(vals.join()!=out.slice().sort((a,b)=>a-b).join())throw Error('labels');
 let q=0,seen=new Set([0]); for(const x of out){q=(q+x)%p;if(seen.has(q))return false;seen.add(q)}return true;
}
console.log(JSON.stringify((()=>{let seed=123456789;const rr=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%n);let tests=0,accepted=0,mut=0,ex=null,checks=0,mx=0;
for(let it=0;it<30000;it++){let p=7+rr(250),used=new Set,pairs=[],single=[],desired=1+rr(10),d2=rr(5);for(let t=0;t<100&&pairs.length<desired;t++){let a=2+rr(p-2),s=1+rr(a-1),b=p+s-a;if(a===b||used.has(a)||used.has(b))continue;used.add(a);used.add(b);pairs.push([a,s]);}for(let t=0;t<30&&single.length<d2;t++){let a=1+rr(p-1);if(used.has(a))continue;used.add(a);single.push(a)}pairs.sort((a,b)=>a[0]-b[0]);let out=solve(p,pairs,single);
let b=false;const tau=single.reduce((a,b)=>a+b,0);for(let m=0;m<2**pairs.length;m++){let prev=[0,0],ok=true;for(let i=0;i<pairs.length;i++){let k=(m>>i)&1,[a,s]=pairs[i];if(a-prev[k]<=s){ok=false;break;}prev[k]=a;}if(ok&&prev[0]+prev[1]+tau<p){b=true;break;}}
if(!!out!==b)throw Error('brute mismatch');tests++;if(out){accepted++;let seen=new Set([0]),sum=0;for(let x of out){sum=(sum+x)%p;if(seen.has(sum))throw Error('collision');seen.add(sum);checks++;}if(out.slice().sort((a,b)=>a-b).join()!=[...used].sort((a,b)=>a-b).join())throw Error('labels');if(single.length && pairs.some(([a])=>a>p/2)){mx++;if(!ex)ex={p,pairs,single,out};}}}
return {tests,accepted,checks,mx,ex}})()));
