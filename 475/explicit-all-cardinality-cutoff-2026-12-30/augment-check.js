// independent finite validation of length-five augmenting moves; not a threshold proof
let seed=14801;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function shuffle(x){for(let i=x.length-1;i>0;i--){let j=rnd(i+1);[x[i],x[j]]=[x[j],x[i]]}return x}
const primes=[17,31,53,79,101,127,211,401],mod=(x,p)=>(x%p+p)%p;
let trials=0,pairs=0,bad=0,strict=0,success=0,failed=0,exact=0,biased=0,mut=0;
function valid(M,p){return new Set(M.map(z=>z[0])).size===M.length&&new Set(M.map(z=>z[1])).size===M.length&&new Set(M.map(z=>mod(z[1]-z[0],p))).size===M.length}
for(let p of primes)for(let it=0;it<500;it++){
 let V=shuffle(Array.from({length:p},(_,i)=>i)),n=Math.floor(p/3),A=V.slice(0,n),B=V.slice(n,2*n),R=new Set(V.filter(()=>rnd(100)<40)),unused=new Set(R),M=[],used=new Set();
 for(let a of A){let y=shuffle(B).find(y=>!M.some(e=>e[1]===y)&&!R.has(mod(y-a,p))&&!used.has(mod(y-a,p)));if(y!==undefined){M.push([a,y]);used.add(mod(y-a,p))}}
 if(M.length===n){M.pop();used=new Set(M.map(([a,b])=>mod(b-a,p)))}
 // sequential repairs from arbitrary nearly-full matching
 while(true){let a=A.find(x=>!M.some(e=>e[0]===x)),b=B.find(y=>!M.some(e=>e[1]===y));if(a===undefined)break;
 let X=M.filter(([x,y])=>unused.has(mod(y-a,p))),Y=M.filter(([x,y])=>unused.has(mod(b-x,p))),s=Math.min(X.length,Y.length);X=X.slice(0,s);Y=Y.slice(0,s);
 let good=[],m=0,bd=0;
 for(let [x1,y1] of X)for(let [x2,y2] of Y){pairs++;let c=[mod(y1-a,p),mod(y2-x1,p),mod(b-x2,p)];if(!unused.has(c[1]))continue;m++;if(x1===x2||new Set(c).size<3){bd++;continue}good.push([x1,y1,x2,y2,c]);}
 trials++;bad+=bd;if(bd>4*s)throw Error('bad bound');if(m>4*s){strict++;if(!good.length)throw Error('strict');}
 if(!good.length){failed++;break}
 let [x1,y1,x2,y2,c]=good[rnd(good.length)];M=M.filter(([x,y])=>x!==x1&&x!==x2);let z=[[a,y1],[x1,y2],[x2,b]];M.push(...z);for(let r of c)unused.delete(r);
 if(!valid(M,p))throw Error('invalid matching');success++;
 }
 if(M.length===n)exact++;
}
console.log(JSON.stringify({trials,pairs,bad,strict,success,failed,perfect:exact,seed}));