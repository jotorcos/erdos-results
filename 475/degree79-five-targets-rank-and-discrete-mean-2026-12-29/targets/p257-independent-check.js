function independent257(data){
const p=257,mod=x=>(x%p+p)%p;
const perms=[];function perm(a){if(a.length===6){let v=1;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(a[i]>a[j])v=-v;perms.push([a,v]);return}for(let k=0;k<6;k++)if(!a.includes(k))perm(a.concat(k))}perm([]);
const enc=(a,b,c)=>a+16*b+256*c, polys=new Map();
function group(a,b){let key=a*6+b;if(polys.has(key))return polys.get(key);let poly=new Map([[0,1]]);for(let t=0;t<a+b;t++){let next=new Map;for(let [k,v] of poly)for(let add of (t<a?[1,16]:[1,16,256]))next.set(k+add,mod((next.get(k+add)??0)+v));poly=next}polys.set(key,poly);return poly}
function c(F,D){let X=group(5-D[0],5-D[1]),Y=group(5-D[2],5-D[3]);let s=0;for(let [a,sign] of perms){let e=F.map((x,i)=>x-a[i]);if(e.some(x=>x<0))continue;s+=sign*(X.get(enc(e[0],e[1],e[2]))??0)*(Y.get(enc(e[4],e[5],e[3]))??0)}return mod(s)}
const rowE=[[4,6,6,6,5,6],[5,6,5,6,5,6],[3,6,6,6,5,6],[4,5,6,6,5,6],[2,6,6,6,5,6],[3,5,6,6,5,6],[1,6,6,6,5,6],[2,5,6,6,5,6],[0,6,6,6,5,6],[0,5,6,6,5,6]];
function comp(total,n,max){let out=[];function go(a,t){if(a.length===n-1){if(t<=max)out.push(a.concat(t));return}for(let i=0;i<=Math.min(t,max);i++)go(a.concat(i),t-i)}go([],total);return out}
const terms=rowE.map(E=>{let d=35-E.reduce((a,b)=>a+b),out=[];for(let g=0;g<=d;g++)for(let u of comp(g,6,d)){let F=E.map((x,i)=>x+u[i]);if(u.some((x,i)=>x>0&&(F[i]<7||x===1)))continue;for(let D of comp(d-g,4,5)){let w=c(F,D);if(w)out.push({F,D,w})}}return out});
function shift(K,sign,mu){let poly=[1];for(let j=1;j<=5;j++){let next=new Array(poly.length+1).fill(0);for(let i=0;i<poly.length;i++){next[i]=mod(next[i]-mu*poly[i]);next[i+1]=mod(next[i+1]+poly[i])}next[0]=mod(next[0]+(-sign)**j*K[j]);poly=next}return poly.reverse()}
function powers(R){let M=[[1,0,0,0,0,0,0]];for(let i=1;i<=13;i++){let old=M.at(-1),v=[0,...old.slice(0,6)];for(let j=1;j<=7;j++)v[7-j]=mod(v[7-j]+old[6]*(-1)**(j+1)*R[j]);M.push(v)}return M}
function eqs(K,R){let pol=[shift(K,1,3),shift(K,1,1),shift(K,-1,3),shift(K,-1,1)],M=powers(R);return terms.map((row,i)=>{let E=rowE[i],sum=0;for(let t of row){let v=t.w;for(let h=0;h<4;h++)v=mod(v*pol[h][t.D[h]]);for(let h=0;h<6;h++)v=mod(v*M[t.F[h]][E[h]]);sum=mod(sum+v)}return sum})}
let split=[],bad=0,mut=0,checks=0,seen=new Set;
for(let d of data){if(seen.has(d.z)||d.z!==d.K[1]||d.R[1]!==0)throw Error('enumeration');seen.add(d.z);let e=eqs(d.K,d.R);checks+=e.length;if(e.some(x=>x!==0))throw Error(JSON.stringify({z:d.z,e}));let R=d.R.slice();R[7]=mod(R[7]+1);if(eqs(d.K,R).some(x=>x!==0))mut++;let rr=[];for(let x=0;x<p;x++){let val=0,power=1;for(let j=7;j>=0;j--){val=mod(val+power*R[j]*(-1)**j);power=mod(power*x)}// use actual unmutated polynomial
val=mod(val-(-1)**7);if(val===0)rr.push(x)}if(rr.length===7){split.push({z:d.z,rr});if(!rr.includes(255))bad++}}
return {candidates:seen.size,checks,termCounts:terms.map(x=>x.length),mut,split,bad}}

console.log(JSON.stringify(independent257(require('./p257-candidate-polynomials.json'))));
