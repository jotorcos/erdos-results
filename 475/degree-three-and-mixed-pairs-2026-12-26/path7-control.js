// Full abstract allowed-complement path endpoint check on 7 classes.
// Canonical disjoint pure triple components of size3/4, other forbidden edges on isolated I, <=8,maxdeg4.
// T is any subset <=3 of I. By relabeling/superset it suffices to forbid first min(3,I).
function run(blocks){
 let I=7-blocks.reduce((s,x)=>s+x,0),pairs=[];for(let i=0;i<I;i++)for(let j=i+1;j<I;j++)pairs.push([i,j]);let adj=new Uint8Array(7).fill(127);for(let i=0;i<7;i++)adj[i]^=1<<i;let off=I;for(let b of blocks){for(let i=off;i<off+b;i++)for(let j=i+1;j<off+b;j++){adj[i]^=1<<j;adj[j]^=1<<i}off+=b}
 const bad=(1<<Math.min(3,I))-1,eligible=127^bad,deg=new Uint8Array(I);let cases=0,steps=0;
 function path(v,used){steps++;if(used===127)return true;let z=adj[v]&~used;while(z){let b=z&-z;z^=b;if(path(31-Math.clz32(b),used|b))return true}return false}
 function verify(){cases++;let ok=false,z=eligible;while(z&&!ok){let b=z&-z;z^=b;ok=path(31-Math.clz32(b),b)}if(!ok)throw Error('OPEN')}
 function rec(j,m){if(j===pairs.length){verify();return}rec(j+1,m);const [a,b]=pairs[j];if(m<8&&deg[a]<4&&deg[b]<4){deg[a]++;deg[b]++;adj[a]^=1<<b;adj[b]^=1<<a;rec(j+1,m+1);adj[a]^=1<<b;adj[b]^=1<<a;deg[a]--;deg[b]--;}}
 rec(0,0);console.log(JSON.stringify({blocks,I,cases,steps}));
}
for(let b of [[],[3],[4],[3,3],[3,4]])run(b);
