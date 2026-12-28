
let seed=11822741;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function sh(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const N=30,t=29,all=(1<<29)-1,bit=i=>1<<i,pop=x=>{let k=0;while(x){x&=x-1;k++}return k};
function census(rows,U,V,W,p){let zeros=new Set(),masks=rows.map(r=>r.reduce((s,i)=>s|bit(i),0));for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let w=0;w<p;w++){let c=(a+b+w)%p;if(c>1)continue;let partial=[c?bit(t):0];for(let r of rows){let opts=[];for(let shift=0;shift<p;shift++){let m=0,ok=true;for(let i of r){let x=(shift+((U&bit(i))?a:0)+((V&bit(i))?b:0)+((W&bit(i))?w:0))%p;if(x>1){ok=false;break}if(x)m|=bit(i)}if(ok)opts.push(m)}partial=partial.flatMap(x=>opts.map(y=>x|y));if(!partial.length)break;}for(let z of partial)if(z)zeros.add(z)}
let Z=[...zeros].sort((a,b)=>a-b),A=[];for(let z of Z)if(!A.some(x=>(x&z)===x))A.push(z);return A}
function labels(rows,U,V,W,p){let r=[...rows.map(x=>x.reduce((s,i)=>s|bit(i),0)),U|bit(t),V|bit(t),W|bit(t)].map(m=>Array.from({length:N},(_,i)=>+(!!(m&bit(i))))),pv=[],k=0;for(let i=0;i<N;i++){let j=r.findIndex((a,z)=>z>=k&&a[i]);if(j<0)continue;[r[j],r[k]]=[r[k],r[j]];let u=1;while(r[k][i]*u%p!==1)u++;r[k]=r[k].map(x=>x*u%p);for(let z=0;z<r.length;z++)if(z!==k){let v=r[z][i];r[z]=r[z].map((x,j)=>(x+p*p-v*r[k][j])%p)}pv.push(i);k++}
return Array.from({length:N},(_,i)=>{let a=Array.from({length:N},(_,j)=>+(i===j));for(let j=0;j<pv.length;j++){let v=a[pv[j]];a=a.map((x,u)=>(x+p*p-v*r[j][u])%p)}return a})}
function vecOK(L){return new Set(L.map(a=>a.join(','))).size===N&&!L.some(a=>a.every(x=>!x))}
function verts(o,L,p,cycle){let v=Array(N).fill(0),out=[v];let seen=new Set([v.join(',')]);for(let i=0;i<o.length;i++){v=v.map((x,j)=>(x+L[o[i]][j])%p);if(cycle&&i===o.length-1)return v.every(x=>!x)?out:null;let s=v.join(',');if(seen.has(s))return null;seen.add(s);out.push(v)}return out}
function insert(C,L,p){let n=C.length,V=verts(C,L,p,true);if(!V)return null;let ix=new Map(V.map((v,i)=>[v.join(','),i]));let M=V.map(v=>ix.get(v.map((x,j)=>(x+p-L[t][j])%p).join(','))??-1);for(let i=0;i<n;i++)for(let k=1;k<n;k++){let ok=true;for(let j=0;j<=k;j++){let v=M[(i+j)%n];if(v>=0){let l=(v-i+n)%n;if(l>=k||l==0){ok=false;break}}}if(ok){let o=C.slice(i).concat(C.slice(0,i));o.splice(k,0,t);if(!verts(o,L,p,false))throw Error('direct disagreement');return o}}return null}
let stats={fixtures:0,eligible:0,eligibleByPairs:{},cycles:0,qual:0,qualRestrictedOnly:0,hitSuccess:0,fail:0,stabCases:0,stabTotal:0,maxStab:0,actualSources:0,localSources:0,coverSources:0,localCycles:0,coverCycles:0,satChecks:0};
for(let p of [3,5])for(let np of [5,6,7])for(let trial=0;trial<400;trial++){let rows=[],j=0;for(let k=0;k<np;k++)rows.push([j++,j++]);let v=29-j,remain=2+rnd(2),cuts=[];for(let k=0;k<remain;k++){let m=k===remain-1?29-j:3+rnd(Math.max(1,29-j-(remain-k-1)*3-2));let r=Array.from({length:m},()=>j++);rows.push(r)}if(rows.some(r=>r.length<2)||j!==29)throw Error('partition');
let U=0,V=0,W=0;for(let i=0;i<29;i++){let k=rnd(7);if(k===0)U|=bit(i);if(k===1)V|=bit(i);if(k===2)W|=bit(i)}if(!U||!V||!W)continue;stats.fixtures++;let A=census(rows,U,V,W,p),tails=A.filter(m=>m&bit(t)).map(m=>m^bit(t));if(tails.length!==3||tails[0]&tails[1]||tails[0]&tails[2]||tails[1]&tails[2])continue;let deg=Array.from({length:N},(_,i)=>A.filter(m=>m&bit(i)).length);if(Math.max(...deg)>3)continue;
let D=A.filter(m=>!(m&bit(t))&&tails.some(u=>!(m&u))).reduce((a,b)=>a|b,0),R=29-pop(D),pairs=A.filter(m=>pop(m)===2).length;if(R>8||pairs<5||pairs>7)continue;let L=labels(rows,U,V,W,p);if(!vecOK(L))continue;stats.eligible++;stats.eligibleByPairs[pairs]=(stats.eligibleByPairs[pairs]||0)+1;
for(let k=0;k<12;k++){let C=sh(Array.from({length:29},(_,i)=>i));if(!verts(C,L,p,true))continue;stats.cycles++;
let n=C.length,vv=verts(C,L,p,true),arc=[],T=L[t],eqT=s=>s.every((x,j)=>x===T[j]);
for(let i=0;i<n;i++){let s=Array(N).fill(0),ms=0;for(let l=1;l<n;l++){let x=C[(i+l-1)%n];s=s.map((v,j)=>(v+L[x][j])%p);ms|=bit(x);if(eqT(s))arc.push({i,l,ms,end:(i+l)%n})}}
let caps=tails.map(u=>Math.min(...C.filter(x=>u&bit(x)).map(x=>deg[x]-tails.filter(v=>v&bit(x)).length)));
let X=0;
for(let u of tails){let j=C.findIndex(x=>u&bit(x)),list=arc.filter(a=>!(a.ms&u)).map(a=>({l:(a.i-j+n)%n,r:(a.i-j+n)%n+a.l-1})).sort((a,b)=>a.r-b.r),last=-1,count=0;
for(let a of list){if(a.l===0||a.r>=n)throw Error('wrap');if(a.l>last){last=a.r;count++;X|=bit(C[(j+last)%n])}}
if(count>caps[tails.indexOf(u)])throw Error('packing bound');}
if(arc.some(a=>!(a.ms&X)))throw Error('stab');stats.stabCases++;stats.stabTotal+=pop(X);stats.maxStab=Math.max(stats.maxStab,pop(X));
let found=false,full=false;
for(let S=1;S<(1<<tails.length);S++){let cap=caps.reduce((s,c,i)=>s+((S>>i&1)?c:0),0),term=C.reduce((ms,x)=>tails.every((u,i)=>(S>>i&1)||!!(u&bit(x)))?ms|bit(x):ms,0);
for(let start=0;start<n;start++){let blocks=[],ms=0,beg=start;for(let k=0;k<n;k++){let x=C[(start+k)%n];ms|=bit(x);if(tails.every(u=>u&ms)&&(term&bit(x))&&start+k-beg+1<n){blocks.push([beg,start+k]);beg=start+k+1;ms=0}}
if(blocks.length<=cap)continue;found=true;if(S===(1<<tails.length)-1)full=true;let direct=false;
for(let [beg,end] of blocks){let v=(end+1)%n;let o=C.slice(v).concat(C.slice(0,v));o.splice(1,0,t);if(verts(o,L,p,false)){direct=true;break}}
if(!direct)throw Error('Hall hitting blocks failed')}}
if(found){stats.qual++;stats.hitSuccess++;if(!full)stats.qualRestrictedOnly++}
let local=[],cert=[];
for(let v=0;v<n;v++){let l=true,c=true;let actual=!arc.some(a=>a.end===v);stats.actualSources+=+actual;
for(let u of tails){let g=0;for(let k=1;k<n;k++){let x=bit(C[(v+n-k)%n]);if(u&x)break;g|=x}let E=A.filter(e=>!(e&bit(t))&&(e&u)&&!(e&~(u|g))),clauses=[];
let missing=false;for(let z of C)if(u&bit(z)){let I=E.map((e,i)=>(e&bit(z))?2*i:-1).filter(x=>x>=0);if(!I.length)missing=true;if(I.length>2)throw Error('degree');if(I.length)clauses.push([I[0],I[I.length-1]])}
for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(E[i]&E[j])clauses.push([2*i+1,2*j+1]);
let G=Array.from({length:2*E.length},()=>[]);for(let [a,b] of clauses){G[a^1].push(b);G[b^1].push(a)}function reach(x){let seen=new Set([x]),stack=[x];while(stack.length){let y=stack.pop();for(let z of G[y])if(!seen.has(z)){seen.add(z);stack.push(z)}}return seen}
let sat=!missing;for(let i=0;i<E.length&&sat;i++)if(reach(2*i).has(2*i+1)&&reach(2*i+1).has(2*i))sat=false;
function can(m){let un=u&~m;if(!un)return true;let z=un&-un;return E.some(e=>(e&z)&&!(e&m)&&can(m|e))}
if(sat!==can(0))throw Error('2SAT disagreement');stats.satChecks++;
if(!missing)l=false;if(sat)c=false;}
if((l||c)&&!actual)throw Error('source');local.push(l);cert.push(c);stats.localSources+=+l;stats.coverSources+=+c;}
for(let [A0,key] of [[local,'localCycles'],[cert,'coverCycles']]){let v=A0.findIndex((x,i)=>x&&A0[(i+1)%n]);if(v<0)continue;let o=C.slice(v).concat(C.slice(0,v));o.splice(1,0,t);if(!verts(o,L,p,false))throw Error('certificate');stats[key]++}
}
}
console.log(JSON.stringify(stats));
