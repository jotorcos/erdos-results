
let stats={sets:0,cycles:0,smallR:0,hitting:0,good:0,doubleFlank:0,many:0,smallRgood:0,fail:0,mutation:0,nonadjacent:0,byq:{},alternation:0,altgood:0,altbad:0,altsmallR:0};
let rng=0x13af98;function rnd(n){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng%n}
function atoms(a,p){let N=1<<a.length,s=new Int32Array(N),Z=[];for(let i=1;i<N;i++){let b=i&-i;s[i]=(s[i^b]+a[31-Math.clz32(b)])%p;if(s[i]==0&&!Z.some(x=>(x&i)==x))Z.push(i)}return Z}
function strong(a,p){let v=0,vis=new Set([0]);for(let x of a){v=(v+x)%p;if(vis.has(v))return false;vis.add(v)}return true}
function cyc(a,p){let v=0,vis=new Set([0]);for(let i=0;i<a.length-1;i++){v=(v+a[i])%p;if(vis.has(v))return false;vis.add(v)}return true}
for(let p of [7,11,13,17,19,23,29,31,37,43]) for(let z=0;z<2500;z++){
let n=3+rnd(Math.min(11,p-2)-2), B=[];while(B.length<n-1){let x=1+rnd(p-1);if(!B.includes(x))B.push(x)}let last=(p-B.reduce((s,x)=>s+x,0)%p)%p;if(!last||B.includes(last))continue;B.push(last);let t=1+rnd(p-1);if(B.includes(t))continue;
let A=[...B,t], Z=atoms(A,p), mask=1<<n, U=Z.filter(x=>x&mask).map(x=>x^mask),q=U.length,deg=A.map((x,i)=>Z.filter(y=>y&(1<<i)).length);if(q<2||Math.max(...deg)>3)continue;
let common=U.reduce((x,y)=>x&y);if(common)continue;
let D=Z.filter(x=>!(x&mask)&&U.some(u=>!(x&u))).reduce((x,y)=>x|y,0),R=n-Array.from({length:n},(_,i)=>!!(D&(1<<i))).filter(Boolean).length;
let Ts=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if((B[i]+B[j])%p==t)Ts.push((1<<i)|(1<<j));
let up=U.reduce((s,u)=>s+Math.min(...Array.from({length:n},(_,i)=>u&(1<<i)?3-U.filter(v=>v&(1<<i)).length:99)),0);
if(Ts.length>up)throw 'pairbound';
stats.sets++;stats.byq[q]=(stats.byq[q]||0)+1;
for(let k=0;k<120;k++){let I=Array.from({length:n},(_,i)=>i);for(let i=n-1;i;i--){let j=rnd(i+1);[I[i],I[j]]=[I[j],I[i]]}let C=I.map(i=>B[i]);if(!cyc(C,p))continue;stats.cycles++;if(R<=8)stats.smallR++;
if(q==2){let c=I.filter(i=>((U[0]|U[1])>>i)&1), trans=0, failed=0; for(let j=0;j<c.length;j++){let a=c[j],b=c[(j+1)%c.length];if(!(U[0]&(1<<a))||!(U[1]&(1<<b)))continue;trans++;let xi=I.indexOf(a),yi=I.indexOf(b),len=(yi-xi+n)%n+1;if(len>=n)continue;let f=C[(yi+1)%n],s=0,ok=true;for(let d=0;d<len-1;d++){s=(s+C[(yi-d+n)%n])%p;if(s==t||(s+f)%p==t)ok=false}if(!ok){failed++;stats.altbad++;continue;}let start=(yi+1)%n,O=Array.from({length:n},(_,j)=>C[(start+j)%n]);O.splice(1,0,t);if(!strong(O,p))throw ['alt false',C,t,O];stats.altgood++;if(R<=8)stats.altsmallR++} if(trans>=3){stats.alternation++;if(failed>=trans)throw 'alt all fail'} if(failed>2)throw 'alt fail bound';}
let hit=[],bad=0;for(let i=0;i<n;i++){let ii=(i+1)%n,mi=(i+n-1)%n,jj=(i+2)%n,e=(1<<I[i])|(1<<I[ii]);if(!U.every(u=>u&e))continue;hit.push(i);stats.hitting++;
let a=(C[ii]+C[jj])%p==t,b=(C[mi]+C[i])%p==t;if(a&&b){bad++;stats.doubleFlank++;continue}
let Q=C,F=i;if(a){Q=C.slice().reverse();F=(n-2-i+n)%n}let start=(F+2)%n, O=Array.from({length:n},(_,j)=>Q[(start+j)%n]);O.splice(1,0,t);
if(!strong(O,p))throw ['false',p,C,t,hit,F,O];stats.good++;if(R<=8)stats.smallRgood++;if(strong([...O.slice(0,1),...O.slice(2),t],p))throw 'mutation';stats.mutation++;
}
if(n%2&&bad>Math.max(0,Ts.length-1))throw ['bad count',n,bad,Ts.length];if(n%2&&hit.length>Math.max(0,Ts.length-1)){stats.many++;if(hit.length==bad)throw 'many'}
}}
console.log(JSON.stringify(stats));
