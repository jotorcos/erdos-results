
let cnt=0, yes=0,no=0, controls=0,cutCounts={},first=null,open=null;
const m=(x,p)=>(x%p+p)%p;
for(let p of [13,17,19,23,29,31,43,59])for(let x=1;x<p;x++)for(let d4=1;d4<p;d4++){
 let d2=m(-2*x,p),d3=m(x-d4,p);
 for(let d1=1;d1<p;d1++){
  let D=[d1,d2,d3,d4],T=m(-D.reduce((a,b)=>a+b),p),X=[x,p-x],A=[...D,T,...X];if(A.includes(0)||new Set(A).size!==A.length)continue;
  let S=[0];for(let z of D)S.push(m(S.at(-1)+z,p));if(new Set(S).size!==5)continue;
  let H=new Set(S.slice(1,-1).map(z=>m(z-S.at(-1),p)));if([...X,0].some(z=>m(T+z,p)===0||H.has(m(T+z,p))))continue;
  cnt++;let wit=false;
  for(let y of X)for(let i=1;i<=D.length;i++){
    let DD=[...D.slice(0,i),y,...D.slice(i)],word=[T,X.find(z=>z!==y),...DD];
    let P=[0];for(let z of word)P.push(m(P.at(-1)+z,p));if(P.at(-1)===0&&new Set(P.slice(0,-1)).size===word.length){wit=true;cutCounts[i]=(cutCounts[i]||0)+1;if(!first)first={p,D,T,X,word,i};break}
  }
  if(wit)yes++;else{no++;if(!open)open={p,D,T,X}};
 }
}
text({cnt,yes,no,cutCounts,first,open})
