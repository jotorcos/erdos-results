// node phase143-windows.js
// Indexed positive magnitudes, integer targets. Two-forward + deque + center-out + 3 stream middle either direction.
const C=(a,F,mode)=>{let n=a.length,P=[0];for(let x of a)P.push(P.at(-1)+x);let ok=x=>!F.has(x),R=new Uint8Array(n+1);R[0]=ok(0);
let cols=Array(n);for(let r=0;r<=n;r++){
 if(r){let m=r-1,c=cols[m]=new Uint8Array(m+1);for(let i=0;i<=m;i++)c[i]=ok(P[i])&&(R[i]||(i&&c[i-1]));
 for(let m=0;m<r;m++){let c=cols[m];for(let i=0;i<=m;i++)c[i]=ok(P[i]+P[r]-P[m])&&(c[i]||(i&&c[i-1]));if(c[m])R[r]=1;}
 let D=Array.from({length:r+1},()=>new Uint8Array(r+1));for(let l=0;l<r;l++)D[l][r]=R[l];for(let j=r;j>=0;j--)for(let i=0;i<=j;i++)if(ok(P[i]+P[r]-P[j])&&(D[i][j]||(i&&D[i-1][j])||(j<r&&D[i][j+1])))D[i][j]=1;
 for(let i=0;i<=r;i++)if(D[i][i]&&ok(P[r]))R[r]=1;
 }
 if(!R[r]||!mode)continue;
 // r is an already reachable origin, scan every pivot simultaneously.
 let D=Array.from({length:n+1},()=>new Uint8Array(n+1));for(let i=r;i<=n;i++)D[i][i]=1;
 for(let w=1;w<=n-r;w++)for(let i=r;i+w<=n;i++){let j=i+w;D[i][j]=ok(P[r]+P[j]-P[i])&&(D[i+1][j]||D[i][j-1]);if(i===r&&D[i][j])R[j]=1;}
 }
 return !!R[n];
};
function triple(a,F,base){let n=a.length,P=[0];for(let x of a)P.push(P.at(-1)+x);let R=new Uint8Array(n+1);R[0]=!F.has(0);
// Simultaneous all origins, final cut r, interior m,b; first and last forward, middle forward or reverse.
let cols=new Map();for(let r=1;r<=n;r++){
 for(let m=0;m<r;m++)for(let b=m;b<r;b++)for(let rev=0;rev<2;rev++){
 let key=[m,b,rev].join(),d=cols.get(key),W=b-m+1,k=(i,j)=>i*W+j,v=j=>rev?P[b]-P[b-j]:P[m+j]-P[m];
 if(!d){d=new Uint8Array((m+1)*W);cols.set(key,d);for(let i=0;i<=m;i++)for(let j=0;j<W;j++)d[k(i,j)]=!F.has(P[i]+v(j))&&((j===0&&R[i])||(i&&d[k(i-1,j)])||(j&&d[k(i,j-1)]));}
 for(let i=0;i<=m;i++)for(let j=0;j<W;j++)d[k(i,j)]=!F.has(P[i]+v(j)+P[r]-P[b])&&(d[k(i,j)]||(i&&d[k(i-1,j)])||(j&&d[k(i,j-1)]));
 if(d[k(m,W-1)])R[r]=1;
 }
 }
 return !!R[n];}
// Direct word enumeration oracle, independent of global DP. Family 0=forward+deque, 1=+center, 2=3-stream (contains forward+deque). 
function oracle(a,F,mode){let n=a.length,P=[0];for(let x of a)P.push(P.at(-1)+x);let R=new Uint8Array(n+1);R[0]=!F.has(0);
function words(streams,s){if(streams.every(x=>!x.length))return true;for(let i=0;i<streams.length;i++)if(streams[i].length){let x=streams[i][0];if(!F.has(s+x)){let z=streams.slice();z[i]=z[i].slice(1);if(words(z,s+x))return true;}}return false;}
for(let l=0;l<n;l++)if(R[l])for(let r=l+1;r<=n;r++)if(!R[r]){
 if(mode===2){outer:for(let m=l;m<=r;m++)for(let b=m;b<=r;b++)for(let rev of [false,true]){let q=a.slice(m,b);if(rev)q.reverse();if(words([a.slice(l,m),q,a.slice(b,r)],P[l])){R[r]=1;break outer;}}}
 else for(let m=l;m<=r;m++){let L=a.slice(l,m),H=a.slice(m,r);if(words([L,H],P[l])||words([L,H.slice().reverse()],P[l])||(mode&&words([L.slice().reverse(),H],P[l]))){R[r]=1;break;}}
 }return !!R[n];}
let counts=[0,0,0],strict=[0,0],ex=[null,null],N=0;function test(a,F){let z=[C(a,F,0),C(a,F,1),triple(a,F)];for(let i=0;i<3;i++){if(z[i]!==oracle(a,F,i))throw Error(JSON.stringify({a,F:[...F],i,z}));counts[i]+=z[i];}if(z[1]&&!z[0]){strict[0]++;ex[0]??={a,F:[...F]};}if(z[2]&&!z[1]){strict[1]++;ex[1]??={a,F:[...F]};}N++;}
for(let a=1;a<=3;a++)for(let b=a+1;b<=4;b++)for(let c=b+1;c<=5;c++)for(let d=c+1;d<=6;d++){let A=[a,b,c,d],S=a+b+c+d;for(let mask=0;mask<2**(S-1);mask++){let F=new Set();for(let k=1;k<S;k++)if(mask&(1<<(k-1)))F.add(k);test(A,F);}}
console.log(JSON.stringify({N,counts,strict,ex}));let seed=1234567;let rnd=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%n);for(let t=0;t<4000;t++){let n=4+rnd(5),A=Array.from({length:n},()=>1+rnd(12)),S=A.reduce((a,b)=>a+b),F=new Set();for(let i=1;i<S;i++)if(rnd(4)<2)F.add(i);test(A,F);}console.log(JSON.stringify({N,counts,strict,ex}));
counts=[0,0,0];strict=[0,0];ex=[null,null];N=0;seed=0x94f8c23e;let rnd2=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n};let mutations=0;for(let t=0;t<6000;t++){let n=4+rnd2(7),A=Array.from({length:n},()=>1+rnd2(15)),S=A.reduce((a,b)=>a+b),F=new Set(),d=20+rnd2(70);for(let i=1;i<S;i++)if(rnd2(100)<d)F.add(i);test(A,F);if(t%6===0){F.add(S);if(C(A,F,0)||C(A,F,1)||triple(A,F))throw Error("endpoint mutation");mutations++;}}console.log(JSON.stringify({N,counts,strict,ex,mutations}));
const signedExamples=[{"A":[1,2,5,7],"F":[3,7,8,13],"pos":[2,5,1,4,16],"w":[2,7,1,5],"path":[{"l":0,"m":2,"r":4,"x":true,"y":false,"w":[5,7,2,1]}],"signed":[-5,-7,-2,-1,2,5,1,4,16],"prefix":[-5,-12,-14,-15,-13,-8,-7,-3,13]},{"A":[1,3,4,7],"F":[5,7,8,11],"pos":[4,3,1,2,16],"w":[3,7,4,1],"path":[{"l":0,"m":1,"b":3,"r":4,"rev":false,"w":[3,7,4,1]}],"signed":[-3,-7,-4,-1,4,3,1,2,16],"prefix":[-3,-10,-14,-15,-11,-8,-7,-5,11]}];
for(let i=0;i<2;i++){let x=signedExamples[i],F=new Set(x.F);let z=[C(x.A,F,0),C(x.A,F,1),triple(x.A,F)];if(z[i]||!z[i+1])throw Error("not strict");let s=0,p=x.signed.map(v=>s+=v);if(new Set([0,...p]).size!==p.length+1||new Set(x.signed).size!==x.signed.length||p.toString()!==x.prefix.toString())throw Error("prefix");}console.log(JSON.stringify(signedExamples));
