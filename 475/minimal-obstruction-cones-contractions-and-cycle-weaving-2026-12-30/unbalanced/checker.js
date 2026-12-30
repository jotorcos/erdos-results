
let rng=123871245, rnd=n=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return (rng>>>8)%n};
const mod=(a,p)=>(a%p+p)%p;
function perms(xs,fn){if(!xs.length)return fn([]);for(let i=0;i<xs.length;i++)if(perms(xs.filter((_,j)=>i!==j),q=>fn([xs[i],...q])))return true;return false}
function path(xs,p){let out=null;perms(xs,w=>{let s=0,S=new Set([0]);for(let a of w){s=mod(s+a,p);if(S.has(s))return false;S.add(s)}out=w;return true});return out}
function cycle(xs,p){let s=0,S=new Set([0]);for(let i=0;i<xs.length;i++){s=mod(s+xs[i],p);if(i+1<xs.length){if(S.has(s))return false;S.add(s)}else if(s!==0)return false}return true}
function subsets(xs,p){let S=new Set([0]);for(let a of xs)for(let s of Array.from(S))S.add(mod(s+a,p));return S}
let components=0, exceptions=0, noIntDifference=0, controls=0, saturation=0;
for(let p of [5,7,11,13,17,19,23,29,31,37,43,59,101]){
 for(let a=0;a<p-1;a++)for(let b=1;a+b<=p-3;b++){
  let A=a*(a+1)/2, B=b*(b+1)/2;if(mod(A-B,p)!==1)continue;
  exceptions++;if(A-B===1)throw Error('triangular');noIntDifference++;
  for(let s=1;s<p;s++){let X=[...Array.from({length:a},(_,i)=>(i+1)*s%p),...Array.from({length:b},(_,i)=>mod(-(i+1)*s,p))];if(new Set(X).size!==X.length)throw Error('distinct');let S=subsets(X,p);controls++;if(S.size!==p)throw Error('not saturated');saturation++}
 }
}
let sup1cases={};let accepted=0, tried=0, cases={}, blocked=0, pathCores=0, checkedCycles=0, noCore=0, support1=0, noWitness=0, nonpath=[];
for(let t=0;t<180000;t++){
 let p=[11,13,17,19,23,31,43,59][rnd(8)], len=4+rnd(Math.min(7,p-4)), k=1+rnd(Math.min(3,len-2)), n=len-k;
 let arr=[];while(arr.length<len-1){let x=1+rnd(p-1);if(!arr.includes(x))arr.push(x)}
 let last=mod(-arr.reduce((a,b)=>a+b,0),p);if(!last||arr.includes(last))continue;arr.push(last);
 let D=arr.slice(0,k), B=arr.slice(k);if(!path(D,p))continue;
 D=path(D,p);let H=new Set(),h=0;for(let i=k-1;i>=1;i--){h=mod(h-D[i],p);H.add(h)}
 let v=B.map(()=>0), supports=1+rnd(Math.min(5,n));for(let i=0;i<supports;i++)v[i]=rnd(2)?1+rnd(3):-1-rnd(3); if(supports>=3&&t%4===0){supports=3;v=B.map((_,i)=>i<2?-1:i===2?1:0)} if(supports>=4&&t%4===1){supports=4;v=B.map((_,i)=>i<2?-2:i<4?1:0)}
 let sum=v.reduce((x,y)=>x+y,0);if(sum>=0)continue;tried++;
 let good=true;for(let mask=1;mask<(1<<n)&&good;mask++){let s=0,w=0;for(let i=0;i<n;i++)if(mask>>i&1){s+=B[i];w+=v[i]}s=mod(s,p);if((s===0&&w!==0)||(H.has(s)&&w<0))good=false}
 if(!good)continue;accepted++;let X=B.filter((_,i)=>v[i]===0),N=B.filter((_,i)=>v[i]<0),P=B.filter((_,i)=>v[i]>0),delta=-sum, T=mod(B.reduce((a,b)=>a+b,0),p),s=mod(X.reduce((a,b)=>a+b,0),p),w=x=>v[B.indexOf(x)];
 if(supports===1)support1++;
 let px=path(X,p),E=X.filter(x=>path(X.filter(y=>y!==x),p)!==null);if(px)pathCores++;else{blocked++;if(!E.length){noCore++;continue}if(E.length===1){let xs=subsets(X,p);if(xs.size===p)throw Error("feasible saturated");/* possible outside minimal hypothesis: X may not be orderable, but small all valid */}}
 // independent literal search among negative first schemes plus path core or one x; specific support>=2 theorem
 
 if(supports===1){
 let u=N[0], witness=null, how='';
 if(px){witness=[u,...px,...D];how='path'}
 else for(let x of E){let Y=path(X.filter(y=>y!==x),p);
  if(!H.has(x)){witness=[x,u,...Y,...D];how='outside';break}
  let can0=!subsets(X.filter(y=>y!==x),p).has(mod(-x,p));
  for(let i=can0?0:1;i<=D.length;i++){
    let DD=[...D.slice(0,i),x,...D.slice(i)];let ss=0,seen=new Set([0]),ok=true;
    for(let d of DD){ss=mod(ss+d,p);if(seen.has(ss)){ok=false;break}seen.add(ss)}
    if(ok){witness=[u,...Y,...DD];how=i?'positivecut':'cut0';break}
  }
  if(witness)break
 }
 if(witness){if(!cycle(witness,p))throw Error(JSON.stringify({p,D,B,v,witness,how}));sup1cases[how]=(sup1cases[how]||0)+1}
 else{sup1cases.open=(sup1cases.open||0)+1;if(D.length<=3)throw Error('short D open')}
 continue
 }

 let found=false, label=''; if(px){label='path';perms(N,a=>perms(P,b=>{if(cycle([...a,...px,...b,...D],p)){found=true;return true}return false}))}
 else for(let x of E){let Y=path(X.filter(y=>y!==x),p);
  for(let a of N){let rest=N.filter(y=>y!==a), A=-w(a), mode=A<delta?'small':A>delta?'large':'equal';let success=perms(rest,L=>perms(P,R=>{
   let q=mode==='small'||mode==='equal'?[a,x,...L,...Y,...R,...D]:[a,...L,...Y,...R,x,...D];
   if(cycle(q,p)){found=true;label=mode;return true}
   if(mode==='equal'&&N.length===2&&R.length>=2){q=[a,...L,...Y,R[0],x,...R.slice(1),...D];if(cycle(q,p)){found=true;label='equalMulti';return true}}
   return false
  }));if(success)break;
  }if(found)break
 }
 if(found){checkedCycles++;cases[label]=(cases[label]||0)+1}else{noWitness++;if(nonpath.length<5)nonpath.push({p,D,B,v,X,E})}
}
text({exceptions,controls,saturation,tried,accepted,pathCores,blocked,noCore,support1,checkedCycles,cases,noWitness,nonpath,sup1cases})
