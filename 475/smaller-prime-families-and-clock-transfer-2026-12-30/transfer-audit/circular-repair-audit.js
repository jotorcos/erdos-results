// Independent 2SAT vs literal disjoint-adjacent-flip enumeration.
function direct(A,p){const n=A.length;for(let m=0;m<1<<n;m++){if((m&(m<<1))||((m&1)&&(m>>(n-1)&1)))continue;let B=A.slice();for(let i=0;i<n;i++)if(m>>i&1){let j=(i+1)%n;[B[i],B[j]]=[B[j],B[i]]};let x=0,V=new Set();for(let a of B){x=(x+a)%p;V.add(x)}if(x===0&&V.size===n)return true}return false}
function sat(A,p){let n=A.length,P=[[0,0]],s=0;for(let i=0;i<n-1;i++){P.push([(s+A[i])%p,(s+A[i+1])%p]);s=P.at(-1)[0]}
P[0][1]=(A[0]-A.at(-1)+p)%p;let M=2*n,adj=Array.from({length:M},()=>Array(M).fill(false));function ban(i,x,j,y){adj[2*i+x][2*j+1-y]=true;adj[2*j+y][2*i+1-x]=true}ban(0,1,n-1,1);
for(let i=0;i<n-1;i++)ban(i,1,i+1,1);
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let x=0;x<2;x++)for(let y=0;y<2;y++)if(P[i][x]===P[j][y])ban(i,x,j,y);
for(let k=0;k<M;k++)for(let i=0;i<M;i++)if(adj[i][k])for(let j=0;j<M;j++)if(adj[k][j])adj[i][j]=true;
for(let i=0;i<n;i++)if(adj[2*i][2*i+1]&&adj[2*i+1][2*i])return false;return true}
let count=0,passed=0,fail=0,fixtureFail=0,fixturePass=0,first=null;
function check(A,p){let a=direct(A,p),b=sat(A,p);if(a!==b)throw Error('mismatch');count++;if(a)passed++;else{fail++;if(first===null)first={p,A:[...A]}}if(p===11&&A.length===5&&A.slice().sort((a,b)=>a-b).join()==='2,3,4,6,7'){if(a)fixturePass++;else fixtureFail++}}
for(let p of [5,7,11]){let max=p===11?6:p-1;function go(A,used,s){if(A.length>=2&&s===0)check(A,p);if(A.length===max)return;for(let a=1;a<p;a++)if(!(used>>a&1))go([...A,a],used|1<<a,(s+a)%p)}go([],0,0)}
let seed=1987262;const rand=()=>{seed=(1664525*seed+1013904223)>>>0;return seed};for(let p of [13,17,19,23,31])for(let z=0;z<500;z++){let n=6+rand()%Math.min(7,p-6),A=[],s=0;while(A.length<n-1){let a=1+rand()%(p-1);if(!A.includes(a)){A.push(a);s+=a}}let a=(p-s%p)%p;if(a&& !A.includes(a)){A.push(a);check(A,p)}}
console.log({count,passed,fail,first,fixturePass,fixtureFail})