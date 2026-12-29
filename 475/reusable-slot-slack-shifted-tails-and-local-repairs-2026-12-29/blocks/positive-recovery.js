// Phase139 exact rotation and bounded-window recovery of prescribed positive order.
function direct(d,T,ord){let s=0;let D=d.reduce((a,b)=>a+b,0);if(ord.length!==d.length||[...ord].sort((a,b)=>a-b).join()!=[...d].sort((a,b)=>a-b).join())return false;for(let x of ord){s+=x;if(s<D&&T.has(s))return false;}return s===D;}
function rotate(d,T){let a=[...d].sort((x,y)=>x-y),n=a.length,D=a.reduce((s,x)=>s+x,0),ps=[0];for(let x of [...a,...a])ps.push(ps.at(-1)+x);
 let good=[],bound=0;for(let t of T){for(let k=1;k<n;k++){let lo=ps[k],hi=ps[n]-ps[n-k];if(t>=lo&&t<=hi)bound+=t===lo||t===hi?1:2;}}
 // Direct binary search in the length-coordinate for each start.
 for(let i=n-1;i>=0;i--){let ok=true;for(let t of T){let l=i+1,r=i+n-1;while(l<=r){let m=(l+r)>>1,v=ps[m]-ps[i];if(v===t){ok=false;break;}if(v<t)l=m+1;else r=m-1;}if(!ok)break;}if(ok)good.push(a.slice(i).concat(a.slice(0,i)));}
 if(bound<n&&good.length===0)throw Error('analytic guarantee');if(good.length<n-Math.min(n,bound))throw Error('count lower bound');return {ord:good[0]??null,bound,good:good.length};}
function local(A,base,T){let n=A.length,sz=1<<n,s=new Int32Array(sz),prev=new Int32Array(sz).fill(-1);prev[0]=0;for(let m=1;m<sz;m++){let b=m&-m,i=31-Math.clz32(b);s[m]=s[m^b]+A[i];if(T.has(base+s[m]))continue;for(let j=0;j<n;j++)if((m>>j&1)&&prev[m^(1<<j)]>=0){prev[m]=j;break;}}if(prev[sz-1]<0)return null;let r=[],m=sz-1;while(m){let j=prev[m];r.push(A[j]);m^=1<<j;}return r.reverse();}
function windows(base,T,w){let n=base.length,P=[0],prev=Array(n+1).fill(null);prev[0]=[];for(let x of base)P.push(P.at(-1)+x);for(let i=0;i<n;i++)if(prev[i]!==null)for(let k=1;k<=Math.min(w,n-i);k++){if(T.has(P[i+k]))continue;let r=local(base.slice(i,i+k),P[i],T);if(r&&prev[i+k]===null)prev[i+k]=prev[i].concat(r);}return prev[n];}
function bruteWindow(base,T,w){let n=base.length;function f(i,s){if(i===n)return true;for(let k=1;k<=Math.min(w,n-i);k++){let A=base.slice(i,i+k),D=A.reduce((s,x)=>s+x,0);function perm(S,t){if(!S.length)return f(i+k,s+D);for(let j=0;j<S.length;j++)if(!T.has(t+S[j])&&perm(S.slice(0,j).concat(S.slice(j+1)),t+S[j]))return true;return false;}if(perm(A,s))return true;}return false;}return f(0,0);}
function oldSeparated(d,T){let a=[...T].sort((a,b)=>a-b),delta=Math.max(...d)-Math.min(...d);return a.every((t,i)=>!i||t-a[i-1]>delta);}
let seed=139337;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}
let tests=0,eligible=0,good=0,optimalFirst=0,firstGuaranteed=0,oldNo=0,labels=0;
for(let z=0;z<30000;z++){let n=3+rnd(16),a=2+rnd(100),d=[];while(d.length<n){let x=a+rnd(n+20);if(!d.includes(x))d.push(x);}d.sort((a,b)=>a-b);let D=d.reduce((s,x)=>s+x,0),b=[],tmp=0,m=1+rnd(8);for(let i=0;i<m;i++){let x=1+rnd(Math.min(60,D-1));if(!b.includes(x)&&tmp+x<D){b.push(x);tmp+=x;}}if(!b.length)continue;let c=D-tmp+1+rnd(30);if(b.includes(c))continue;let T=new Set,tot=0;for(let x of b){tot+=x;T.add(D-tot);}tests++;eligible++;
 let a0=[...d].reverse().find(x=>!T.has(x)),best=null,guar=false;
 for(let x of [...d].reverse()){if(T.has(x))continue;let rest=d.filter(y=>y!==x),targets=new Set([...T].map(t=>t-x).filter(t=>t>0));let r=rotate(rest,targets);if(x===a0&&r.bound<rest.length)guar=true;let w=r.ord??windows(rest,targets,4)??windows([...rest].reverse(),targets,4);
 if(w){best=[x,...w];break;}}
 if(guar&&!best)throw Error('guarantee');
 firstGuaranteed+=guar;if(best){let order=best.map(x=>-x).concat(b,c),sum=0,seen=new Set;for(let j=0;j<order.length;j++){sum+=order[j];if(j<order.length-1&&(sum>=0||seen.has(sum)))throw Error('excursion');seen.add(sum);}if(sum!==tmp+c-D)throw Error('sum');good++;optimalFirst+=best[0]===a0;oldNo+=!oldSeparated(d,T);labels+=order.length;}
}
console.log(JSON.stringify({tests,eligible,good,optimalFirst,firstGuaranteed,oldNo,labels}));