
function fast(a,F,allowReverse=true){let n=a.length,P=[0];for(let x of a)P.push(P.at(-1)+x);
const good=x=>!F.has(x),reach=Array(n+1).fill(false),pred=Array(n+1).fill(null),states=[];reach[0]=good(0);
for(let r=1;r<=n;r++){
  // pivot m=r-1 initialization just before new second-run column
  let m=r-1,S=Array(m+1).fill(-1);for(let i=0;i<=m;i++){if(good(P[i]))S[i]=reach[i]?i:(i?S[i-1]:-1)}
  states[m]=S;
  for(let m=0;m<r;m++){
    let A=states[m],B=Array(m+1).fill(-1);
    for(let i=0;i<=m;i++)if(good(P[i]+P[r]-P[m]))B[i]=A[i]>=0?A[i]:(i?B[i-1]:-1);
    states[m]=B;
    if(B[m]>=0&&!reach[r]){reach[r]=true;pred[r]=[B[m],m,'shuffle']}
  }
  if(allowReverse&&!reach[r]&&good(P[r])){
 let G=Array.from({length:r+1},()=>Array(r+1).fill(-1));
 for(let l=0;l<r;l++)if(reach[l])G[l][r]=l;
 for(let j=r;j>=0;j--)for(let i=0;i<=j;i++){if(G[i][j]<0)continue;let l=G[i][j];
  if(i===j){reach[r]=true;pred[r]=[l,i,'deque'];break}
  if(good(P[i+1]+P[r]-P[j]))G[i+1][j]=l;
  if(good(P[i]+P[r]-P[j-1]))G[i][j-1]=l;
 } 
}
}
if(!reach[n])return null;
let chunks=[];for(let r=n;r>0;){let [l,m,type]=pred[r];if(l>=r)throw Error('cycle');if(type==='deque'){
 let G=Array.from({length:r+1},()=>Array(r+1).fill(null));G[l][r]='S';for(let j=r;j>=m;j--)for(let i=l;i<=m;i++){if(i>j||!G[i][j])continue;if(i<m&&good(P[i+1]+P[r]-P[j]))G[i+1][j]='L';if(j>m&&good(P[i]+P[r]-P[j-1]))G[i][j-1]='R'}
 let i=m,j=m,C=[];while(i!==l||j!==r){let d=G[i][j];if(d==='L')C.push(a[--i]);else if(d==='R')C.push(a[j++]);else throw Error('deque rebuild')}chunks.push(C.reverse());
 }else{
 let dp=Array.from({length:m-l+1},()=>Array(r-m+1).fill(null));dp[0][0]='start';for(let i=l;i<=m;i++)for(let j=m;j<=r;j++){if(i===l&&j===m||!good(P[i]+P[j]-P[m]))continue;if(i>l&&dp[i-l-1][j-m])dp[i-l][j-m]='L';else if(j>m&&dp[i-l][j-m-1])dp[i-l][j-m]='R'}
 let i=m,j=r,C=[];while(i>l||j>m){let d=dp[i-l][j-m];if(d==='L')C.push(a[--i]);else if(d==='R')C.push(a[--j]);else throw Error('rebuild')}chunks.push(C.reverse());
 }r=l}
return chunks.reverse().flat();}
function oracle(a,F,type){let n=a.length,P=[0];for(let x of a)P.push(P.at(-1)+x);let reach=[true];
for(let r=1;r<=n;r++){reach[r]=false;for(let l=0;l<r&&!reach[r];l++)if(reach[l]){let b=a.slice(l,r);function accept(c){let s=P[l];for(let x of c){s+=x;if(F.has(s))return false}return true}
if(type==='dihedral'){for(let x of [b,b.slice().reverse()])for(let t=0;t<x.length&&!reach[r];t++)if(accept(x.slice(t).concat(x.slice(0,t))))reach[r]=true;}else{
 if(type==='union'){function deq(i,j,c){if(i>j)return accept(c);return deq(i+1,j,c.concat(b[i]))||deq(i,j-1,c.concat(b[j]))}if(deq(0,b.length-1,[])){reach[r]=true;continue}}
 for(let m=0;m<=b.length&&!reach[r];m++){let L=b.slice(0,m),R=b.slice(m);function rec(i,j,c){if(i===L.length&&j===R.length)return accept(c);return (i<L.length&&rec(i+1,j,c.concat(L[i])))||(j<R.length&&rec(i,j+1,c.concat(R[j])))}if(rec(0,0,[]))reach[r]=true;}
 }}}
return reach[n];}
function valid(a,w,F){if(w.length!==a.length||w.slice().sort((x,y)=>x-y).join(',')!==a.slice().sort((x,y)=>x-y).join(','))throw Error('multiset');let s=0;for(let x of w){s+=x;if(F.has(s))throw Error('forbidden')}}
function oldUnion(a,F){let n=a.length,P=[0],reach=[true];for(let x of a)P.push(P.at(-1)+x);for(let r=1;r<=n;r++){reach[r]=false;for(let l=0;l<r&&!reach[r];l++)if(reach[l]){let b=a.slice(l,r);function accept(c){let s=P[l];for(let x of c){s+=x;if(F.has(s))return false}return true}if(accept(b.slice().reverse())){reach[r]=true;continue}for(let m=0;m<=b.length&&!reach[r];m++){function rec(i,j,c){if(i===m&&j===b.length)return accept(c);return (i<m&&rec(i+1,j,c.concat(b[i])))||(j<b.length&&rec(i,j+1,c.concat(b[j])))}if(rec(0,m,[]))reach[r]=true}}}return reach[n]}
let cases=0,shuffle=0,union=0,dih=0,strict=0,ex=null,unionExtra=0,prevUnion=0,newExtra=0,newEx=null;
for(let a0=1;a0<=3;a0++)for(let a1=a0+1;a1<=4;a1++)for(let a2=a1+1;a2<=5;a2++)for(let a3=a2+1;a3<=6;a3++){
let a=[a0,a1,a2,a3],S=a.reduce((s,x)=>s+x,0);for(let mask=0;mask<2**(S-1);mask++){let F=new Set;for(let t=1;t<S;t++)if(mask>>(t-1)&1)F.add(t);let s=fast(a,F,false),u=fast(a,F,true),o=oracle(a,F,'shuffle'),ou=oracle(a,F,'union'),d=oracle(a,F,'dihedral');if(!!s!==o||!!u!==ou||d&&!u)throw Error(JSON.stringify({a,F:[...F],s,u,o,ou,d}));if(s){shuffle++;valid(a,s,F)}if(u){union++;valid(a,u,F)}if(d)dih++;if(u&&!d){strict++;if(!ex)ex={a,F:[...F],u}}if(u&&!s)unionExtra++; // previous union is pure shuffle or reversal per window
let prev=oldUnion(a,F);if(prev)prevUnion++;if(u&&!prev){newExtra++;if(!newEx)newEx={a,F:[...F],u}}if(prev&&!u)throw Error('not containment');cases++;}}
let seed=12633;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}
let seeds=9000,seedPass=0,seedStrict=0,mut=0;for(let t=0;t<seeds;t++){let n=4+rnd(7),a=Array.from({length:n},()=>1+rnd(25)),sum=a.reduce((x,y)=>x+y),F=new Set;for(let i=0;i<rnd(sum);i++)F.add(1+rnd(sum-1));let u=fast(a,F,true),o=oracle(a,F,'union'),d=oracle(a,F,'dihedral');if(!!u!==o||d&&!u)throw Error('seed '+JSON.stringify({a,F:[...F]}));if(u){seedPass++;valid(a,u,F);if(!d)seedStrict++;if(t<1000){let s=u.slice(0,1+rnd(n-1)).reduce((x,y)=>x+y,0);let X=new Set(F);X.add(s);try{valid(a,u,X);throw Error('mutation accepted')}catch(e){if(e.message!=='forbidden')throw e;mut++}}}}
console.log(JSON.stringify({cases,shuffle,union,dih,strict,unionExtra,prevUnion,newExtra,newEx,ex,seeds,seedPass,seedStrict,mut}));
