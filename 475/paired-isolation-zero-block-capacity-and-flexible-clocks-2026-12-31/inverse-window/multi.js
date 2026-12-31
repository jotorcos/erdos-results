const mod=(a,p)=>(a%p+p)%p;
function cycle(R,p){let s=0,V=[0];for(let i=0;i<R.length-1;i++){s=mod(s+R[i],p);V.push(s)}return mod(R.reduce((a,b)=>a+b,0),p)==0&&new Set(V).size===R.length?V:null}
function windows(R,a,p){let n=R.length;let v=cycle(R,p);if(!v)return [];let S=new Map(v.map((x,i)=>[x,i])),res=[];
for(let sign of [a,p-a])for(let i=0;i<n;i++){let j=1;for(let k=0;k<=j;k++){let t=S.get(mod(v[(i+k)%n]+sign,p));if(t!==undefined){let u=mod(t-i,n);if(u===0||u===n-1){j=n;break}j=Math.max(j,u+1)}if(j>=n)break;}if(j<n){let w=Array.from({length:n},(_,k)=>R[(i+k)%n]);res.push({i,j,sign,order:[sign,...w.slice(0,j),mod(-sign,p),...w.slice(j)]})}}
return res}
function literal(R,a,p){let n=R.length,res=[];for(let sign of [a,p-a])for(let i=0;i<n;i++){let w=Array.from({length:n},(_,k)=>R[(i+k)%n]);for(let j=1;j<n;j++){let o=[sign,...w.slice(0,j),mod(-sign,p),...w.slice(j)];if(cycle(o,p))res.push({i,j,sign,order:o})}}return res}
function swap(R,i){let w=R.slice();let j=(i+1)%w.length;[w[i],w[j]]=[w[j],w[i]];return w}
let seed=12345678;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function generalized(R,a,p){let n=R.length,s=0,V=[0];for(let i=0;i<n-1;i++){s=mod(s+R[i],p);V.push(s)}let M=new Map;for(let i=0;i<n;i++){let L=M.get(V[i])??[];L.push(i);M.set(V[i],L)}let dup=[...M.values()].filter(e=>e.length>1);if(dup.some(e=>e.length>2))return [];
let out=[];for(let sign of [a,p-a])for(let i=0;i<n;i++){let j=1,U=n-1;for(let D of dup){let [x,y]=D.map(t=>mod(t-i,n)).sort((a,b)=>a-b);if(!x){U=-1;break}j=Math.max(j,x+1);U=Math.min(U,y-1)}if(j>U)continue;for(let k=0;k<=j;k++){for(let t of M.get(mod(V[(i+k)%n]+sign,p))??[]){let u=mod(t-i,n);if(!u){j=n;break}j=Math.max(j,u+1)}if(j>U)break}
if(j<=U){let w=Array.from({length:n},(_,k)=>R[(i+k)%n]);out.push({i,j,sign,order:[sign,...w.slice(0,j),mod(-sign,p),...w.slice(j)]})}}
return out}
let counts={draws:0,valid:0,proper:0,onePair:0,multiple:0,triple:0,successMultiple:0,shortest:0};let examples={};for(let p of [13,17,19,23,29,31,37,43,59,101])for(let n=6;n<=Math.min(15,p-3);n++)for(let z=0;z<160;z++){counts.draws++;let v=shuffle([...Array(p).keys()]).slice(0,n),R=v.map((x,i)=>mod(v[(i+1)%n]-x,p));if(new Set(R).size!==n||R.some(x=>x===0||x===1||x===p-1))continue;counts.valid++;let w=R.slice();for(let j=0;j<4;j++)w=swap(w,rand(n));let freq=new Map,x=0;for(let j=0;j<n;j++){freq.set(x,(freq.get(x)??0)+1);x=mod(x+w[j],p)}let M=[...freq.values()];let k=M.filter(t=>t===2).length;let big=M.some(t=>t>=3);if(big)counts.triple++;else if(k===0)counts.proper++;else if(k===1)counts.onePair++;else counts.multiple++;
let G=generalized(w,1,p),L=literal(w,1,p),dict={};for(let e of L){let key=e.i+':'+e.sign;dict[key]=Math.min(dict[key]??n,e.j)}
if(G.length!==Object.keys(dict).length)throw Error('wrong count');for(let e of G){counts.shortest++;if(!cycle(e.order,p)||e.j!==dict[e.i+':'+e.sign])throw Error('wrong minimum')}
if(!big&&k>=2&&G.length){counts.successMultiple++;examples.multiple??={p,R:w,win:G[0]}}
}console.log(JSON.stringify({counts,examples},null,2));