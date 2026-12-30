// Independent exhaustive transfer audit. JS V8.
function mask(a){return a.reduce((r,x)=>r|(1<<x),0)}
const mod=(a,p)=>(a%p+p)%p;
function orders(p){let out=[];function dfs(A,V,used,x){if(A.length>=2&&x===0){out.push({A:[...A],V:V.slice(0,-1)});return}for(let a=1;a<p;a++)if(!(used>>a&1)){let y=(x+a)%p;if(y!==0&&V.includes(y))continue;dfs([...A,a],[...V,y],used|1<<a,y)}}dfs([], [0],0,0); // dfs outputs zero-total cycles only, closes at first return
return out}
function embeds(p,q){let out=[];function dfs(f){if(f.length===p){out.push(f);return}for(let j=f.at(-1)+1;j<=q-p+f.length;j++)dfs([...f,j])}dfs([0]);return out}
function labels(V,q){return V.map((v,i)=>mod(V[(i+1)%V.length]-v,q))}
function proper(A,q){let seen=new Set(),x=0;for(let a of A){x=(x+a)%q;seen.add(x)}return x===0&&seen.size===A.length&&new Set(A).size===A.length&&A.every(a=>a!==0)}
let cover=new Set(),fixture=[],nEmb=0,nSplit=0,invalid=0,full={};for(let q of [5,7,11]){cover.clear();for(let p of [3,5,7].filter(p=>p<q)){for(let {A,V} of orders(p))for(let f of embeds(p,q)){let U=V.map(v=>f[v]),L=labels(U,q);nEmb++;if(!proper(L,q))continue;cover.add(mask(L));for(let i=0;i<L.length;i++)for(let w=0;w<q;w++)if(!U.includes(w)){let E=[...U];E.splice(i+1,0,w);let W=labels(E,q);nSplit++;if(!proper(W,q))continue;cover.add(mask(W));if(q===11&&mask(W)===mask([2,3,4,6,7]))fixture.push({p,A,V,f,i,w,W})}}}full[q]=cover.has((1<<q)-2)}
// No ordering of full set can have a valid distinct-label compression: any a,b distinct => a+b=0 or another label.
for(let q of [3,5,7,11,13,17,19,23])for(let a=1;a<q;a++)for(let b=1;b<q;b++)if(a!==b){let s=(a+b)%q;if(s===a||s===b)throw Error('full contraction')}
// Independent zero-pattern infeasibility for F11 fixture.
let maps=0,feasible=0;for(let p of [2,3,5,7]){function rec(y){if(y.length===5){maps++;if((y[2]+y[4])%p===0&&(y[0]+y[1]+y[3])%p===0)feasible++;return}for(let a=1;a<p;a++)if(!y.includes(a))rec([...y,a])}rec([])}if(feasible!==0)throw Error('zero pattern');
console.log({nEmb,nSplit,fixtureCount:fixture.length,fixtureExample:fixture[0],exactNamedFixture:fixture.some(z=>z.p===7&&z.A.join()==='1,2,6,5'&&z.f.join()==='0,2,4,5,6,7,8'&&z.w===9&&z.W.join()==='2,3,4,6,7'),full,maps,feasible})