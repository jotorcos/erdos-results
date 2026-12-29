// Dense exact target-cut enumeration for one fixed R at each n, no general coverage.
function run(n,p,cap){let N=1<<n,F=N-1,S=n*(n+1)/2,ss=new Uint8Array(N);
 for(let m=1;m<N;m++){let b=m&-m;ss[m]=ss[m^b]+(32-Math.clz32(b))}
 let seen=Array.from({length:7},()=>new Set()),K=new Uint8Array(S+1),fail=new Uint32Array(N),stamp=0,nodes=0,steps=0,found=null,limited=false;
 function route(m,a){steps++;if(m===F)return true;if(fail[m]===stamp)return false;
  for(let b=F^m;b;b&=b-1){let bit=b&-b,w=m|bit;if(w!==F&&K[ss[w]])continue;a.push(w);if(route(w,a))return true;a.pop()}
  fail[m]=stamp;return false}
 function dfs(colors){let key=colors.slice().sort((a,b)=>a-b).join(',');if(seen[colors.length].has(key))return;seen[colors.length].add(key);if(++nodes>cap){limited=true;return}
  stamp++;let a=[];if(!route(0,a)){found=colors.slice();return}if(colors.length===6)return;
  for(let m of a.slice(0,-1)){let t=ss[m];if(K[t])throw Error("bad path");K[t]=1;dfs(colors.concat(t));K[t]=0;if(found||limited)return}
 }
 dfs([]);return {n,p,S,nodes,steps,byDepth:seen.map(x=>x.size),found,limited}}
const out=[run(11,67,1800000),run(12,79,1800000)];text(JSON.stringify(out));