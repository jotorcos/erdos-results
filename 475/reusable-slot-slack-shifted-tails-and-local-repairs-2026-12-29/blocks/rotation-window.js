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
let tested=0,rot=0,guaranteed=0,newRot=0,win=0,newWin=0,brute=0,runCases=0,labels=0,example=null;
for(let z=0;z<45000;z++){let n=3+rnd(13),a=1+rnd(100),delta=1+rnd(30),d=[];while(d.length<n){let x=a+rnd(delta+n);if(!d.includes(x))d.push(x);}d.sort((a,b)=>a-b);let D=d.reduce((s,x)=>s+x,0),f=1+rnd(Math.min(D-1,12)),T=new Set;while(T.size<f)T.add(1+rnd(D-1));
 let r=rotate(d,T);if(r.ord&&!direct(d,T,r.ord))throw Error('rotation');tested++;rot+=!!r.ord;guaranteed+=r.bound<n;newRot+=!!r.ord&&!oldSeparated(d,T);let a1=windows(d,T,5),a2=windows([...d].reverse(),T,5),o=a1??a2;win+=!!o;newWin+=!!o&&!r.ord;if(o){if(!direct(d,T,o))throw Error('window');labels+=o.length;}if(z<2500&&n<=9){let b=bruteWindow(d,T,4),v=windows(d,T,4);if(b!==!!v)throw Error('oracle');brute++;}if(!example&&r.bound<n&&!oldSeparated(d,T)){example={d,T:[...T].sort((a,b)=>a-b),ord:r.ord,bound:r.bound};}
 // All targets among sorted original proper prefixes, rotate each consecutive blocked run.
 let ps=[],s=0;for(let x of d){s+=x;ps.push(s);}let U=new Set(ps.slice(0,-1).filter(()=>rnd(2))),R=[],i=0;
 while(i<n){let j=i;while(j<n-1&&U.has(ps[j]))j++;let A=d.slice(i,j+1);if(A.length>1)A=A.slice(1).concat(A[0]);R.push(...A);i=j+1;}
 if(!direct(d,U,R))throw Error('blocked-run rotate');runCases++;
}
console.log(JSON.stringify({tested,rot,guaranteed,newRot,win,newWin,brute,runCases,labels,example}));