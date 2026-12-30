
let seed=149315;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n} 
function match(D,W){let b=new Map;function aug(i,seen){for(const x of D[i])if(W.has(x)&&!seen.has(x)){seen.add(x);if(!b.has(x)||aug(b.get(x),seen)){b.set(x,i);return true}}return false}for(let i=0;i<D.length;i++)if(!aug(i,new Set))return null;let p=[];for(const [x,i]of b)p[i]=x;return p;}
function brute(D,W,i=0){if(i===D.length)return [];for(const x of D[i])if(W.has(x)){let V=new Set(W);V.delete(x);let m=brute(D,V,i+1);if(m)return [x,...m]}return null}
function robust(F,N,a){for(let i=0;i<F.length;i++)if(!match([...F,...Array(a).fill(F[i])],new Set(Array.from({length:N},(_,x)=>x))))return false;return true}
function bound(D,R,i,J){let copy=[],E=[];for(const j of J){let max=0,U=new Set;for(const y of D[j]){let row=D[i].filter(x=>x!==y&&R[i][j][x][y]);max=Math.max(max,row.length);for(const x of row)U.add(x)}for(let c=0;c<max;c++)E.push([...U]);}
let owner=new Map;function aug(k,seen){for(const x of E[k])if(!seen.has(x)){seen.add(x);if(!owner.has(x)||aug(owner.get(x),seen)){owner.set(x,k);return true}}return false}for(let k=0;k<E.length;k++)aug(k,new Set);return owner.size}

let cases=0,passed=0,strict=0,coreUsed=0,repairImproved=0,moves=0,labels=0;
for(let z=0;z<28000;z++){
let N=3+(rnd(997)%5),U=new Set(Array.from({length:N},(_,x)=>x)),D=Array.from({length:N},()=>[...U].filter(x=>rnd(100)<94));
let R=Array.from({length:N},()=>Array.from({length:N},()=>Array.from({length:N},()=>Array(N).fill(false))));
for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(rnd(100)<27)for(let x=0;x<N;x++)for(let y=0;y<N;y++)if(x!==y&&rnd(100)<13)R[i][j][x][y]=R[j][i][y][x]=true;
let P=[];for(let i=0;i<N;i++){if(!P.length||rnd(100)<43)P.push([]);P[P.length-1].push(i)}let A=[],stages=[],ok=true,oldAll=true,c=0,b=0;
const old=(i,J)=>N-D[i].length+J.reduce((sum,j)=>sum+Math.max(0,...D[j].map(y=>D[i].filter(x=>x!==y&&R[i][j][x][y]).length)),0);
for(let C of P){let a=A.length,L=N-a-C.length,F=C.map(i=>D[i].filter(x=>A.every(j=>D[j].every(y=>x===y||!R[i][j][x][y])))),d=C.map(i=>N-D[i].length+bound(D,R,i,A)).sort((a,b)=>a-b),dold=C.map(i=>old(i,A)).sort((a,b)=>a-b),sortOK=d.every((x,j)=>x<=L+j),oldSort=dold.every((x,j)=>x<=L+j),core=robust(F,N,a),J=i=>[...A,...C.filter(j=>j!==i)],good=i=>N-D[i].length+bound(D,R,i,J(i))<=L,prior=i=>old(i,J(i))<=L,E=[];
for(let i of C)for(let j of C)if(i<j&&D[i].some(x=>D[j].some(y=>x!==y&&R[i][j][x][y])))E.push([i,j]);let cover=E.every(([i,j])=>good(i)||good(j)),oldCover=E.every(([i,j])=>prior(i)||prior(j));if(!oldSort||!oldCover)oldAll=false;if(!sortOK&&!core||!cover){ok=false;break}if(core&&!sortOK)c++;if(!oldCover)b++;let safe=new Set(C.filter(good));stages.push({A:[...A],C,E,good:i=>safe.has(i)});A.push(...C)}
cases++;if(!ok)continue;passed++;if(!oldAll)strict++;coreUsed+=c;repairImproved+=b;
let p=new Map;for(let {A,C,E,good}of stages){let W=new Set([...U].filter(x=>![...p.values()].includes(x))),DD=C.map(i=>D[i].filter(x=>A.every(j=>!R[i][j][x][p.get(j)]))),m=brute(DD,W);if(!m)throw Error('stage injection');for(let z=0;z<C.length;z++)p.set(C[z],m[z]);for(let z=0;;z++){let e=E.find(([i,j])=>R[i][j][p.get(i)][p.get(j)]);if(!e)break;if(z>=E.length)throw Error('repair monotonic');let i=good(e[0])?e[0]:e[1];let x=D[i].find(x=>![...p.values()].includes(x)&&[...A,...C.filter(j=>j!==i)].every(j=>!R[i][j][x][p.get(j)]));if(x===undefined)throw Error('layer repair');p.set(i,x);moves++}}
if(new Set(p.values()).size!==N||[...p.entries()].some(([i,x])=>!D[i].includes(x)||[...p.entries()].some(([j,y])=>i!==j&&R[i][j][x][y])))throw Error('full validation');labels+=N}
console.log(JSON.stringify({cases,passed,strict,coreUsed,repairImproved,moves,labels}))
