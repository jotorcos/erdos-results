function masks(n){let out=[];for(let m=1;m<(1<<n);m++){if((m&(m<<1))||((m&1)&&(m>>(n-1)&1)))continue;let list=[];for(let i=0;i<n;i++)if(m>>i&1)list.push(i);if(list.length<2)continue;out.push({m,list,endpoint:m|((m<<1)&((1<<n)-1))|(m>>(n-1))})}out.sort((a,b)=>a.list.length-b.list.length);return out;}
function enumerate(n,f){let perm=[],used=0;function rec(){let i=perm.length;if(i===n){f(perm);return}for(let j=1;j<n-1;j+=2){let z=(i-j+n)%n;if(used>>z&1)continue;perm.push(z);used|=1<<z;rec();used^=1<<z;perm.pop()}}rec()}
function cyclicCanonical(p){let n=p.length;let d=p.map((v,i)=>(v-i+n)%n);for(let r=1;r<n;r++){for(let j=0;j<n;j++){let v=d[(r+j)%n];if(v<d[j])return false;if(v>d[j])break}}return true}
function depBad(perm,M){for(let {list,endpoint} of M){if(list.every(i=>endpoint>>perm[i]&1))return list.length}return 0}

function det(A){
 let M=A.map(r=>r.slice()),l=M.length,den=1,sign=1;
 for(let k=0;k<l-1;k++){
  let h=k;while(h<l&&!M[h][k])h++;
  if(h===l)return 0;
  if(h!==k){[M[h],M[k]]=[M[k],M[h]];sign=-sign}
  let x=M[k][k];for(let i=k+1;i<l;i++){for(let j=k+1;j<l;j++){let v=M[i][j]*x-M[i][k]*M[k][j];if(v%den)throw Error('nonexact Bareiss');M[i][j]=v/den;if(!Number.isSafeInteger(M[i][j]))throw Error('overflow')}M[i][k]=0}
  den=x
 }
 return sign*M[l-1][l-1]
}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let r=a%b;a=b;b=r}return a}
function rank(A){
 let M=A.map(r=>r.slice()),n=M.length,h=0,rs=Array.from({length:n},(_,i)=>i),pr=[],pc=[];
 for(let k=0;k<n&&h<n;k++){
  let j=h;while(j<n&&!M[j][k])j++;if(j===n)continue;
  if(j!==h){[M[h],M[j]]=[M[j],M[h]];[rs[h],rs[j]]=[rs[j],rs[h]]}
  pr.push(rs[h]);pc.push(k);let x=M[h][k];
  for(let i=h+1;i<n;i++)if(M[i][k]){let y=M[i][k];for(let j=k;j<n;j++)M[i][j]=x*M[i][j]-y*M[h][j];let g=M[i].reduce(gcd,0);if(g>1)M[i]=M[i].map(v=>v/g);if(M[i].some(v=>!Number.isSafeInteger(v)))throw Error('overflow rank')}
  h++
 }
 return {pr,pc}
}
function rulesComb(perm){let n=perm.length,rules=[],seen=new Set;
 for(let x=0;x<n;x++){let M=Array.from({length:(n-1)/2},(_,i)=>(x+2*i+1)%n),pred=new Map(M.map(i=>[perm[i],i])),tree=new Map;
 function leaf(i){if(tree.has(i))return tree.get(i);let D=0;for(let j of [i,(i+1)%n]){let v=pred.get(j);D|=v===undefined?1<<j:leaf(v)}tree.set(i,D);return D}for(let i of M){let o=perm[i],D=leaf(i),neighbors=(1<<((o+1)%n))|(1<<((o+n-1)%n)),key=o+":"+D;if(!(D>>o&1)&&(D&neighbors)&&!seen.has(key)){seen.add(key);rules.push([o,D])}}
 }return rules}
function survivingMasks(perm){let n=perm.length,N=1<<n,all=N-1,B=new Uint8Array(N),rules=rulesComb(perm),steps=0;for(let [x,D] of rules){let X=1<<x,F=all^(X|D);for(let z=F;;z=(z-1)&F){let m=z|X;B[m]=1;B[all^m]=1;steps++;if(!z)break}}
 let masks=[];for(let m=0;m<N;m++)if(!B[m])masks.push(m);return{masks,rules:rules.length,steps}}

function matrix(perm){let n=perm.length;return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>(i===j?1:0)+((i+1)%n===j?1:0)-(perm[i]===j?1:0)))}
function adjCol(A,row){let n=A.length;return Array.from({length:n},(_,j)=>((row+j)%2?-1:1)*det(A.filter((_,i)=>i!==row).map(r=>r.filter((_,k)=>k!==j))))}
function mod(a,p){return (a%p+p)%p}
function classMasks(perm){let n=perm.length,A=matrix(perm),d=Math.abs(det(A)),N=1<<n,adj=[],sig=null;if(!d)throw Error('singular');for(let i=0;i<n;i++){let c=adjCol(A,i);if(c.reduce(gcd,d)===1){adj=[c];break}adj.push(c)}
 let S=adj.map(c=>{let s=new Int32Array(N);for(let m=1;m<N;m++){let b=m&-m;s[m]=mod(s[m^b]+c[Math.log2(b)],d)}return s});let key=m=>S.map(v=>v[m]).join(','),zeros=key(0),{masks,rules,steps}=survivingMasks(perm),safe=new Set(masks),badClasses=new Set();for(let m=0;m<N;m++)if(!safe.has(m))badClasses.add(key(m));
 let rem=new Map(),num=0;for(let m of masks){let z=key(m);if(z!==zeros&&!badClasses.has(z)){num++;if(!rem.has(z))rem.set(z,m)}}
 return {d,rules,steps,masks:masks.length,num,classes:rem.size,example:[...rem.entries()].slice(0,1)}
}
let out=[];for(let n of (process.argv.slice(2).length?process.argv.slice(2).map(Number):[3,5,7,9,11,13])){let M=masks(n),s={n,kept:0,isolated:0,open:0,unknownClasses:0,examples:[],rules:0,steps:0};enumerate(n,perm=>{if(!cyclicCanonical(perm)||depBad(perm,M))return;s.kept++;let res=classMasks(perm);s.rules+=res.rules;s.steps+=res.steps;if(!res.num)s.isolated++;else{s.open++;s.unknownClasses+=res.classes;if(s.examples.length<3)s.examples.push({perm:perm.slice(),...res})}});out.push(s)}console.log(JSON.stringify(out))
