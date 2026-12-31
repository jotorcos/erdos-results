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
let fixtures=[{"p":13,"a":[2,5,8,7,6,4,9,12,1,11],"w":[2,8,7,5,9,6,1,4,11,12]},{"p":13,"a":[2,7,6,12,1,3,8,10,5,11],"w":[7,2,6,12,3,1,5,11,8,10]},{"p":17,"a":[12,14,10,7,8,5,13,11,6,2,4,9,15,3],"w":[12,7,14,5,10,8,6,2,13,11,4,3,15,9]},{"p":17,"a":[14,12,8,9,16,3,6,13,10,1,7,15,5],"w":[14,12,16,8,3,9,13,6,10,15,1,7,5]},{"p":17,"a":[1,10,12,11,6,9,7,16,14,13,3,4,8,5],"w":[10,1,12,9,11,7,6,14,16,3,8,13,5,4]},{"p":17,"a":[16,14,15,12,1,7,8,9,11,6,3,5,10,2],"w":[16,14,15,7,8,12,1,9,6,5,11,10,3,2]},{"p":17,"a":[9,3,8,6,4,11,1,12,16,7,13,10,14,5],"w":[9,3,4,8,6,1,11,7,13,12,16,5,10,14]},{"p":17,"a":[5,8,3,12,4,6,7,10,13,11,14,9],"w":[5,8,3,12,4,10,6,7,14,9,13,11]}],tested=0,partitions=0,orders=0;function perms(a){if(a.length===0)return [[]];return a.flatMap((x,i)=>perms(a.slice(0,i).concat(a.slice(i+1))).map(z=>[x,...z]))}
function splits(n){if(!n)return [[]];return [1,2,3].filter(k=>k<=n).flatMap(k=>splits(n-k).map(z=>[k,...z]))}
for(let {p,a,w} of fixtures){if(!valid(w,p)||w.some((x,i)=>Math.abs(a.indexOf(x)-i)>2))throw Error('witness');for(let shift=0;shift<a.length;shift++){let b=a.slice(shift).concat(a.slice(0,shift));for(let cuts of splits(a.length)){partitions++;let pref=0,domains=[];for(let l of cuts){domains.push(perms(b.slice(pref,pref+l)));pref+=l}function rec(j,word){if(j===domains.length){orders++;if(valid(word,p))throw Error('unexpected block success');return}for(let z of domains[j]){let wn=word.concat(z);if(valid(wn,p))rec(j+1,wn)}}rec(0,[]);}}tested++;}
console.log(JSON.stringify({tested,partitions,orders}));