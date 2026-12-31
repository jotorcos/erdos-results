function masks(n){let out=[];for(let m=1;m<(1<<n);m++){if((m&(m<<1))||((m&1)&&(m>>(n-1)&1)))continue;let list=[];for(let i=0;i<n;i++)if(m>>i&1)list.push(i);if(list.length<2)continue;out.push({m,list,endpoint:m|((m<<1)&((1<<n)-1))|(m>>(n-1))})}out.sort((a,b)=>a.list.length-b.list.length);return out;}
function enumerate(n,f){let perm=[],used=0;function rec(){let i=perm.length;if(i===n){f(perm);return}for(let j=1;j<n-1;j+=2){let z=(i-j+n)%n;if(used>>z&1)continue;perm.push(z);used|=1<<z;rec();used^=1<<z;perm.pop()}}rec()}
function cyclicCanonical(p){let n=p.length;let d=p.map((v,i)=>(v-i+n)%n);for(let r=1;r<n;r++){for(let j=0;j<n;j++){let v=d[(r+j)%n];if(v<d[j])return false;if(v>d[j])break}}return true}
function depBad(perm,M){for(let {list,endpoint} of M){if(list.every(i=>endpoint>>perm[i]&1))return list.length}return 0}
function depDFS(p){
 let n=p.length,adj=Array.from({length:n},(_,i)=>(1<<i)|(1<<((i+1)%n))|(1<<((i+n-1)%n)));
 function visit(start,i,taken){for(let j of [p[i],(p[i]+n-1)%n]){
   if(j===start)return true;if(j<start||(taken&adj[j]))continue;if(visit(start,j,taken|1<<j))return true;
 }return false}
 for(let i=0;i<n;i++)if(visit(i,i,1<<i))return true;return false
}

function canonicalize(p){let n=p.length,d=p.map((v,i)=>(v-i+n)%n),best=d.slice();for(let r=1;r<n;r++){for(let j=0;j<n;j++){let v=d[(j+r)%n];if(v<best[j]){best=Array.from({length:n},(_,i)=>d[(i+r)%n]);break}if(v>best[j])break}}return best.map((x,i)=>(x+i)%n)}
function reverse(p){let n=p.length;return p.map((_,i)=>(n-p[(n-i-1)%n])%n)}
function grow(p,k,i){let n=p.length,N=n+2,sh=j=>j<k?j:j+2,q=Array(N);for(let t=0;t<n;t++)q[sh(t)]=sh(p[t]);let a=sh(i),b=sh(p[i]),x=k,y=k+1;q[a]=y;q[y]=x;q[x]=b;let d=(i,j)=>(j-i+N)%N;if(q.some((j,i)=>!d(i,j)||d(i,j)%2))return null;if(depDFS(q))return null;return q}
function generate(n){let cur=[[2,0,1]];for(let m=5;m<=n;m+=2){let next=new Map;for(let p of cur)for(let k=0;k<p.length;k++)for(let i=0;i<p.length;i++){let q=grow(p,k,i);if(!q)continue;for(let z of [q,reverse(q)]){let c=canonicalize(z);next.set(c.join(','),c)}}cur=[...next.values()]}return cur}function mod(a,p){let r=a%p;return r<0?r+p:r}
function inv(a,p){let old=p,r=a,t0=0,t1=1;while(r){let q=Math.floor(old/r);[old,r]=[r,old%r];[t0,t1]=[t1,t0-q*t1]}if(old!==1)throw Error('not invertible');return mod(t0,p)}
function matrix(permutation){let n=permutation.length,M=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++){M[i][i]=1;M[i][(i+1)%n]=1;M[i][permutation[i]]=-1}return M}
function eliminate(A,p){let M=A.map(r=>r.map(z=>mod(z,p))),n=M.length,h=0,cols=[],det=1;
 for(let j=0;j<n;j++){let i=h;while(i<n&&!M[i][j])i++;if(i===n)continue;if(i!==h){[M[i],M[h]]=[M[h],M[i]];det=p-det}
 let c=M[h][j];det=det*c%p;let u=inv(c,p);for(let l=j;l<n;l++)M[h][l]=M[h][l]*u%p;
 for(let i=h+1;i<n;i++){let x=M[i][j];if(x)for(let l=j;l<n;l++)M[i][l]=mod(M[i][l]-x*M[h][l],p)}
 cols.push(j);h++;
 }
 let free=[];for(let i=0;i<n;i++)if(!cols.includes(i))free.push(i);
 if(free.length===1){let v=Array(n).fill(0);v[free[0]]=1;for(let i=h-1;i>=0;i--){let j=cols[i],x=0;for(let l=j+1;l<n;l++)x=mod(x+M[i][l]*v[l],p);v[j]=mod(-x,p)}return {det:0,nullity:1,v}}
 return {det:free.length?0:det,nullity:free.length}
}
function factors(z,n){let out=[];for(let p=n+2;p<=Math.abs(z);p++){if(z%p)continue;let is=true;for(let d=2;d*d<=p;d++)if(p%d===0){is=false;break}if(is)out.push(p)}return out}
function literalOrder(v,p){let n=v.length,visited=new Set([0]),indices=[],used=0,nodes=0;function rec(s){nodes++;if(indices.length===n-1){let i=0;while(used>>i&1)i++;if((s+v[i])%p===0){indices.push(i);return true}return false}for(let i=n-1;i>=0;i--)if(!(used>>i&1)){let t=(s+v[i])%p;if(visited.has(t))continue;visited.add(t);used|=1<<i;indices.push(i);if(rec(t))return true;indices.pop();used^=1<<i;visited.delete(t)}return false}if(!rec(0))throw Error('no order');let order=indices.map(i=>v[i]);let s=0,P=new Set([0]);for(let i=0;i<n-1;i++){s=(s+order[i])%p;if(P.has(s))throw Error('invalid order');P.add(s)}if((s+order[n-1])%p!==0)throw Error('invalid closing');return {nodes,order}}

function treeRules(p){let n=p.length,inv=new Int16Array(n),set=new Set,rules=[];p.forEach((v,i)=>inv[v]=i);for(let x=0;x<n;x++){let M=0;for(let j=1;j<n-1;j+=2)M|=1<<((x+j)%n);
 for(let i=0;i<n;i++)if(M>>i&1){let Q=[i],nodes=1<<i,E=0,O=0;
 for(let h=0;h<Q.length;h++){let j=Q[h];O|=1<<p[j];for(let z of [j,(j+1)%n]){E|=1<<z;let k=inv[z];if(M>>k&1){if(nodes>>k&1)throw Error('tree repeat');nodes|=1<<k;Q.push(k)}}}
 let D=E&~O,o=p[i],nei=(1<<((o+1)%n))|(1<<((o+n-1)%n)),key=o+":"+D;if((D&1<<o)||!(D&nei)||set.has(key))continue;set.add(key);rules.push({o,D,count:D.toString(2).split("1").length-1})
 }}return rules.sort((a,b)=>a.count-b.count)}
function subsetSums(v,p,M){let seen=new Uint8Array(p),L=[0];seen[0]=1;for(let i=0;i<v.length;i++)if(M>>i&1){let l=L.length;for(let j=0;j<l;j++){let z=L[j]+v[i];if(z>=p)z-=p;if(!seen[z]){seen[z]=1;L.push(z)}}if(L.length===p)break}return {L,seen}}
function iso(v,p,rules){let n=v.length,all=(1<<n)-1,{L,seen}=subsetSums(v,p,all),bad=new Uint8Array(p);bad[0]=1;let need=L.length-1,checked=0;for(let {o,D} of rules){let sum=0;for(let i=0;i<n;i++)if(D>>i&1)sum=(sum+v[i])%p;if(sum!==v[o])throw Error('bad exchange');checked++;let F=all^((1<<o)|D);for(let z0 of subsetSums(v,p,F).L){let z=z0+v[o];if(z>=p)z-=p;if(!bad[z]&&seen[z]){bad[z]=1;need--}}if(!need)return {ok:true,checked,represented:L.length-1}}return {ok:false,checked,represented:L.length-1,need}}
function audit17(n){let all=generate(n),P=65521,s={n,classes:all.length,singular:0,maxDet:0,tests:0,forced:0,distinct:0,isolated:0,orderNodes:0,rulesChecked:0,represented:0,open:[]};for(let q=2;q*q<=P;q++)if(P%q===0)throw Error('bad modulus');if(2*3**(n/2)>=P)throw Error('bound');
 for(let p0 of all){let A=matrix(p0),res=eliminate(A,P);if(res.nullity){s.singular++;throw Error('singular')}let d=res.det>P/2?res.det-P:res.det;s.maxDet=Math.max(s.maxDet,Math.abs(d));let rules=null;for(let p of factors(d,n)){s.tests++;let {v,nullity}=eliminate(A,p);if(nullity!==1)throw Error('rank');if(!v.every(Boolean)||new Set(v).size!==n){s.forced++;continue}s.distinct++;
 if(v.some((a,i)=>(a+v[(i+1)%n]-v[p0[i]])%p!==0))throw Error('equation');rules??=treeRules(p0);let q=iso(v,p,rules);s.rulesChecked+=q.checked;s.represented+=q.represented;if(!q.ok){s.open.push({p,v,perm:p0,q});continue}s.isolated++;let r=literalOrder(v,p);s.orderNodes+=r.nodes}
 }return s}
console.log(JSON.stringify(audit17(17)))
