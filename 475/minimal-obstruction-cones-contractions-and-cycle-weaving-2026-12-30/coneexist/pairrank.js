// independent pair-deletion rank identity checker
let seed=150187;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}, mod=(x,p)=>(x%p+p)%p;
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a};
function rank(rows,n){let basis=[];for(let row of rows){let a=row.map(BigInt);for(let [i,b] of basis){if(!a[i])continue;let x=a[i],y=b[i],g=gcd(x,y);x/=g;y/=g;for(let j=0;j<n;j++)a[j]=y*a[j]-x*b[j];let d=a.reduce(gcd,0n);if(d>1n)for(let j=0;j<n;j++)a[j]/=d}
let i=a.findIndex(x=>x);if(i>=0){basis.push([i,a]);basis.sort((x,y)=>x[0]-y[0])}}return basis.length}
function rows(B,p,h){let out=[],s=Array(1<<B.length).fill(0);for(let m=1;m<s.length;m++){let bit=m&-m,i=31-Math.clz32(bit);s[m]=mod(s[m^bit]+B[i],p);if(s[m]===h)out.push(B.map((_,j)=>m&(1<<j)?1:0))}return out}
let sets=0,pairs=0,empty=0,rigid=0,singles=0,rowsTested=0;
for(let p of [13,17,31,53,101])for(let t=0;t<500;t++){let n=4+rnd(5),A=[];while(A.length<n-1){let a=1+rnd(p-1);if(!A.includes(a))A.push(a)}let a=mod(-A.reduce((x,y)=>x+y,0),p);if(!a||A.includes(a))continue;A.push(a);sets++;
let ar=rows(A,p,0),r=rank(ar,n);rowsTested+=ar.length;
if(r===n)rigid++;
for(let i=0;i<n;i++){let B=A.filter((_,k)=>k!==i),br=rows(B,p,0),b=rank(br,n-1);if(r!==b+1)throw Error("singleton identity");singles++;}
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 let B=A.filter((_,k)=>k!==i&&k!==j),Z=rows(B,p,0),target=rows(B,p,mod(-A[j],p));if(!target.length){empty++;if(r!==1+rank(Z,B.length))throw Error("empty");}
 else{let M=[...Z,...target.slice(1).map(row=>row.map((v,k)=>v-target[0][k]))];if(r!==2+rank(M,B.length))throw Error("pair "+JSON.stringify({p,A,B,r,M,actual:rank(M,B.length)}));}
 pairs++;rowsTested+=Z.length+target.length;
}}
text({sets,pairs,empty,rigid,singles,rowsTested})
