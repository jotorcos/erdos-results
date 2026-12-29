const w={"n":23,"k":12,"d":"247185948","p":"20598829","g":["6783447","15527977","9074964","7892910","10179234","854136","14312163","11846844","8225087","376798","19201330","1204870","19644363","18778122","13830726","9223383","9617359","14945648","12623555","5828026","18628648","12014059","1"],"M":[[1,1,1,1,1,0,0,0,1,0,0,0,1,1,1,0,1,0,1,0,0,1,0],[0,1,1,1,1,0,1,1,1,1,1,0,0,1,1,0,0,1,0,0,0,0,0],[1,0,0,1,1,1,0,0,1,0,1,1,0,0,1,1,0,1,1,0,1,0,0],[0,0,0,1,1,1,1,1,0,1,0,1,1,0,0,1,1,0,0,1,0,1,0],[0,1,0,0,1,1,1,0,1,0,1,0,1,1,0,1,1,0,0,0,1,0,1],[1,0,0,0,0,1,1,0,1,1,0,1,1,1,1,0,0,1,1,0,0,1,0],[1,1,0,0,0,0,1,1,1,1,1,0,1,0,0,1,0,0,1,1,0,0,1],[1,0,1,0,0,0,0,1,1,1,1,0,0,1,0,1,1,0,1,1,0,1,0],[0,1,1,0,0,1,0,0,1,1,1,1,1,0,0,1,1,0,0,0,1,1,0],[0,1,1,0,1,0,0,0,0,1,0,1,1,1,0,1,0,1,1,0,0,1,1],[0,0,0,1,0,1,0,0,0,1,1,0,1,1,1,0,1,1,1,1,0,0,1],[1,1,0,0,1,0,0,0,0,0,0,1,1,1,1,1,1,1,0,1,1,0,0],[0,1,1,0,0,1,0,1,0,0,0,0,1,1,1,1,0,1,1,1,0,1,0],[0,0,1,1,0,0,1,0,1,0,0,0,0,0,1,1,1,1,0,1,1,1,1],[1,0,0,1,0,0,0,1,0,1,0,0,1,1,1,1,1,1,1,0,1,0,0],[1,1,0,0,1,1,0,1,1,1,0,0,0,0,0,0,1,1,1,0,0,1,1],[0,1,1,0,0,1,1,0,0,1,0,1,0,0,0,0,1,1,1,1,1,0,1],[0,0,1,1,0,0,1,1,0,0,1,0,1,1,0,0,0,1,1,1,1,1,0],[0,1,0,1,0,1,0,1,1,1,0,1,0,1,1,0,0,0,0,1,1,0,1],[1,0,1,0,1,1,0,1,1,1,1,0,1,1,0,0,0,0,0,0,1,0,1],[1,1,0,1,0,1,1,0,0,1,1,0,0,1,0,1,0,0,0,0,1,1,1],[1,1,1,0,1,0,1,1,0,0,1,1,0,0,1,0,1,0,0,0,0,1,1],[1,1,1,1,0,1,0,0,1,0,0,1,1,0,0,1,1,1,0,0,0,0,1]]};
const {n,k,M}=w,p=+w.p,g=w.g.map(Number),assert=(b,m)=>{if(!b)throw Error(m)};
for(let j=2;j*j<=p;j++)assert(p%j!==0,'prime');
let forbidden=new Uint8Array(p),sum=new Int32Array(2**n),card=new Uint8Array(2**n);
function egcd(a,b){if(!b)return[a,1,0];let [d,x,y]=egcd(b,a%b);return[d,y,x-Math.floor(a/b)*y]}
function inv(a){return (egcd((a%p+p)%p,p)[1]%p+p)%p}
const inverses={};for(let j=-k;j<=n;j++)if(j)inverses[j]=inv(j);
function avoid(s,j){if(j)forbidden[(p-(s*inverses[j])%p)%p]=1}
for(let m=1;m<sum.length;m++){let b=m&-m,r=m^b,i=31-Math.clz32(b);sum[m]=(sum[r]+g[i])%p;card[m]=card[r]+1;avoid(sum[m],card[m]);avoid(sum[m],card[m]-k)}
avoid(0,-k);for(let x of g)avoid(x,k+1);
let b=forbidden.indexOf(0),N=forbidden.reduce((a,x)=>a+x,0);assert(b>=0,"shift");
let A=g.map(x=>(x+b)%p).concat((p-(k*b)%p)%p);assert(new Set(A).size===A.length&&A.every(x=>x),"distinct");
for(let r of M){assert(r.reduce((a,x)=>a+x,0)===k,"row weight");assert(r.reduce((a,x,i)=>(a+x*g[i])%p,0)===0,"row relation");}
let zeros=0,bad=0,atoms=[];function dfs(i,s,t,mask){if(i===A.length){if(s===0&&mask){zeros++;if(t!==0)bad++;atoms.push(mask)}return}dfs(i+1,s,t,mask);dfs(i+1,(s+A[i])%p,t+(i<n?1:-k),mask+2**i)}dfs(0,0,0,0);assert(!bad,"zero subset lift");
for(let r of M){let mask=r.reduce((a,x,i)=>a+x*2**i,2**n);assert(atoms.includes(mask),"actual atom")}
let pos=[],unused=Array.from({length:n},(_,i)=>i),s=0,target=(p-A[n])%p;for(let j=1;j<=n;j++){let i=unused.findIndex(i=>j!==k||(s+A[i])%p!==target);assert(i>=0,"greedy");let [a]=unused.splice(i,1);pos.push(a);s=(s+A[a])%p}let order=pos.reverse().concat(n);
for(let i=0;i<order.length;i++){let s=0;for(let j=i;j<order.length;j++){s=(s+A[order[j]])%p;assert(s!==0||i===0&&j===order.length-1,"zero interval")}}
console.log(JSON.stringify({p,b,forbidden:N,A,atoms:atoms.length,bad,order,actualOrder:order.map(i=>A[i]),total:A.reduce((a,x)=>(a+x)%p,0),allMasks:2**A.length,atomMasks:atoms}))