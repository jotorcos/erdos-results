
const A=[17,15,12,11,1,10,18,8,16],p=19,n=A.length,M=(1<<n)-1,Z=[],atoms=[];for(let z=1;z<=M;z++){let sum=A.reduce((s,x,i)=>s+(z>>i&1?x:0),0);if(sum%p===0){Z.push(z);if(!atoms.some(a=>(a&z)===a))atoms.push(z)}}function pc(z){let n=0;while(z){z&=z-1;n++}return n}
let impl=Array.from({length:M+1},(_,w)=>Z.filter(z=>(z&w)===w).reduce((a,b)=>a&b,M));
function closed(w,k){let u=w;for(let q=w;q;q=(q-1)&w)if(pc(q)<=k)u|=impl[q];return u===w}
let bad=Array.from({length:4},()=>new Uint8Array(M+1));for(let w=1;w<M;w++)if(atoms.some(z=>(z&w)===z))for(let k=1;k<=3;k++)bad[k][w]=+closed(w,k);
let count=0,strong=0,cert=[0,0,0,0],example=null,O=Array.from({length:n},(_,i)=>i);
function inspect(){if(O[0]>O[n-1])return;count++;let total=A.reduce((s,x)=>s+x,0)%p,seen=new Set([0]),s=0,ok=true;for(let i=0;i<n;i++){s=(s+A[O[i]])%p;if(seen.has(s)&&!(total===0&&i===n-1&&s===0)){ok=false;break}seen.add(s)}if(ok)strong++;let flags=[false,true,true,true];for(let i=0;i<n;i++){let w=0;for(let j=i;j<n;j++){w|=1<<O[j];if(w===M)continue;for(let k=1;k<=3;k++)if(bad[k][w])flags[k]=false;}}for(let k=1;k<=3;k++)if(flags[k]){cert[k]++;if(!ok)throw Error('false cert');if(k===3&&!flags[2]&&!example)example=O.map(i=>A[i]);}}
function dfs(i){if(i===n){inspect();return;}for(let j=i;j<n;j++){[O[i],O[j]]=[O[j],O[i]];dfs(i+1);[O[i],O[j]]=[O[j],O[i]];}}dfs(0);console.log(JSON.stringify({A,p,total:A.reduce((s,x)=>s+x,0)%p,atoms,Z,count,strong,cert,example}));
