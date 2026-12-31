// Independent audit: brute mask -> actual permutation -> recomputed prefixes.
const mod=(a,p)=>(a%p+p)%p;
let rng=1532026;function R(n){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return (rng>>>0)%n}
function models(a,q){let out=[];for(let p of [3,5,7,11,13,17].filter(p=>p<q)){let b=a.map(v=>Math.floor(p*v/q+0.5)),e=a.map((v,i)=>p*v-q*b[i]);if(e.reduce((x,y)=>x+y,0)===0)out.push({p,b,e})}return out}
function verify(a,q,ps,mask){let n=a.length,idx=a.map((_,i)=>i);
 for(let i=0;i<n;i++)if(mask>>i&1){if(mask>>((i+1)%n)&1)return null;let j=(i+n-1)%n;[idx[i],idx[j]]=[idx[j],idx[i]]}
 let vals=ps.map(({p,b,e})=>{let s=0,t=0;return idx.map(i=>{let r=[s,t];s=mod(s+b[i],p);t+=e[i];return r})});
 let t=0,actual=[];for(let i of idx){actual.push(t);t=mod(t+a[i],q)}let all=true;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let v=vals.some(V=>Math.abs(V[i][1]-V[j][1])<q&&(V[i][0]!==V[j][0]||V[i][1]!==V[j][1]));if(v&&actual[i]===actual[j])throw Error('false local certificate');if(!v)all=false}
 return all}
let fixtures=[{q:11,a:[8,1,3,7,9,6,10,5,2,4]}];for(let q of [11,13,17,19])for(let t=0;t<100;t++){let n=3+R(Math.min(q-3,10)),a=[];while(a.length<n-1){let v=1+R(q-1);if(!a.includes(v))a.push(v)}let v=mod(-a.reduce((x,y)=>x+y,0),q);if(v&&!a.includes(v))fixtures.push({q,a:[...a,v]})}
let words=0,masks=0,cover=0,fixture=null;for(let {q,a} of fixtures){let ms=models(a,q);if(ms.length<2)continue;words++;let any=0,by=ms.map(()=>0);for(let m=0;m<1<<a.length;m++){let v=verify(a,q,ms,m);if(v===null)continue;masks++;if(v){cover++;any++}if(q===11&&a.join(',')==='8,1,3,7,9,6,10,5,2,4')for(let k=0;k<ms.length;k++)if(verify(a,q,[ms[k]],m))by[k]++}
 if(words===1)fixture={q,a,ps:ms.map(M=>M.p),validMasks:any,individual:by}}
console.log(JSON.stringify({words,masks,cover,fixture},null,2))