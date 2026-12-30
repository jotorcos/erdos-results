const mod=(a,p)=>(a%p+p)%p;
let seed=1502026;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function verts(a,p){let s=0;return a.map(x=>{let v=s;s=mod(s+x,p);return v})}
function atom(a,p){let m=a.length;for(let mask=1;mask<(1<<m)-1;mask++){let s=0;for(let i=0;i<m;i++)if(mask>>i&1)s+=a[i];if(s%p===0)return false}return a.reduce((x,y)=>x+y,0)%p===0}
function zeroSet(pool,n,p){const a=shuffle(pool.slice()).slice(0,n-1),s=mod(-a.reduce((x,y)=>x+y,0),p);return pool.includes(s)&&!a.includes(s)?[...a,s]:null}
function boundary(U,d,p){return [...U].filter(x=>!U.has(mod(x+d,p))).length}
function exact(D,B,p){const U=new Set(verts(B,p)),k=D.length,m=B.length;
 let b=0;for(let i=0;i+1<k;i+=2)b+=boundary(U,D[i]-D[i+1],p);
 let total=0,best=Infinity,wit=null;
 for(let t=0;t<p;t++){
  let a=[],s=t,score=0;for(let i=0;i<k;i+=2){score+=+U.has(s);if(i+1<k){let x=D[i],y=D[i+1];let ux=+U.has(mod(s+x,p)),uy=+U.has(mod(s+y,p));score+=Math.min(ux,uy);if(ux>uy)[x,y]=[y,x];a.push(x,y);s=mod(s+x+y,p)}else a.push(D[i]);}
  const lit=verts(a,p).filter(x=>U.has(mod(x+t,p))).length;if(lit!==score)throw Error('literal');
  total+=score;if(score<best){best=score;wit=[a,t]}
 }
 if(total!==k*m-b)throw Error('sum');
 return {b,total,best,wit}
}
let trials=0,strict=0,counts=0,fixtures=[],pathTests=0;
for(let p of [13,17,19,23,29,31,37,41,53,71,97]){
 const pool=Array.from({length:p-1},(_,i)=>i+1);
 for(let z=0;z<4000;z++){let k=3+rnd(Math.min(7,p-4)-2),m=3+rnd(p-k-3);let D=zeroSet(pool,k,p);if(!D||!atom(D,p))continue;let B=zeroSet(pool.filter(x=>!D.includes(x)),m,p);if(!B)continue;let tries=0;while(new Set(verts(B,p)).size!==m&&tries++<50)shuffle(B);if(new Set(verts(B,p)).size!==m)continue;
 trials++;let r=exact(D,B,p);counts+=p;if(k*m>=2*p&&r.total<2*p){strict++;if(fixtures.length<3 && k===4)fixtures.push({p,D,B,...r});}
 if(k<=5&&pathTests<1500){let U=new Set(verts(B,p)),M=pool.concat(0).filter(x=>!U.has(x)),set=new Set(M),has=false;
 function rec(x,used,len){if(len===k-2){has=true;return;}for(let j=0;j<k;j++)if(!(used>>j&1)&&set.has(mod(x+D[j],p)))rec(mod(x+D[j],p),used|1<<j,len+1)}
 for(let x of M)rec(x,0,0);
 let one=false;function perm(a,l){if(l===k){for(let t=0;t<p;t++)if(verts(a,p).filter(x=>U.has(mod(x+t,p))).length===1)one=true;return;}for(let i=l;i<k;i++){[a[l],a[i]]=[a[i],a[l]];perm(a,l+1);[a[l],a[i]]=[a[i],a[l]];}}
 perm(D.slice(),0);if(one!==has)throw Error('path equivalence');pathTests++;
 }
 }
}
text({trials,strict,counts,pathTests,fixtures,seed});