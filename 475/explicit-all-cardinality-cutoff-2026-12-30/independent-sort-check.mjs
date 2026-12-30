// Standalone V8 integer audits: outer counts, path-factor stitching, layer cardinality.
let seed=12345678;
const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
const assert=(x,m)=>{if(!x)throw Error(m)};
let A=0,B=0,C=0;
for(let t=2;t<=124;t+=2) for(let s=2*t;s<100*t;s++){
 let ell=Math.floor((s+t)/(2*t)),w=s-(2*t*ell-t);
 assert(w>=0&&w<2*t,"w");assert(2*ell+(t-1)*ell+(t-1)*(ell-1)===s-w+1,"vertices");
 assert(t*ell+t*(ell-1)===s-w,"colors");
 let T=s-w+1;
 let targets=[ell,ell,(t-1)*ell,(t-1)*(ell-1)];
 let probs=[1/(2*t),1/(2*t),(t-1)/(2*t),(t-1)/(2*t)];
 assert(targets.every((v,i)=>Math.abs(v-probs[i]*T)<=t),"outer mismatch");
 A++;
}
for(let j=0;j<8000;j++){
 const t=50+rnd(200),m=5+rnd(10),a=t-m,k=10+rnd(100),b=1;
 if((a-1)*b>=k)continue;
 const cm=Array.from({length:a},(_,i)=>i===1?k-(a-1)*b:k+b);
 assert(cm.reduce((x,y)=>x+y,0)===a*k,"color target total");
 const after=cm.slice();let pool=0;
 for(let i=0;i<a;i++)if(i!==1){pool+=after[i]-k;after[i]=k;}
 after[1]+=pool;assert(after.every(x=>x===k),"exact final");
 assert(a*k+(m-1)*k===(t-1)*k,"middle vertices");
 assert((a-1)*k+k+m*k===t*k,"total edges");
 B++;
}
for(let j=0;j<4000;j++){
 const ell=2+rnd(25),t=2+rnd(10);
 const x=Array.from({length:ell},(_,i)=>i);
 const y=Array.from({length:ell},(_,i)=>i+ell);
 const permutation=Array.from({length:ell-1},(_,i)=>i);
 for(let i=permutation.length-1;i>0;i--){let p=rnd(i+1);[permutation[i],permutation[p]]=[permutation[p],permutation[i]];}
 let v=2*ell, path=[];
 const wire=(a,b)=>[a,...Array.from({length:t-1},()=>v++),b];
 const rev=permutation.map((p,i)=>wire(y[i],x[p+1]));
 const fw=[wire(x[0],y[0])];
 for(let i=0;i<ell-1;i++)fw.push(wire(x[permutation[i]+1],y[i+1]));
 path=[...fw[0]];
 for(let i=0;i<ell-1;i++){assert(path.at(-1)===rev[i][0],"relay1");path.push(...rev[i].slice(1));assert(path.at(-1)===fw[i+1][0],"relay2");path.push(...fw[i+1].slice(1));}
 assert(path[0]===x[0]&&path.at(-1)===y[ell-1],"endpoints");
 assert(new Set(path).size===path.length&&path.length===t*(2*ell-1)+1,"path");
 C++;
}
console.log({outerRows:A,redistributionRows:B,actualStitches:C});