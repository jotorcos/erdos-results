// Phase154 direct greedy joining in one-dimensional model; reproducible V8.
let state=154;function rnd(n){state^=state<<13;state^=state>>>17;state^=state<<5;return (state>>>0)%n}
const mod=(x,p)=>(x%p+p)%p;
function verify(p,word){let s=0,S=new Set([0]);for(let a of word){s=mod(s+a,p);if(S.has(s))return false;S.add(s)}return true}
function go(p,fam,E,R,a){let path=[],verts=[0],S=new Set([0]),runs=[],bad=1,remaining=E.slice(),checks=0,maxRatio=0,stalls=0;
const emit=(x)=>{let v=mod(verts.at(-1)+x,p);if(S.has(v))throw Error('repeat');path.push(x);verts.push(v);S.add(v)};
function bound(c,L){let z=bad;for(let run of runs){let W=0,cap=Math.floor((a-1)*L/run.L)+1;for(let i=run.start;i<=run.end;i+=R+1){let e=Math.min(run.end,i+R),cnt=0;for(let j=i;j<=e;j++)if(c.has(verts[j]))cnt++;if(cnt>cap)throw Error('track bound');W+=cap;}z+=W;}let actual=0;for(let v of S)if(c.has(v))actual++;if(actual>z)throw Error('overall bound');checks++;maxRatio=Math.max(maxRatio,actual/z);return z}
for(let i=0;i<fam.length;i++){let {L,labels}=fam[i];labels=labels.slice();
let old=remaining.slice();remaining=[];
for(let index=0;index<old.length;index++){let x=old[index],v=verts.at(-1),T1=new Set(labels.map(c=>mod(v+c,p))),T2=new Set(labels.map(c=>mod(v+c+x,p)));let K1=bound(T1,L),K2=bound(T2,L);let good=labels.filter(c=>!S.has(mod(v+c,p))&&!S.has(mod(v+c+x,p)));if(!good.length){if(labels.length>K1+K2)throw Error('bridge cap');remaining.push(...old.slice(index));stalls++;break}let c=good[rnd(good.length)];labels.splice(labels.indexOf(c),1);emit(c);emit(x);bad+=2}
let run={start:verts.length-1,end:verts.length-1,L};runs.push(run);
while(labels.length){let v=verts.at(-1),T=new Set(labels.map(c=>mod(v+c,p))),K=bound(T,L),good=labels.filter(c=>!S.has(mod(v+c,p)));if(!good.length){if(labels.length>K)throw Error('greedy cap');break}let c=good[rnd(good.length)];labels.splice(labels.indexOf(c),1);emit(c);run.end++}
remaining.push(...labels);
}
let orig=fam.flatMap(x=>x.labels).concat(E);if(path.length+remaining.length!==orig.length||new Set(path.concat(remaining)).size!==orig.length||!verify(p,path))throw Error('path');let weak=false;if(remaining.length<=1){let w=remaining.concat(path),s=0,H=new Set;for(let x of w){s=mod(s+x,p);if(H.has(s))throw Error('weak');H.add(s)}weak=true}
return {n:orig.length,path:path.length,left:remaining.length,checks,maxRatio,stalls,weak}}
let out=[];for(let p of [101,211,509,1009,5003,10000,50021]){let row={p,cases:0,labels:0,vertices:0,checks:0,stalls:0,weak:0,remMax:0,strictRemaining:0,maxRatio:0,guaranteed:0};for(let k=0;k<500;k++){let a=2+rnd(3),M=5+rnd(Math.min(300,Math.floor((p-1)/4)-4)),R=Math.floor((p-1)/(2*M)),families=[];if(R<2)continue;
for(let L=1;L<=M;L*=a)for(let sign of [1,-1]){let pool=[];for(let x=L;x<Math.min(M+1,a*L);x++)if(rnd(4)!==0)pool.push(sign*x);if(pool.length)families.push({L,labels:pool})}families.sort((x,y)=>y.L-x.L);if(!families.length)continue;
let E=[];for(let j=0;j<rnd(5);j++){let x=M+1+rnd(Math.max(1,p-2*M-1));if(!E.includes(x))E.push(x)}let res=go(p,families,E,R,a);row.cases++;row.labels+=res.n;row.vertices+=res.path;row.checks+=res.checks;row.stalls+=res.stalls;row.weak+=+res.weak;row.remMax=Math.max(row.remMax,res.left);row.strictRemaining+=+(res.left>1);row.maxRatio=Math.max(row.maxRatio,res.maxRatio)}
out.push(row)}console.log(JSON.stringify(out,null,2))
