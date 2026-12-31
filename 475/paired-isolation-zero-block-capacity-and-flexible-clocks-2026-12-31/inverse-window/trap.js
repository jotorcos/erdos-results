const mod=(a,p)=>(a%p+p)%p;
function cycle(R,p){let s=0,V=[0];for(let i=0;i<R.length-1;i++){s=mod(s+R[i],p);V.push(s)}return mod(R.reduce((a,b)=>a+b,0),p)==0&&new Set(V).size===R.length?V:null}
function windows(R,a,p){let n=R.length;let v=cycle(R,p);if(!v)return [];let S=new Map(v.map((x,i)=>[x,i])),res=[];
for(let sign of [a,p-a])for(let i=0;i<n;i++){let j=1;for(let k=0;k<=j;k++){let t=S.get(mod(v[(i+k)%n]+sign,p));if(t!==undefined){let u=mod(t-i,n);if(u===0||u===n-1){j=n;break}j=Math.max(j,u+1)}if(j>=n)break;}if(j<n){let w=Array.from({length:n},(_,k)=>R[(i+k)%n]);res.push({i,j,sign,order:[sign,...w.slice(0,j),mod(-sign,p),...w.slice(j)]})}}
return res}
function literal(R,a,p){let n=R.length,res=[];for(let sign of [a,p-a])for(let i=0;i<n;i++){let w=Array.from({length:n},(_,k)=>R[(i+k)%n]);for(let j=1;j<n;j++){let o=[sign,...w.slice(0,j),mod(-sign,p),...w.slice(j)];if(cycle(o,p))res.push({i,j,sign,order:o})}}return res}
function swap(R,i){let w=R.slice();let j=(i+1)%w.length;[w[i],w[j]]=[w[j],w[i]];return w}
let seed=12345678;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
let counts={draws:0,valid:0,trap:0,windows:0,noOne:0,noEither:0,swapWindow:0,strict:0};let examples={};
for(let p of [13,17,19,23,29,31,37,43,59,101])for(let n=6;n<=Math.min(16,p-3);n++)for(let z=0;z<300;z++){
counts.draws++;let v=shuffle([...Array(p).keys()]).slice(0,n),V=new Set(v);let ty=x=>(V.has(mod(x+1,p))?1:0)|(V.has(mod(x-1,p))?2:0);let path=[v[0]],occupied=new Set(path),labels=new Set;let nodes=0;
function dfs(){if(++nodes>2500)return false;let u=path.at(-1),s=path[0];if(path.length===n){let d=mod(s-u,p);return (ty(u)|ty(s))===3&&d!==1&&d!==p-1&&!labels.has(d)}for(let w of v){if(occupied.has(w)||(ty(u)|ty(w))!==3)continue;let d=mod(w-u,p);if(d===1||d===p-1||labels.has(d))continue;path.push(w);labels.add(d);occupied.add(w);if(dfs())return true;path.pop();labels.delete(d);occupied.delete(w)}return false}
if(!dfs())continue;counts.valid++;let R=path.map((x,i)=>mod(path[(i+1)%n]-x,p));let win=windows(R,1,p),lit=literal(R,1,p);if(!!win.length!==!!lit.length||lit.some(e=>e.j===1))throw Error('mismatch');counts.trap++;if(win.length){counts.windows++;examples.window??={p,R,V:path.slice(),win:win[0]}}let one=false,sw=false;for(let i=0;i<n;i++){let w=swap(R,i);let l=literal(w,1,p);if(l.some(e=>e.j===1))one=true;if(l.length)sw=true}if(!one){counts.noOne++;if(win.length){counts.strict++;examples.strict??={p,R,V:path.slice(),win:win[0]}}if(sw){counts.swapWindow++;examples.swapWindow??={p,R,V:path.slice()}}if(!win.length&&!sw){counts.noEither++;examples.noEither??={p,R,V:path.slice()}}}
}
console.log(JSON.stringify({counts,examples},null,2));