// Literal slot construction with disjoint absolute orbits, every selected index.
// Tests algebra and combinatorics (not probability at giant N).
const p=10007,M=x=>(x%p+p)%p,abs=x=>Math.min(M(x),M(-x));let tested=0,triples=0,slots=0,largest=0;
for(let d=1;d<=40;d++)for(let trial=0;trial<20;trial++){
 let total=1000+trial*97, P=[],used=new Set();
 for(let a=1;P.length<d;a++){let b=M(total-a),aa=abs(a),bb=abs(b);if(!aa||!bb||aa===bb||used.has(aa)||used.has(bb))continue;P.push([a,b]);used.add(aa);used.add(bb)}
 function claim(f){for(let t=0;t<p;t++){let labs=f(t),orbs=labs.map(abs);if(orbs.some(x=>x===0||used.has(x))||new Set(orbs).size!==orbs.length)continue;for(let x of orbs)used.add(x);return labs}throw 'failed claim'}
 let [u,...r]=claim(t=>[t,...P.map(([a])=>M(-a-t))]),[v,...z]=claim(t=>[t,...P.map(([,b])=>M(-b-t))]);
 // pair switches on C-role pairs translated back to A,B in cyclic role order
 let W=[];for(let i=0;i<d-1;i++){let a=r[i],b=z[i],c=r[i+1],e=z[i+1];let w=claim(t=>[t,M(t+a-e),M(-a-t),M(-c-t)]);W.push(w)}
 let aux=[[],[u,v],[...r,...z]];for(let [s,t,x,y] of W){aux[0].push(s,t);aux[1].push(x,y)}
 largest=Math.max(largest,aux.reduce((a,b)=>a+b.length,0));slots++;
 for(let i=0;i<d;i++){let T=[[P[i][0],u,r[i]],[P[i][1],v,z[i]]];for(let j=0;j<d-1;j++){let [s,t,x,y]=W[j];if(j<i)T.push([s,x,r[j]],[t,y,z[j]]);else T.push([s,y,r[j+1]],[t,x,z[j+1]])}
 let expected=[[...aux[0],...P[i]],aux[1],aux[2]];
 for(let k=0;k<3;k++){let actual=T.map(q=>q[k]);if(new Set(actual).size!==actual.length||actual.length!==expected[k].length||actual.some(x=>!expected[k].includes(x)))throw 'cover'}
 if(T.some(q=>M(q.reduce((a,b)=>a+b,0))))throw 'sum';
 tested++;triples+=T.length;
 }
}
text({slots,tested,triples,largest});