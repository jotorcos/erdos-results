// Independent exact residual count (not a proof of all mathematical hypotheses).
function C(n,k){if(k<0||k>n)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n+1-i)/BigInt(i);return v}
const G=(a,b)=>{while(b){let c=a%b;a=b;b=c}return a};
const F=(a,b)=>{a=BigInt(a);b=BigInt(b);let g=G(a,b);return[a/g,b/g]}, add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const grid=Array.from({length:9},(_,i)=>[Math.floor(i/3),i%3]), disjoint=(i,j)=>grid[i][0]!==grid[j][0]&&grid[i][1]!==grid[j][1];let edges=[];for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)if(disjoint(i,j))edges.push([i,j]);if(edges.length!==18)throw Error('regular pairs');
let table=Array.from({length:4},()=>({matchings:0,max2:0,min2:Infinity}));for(let mask=0;mask<512;mask++){let M=grid.map((_,i)=>i).filter(i=>mask>>i&1);if(M.some((i,a)=>M.slice(a+1).some(j=>!disjoint(i,j))))continue;let q=M.length,weighted2=0;for(let [i,j] of edges){let s=Number(M.includes(i))+Number(M.includes(j));weighted2+=s===2?0:s===1?3:2;}let t=table[q];t.matchings++;t.max2=Math.max(t.max2,weighted2);t.min2=Math.min(t.min2,weighted2);if(weighted2>36-q*(q-1)+q*(5-q))throw Error('weighted bound')}
if(Math.max(...table.map(x=>x.max2))!==40)throw Error('max');console.log(JSON.stringify({edges:edges.length,byQ:table}));
const adj=F(1,3),finalAdj=F(1,6),disj=F(40,81),total=add(add(adj,finalAdj),disj);if(total[0]!==161n||total[1]!==162n)throw Error('sum');console.log('d1 bound '+total.join('/'));
// Check block permutation configuration counts. X,Y,Z,W are four distinct ordinary blocks.
function perm(ar,fn,p=[]){if(!ar.length){fn(p);return}for(let i=0;i<ar.length;i++)perm(ar.slice(0,i).concat(ar.slice(i+1)),fn,p.concat(ar[i]))}
for(let k=2;k<=8;k++){let n=0,adjN=0,regN=0,resN=0;perm(Array.from({length:k},(_,i)=>i),o=>{n++;const pos=o.reduce((z,x,i)=>(z[x]=i,z),[]);if(o[k-2]===0&&o[k-1]===1)adjN++;if(k>=4&&pos[1]===pos[0]+1&&pos[3]===pos[2]+1)regN++;if(k>=3&&o[k-1]===2&&pos[1]===pos[0]+1)resN++});if(adjN*k*(k-1)!==n||k>=4&&regN*k*(k-1)!==n||k>=3&&resN*k*(k-1)!==n)throw Error('order probability');console.log(JSON.stringify({k,permutations:n,last_two:adjN,regular_two_directed_edges:regN,residual_last_and_edge:resN}))}
for(let d=2;d<=1000;d++){const m=2*d+1;if(8*d-4>=m*m||10*d-5>=m*m)throw Error('d bound');}console.log('d>=2 bounds equivalent to positive 4d^2-4d+5 and 4d^2-6d+6; numeric controls 2..1000 pass');
