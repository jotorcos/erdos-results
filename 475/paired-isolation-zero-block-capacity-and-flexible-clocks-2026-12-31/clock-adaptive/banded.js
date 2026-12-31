console.log(JSON.stringify((()=>{
// Phase157: canonical cut-pair completion and shifted-block clock families.
// Node.js, no dependencies. All arithmetic exact for tested small integers.
let seed=79173;function R(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function assert(x,s){if(!x)throw Error(s)}
function mod(x,q){return ((x%q)+q)%q}
function pop(x){let c=0;while(x){x&=x-1;c++}return c}
function list(x,n){return Array.from({length:n},(_,i)=>i).filter(i=>(x>>i)&1)}
function states(n,k,d){let l=Math.max(0,k-d),r=Math.min(n,k+d),f=(1<<l)-1,out=[];for(let u=0;u<1<<(r-l);u++)if(pop(u)===k-l)out.push(f|(u<<l));return out}
function completion(n,s,t,d){if(s&~t)return null;let w=[...list(s,n),...list(t^s,n),...list(((1<<n)-1)^t,n)];return w.every((x,j)=>Math.abs(x-j)<=d)?w:null}
function rounded(a,w,p,q){let b=Array(a.length),x=0;for(let i of w){b[i]=Math.floor(p*(x+a[i])/q)-Math.floor(p*x/q);x+=a[i]}assert(b.reduce((s,x)=>s+x,0)*q===p*x,'closed');return b}
function sum(a,s){let u=0;for(let i=0;i<a.length;i++)if(s>>i&1)u+=a[i];return u}
function cover(a,b,s,t,p,q){let x=sum(a,t^s),y=sum(b,t^s),e=p*x-q*y;return Math.abs(e)<q&&(e!==0||mod(y,p)!==0)}
function solve(a,p,q,d){let n=a.length,L=8*d,st=Array.from({length:n},(_,k)=>states(n,k,d)),dem=[],shifts=[],models=[],rounds=0;for(let z=0;z<L;z++){let bounds=[0];for(let j=1;j<n;j++)if(mod(j-z,L)===0)bounds.push(j);bounds.push(n);shifts.push({bounds,dem:[],alph:bounds.slice(1).map((v,b)=>[Array.from({length:v-bounds[b]},(_,i)=>bounds[b]+i)])})}
for(let k=0;k<n;k++)for(let l=k+1;l<n;l++)for(let s of st[k])for(let t of st[l]){let w=completion(n,s,t,d);if(!w)continue;let win=[k,l].filter(x=>x>0).map(x=>[Math.max(0,x-d),Math.min(n,x+d)]),z=shifts.findIndex(({bounds})=>win.every(([u,v])=>!bounds.some(b=>u<b&&b<v)));assert(z>=0,'shift');let sh=shifts[z],blocks=[...new Set(win.map(([u,v])=>sh.bounds.findIndex((b,i)=>b<=u&&v<=sh.bounds[i+1])))],need=[];assert(blocks.every(b=>b>=0),'block');for(let b=0;b<sh.alph.length;b++){let part=w.slice(sh.bounds[b],sh.bounds[b+1]);assert(part.every(i=>i>=sh.bounds[b]&&i<sh.bounds[b+1]),'patch outside block');if(!blocks.includes(b)){assert(part.every((x,j)=>x===sh.bounds[b]+j),'unrelated block moved');continue}let i=sh.alph[b].findIndex(x=>x.join(',')===part.join(','));if(i<0){i=sh.alph[b].length;sh.alph[b].push(part)}need.push([b,i])}let o={k,l,s,t,z,need};dem.push(o);sh.dem.push(o)}
for(let sh of shifts){let rem=sh.dem.slice(),B=Math.max(...sh.alph.map(a=>a.length));while(rem.length){let active=rem.slice(),word=[],picked=[];for(let b=0;b<sh.alph.length;b++){let score=Array(sh.alph[b].length).fill(0);for(let o of active){let req=o.need.find(x=>x[0]===b);if(req)score[req[1]]+=o.need.some(x=>x[0]>b)?1:B}let v=score.indexOf(Math.max(...score));picked.push(v);word.push(...sh.alph[b][v]);active=active.filter(o=>!o.need.some(x=>x[0]===b&&x[1]!==v))}
assert(active.length>0&&active.length*B*B>=rem.length,'CE bound');rounds++;let b=rounded(a,word,p,q);models.push(b);let done=new Set(active);rem=rem.filter(x=>!done.has(x))}}
let pairs=0,raw=models.length;models=[...new Map(models.map(b=>[b.join(','),b])).values()];let unique=models.length;let left=dem.filter(o=>mod(sum(a,o.t^o.s),q)!==0),verified=[];
while(left.length){let best=-1,score=0;for(let i=0;i<models.length;i++){let s=left.reduce((v,o)=>v+Number(cover(a,models[i],o.s,o.t,p,q)),0);if(s>score){best=i;score=s}}assert(best>=0,'cover empty');let b=models.splice(best,1)[0];verified.push(b);left=left.filter(o=>!cover(a,b,o.s,o.t,p,q))}
models=verified;
for(let o of dem){let x=mod(sum(a,o.t^o.s),q)!==0;assert(models.some(b=>cover(a,b,o.s,o.t,p,q))===x,'model pair');pairs++}
return {st,dem,models,pairs,rounds,raw,unique}}
function audit(a,p,q,d,out){let n=a.length,all=new Set(),words=0,goods=0,checks=0,w=[],mask=0;function df(){let j=w.length;if(j===n){words++;let cuts=[0],x=[0],m=0;for(let i of w.slice(0,-1)){m|=1<<i;cuts.push(m);x.push(mod(x.at(-1)+a[i],q))}let okay=true;for(let k=0;k<n;k++)for(let l=k+1;l<n;l++){all.add([k,l,cuts[k],cuts[l]].join(','));let literal=x[k]!==x[l],seen=false;for(let b of out.models){let y=0,e=0;for(let j=k;j<l;j++){let i=w[j];y+=b[i];e+=p*a[i]-q*b[i]}if(Math.abs(e)<q&&(e!==0||mod(y,p)!==0)){seen=true;break}}assert(literal===seen,'literal model');okay&&=literal;checks++}goods+=+okay;return}for(let i=0;i<n;i++)if(!(mask>>i&1)&&Math.abs(i-j)<=d){w.push(i);mask|=1<<i;df();mask^=1<<i;w.pop()}}df();let expected=new Set(out.dem.map(o=>[o.k,o.l,o.s,o.t].join(',')));assert(expected.size===all.size&&[...expected].every(k=>all.has(k)),'exact feasibility');return {words,goods,checks}}
let tests=0,models=0,raw=0,unique=0,pairs=0,words=0,goods=0,checks=0,maxModels=0,sizes={};
for(let q of [7,11,13,17,19])for(let r=0;r<70;r++){let n=4+R(Math.min(9,q-1)-3),a=Array.from({length:q-1},(_,i)=>i+1);for(let i=a.length-1;i;i--){let j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}a=a.slice(0,n);if(a.reduce((s,x)=>s+x,0)%q)continue;let d=1+R(3),p=2+R(q-2),out=solve(a,p,q,d),au=audit(a,p,q,d,out);tests++;models+=out.models.length;raw+=out.raw;unique+=out.unique;maxModels=Math.max(maxModels,out.models.length);pairs+=out.pairs;words+=au.words;goods+=au.goods;checks+=au.checks;sizes[d]=(sizes[d]||0)+1}
const fixture={q:11,a:[1,8,3,7,9,4,10,6,5,2],w:[1,8,9,3,4,5,7,2,10,6]};
let o=solve(fixture.a,3,fixture.q,3),v=audit(fixture.a,3,fixture.q,3,o);return {tests,sizes,models,raw,unique,maxModels,pairs,words,goods,checks,fixture:{...fixture,models:o.models.length,raw:o.raw,unique:o.unique,pairs:o.pairs,...v}};
})(),null,2));
