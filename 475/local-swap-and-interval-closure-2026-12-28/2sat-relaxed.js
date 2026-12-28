
function rng(seed){return ()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}}
const R=rng(119042),mod=(x,p)=>(x%p+p)%p;
function cyc(B,p){let s=0,S=new Set([0]);for(let i=0;i<B.length;i++){s=mod(s+B[i],p);if(i===B.length-1)return s===0;if(S.has(s))return false;S.add(s)}return false}
function strong(A,p){let s=0,S=new Set([0]);for(let x of A){s=mod(s+x,p);if(S.has(s))return false;S.add(s)}return true}
function swap(B,mask){let C=B.slice(),m=B.length;for(let i=0;i<m;i++)if(mask>>i&1){let j=(i+m-1)%m;[C[i],C[j]]=[C[j],C[i]];}return C}
function word(C,t,a,b){let m=C.length,k=(b-a+m)%m,W=C.slice(a).concat(C.slice(0,a));W.splice(k,0,t);return W}
function brute(B,t,p){let m=B.length,ok=Array(m*m).fill(false),min=Array(m*m).fill(100);for(let z=0;z<(1<<m);z++){if((z&(z<<1))||((z&1)&&(z>>(m-1)&1)))continue;let C=swap(B,z);let pc=z.toString(2).replace(/0/g,'').length;for(let a=0;a<m;a++)for(let b=0;b<m;b++)if(a!==b&&strong(word(C,t,a,b),p)){ok[a*m+b]=true;min[a*m+b]=Math.min(pc,min[a*m+b]);}}return {ok,min}}
function sat(B,t,p,a,b){let m=B.length,V=[0];for(let i=0;i<m-1;i++)V.push(mod(V[i]+B[i],p));let W=V.map((v,i)=>[v,mod(V[(i+m-1)%m]+V[(i+1)%m]-v,p)]),n=2*m,reach=Array.from({length:n},(_,i)=>1<<i);
function forbid(i,x,j,y){reach[2*i+x]|=1<<(2*j+1-y);reach[2*j+y]|=1<<(2*i+1-x)}
for(let i=0;i<m;i++)forbid(i,1,(i+1)%m,1);
for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)for(let x=0;x<2;x++)for(let y=0;y<2;y++)if(W[i][x]===W[j][y]){let di=(i-a+m)%m,dj=(j-a+m)%m,k=(b-a+m)%m;if((di<=k&&dj<=k)||((di===0||di>=k)&&(dj===0||dj>=k)))forbid(i,x,j,y);}
let k=(b-a+m)%m;for(let i=0;i<m;i++){let di=(i-a+m)%m;if(di>k)continue;for(let j=0;j<m;j++){let dj=(j-a+m)%m;if(dj>0&&dj<k)continue;if(i===j)continue;for(let x=0;x<2;x++)for(let y=0;y<2;y++)if(W[i][x]===mod(W[j][y]+t,p))forbid(i,x,j,y)}}
for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(reach[i]>>k&1)reach[i]|=reach[k];for(let i=0;i<m;i++)if((reach[2*i]>>(2*i+1)&1)&&(reach[2*i+1]>>(2*i)&1))return false;return true}
let stats={samples:0,cuts:0,positive:0,negative:0,strict2:0,strict3plus:0,fails:0,periodic:0,periodicFails:0,examples:[]};
function check(B,t,p){let m=B.length,V=[0];for(let i=0;i<m-1;i++)V.push(mod(V[i]+B[i],p));let S=new Set(V),periodic=V.every(x=>S.has(mod(x+t,p)));stats.samples++;stats.periodic+=periodic;let r=brute(B,t,p),best=Math.min(...r.min);if(best===2)stats.strict2++;if(best>=3&&best<100)stats.strict3plus++;if(best===100){stats.fails++;stats.periodicFails+=periodic;if(stats.examples.length<5)stats.examples.push({p,t,B,periodic});}for(let a=0;a<m;a++)for(let b=0;b<m;b++)if(a!==b){let v=sat(B,t,p,a,b);if(v!==r.ok[a*m+b])throw Error(JSON.stringify({B,t,p,a,b,v,r:r.ok[a*m+b]}));stats.cuts++;stats[v?'positive':'negative']++}}
check([6,4,1,9,11,14],10,15);
for(let p of [13,15,17,19,21,23,25,27,29,31,35,37,43]){let taken=0;for(let z=0;z<20000&&taken<100;z++){let m=3+R()%9;if(m>=p)continue;let V=[0];while(V.length<m){let v=R()%p;if(!V.includes(v))V.push(v)}let B=V.map((v,i)=>mod(V[(i+1)%m]-v,p));if(new Set(B).size!==m||B.includes(0))continue;let t=1+R()%(p-1);if(B.includes(t))continue;check(B,t,p);taken++}}
for(let p of [15,21,27,33,39,45]){let taken=0,t=p/3;for(let z=0;z<10000&&taken<70;z++){let m=6+3*(R()%3);let core=[];while(core.length<m/3){let x=R()%t;if(!core.includes(x))core.push(x)}let V=core.flatMap(x=>[x,x+t,x+2*t]);for(let i=m-1;i>0;i--){let j=R()%(i+1);[V[i],V[j]]=[V[j],V[i]]}let B=V.map((v,i)=>mod(V[(i+1)%m]-v,p));if(new Set(B).size!==m||B.includes(0)||B.includes(t))continue;check(B,t,p);taken++}}
console.log(JSON.stringify(stats));
