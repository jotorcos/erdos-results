
let seed=149315;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n} 
function match(D,W){let b=new Map;function aug(i,seen){for(const x of D[i])if(W.has(x)&&!seen.has(x)){seen.add(x);if(!b.has(x)||aug(b.get(x),seen)){b.set(x,i);return true}}return false}for(let i=0;i<D.length;i++)if(!aug(i,new Set))return null;let p=[];for(const [x,i]of b)p[i]=x;return p;}
function brute(D,W,i=0){if(i===D.length)return [];for(const x of D[i])if(W.has(x)){let V=new Set(W);V.delete(x);let m=brute(D,V,i+1);if(m)return [x,...m]}return null}
function robust(F,N,a){for(let i=0;i<F.length;i++)if(!match([...F,...Array(a).fill(F[i])],new Set(Array.from({length:N},(_,x)=>x))))return false;return true}
let robustN=0,eligible=0,checks=0,strict=0;
for(let N=1;N<=4;N++)for(let a=0;a<N;a++){let k=N-a;for(let v=0;v<(1<<(N*k));v++){let D=Array.from({length:k},(_,i)=>Array.from({length:N},(_,x)=>x).filter(x=>v&(1<<(N*i+x))));let yes=robust(D,N,a),literal=true;
for(let z=0;z<(1<<N);z++)if(z.toString(2).replace(/0/g,'').length===a){checks++;let W=new Set(Array.from({length:N},(_,x)=>x).filter(x=>!(z&(1<<x))));if(!brute(D,W))literal=false}
if(yes!==literal)throw Error('robust mismatch');robustN++;if(yes){eligible++;let d=D.map(x=>N-x.length).sort((a,b)=>a-b);if(d.some((x,i)=>x>i))strict++}}}
function bound(D,R,i,J){let copy=[],E=[];for(const j of J){let max=0,U=new Set;for(const y of D[j]){let row=D[i].filter(x=>x!==y&&R[i][j][x][y]);max=Math.max(max,row.length);for(const x of row)U.add(x)}for(let c=0;c<max;c++)E.push([...U]);}
let owner=new Map;function aug(k,seen){for(const x of E[k])if(!seen.has(x)){seen.add(x);if(!owner.has(x)||aug(owner.get(x),seen)){owner.set(x,k);return true}}return false}for(let k=0;k<E.length;k++)aug(k,new Set);return owner.size}
let runs=0,accept=0,oldReject=0,moves=0,unionCases=0, unionStrict=0,assigns=0;
for(let z=0;z<35000;z++){
let N=3+rnd(5),L=1+rnd(N-1),k=N-L,U=new Set(Array.from({length:N},(_,x)=>x)),D=Array.from({length:k},()=>[...U].filter(x=>rnd(100)<76));
let R=Array.from({length:k},()=>Array.from({length:k},()=>Array.from({length:N},()=>Array(N).fill(false))));
for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)for(let x=0;x<N;x++)for(let y=0;y<N;y++)if(x!==y&&rnd(100)<18)R[i][j][x][y]=R[j][i][y][x]=true;
let J=i=>Array.from({length:k},(_,j)=>j).filter(j=>j!==i);
let B=D.map((_,i)=>bound(D,R,i,J(i))), old=D.map((_,i)=>J(i).reduce((sum,j)=>sum+Math.max(0,...D[j].map(y=>D[i].filter(x=>x!==y&&R[i][j][x][y]).length)),0));
for(let i=0;i<k;i++){let M=0;function recurse(j,used,blocked){if(j===k){assigns++;M=Math.max(M,blocked.size);return}if(j===i){recurse(j+1,used,blocked);return}for(let y of D[j])if(!used.has(y)){let V=new Set(used);V.add(y);let Q=new Set(blocked);for(let x of D[i])if(x!==y&&R[i][j][x][y])Q.add(x);recurse(j+1,V,Q)}}recurse(0,new Set,new Set);if(M>B[i]||B[i]>old[i])throw Error('bound');unionCases++;if(B[i]<old[i])unionStrict++}
let edges=[];for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)if(D[i].some(x=>D[j].some(y=>x!==y&&R[i][j][x][y])))edges.push([i,j]);let p=match(D,U);if(!p)continue;runs++;let good=i=>N-D[i].length+B[i]<=L,prior=i=>N-D[i].length+old[i]<=L;if(edges.some(([i,j])=>!good(i)&&!good(j)))continue;accept++;if(edges.some(([i,j])=>!prior(i)&&!prior(j)))oldReject++;
for(let n=0;;n++){let e=edges.find(([i,j])=>R[i][j][p[i]][p[j]]);if(!e)break;if(n>=edges.length)throw Error('nonmonotone');let i=good(e[0])?e[0]:e[1];let x=D[i].find(x=>!p.includes(x)&&J(i).every(j=>!R[i][j][x][p[j]]));if(x===undefined)throw Error('repair');p[i]=x;moves++}
if(new Set(p).size!==k||p.some((x,i)=>!D[i].includes(x))||edges.some(([i,j])=>R[i][j][p[i]][p[j]]))throw Error('verify');}
console.log(JSON.stringify({robustN,eligible,checks,strict,runs,accept,oldReject,moves,unionCases,unionStrict,assigns}))
