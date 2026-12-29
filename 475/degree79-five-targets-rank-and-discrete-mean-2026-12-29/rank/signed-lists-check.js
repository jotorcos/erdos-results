// node compatible
const assert=(x,m)=>{if(!x)throw Error(m)};
let seed=105954321;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}
function add(a,b,m){return a.map((x,i)=>(x+b[i])%m[i])}
function iszero(x){return x.every(a=>a===0)}
function solve(A,v,m){let plus=[],minus=[];v.forEach((x,i)=>(x>0?plus:minus).push(i));
function go(H,L){if(!H.length||!L.length)return [H,L];let P=H.reduce((s,i)=>s+Math.abs(v[i]),0),N=L.reduce((s,i)=>s+Math.abs(v[i]),0);if(P<N){let [b,a]=go(L,H);return[a,b]}if(H.length===1)return[H,L];let a=H.find(i=>P-Math.abs(v[i])!==N);
if(a!==undefined){let [h,l]=go(H.filter(i=>i!==a),L);return[[...h,a],l]}
let targets=new Map(),k=0,t=m.map(_=>0);for(let i of L){k+=Math.abs(v[i]);t=add(t,A[i],m);targets.set(k,t)}
let h=[],unused=H.slice(),s=m.map(_=>0),x=Math.abs(v[H[0]]);
while(unused.length){let other=targets.get((h.length+1)*x);let j=unused.findIndex(i=>!other||!iszero(add(add(s,A[i],m),other,m)));assert(j>=0,"greedy");let [i]=unused.splice(j,1);s=add(s,A[i],m);h.push(i)}return[h,L]}
let [p,n]=go(plus,minus);return [...p.reverse(),...n]}
function allzero(A,m,v){let count=0;for(let mask=1;mask<(1<<A.length);mask++){let t=m.map(_=>0),s=0;for(let j=0;j<A.length;j++)if(mask>>j&1){t=add(t,A[j],m);s+=v[j]}if(iszero(t)){assert(s===0,"lift constraint");count++}}return count}
function verify(A,m,O){assert(new Set(O).size===A.length,"permutation");for(let i=0;i<A.length;i++){let t=m.map(_=>0);for(let j=i;j<A.length;j++){t=add(t,A[O[j]],m);assert(!iszero(t)||i===0&&j===A.length-1,"zero interval")}}}
let sets=0,total0=0,zeros=0,duplicates=0,oneSide=0,forcedEqual=0,mutations=0;
for(let t=0;t<4000;t++){let n=1+rnd(13),m=[257,2+rnd(9),2+rnd(13)],A=[],v=[];while(A.length<n){let k=(rnd(8)+1)*(rnd(2)?1:-1),x=[(k+257)%257,rnd(m[1]),rnd(m[2])];if(A.some(y=>String(y)===String(x)))continue;A.push(x);v.push(k)}if(new Set(v).size<n)duplicates++;if(v.every(x=>x>0)||v.every(x=>x<0))oneSide++;if(iszero(A.reduce((s,x)=>add(s,x,m),m.map(_=>0))))total0++;zeros+=allzero(A,m,v);verify(A,m,solve(A,v,m));sets++}
for(let d=3;d<=7;d++){let n=2**d-1,A=Array.from({length:n},(_,i)=>[i+1,1]),M=2**(d+1)+1;A.push([0,M-3]);let v=Array(n).fill(1).concat(-3); // binary group first component XOR, use coordinate bits
let B=A.map(([x,y])=>[...Array.from({length:d},(_,i)=>x>>i&1),y]),m=[...Array(d).fill(2),M];
let rows=[];for(let i=1;i<=n;i++)for(let j=i+1;j<=n;j++){let k=i^j;if(k>j)rows.push([i-1,j-1,k-1,n])}
let cnt=Array(n).fill(0), pair=Array.from({length:n},()=>Array(n).fill(0));for(let r of rows)for(let i of r.slice(0,3)){cnt[i]++;for(let j of r.slice(0,3))pair[i][j]++}
assert(cnt.every(k=>k===2**(d-1)-1),"Fano diag");assert(pair.every((r,i)=>r.every((k,j)=>k===(i===j?2**(d-1)-1:1))),"Fano gram");let o=solve(B,v,m);verify(B,m,o);forcedEqual+=n;
if(d===3){zeros+=allzero(B,m,v); // create bad order: first 3 old incident line then anchor
let x=[...rows[0],...Array.from({length:n},(_,i)=>i).filter(i=>!rows[0].includes(i))];try{verify(B,m,x)}catch(e){mutations++}
console.log("d3 labels/order "+JSON.stringify({B,v,o,atoms:rows}));}
console.log("d="+d+" old="+n+" atoms="+rows.length+" verified")}
console.log(JSON.stringify({sets,total0,zeros,duplicates,oneSide,forcedEqual,mutations}))
// exactly one forced zero coordinate: weak construction
function weak(A,m,o){assert(new Set(o).size===A.length,"permutation");let t=m.map(_=>0),seen=new Set();for(let i of o){t=add(t,A[i],m);let k=String(t);assert(!seen.has(k),"weak repeated prefix");seen.add(k)}}
function oriented(A,v,m){let o=solve(A,v,m);let p=v.filter(x=>x>0).reduce((a,b)=>a+b,0),n=v.filter(x=>x<0).reduce((a,b)=>a-b,0);if(p<n)o.reverse();return o}
let zsets=0,zbal=0,zstrong=0,zchecks=0;
for(let t=0;t<2000;t++){let n=1+rnd(11),m=[257,13,17],A=[],v=[];if(t%2===0){n=2;let x=1+rnd(5),a=1+rnd(12),b=rnd(17);A.push([x,a,b],[257-x,13-a,(17-b)%17]);v.push(x,-x)}else while(A.length<n){let k=(rnd(8)+1)*(rnd(2)?1:-1),x=[(k+257)%257,rnd(m[1]),rnd(m[2])];if(A.some(y=>String(y)===String(x)))continue;A.push(x);v.push(k)}let sum=A.reduce((s,x)=>add(s,x,m),m.map(_=>0)),z=[0,1+rnd(12),rnd(17)],o=oriented(A,v,m);
if(iszero(sum)){zbal++;o.reverse();o.push(n)}else{o.unshift(n);zstrong++}
A.push(z);v.push(0);zchecks+=allzero(A,m,v);weak(A,m,o);if(!iszero(sum))verify(A,m,o);zsets++}
console.log(JSON.stringify({zsets,zbal,zstrong,zchecks}))
// X multiple forced-zero labels: conditional strongly ordered / cyclic X
let mult=0,cyc=0,subsets=0;
for(let t=0;t<2000;t++){let n=1+rnd(8),m=[257,101],A=[],v=[];while(A.length<n){let k=(rnd(8)+1)*(rnd(2)?1:-1),x=[(k+257)%257,rnd(m[1])];if(A.some(y=>String(y)===String(x)))continue;A.push(x);v.push(k)}
let Rsum=A.reduce((s,x)=>add(s,x,m),m.map(_=>0)),o=oriented(A,v,m),k=2+rnd(4),X=[];
for(let j=1;j<=k;j++)X.push([0,j]);if(t%2){if(iszero(Rsum))continue;X[k-1]=[0,(101-k*(k-1)/2)%101];let found=false;for(let j=0;j<k;j++){let Y=X.slice(j).concat(X.slice(0,j));let s=m.map(_=>0),ok=true;for(let i=k-1;i>0;i--){s=add(s,Y[i],m);if(iszero(add(s,Rsum,m)))ok=false}if(ok){X=Y;found=true;break}}assert(found,"rotation");o=Array.from({length:k},(_,i)=>n+i).concat(o);cyc++}else{o.reverse();o.push(...Array.from({length:k},(_,i)=>n+i));mult++}
A.push(...X);v.push(...Array(k).fill(0));subsets+=allzero(A,m,v);weak(A,m,o)}
console.log(JSON.stringify({mult,cyc,subsets}))