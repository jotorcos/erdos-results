// Phase127 q4, n5, injective doubling. Exact symbolic certificate.
const n=5,full=31,pc=x=>x.toString(2).replaceAll('0','').length,masks=Array.from({length:full-1},(_,i)=>i+1),cl=[];
function rec(i,S,c){if(i===masks.length){cl.push({S,c});return}rec(i+1,S,c);let x=masks[i];if(S.every(y=>(x&y)!==x&&(x&y)!==y&&!(pc(x)===pc(y)&&pc(x^y)===2)))rec(i+1,[...S,x],c|(1<<(x-1)))}
rec(0,[],0);
let P=[],perms=[];function perm(S,C,ord){if(S===full){P.push(C);perms.push(ord);return}for(let i=0;i<n;i++)if(!(S&(1<<i))){let s=S|(1<<i);perm(s,s===full?C:C|(1<<(s-1)),ord.concat(i))}}perm(0,0,[]);
for(let f of cl){f.cov=[0,0,0,0];for(let j=0;j<P.length;j++)if(f.c&P[j])f.cov[j>>>5]|=1<<(j%32);f.count=P.filter(p=>p&f.c).length}
let reps=[];for(let c of cl){let v=Math.min(...perms.map(P=>c.S.reduce((s,x)=>{let y=0;for(let i=0;i<n;i++)if(x&(1<<i))y|=1<<P[i];return s|(1<<(y-1))},0)));if(v===c.c)reps.push(c)}
const orbitCount=reps.length;reps=reps.filter(c=>4*c.count>=P.length);
let cuts=[],count=0;for(let I of reps){let lc=cl.filter(c=>c.count<=I.count&&!(c.c&I.c));for(let j=0;j<lc.length;j++){let J=lc[j],a=I.c|J.c,cov0=I.cov[0]|J.cov[0],cov1=I.cov[1]|J.cov[1],cov2=I.cov[2]|J.cov[2],cov3=I.cov[3]|J.cov[3];if(I.count+J.count+2*I.count<120)continue;for(let k=j;k<lc.length;k++){let K=lc[k];if(a&K.c||I.count+J.count+K.count+I.count<120)continue;let req0=~(cov0|K.cov[0]),req1=~(cov1|K.cov[1]),req2=~(cov2|K.cov[2]),req3=~(cov3|K.cov[3])&0xffffff,b=a|K.c;for(let l=k;l<lc.length;l++){let L=lc[l];if(b&L.c||I.count+J.count+K.count+L.count<120)continue;count++;if((L.cov[0]&req0)!==req0||(L.cov[1]&req1)!==req1||(L.cov[2]&req2)!==req2||(L.cov[3]&req3)!==req3)continue;
let U=b|L.c,R=[true];for(let x=1;x<=full;x++)R[x]=(x===full||!(U&(1<<(x-1))))&&Array.from({length:n},(_,i)=>1<<i).some(b=>x&b&&R[x^b]);if(R[full])throw Error('direct path control mismatch');
cuts.push([I.S,J.S,K.S,L.S]);}}}}
const targets=[];for(let s=1;s<=full;s++)targets.push(Array.from({length:n},(_,i)=>(s>>i)&1));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)targets.push(Array.from({length:n},(_,k)=>+(k===i)-+(k===j)));
function safe(x){if(!Number.isSafeInteger(x))throw Error('integer overflow');return x}
let det=A=>{if(!A.length)return 1;if(A.length===1)return A[0][0];let z=0;for(let j=0;j<A.length;j++)z=safe(z+safe((j%2?-1:1)*A[0][j]*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j)))));return z};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);let hist={},witnesses=[];
for(let cut of cuts){let rel=cut.flatMap(C=>C.slice(1).map(y=>Array.from({length:n},(_,i)=>((C[0]>>i)&1)-((y>>i)&1))));let basis=[],piv=[],independent=[];
function reduce(r){let v=r.slice();for(let j=0;j<basis.length;j++){let p=piv[j],c=v[p],b=basis[j];if(c)v=v.map((x,i)=>safe(safe(b[p]*x)-safe(c*b[i])))}return v}
for(let j=0;j<rel.length;j++){let v=reduce(rel[j]),p=v.findIndex(Boolean);if(p>=0){basis.push(v);piv.push(p);independent.push(j)}}
let B=independent.map(j=>rel[j]),w;
for(let t of targets){if(reduce(t).some(Boolean))continue;let M=piv.map(p=>B.map(r=>r[p]));let d=det(M),co=B.map((_,j)=>det(M.map((r,i)=>r.map((v,k)=>k===j?t[piv[i]]:v))));if(!d||!t.every((x,i)=>B.reduce((s,r,j)=>safe(s+safe(co[j]*r[i])),0)===safe(d*x)))throw Error('invalid Cramer witness');let g=[d,...co].reduce(gcd);d/=g;co=co.map(x=>x/g);if(!w||Math.abs(d)<Math.abs(w.d))w={d,co,independent,t};if(Math.abs(d)===1)break}
if(!w||Math.abs(w.d)>2)throw Error('unresolved relaxed cover');
if(!w.t.every((x,i)=>B.reduce((s,r,j)=>safe(s+safe(w.co[j]*r[i])),0)===safe(w.d*x)))throw Error('normalized witness');
hist[Math.abs(w.d)]=(hist[Math.abs(w.d)]||0)+1;witnesses.push(w)}
console.log(JSON.stringify({n,classes:cl.length,paths:P.length,orbitCount,eligibleReps:reps.length,count,cuts:cuts.length,hist}));
for(let i=0;i<cuts.length;i++)console.log(JSON.stringify({cut:cuts[i],witness:witnesses[i]}));
