// independent finite controls for deletion-cone dual graph theorem
let seed=150187;
const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}, mod=(x,p)=>(x%p+p)%p;
function subsets(B,p){let s=Array(1<<B.length).fill(0), c=Array(s.length).fill(0);for(let m=1;m<s.length;m++){let bit=m&-m,i=31-Math.clz32(bit);s[m]=mod(s[m^bit]+B[i],p);c[m]=c[m^bit]+1}return [s,c]}
function good(A,p,cycle){let t=0,S=new Set(cycle?[]:[0]);for(let a of A){t=mod(t+a,p);if(S.has(t))return false;S.add(t)}return !cycle||t===0}
let stats={sets:0,chains:0,path:0,zsf:0,small:0,eligible:0,graphs:0,isolated:0,leaf:0,cycles:0,anchorConnected:0,valid:0,nontrivial:0};
function check(A,D,p){
 stats.chains++;if(!good(D,p,false))return;stats.path++;
 const B=A.filter(a=>!D.includes(a));if(B.length<3||B.length>12)return;
 const [s,c]=subsets(B,p);if(s.slice(1).includes(0))return;stats.zsf++;
 let h=0,H=new Set;for(let i=D.length-1;i>0;i--){h=mod(h-D[i],p);H.add(h)}
 const F=[];for(let m=1;m<s.length;m++)if(H.has(s[m])){if(c[m]>2)return;F.push(m)}
 stats.small++;if(F.length)stats.nontrivial++;
 const N=B.map(()=>[]),anchors=new Set;
 for(let m of F){let ix=[];for(let i=0;i<B.length;i++)if(m&(1<<i))ix.push(i);if(ix.length===1)anchors.add(ix[0]);else {N[ix[0]].push(ix[1]);N[ix[1]].push(ix[0]);}}
 let visited=new Set;
 for(let i=0;i<B.length;i++){if(visited.has(i))continue;stats.graphs++;let comp=[],Q=[i];visited.add(i);while(Q.length){let u=Q.pop();comp.push(u);for(let w of N[u])if(!visited.has(w)){visited.add(w);Q.push(w)}}
 let e=comp.reduce((a,j)=>a+N[j].length,0)/2;let aa=comp.filter(i=>anchors.has(i)).length;if(e>=comp.length)stats.cycles++;if(aa>=2)stats.anchorConnected++;}
 if(stats.cycles||stats.anchorConnected)throw Error('arithmetic graph claim');
 let u=B.findIndex((_,i)=>!anchors.has(i)&&N[i].length<=1);if(u<0)throw Error("no unanchored leaf");
 let v=N[u][0],weights=B.map((_,i)=>i===u?-1:i===v?1:0);if(v===undefined)stats.isolated++;else stats.leaf++;
 if(weights.reduce((a,b)=>a+b,0)>0)throw Error("total");
 for(let m of F){let w=0;for(let i=0;i<B.length;i++)if(m&(1<<i))w+=weights[i];if(w<0)throw Error("cone")}
 const out=[B[u],...B.filter((_,i)=>i!==u&&i!==v),...(v===undefined?[]:[B[v]]),...D];
 if(out.length!==A.length||new Set(out).size!==A.length||!good(out,p,true))throw Error("bad constructed word");
 stats.eligible++;stats.valid++;
}
function recD(A,p,k,D=[]){if(D.length===k){check(A,D,p);return;}for(let a of A)if(!D.includes(a))recD(A,p,k,[...D,a])}
for(let p of [7,11,13,17])for(let mask=1;mask<(1<<(p-1));mask++){let A=[];for(let i=0;i<p-1;i++)if(mask&(1<<i))A.push(i+1);if(A.length<5||A.length>9||mod(A.reduce((a,b)=>a+b,0),p))continue;stats.sets++;recD(A,p,2);if(A.length>=6)recD(A,p,3)}
for(let p of [19,31,53,101,251,1009])for(let t=0;t<5000;t++){let n=5+rnd(7),A=[];while(A.length<n-1){let a=1+rnd(p-1);if(!A.includes(a))A.push(a)}let a=mod(-A.reduce((a,b)=>a+b,0),p);if(!a||A.includes(a))continue;A.push(a);stats.sets++;for(let k of [2,3]){if(n-k<3)continue;for(let j=0;j<8;j++){let D=[];while(D.length<k){let b=A[rnd(n)];if(!D.includes(b))D.push(b)}check(A,D,p)}}}
text(stats)
