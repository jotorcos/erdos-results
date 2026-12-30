const mod=(a,p)=>(a%p+p)%p;
function perms(a,f){function rec(i){if(i===a.length)return f(a);for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];rec(i+1);[a[i],a[j]]=[a[j],a[i]]}}rec(0)}
function pref(a,p,inc0=true){let s=0,v=inc0?[0]:[];for(let x of a){s=mod(s+x,p);v.push(s)}return v}
function path(a,p){let v=pref(a,p);return new Set(v).size===v.length}
function cyc(a,p){let v=pref(a,p,false);return !v[v.length-1]&&new Set(v).size===v.length}
function subs(a,p){let s=[0];for(let x of a)s.push(...s.map(v=>mod(v+x,p)));return s}
let seed=91024;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}
function draw(p,n){let A=[];while(A.length<n){let x=1+rnd(p-1);if(!A.includes(x))A.push(x)}return A}
let stats={patterns:0,patternFail:0,properCompressed:0,feasible:0,xH:0,cut0:0,failedPathAvoid:0,smallY:0,cycles:0,nonpathCore:0},fixtures=[];
for(let p of [7,11,13,17,19,29,53])for(let t=0;t<1500;t++){
 let n=Math.min(p-1,5+rnd(4)),A=draw(p,n-1),last=mod(-A.reduce((s,x)=>s+x,0),p);if(!last||A.includes(last))continue;A.push(last);
 let Q=A.slice(0,3),R=A.slice(3),tgt=mod(Q.reduce((s,x)=>s+x,0),p);
 if(tgt&&!R.includes(tgt)&&subs(Q,p).slice(1).every(x=>x))perms(R,R=>{if(!cyc([tgt,...R],p))return;stats.properCompressed++;let V=new Set(pref([tgt,...R],p)),starts=Q.filter(x=>!V.has(x)),ends=Q.filter(x=>!V.has(mod(tgt-x,p)));let prediction=!starts.length||!ends.length||starts.length===1&&ends.length===1&&starts[0]===ends[0];let count=0;perms(Q,Q=>{if(cyc([...Q,...R],p))count++});stats.patterns++;if(prediction!==(count===0))throw Error('pattern');if(prediction)stats.patternFail++});
 let u=A[0],k=1+rnd(n-3),D=A.slice(1,1+k),X=A.slice(1+k),s=mod(X.reduce((a,b)=>a+b,0),p),T=mod(u+s,p);if(!s||!T||!path(D,p))continue;let H=pref(D,p).slice(1,-1).map(z=>mod(z+T,p));let Xs=subs(X,p);if(Xs.some(z=>mod(z+u,p)===0||H.includes(mod(z+u,p))))continue;stats.feasible++;let corePath=false;perms(X,X=>{if(path(X,p))corePath=true});if(!corePath)stats.nonpathCore++;
 for(let x of X){if(!H.includes(x))continue;stats.xH++;let Y=X.filter(y=>y!==x),some=false,eligible=false;perms(Y,Y=>{if(!path(Y,p))return;eligible=true;if(pref(Y,p).includes(s))return;some=true;let Dp=[x,...D];if(!path(Dp,p))throw Error('cut0');stats.cut0++;if(!cyc([u,...Y,...Dp],p))throw Error('cycle');stats.cycles++;if(fixtures.length<3)fixtures.push({p,A,D,u,X,x,Y:Y.slice(),word:[u,...Y,...Dp]})});if(eligible&&Y.length<=3){stats.smallY++;if(!some)throw Error('small theorem')}if(eligible&&!some)stats.failedPathAvoid++}
}
console.log(JSON.stringify({stats,fixtures}));