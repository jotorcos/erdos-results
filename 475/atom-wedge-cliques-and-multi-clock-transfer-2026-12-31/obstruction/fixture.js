// independent literal audit F13 example, no mask/event generator from search.js
const p=13,D=[2,4,7],B=[11,6,8,9,5],P=[[2,4,7],[2,7,4],[4,2,7],[4,7,2],[7,2,4],[7,4,2]];
function count(word){let V=[0];for(let i=0;i<word.length-1;i++)V.push((V[V.length-1]+word[i])%p);let c=0;for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)if(V[i]===V[j])c++;return c}
function layout(mask,b,d){let x=0,y=0;return Array.from({length:8},(_,i)=>mask[i]?b[x++]:d[y++])}
let cnt=0,min=Infinity,max=0,hist={},solutions=0,allWords=0;for(let mask=0;mask<256;mask++){const a=Array.from({length:8},(_,i)=>(mask>>i)&1);if(!a[0]||a.reduce((x,y)=>x+y)!==5)continue;let transitions=a.filter((x,i)=>x!==a[(i+1)%8]).length;if(transitions<=2)continue;for(let r=0;r<5;r++){const b=B.slice(r).concat(B.slice(0,r));let s=0;for(let d of P){let c=count(layout(a,b,d));s+=c;solutions+=c===0?1:0;allWords++}cnt++;min=Math.min(min,s);max=Math.max(max,s);hist[s]=(hist[s]||0)+1}}
const a=[1,1,0,1,1,0,1,0],words=P.map(d=>layout(a,B,d));const collisionLists=words.map(w=>{let V=[0];for(let i=0;i<w.length-1;i++)V.push((V[V.length-1]+w[i])%p);let e=[];for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)if(V[i]===V[j])e.push(i+':'+j);return e});
text(JSON.stringify({cnt,min,max,hist,allWords,solutions,words,collisionLists},null,2));
