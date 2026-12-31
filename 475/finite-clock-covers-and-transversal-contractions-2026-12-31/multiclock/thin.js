// Phase154 universal systematic-rounding cover. Run node family.js.
const mod=(a,q)=>((a%q)+q)%q;
function modelFamily(a,p,q){
 const n=a.length,F=a.map(x=>Math.floor(p*x/q)),r=a.map(x=>mod(p*x,q)),C=[0];for(let x of r)C.push(C.at(-1)+x);
 if(C[n]%q)throw Error('total not closed');
 let bp=[...new Set(C.slice(0,n).map(x=>mod(-x,q)))].sort((a,b)=>a-b);
 function at(h){return r.map((_,i)=>Math.floor((C[i+1]+h)/q)-Math.floor((C[i]+h)/q))}
 let initial=at(bp[0]),b=initial.slice(),out=[b.slice()],flips=0;
 for(let h of [...bp.slice(1),bp[0]]){let after=at(h),up=[],down=[];for(let i=0;i<n;i++){if(b[i]<after[i])up.push(i);if(b[i]>after[i])down.push(i)}
 if(up.length!==down.length)throw Error('non-balanced transition');for(let j=0;j<up.length;j++){b[up[j]]=1;b[down[j]]=0;flips++;out.push(b.slice())}}
 if(out.at(-1).join()===initial.join()&&out.length>1)out.pop();
 if(flips>r.filter(Boolean).length||out.length>Math.max(1,r.filter(Boolean).length))throw Error('size');
 let unique=[...new Map(out.map(b=>[b.join(),b])).values()].map(b=>b.map((v,i)=>v+F[i]));
 if(!unique.every(b=>b.reduce((a,x)=>a+x,0)*q===p*a.reduce((a,x)=>a+x,0)))throw Error('sum');
 return {family:unique,thin:out.filter((_,i)=>!(i&1)).map(b=>b.map((v,i)=>v+F[i])),flips,bp};
}
function subsets(a,cb){let n=a.length;for(let m=0;m<2**n;m++){let A=0,idx=[];for(let i=0;i<n;i++)if(m&(1<<i)){A+=a[i];idx.push(i)}cb(m,A,idx)}}
let seed=154;function rng(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}
const stats={draws:0,models:0,subsetChecks:0,nonzero:0,zero:0,floorCeil:0,tiedTransitions:0,arbitrary:0,composite:0,maxModels:0,naiveTieFailures:0,naivePrimeFailure:null,naiveCoverageFailures:0,thinTests:0,thinModels:0,thinCases:0};
for(let q of [5,7,9,11,13,17,19,23,31,53,101,251])for(let t=0;t<220;t++){
 let n=Math.min(q-1,2+rng(11)),a=[];while(a.length<n-1){let x=1+rng(q-1);if(!a.includes(x))a.push(x)}
 let arbitrary=(t%3===0);if(arbitrary){let x=1+rng(q-1);if(a.includes(x))continue;a.push(x)}else{let x=mod(-a.reduce((s,x)=>s+x,0),q);if(!x||a.includes(x))continue;a.push(x)}
 let p=2+rng(q-2),b=a.slice();if(arbitrary)b.push(mod(-a.reduce((s,x)=>s+x,0),q));
 let z=modelFamily(b,p,q),fam=z.family.map(x=>x.slice(0,a.length)),gcd=(x,y)=>y?gcd(y,x%y):x,coprime=gcd(p,q)===1;if(coprime){if(z.thin.length>Math.ceil(b.length/2))throw Error('thin size');stats.thinCases++;stats.thinModels+=z.thin.length}stats.draws++;stats.models+=fam.length;stats.maxModels=Math.max(stats.maxModels,fam.length);stats.arbitrary+=+arbitrary;stats.composite+=+([9].includes(q)||[4,6,8,9,10,12,14,15,16,18].includes(p));stats.tiedTransitions+= +(z.bp.length<b.length);
 // independent verification: compute model subset sums directly, every subset, including noncontiguous.
 subsets(a,(m,A,idx)=>{let vals=fam.map(v=>idx.reduce((s,i)=>s+v[i],0));let ok=vals.some(B=>{let E=p*A-q*B;return Math.abs(E)<q&&(E!==0||mod(B,p)!==0)});
 if(ok!==(mod(A,q)!==0))throw Error('coverage '+[a,p,q,m]);if(!vals.includes(Math.floor(p*A/q))||!vals.includes(Math.ceil(p*A/q)))throw Error('floor ceil');
 if(coprime){let got=z.thin.some(v=>{let B=idx.reduce((s,i)=>s+v[i],0),E=p*A-q*B;return Math.abs(E)<q&&(E!==0||mod(B,p)!==0)});if(got!==ok)throw Error('thin coverage');stats.thinTests++}stats.subsetChecks++;stats.floorCeil++;if(ok)stats.nonzero++;else stats.zero++;
 // compare un-interpolated offset states by literal prefix rounding.
 if(z.bp.length<b.length){let vals0=[];for(let h of z.bp){let s=0;let bv=[];for(let x of b){let old=s;s+=x;bv.push(Math.floor((p*s+h)/q)-Math.floor((p*old+h)/q))}vals0.push(idx.reduce((u,i)=>u+bv[i],0))}
 if(!vals0.includes(Math.floor(p*A/q))||!vals0.includes(Math.ceil(p*A/q)))stats.naiveTieFailures++;if(ok&&!vals0.some(B=>{let E=p*A-q*B;return Math.abs(E)<q&&(E!==0||mod(B,p)!==0)})){stats.naiveCoverageFailures++;if(q!==9&&!stats.naivePrimeFailure)stats.naivePrimeFailure={q,p,a,subset:idx.map(i=>a[i]),naive:vals0,interpolated:vals}}
 }})
}
console.log(JSON.stringify(stats,null,2))
