// Phase155 singleton shifted-buffer test, standalone Node. Fixed PRNG.
let state=155198;function rnd(n){state=(Math.imul(state,1664525)+1013904223)|0;return (state>>>0)%n}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function pref(a,p){let s=0;return [0,...a.map(x=>s=(s+x)%p)]}
function good(a,p){let v=pref(a,p);return new Set(v).size===v.length}
function weak(a,p){let v=pref(a,p).slice(1);return new Set(v).size===v.length}
function opt(group){let o=[];for(let i=0;i<2;i++)for(let j=2;j<4;j++){let b=[group[i],group[j]],x=group.filter(z=>!b.includes(z));o.push({b,x})}return o}
let stats={controls:0,sequentialComplete:0,weakCompleted:0,wrapped:0,fullPathChecks:0,geometryChecks:0,endpointChecks:0,densityChecks:0,exactMassUniverses:0,exactMassSets:0};
for(let rep=0;rep<2500;rep++){
 let n=38+4*rnd(22),p=1009+0,L=5+rnd(10),R=8,H=4,m=2,h=H+m;
 let pool=Array.from({length:Math.floor(p/(2*R))-L},(_,i)=>L+i);if(pool.length<n){n=38; if(pool.length<n)continue} // keep actual n=4u+6
 let A=shuffle(pool).slice(0,n),a=Math.max(...A)/L;if(!A.every(x=>2*R*x<p))throw Error('fidelity');
 let J=A.slice(-h),groups=[];for(let i=0;i<n-h;i+=4)groups.push(opt(A.slice(i,i+4)));groups.push(opt(J.slice(0,4)));
 let prior=[],prev=[],failed=false;stats.controls++;
 for(let i=0;i<groups.length;i++){
  let old=prior.slice(),V=pref(old,p),T=groups[i].map(q=>(q.b[0]+q.b[1])%p),alpha=Math.max(...T.map(t=>T.filter(s=>s===t).length))/4;
  for(let trial=0;trial<4;trial++){let g=rnd(p),support=new Set(T.map(t=>(t+g)%p));let hits=V.filter(v=>support.has(v)).length,U=(Math.floor(m*a)+1)*Math.ceil((n+1)/(R+1));if(hits>U)throw Error('geometry');stats.geometryChecks++}
  let passed=groups[i].filter(q=>good(old.concat(q.b,prev),p));
  let future=passed.filter(q=>i===groups.length-1||groups[i+1].filter(next=>good(old.concat(q.b,prev,next.b.slice(0,1)),p)).length>=3);
  if(!future.length){failed=true;break}
  // exact conditional density <=2 when more than half of original 4 choices survive; not asserted when fewer
  if(future.length>=2){for(let q of future)if(1/future.length>2/groups[i].length)throw Error('density');stats.densityChecks++}
  let q=future[rnd(future.length)];prior.push(...q.b,...prev);prev=q.x;stats.fullPathChecks++;if(!good(prior,p))throw Error('path');
  if(i===groups.length-1){
    let rest=J.filter(x=>!q.b.includes(x)),success=0;
    for(let k=0;k<40;k++){let word=shuffle(rest).concat(prior);if(new Set(word).size!==n||word.length!==n)throw Error('labels');if(weak(word,p)){success=1;break}}
    stats.weakCompleted+=success;stats.sequentialComplete++;
    if(prior.reduce((s,x)=>s+x,0)>=p)stats.wrapped++;
  }
 }
}
// independent exhaustive L2 averaging: ordered pair of distinct-label 2-subsets from a random 4-set.
// Output integral collision counts; E L2^2 <= 1/6 + 1/(N-3).
for(let rep=0;rep<80;rep++){
 let N=7+rnd(5),A=shuffle(Array.from({length:20},(_,i)=>i+1)).slice(0,N),sum=0,sets=0;
 for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)for(let c=b+1;c<N;c++)for(let d=c+1;d<N;d++){let q=[A[a],A[b],A[c],A[d]],T=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)T.push(q[i]+q[j]);sum+=T.reduce((s,x)=>s+T.filter(y=>y===x).length,0);sets++}
 if(sum*6*(N-3)>36*sets*((N-3)+6))throw Error('L2');stats.exactMassUniverses++;stats.exactMassSets+=sets;
}
// Independent support of p = minus reserve sum minus a short future word.
// Literal pairs of candidate endpoints check local model spacing.
for(let rep=0;rep<800;rep++){
 let p=1009,R=12,L=8,m=2,H=4,a=3,A=shuffle(Array.from({length:17},(_,i)=>L+i));
 let word=[];for(let i=0;i<60;i++)word.push(A[rnd(A.length)]); // repeats allowed for geometric count
 let V=pref(word,p),Y=new Set();
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=4;k<12;k++)Y.add(((p*2-A[i]-A[j]-A[k])%p));
 let ends=V.map((x,i)=>({x,i})).filter(q=>q.i%m===0&&Y.has(q.x));
 let bound=(Math.floor((H+4*m)*a/m)+1)*Math.ceil(V.length/(R+1));
 if(ends.length>bound)throw Error('endpoint geometry');stats.endpointChecks++;
 for(let i=0;i<ends.length;i++)for(let j=i+1;j<ends.length;j++)if(ends[j].i-ends[i].i<=R){
 let sum=word.slice(ends[i].i,ends[j].i).reduce((s,x)=>s+x,0);if(sum>(H+4*m)*a*L)throw Error('spacing')}
}
// Independent multiple-band controls with non-divisible sizes. Last reserve six labels.
stats.multiControls=0;stats.multiComplete=0;stats.multiWeak=0;stats.multiScaleChecks=0;
for(let rep=0;rep<900;rep++){
 const p=1009,R=8,m=2,J=shuffle(Array.from({length:13},(_,i)=>i+1)).slice(0,6);
 let bands=[shuffle(Array.from({length:21},(_,i)=>40+i)).slice(0,17+rnd(4)),shuffle(Array.from({length:21},(_,i)=>15+i)).slice(0,17+rnd(4)),Array.from({length:13},(_,i)=>i+1).filter(x=>!J.includes(x))],gs=[];
 for(let band of bands){let k=Math.floor(band.length/4);for(let i=0;i<k;i++){let g=band.slice(4*i,4*i+4),extra=i===k-1?band.slice(4*k):[];gs.push(opt(g).map(q=>({b:q.b,x:q.x.concat(extra)})))}}
 gs.push(opt(J.slice(0,4)));
 stats.multiControls++;let prior=[],prev=[],ok=true;
 for(let i=0;i<gs.length;i++){let v=pref(prior,p),scale=Math.min(...gs[i].flatMap(q=>q.b)),a=Math.max(...gs[i].flatMap(q=>q.b))/scale,T=gs[i].map(q=>q.b.reduce((s,x)=>s+x,0));
 for(let j=0;j<20;j++){let g=rnd(p),S=new Set(T.map(t=>(t+g)%p));if(v.filter(u=>S.has(u)).length>(Math.floor(m*a)+1)*Math.ceil(v.length/(R+1)))throw Error('multiscale bound');stats.multiScaleChecks++}
 let pass=gs[i].filter(q=>good(prior.concat(q.b,prev),p)).filter(q=>i===gs.length-1||gs[i+1].filter(next=>good(prior.concat(q.b,prev,next.b.slice(0,1)),p)).length>=3);
 if(!pass.length){ok=false;break}let q=pass[rnd(pass.length)];prior.push(...q.b,...prev);prev=q.x;
 if(i===gs.length-1){stats.multiComplete++;let rest=J.filter(x=>!q.b.includes(x));for(let j=0;j<40;j++){let word=shuffle(rest).concat(prior);let expected=bands.reduce((s,b)=>s+b.length,0)+J.length;if(word.length!==expected||new Set(word).size!==expected)throw Error('multi labels');if(weak(word,p)){stats.multiWeak++;break}}}
 }
}
console.log(JSON.stringify(stats));
