// Direct literal independent verification of cactus fixture.
const p=13,D=[1,2,3,7],B=[11,10,5],L=[-1,0,-2,1,-3,2,3],perm=[];
function rec(a){if(a.length===4){perm.push(a);return}for(let x of D)if(!a.includes(x))rec(a.concat(x))}rec([]);
let ev=[[1,2],[1,4],[3,3],[2,4],[6,9],[12,9],[8,2]],edges=[[2,0],[3,0],[4,0],[1,4],[5,0],[6,3]],extra=[5,1],cycle=[5,0,4,1],raw=0,forest=0,cactus=0,good=0,hist={},witnesses=[];
for(let a of perm){let word=L.map(i=>i<0?B[-i-1]:a[i]),V=[0];for(let i=0;i<word.length-1;i++)V.push((V[V.length-1]+word[i])%p);let c=0;for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)if(V[i]===V[j])c++;const b=ev.map(([I,S])=>a.filter((x,i)=>I>>i&1).sort((a,b)=>a-b).join()==D.filter((x,i)=>S>>i&1).sort((a,b)=>a-b).join());let m=b.filter(Boolean).length,e=edges.filter(([i,j])=>b[i]&&b[j]).length,g=(b[extra[0]]&&b[extra[1]]?1:0)-(cycle.every(i=>b[i])?1:0);if(c!==m||m-e-g<(m>0?1:0))throw Error('wrong');raw+=m;forest+=m-e;cactus+=m-e-g;hist[c]=(hist[c]||0)+1;if(c===0){good++;witnesses.push(word)}}
text(JSON.stringify({raw,forest,cactus,good,hist,witnesses},null,2))
