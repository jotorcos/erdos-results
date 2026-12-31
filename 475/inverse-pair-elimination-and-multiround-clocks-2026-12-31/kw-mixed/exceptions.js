// Phase156 mixed-sign local repair: finite mechanism tests; not at theorem thresholds.
let seed=156200;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const m=4,K=16,d=5;let totals={draws:0,eligible:0,mixedEvents:0,positiveEvents:0,tableAssignments:0,conditionalChecks:0,localRejects:0,completed:0,reserveCompleted:0,fullLiteral:0,firstResHits:0,allLocalIntervals:0};
function mod(a,p){return ((a%p)+p)%p}
function prefixes(a,p){let x=0,s=[0];for(let z of a){x=mod(x+z,p);s.push(x)}return s}
function C(g,i,y){let B=g[i][y[i]].B,X=i?g[i-1][y[i-1]].X:[];return [...B,...X]}
function directE(g,i,y,p){let c=C(g,i,y),s=prefixes(c,p);return s.length!==new Set(s).size}
function directF(g,i,y,p){let c=C(g,i,y),s=prefixes(c,p),q=s.at(-1),v=prefixes(g[i+1][y[i+1]].B,p);return v.slice(1,-1).some(x=>s.includes(mod(q+x,p)))}
for(let t=0;t<320;t++){let p=[2003,10007,50021,100003][t%4],f=7,sg=[1,1,-1,-1,1,1,1],used=new Set,g=[];for(let i=0;i<f;i++){let vals=[];while(vals.length<(i===f-1?10:8)){let z=sg[i]*(1+rnd(Math.floor(p/3))),r=mod(z,p);if(!used.has(r)){used.add(r);vals.push(r)}}let opts=[];for(let mask=0;mask<K;mask++){let B=[],X=[];for(let j=0;j<m;j++){let v=(mask>>j)&1;B.push(vals[2*j+v]);X.push(vals[2*j+1-v])}X.push(...vals.slice(8));opts.push({B,X})}g.push(opts)}let extras=[1,4];for(let i of extras){let r;do{r=1+rnd(p-1)}while(used.has(r));used.add(r);for(let o of g[i])o.X.push(r)}totals.draws++;
let events=[];for(let i=1;i<f;i++)if(sg[i]!==sg[i-1]||extras.includes(i-1))events.push({name:'E'+i,vars:[i-1,i],fn:y=>directE(g,i,y,p)});for(let i=0;i<f-1;i++)if(sg[i]!==sg[i+1]||(i&&(sg[i]!==sg[i-1]||extras.includes(i-1))))events.push({name:'F'+i,vars:i?[i-1,i,i+1]:[i,i+1],fn:y=>directF(g,i,y,p)});
for(let e of events){let y=Array(f).fill(0);e.bad=[];function go(k){if(k===e.vars.length){totals.tableAssignments++;let b=e.fn(y);if(b)e.bad.push(e.vars.map(v=>y[v]));return}for(let a=0;a<K;a++){y[e.vars[k]]=a;go(k+1)}}go(0);totals.mixedEvents++;if(e.bad.length)totals.positiveEvents++}
if(events.some(e=>e.bad.length*d**(e.vars.length+1)>K**e.vars.length))continue;totals.eligible++;
let y=Array(f).fill(-1),ok=true,visited=new Set([0]),word=[],s=0;
function count(e,y){let count=e.bad.filter(v=>v.every((a,j)=>y[e.vars[j]]<0||y[e.vars[j]]===a)).length;let r=e.vars.filter(v=>y[v]<0).length;return [count,r]}
for(let i=0;i<f;i++){let allowed=Array(K).fill(true);for(let e of events.filter(e=>e.vars.includes(i))){let rejects=0;for(let a=0;a<K;a++){y[i]=a;let [cnt,r]=count(e,y);if(cnt*d**(r+1)>K**r){allowed[a]=false;rejects++}}y[i]=-1;totals.conditionalChecks++;if(rejects*d>K)throw Error('Markov threshold violation');totals.localRejects+=rejects}
let A=shuffle(Array.from({length:K},(_,a)=>a).filter(a=>allowed[a]));let found=false;for(let a of A){y[i]=a;let c=C(g,i,y),w=prefixes(c,p).slice(1).map(z=>mod(s+z,p));if(new Set(w).size!==w.length||w.some(z=>visited.has(z)))continue;for(let z of w)visited.add(z);word.push(...c);s=w.at(-1);found=true;break}if(!found){ok=false;break}}
if(!ok)continue;totals.completed++;
for(let e of events)if(e.fn(y))throw Error('local violation');
// independent direct interval checks for all local E/F regardless sign; here actual path is proper.
for(let i=0;i<f;i++){let c=C(g,i,y);for(let j=0;j<c.length;j++)for(let k=j+1;k<=c.length;k++){if(mod(c.slice(j,k).reduce((a,b)=>a+b,0),p)===0)throw Error('E direct');totals.allLocalIntervals++}if(i<f-1)for(let j=0;j<=c.length;j++)for(let k=1;k<m;k++){let seq=[...c.slice(j),...g[i+1][y[i+1]].B.slice(0,k)];if(mod(seq.reduce((a,b)=>a+b,0),p)===0)throw Error('F direct');totals.allLocalIntervals++}}
let J=g[f-1][y[f-1]].X,found=false;
for(let q=0;q<80;q++){let pre=shuffle(J.slice()),w=[...pre,...word],v=prefixes(w,p).slice(1);let a=prefixes(pre,p),b=prefixes(C(g,0,y),p).slice(1);let first=a.slice(1,-1).some(x=>b.includes(mod(x-a.at(-1),p)));if(first)totals.firstResHits++;if(new Set(v).size===v.length){if(new Set(w).size!==used.size||w.length!==used.size)throw Error('label set');totals.reserveCompleted++;totals.fullLiteral++;found=true;break}}
}
console.log(JSON.stringify(totals,null,2))
