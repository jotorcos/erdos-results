const mod=(a,p)=>(a%p+p)%p;
function find(p,D,a,b,Z,raw=false,cap=300000){
 const F=new Set([mod(-b,p),mod(-b+1,p),mod(-b-1,p)]),n=D.length,L=D.concat(Z),N=L.length;
 let nodes=0,stopped=false,ans=null;
 function rec(mask,s,r,V,W,word,shadow){
  if(++nodes>cap){stopped=true;return false}
  if(mask===(1<<N)-1){ans={word,shadow};return true}
  for(let i=0;i<N;i++)if(!(mask>>i&1)){
   let s2=mod(s+L[i],p);if(V>>s2&1)continue;
   if(i<n){let r2=mod(r+L[i],p);if((W>>r2&1)||F.has(r2))continue;
    if(rec(mask|1<<i,s2,r2,V|1<<s2,W|1<<r2,[...word,L[i]],[...shadow,L[i]]))return true;
   }else if(rec(mask|1<<i,s2,r,V|1<<s2,W,[...word,L[i]],shadow))return true;
   if(stopped)return false
  }
  return false
 }
 rec(0,0,0,1,1,[],[]);return {ans,nodes,stopped}
}
let out=[];
for(let p of [7,11,13,17]){
 let c={p,subsets:0,eligible:0,singleFound:0,pairFound:0,no:0,cap:0,nodes:0},no=[];
 for(let a=2;a<p-1;a++)for(let b=2;b<p-1;b++)if(a!==b&&mod(a+b,p)){
 let L=Array.from({length:p-3},(_,i)=>i+2).filter(z=>z!==a&&z!==b);
 for(let m=1;m<(1<<L.length);m++){
  let D=L.filter((_,i)=>m>>i&1);if(mod(D.reduce((s,x)=>s+x,0)+a+b,p))continue;c.subsets++;
  let w=find(p,D,a,b,[]);c.nodes+=w.nodes;if(w.stopped){c.cap++;continue}if(!w.ans)continue;c.eligible++;
  let found=false;
  for(let x of [1,p-1]){if(mod(a+b-x,p)===0)continue;let r=find(p,D,a,b,[x]);c.nodes+=r.nodes;if(r.stopped){c.cap++;break}if(r.ans){c.singleFound++;found=true;break}}
  if(found)continue;
  let r=find(p,D,a,b,[1,p-1]);c.nodes+=r.nodes;if(r.stopped){c.cap++;continue}if(r.ans)c.pairFound++;else{c.no++;if(no.length<8)no.push({D,a,b})}
 }
 }
 out.push({c,no});text({c,no})
}