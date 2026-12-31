// Phase153 bounded displacement, deterministic V8/Node
function mod(x,p){return (x%p+p)%p}
function valid(a,p){let s=0,h=new Set;for(let x of a){s=mod(s+x,p);if(h.has(s))return false;h.add(s)}return true}
function solver(a,p,d,cap=1000000){
 let n=a.length,F=[0n],pref=[0],states=0,width=0,maxLive=0;
 for(let i=0;i<n;i++){F.push(F[i]|1n<<BigInt(i));pref.push(mod(pref[i]+a[i],p))}
 const pop=(x)=>{let k=0;while(x){x&=x-1n;k++}return k}
 let masks=[],vals=[],live=Array(n+1).fill(0n);
 for(let k=0;k<=n;k++){let l=Math.max(0,k-d),r=Math.min(n,k+d),v=[];for(let s=0n;s<1n<<BigInt(r-l);s++){if(pop(s)!==k-l)continue;let m=F[l]|s<<BigInt(l),t=pref[l];for(let j=l;j<r;j++)if(m&(1n<<BigInt(j)))t=mod(t+a[j],p);v.push([m,t]);if(k>0)live[k]|=1n<<BigInt(t)}masks[k]=v;vals[k]=new Map(v)}
 let future=Array(n+1).fill(0n),past=0n;for(let k=n-1;k>=0;k--)future[k]=future[k+1]|live[k+1];for(let k=0;k<=n;k++){past|=live[k];maxLive=Math.max(maxLive,pop(past&future[k]));width=Math.max(width,masks[k].length)}
 let memo=new Set,path=[];
 function rec(k,m,h){if(k===n)return true;let key=k+':'+m+':'+h;if(memo.has(key))return false;if(++states>cap)return null;
 for(let j=Math.max(0,k-d);j<Math.min(n,k+d+1);j++){
 let b=1n<<BigInt(j);if(m&b)continue;let m2=m|b;if(!vals[k+1].has(m2))continue;let t=vals[k+1].get(m2),v=1n<<BigInt(t);if(h&v)continue;path.push(a[j]);let z=rec(k+1,m2,(h|v)&future[k+1]);if(z===true)return true;path.pop();if(z===null)return null
 }memo.add(key);return false}
 let ok=rec(0,0n,0n);return {ok,w:ok?path.slice():null,states,maxLive,width}}
function brute(a,p,d){let n=a.length,w=[],seen=new Set(),used=Array(n).fill(false);function go(k,s){if(k===n)return w.slice();for(let j=0;j<n;j++){if(used[j]||Math.abs(j-k)>d)continue;let t=mod(s+a[j],p);if(seen.has(t))continue;seen.add(t);used[j]=true;w.push(a[j]);let v=go(k+1,t);if(v)return v;w.pop();used[j]=false;seen.delete(t)}return null}return go(0,0)}
function blocks(a,p,k){let n=a.length,seen=new Set,w=[];function go(i,s){if(i===n)return w.slice();for(let l=1;l<=k&&i+l<=n;l++){let b=a.slice(i,i+l);function perm(t,x){if(t===l)return go(i+l,x);for(let j=t;j<l;j++){[b[j],b[t]]=[b[t],b[j]];let y=mod(x+b[t],p);if(!seen.has(y)){seen.add(y);w.push(b[t]);let z=perm(t+1,y);if(z)return z;w.pop();seen.delete(y)}[b[j],b[t]]=[b[t],b[j]]}return null}let z=perm(0,s);if(z)return z}return null}return go(0,0)}
let seed=153,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32},shuf=a=>{for(let i=a.length-1;i>0;i--){let j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let stats={trials:0,zero:0,baseline:0,d2:0,d3:0,no:0,strict3:0,independent:0,maxLive:0,maxStates:0,negative:0},fixtures=[],hist={};
for(let p of [7,11,13,17,19,23,31,53])for(let t=0;t<4000;t++){
 let n=Math.min(p-1,4+Math.floor(rand()*10)),a=shuf(Array.from({length:p-1},(_,i)=>i+1)).slice(0,n);stats.trials++;if(mod(a.reduce((s,x)=>s+x,0),p))continue;stats.zero++;
 let r1=solver(a,p,1),r2=solver(a,p,2),r3=solver(a,p,3);for(let r of [r1,r2,r3]){stats.maxLive=Math.max(stats.maxLive,r.maxLive);stats.maxStates=Math.max(stats.maxStates,r.states);if(r.ok===null)throw Error('cap');if(r.ok&&!valid(r.w,p))throw Error('bad witness')}
 for(let d=1;d<=3;d++){let r=[r1,r2,r3][d-1],z=brute(a,p,d);stats.independent++;if(!!z!==r.ok)throw Error('mismatch')}
 if(r1.ok)stats.baseline++;else if(r2.ok)stats.d2++;else if(r3.ok)stats.d3++;else stats.no++;
 if(!r1.ok&&r2.ok&&!blocks(a,p,3)){stats.strict3++;if(fixtures.length<10)fixtures.push({p,a,w:r2.w,maxLive:r2.maxLive,states:r2.states})}
 let h=n+':'+r2.maxLive;hist[h]=(hist[h]||0)+1;
}
console.log(JSON.stringify({stats,fixtures,hist}));