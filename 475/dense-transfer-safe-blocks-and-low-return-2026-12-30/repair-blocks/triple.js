console.log(JSON.stringify((()=>{const mod=(a,p)=>(a%p+p)%p;
function valid(a,p){let s=0,S=new Set;for(let x of a){s=mod(s+x,p);if(S.has(s))return false;S.add(s)}return s===0}
function sat(a,p,forbid=new Set){let n=a.length,s=[0];for(let i=0;i<n-1;i++)s.push(mod(s[i]+a[i],p));let c=s.map((x,i)=>[x,mod(i? s[i-1]+a[i]:s[n-1]+a[0],p)]);let R=Array.from({length:2*n},(_,i)=>new Uint8Array(2*n));for(let i=0;i<2*n;i++)R[i][i]=1;
function ban(i,u,j,v){R[2*i+u][2*j+1-v]=1;R[2*j+v][2*i+1-u]=1}
for(let i=0;i<n;i++){ban(i,1,(i+1)%n,1);if(forbid.has(i))R[2*i+1][2*i]=1}
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let u=0;u<2;u++)for(let v=0;v<2;v++)if(c[i][u]===c[j][v])ban(i,u,j,v);
for(let k=0;k<2*n;k++)for(let i=0;i<2*n;i++)if(R[i][k])for(let j=0;j<2*n;j++)R[i][j]|=R[k][j];
for(let i=0;i<n;i++)if(R[2*i][2*i+1]&&R[2*i+1][2*i])return null;
let on=new Uint8Array(2*n);for(let i=0;i<n;i++){let u=0;for(;u<2;u++){let k=2*i+u,ok=true;for(let j=0;j<n;j++){let v=on[2*j]||R[k][2*j],w=on[2*j+1]||R[k][2*j+1];if(v&&w){ok=false;break}}if(ok){for(let j=0;j<2*n;j++)on[j]|=R[k][j];break}}if(u===2)throw Error('sat witness')}
let b=a.slice();for(let i=0;i<n;i++)if(on[2*i+1]){let j=mod(i-1,n);[b[i],b[j]]=[b[j],b[i]]}if(!valid(b,p))throw Error('literal witness');return b}
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
function direct(a,p,forbid=new Set){let n=a.length;for(let m=0;m<1<<n;m++){let b=a.slice(),ok=true;for(let i=0;i<n;i++)if(m>>i&1){if((m>>((i+1)%n)&1)||forbid.has(i)){ok=false;break}let j=mod(i-1,n);[b[i],b[j]]=[b[j],b[i]]}if(ok&&valid(b,p))return b}return null}
function tri(a,p,fn){let n=a.length;for(let i=0;i<n;i++){let b=a.slice(i).concat(a.slice(0,i));let f=new Set([0,1,2,3%n]);for(let z of perms){let d=b.slice();for(let j=0;j<3;j++)d[j]=b[z[j]];let r=fn(d,p,f);if(r)return {b:r,cut:i,z};}}return null}
let states=[],first=[],seed=48683,rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n};
function test(x,p,row){row.count++;let r=sat(x,p);if(r){row.pair++;return}let t=tri(x,p,sat),d=tri(x,p,direct);row.audits++;if(!!t!==!!d)throw Error('discrepancy');if(t){row.triple++;if(first.length<10)first.push({p,a:x,b:t.b,cut:t.cut,z:t.z})}else {row.fail++;if(!row.ex)row.ex=x}}
for(let p of [5,7,11]){let row={p,count:0,pair:0,triple:0,fail:0,audits:0};function rec(x,s){if(x.length>=3&&!s)test(x,p,row);if(x.length===(p===11?6:p-1))return;for(let i=1;i<p;i++)if(!x.includes(i))rec([...x,i],mod(s+i,p))}rec([],0);states.push(row)}
for(let p of [13,17,19,23,31,53]){let row={p,count:0,pair:0,triple:0,fail:0,audits:0};for(let k=0;k<1500;k++){let n=6+rand(5),a=[],s=0;while(a.length<n-1){let x=1+rand(p-1);if(!a.includes(x)){a.push(x);s=mod(s+x,p)}}let x=mod(-s,p);if(x&&!a.includes(x))test([...a,x],p,row)}states.push(row)}
return {states,first}})()));
