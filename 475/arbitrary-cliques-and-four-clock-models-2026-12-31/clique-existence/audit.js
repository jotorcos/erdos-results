// independent literal oracle for clique consequences; direct ternary assignment, no atom wedge graph.
function ord(A,p){let res=[],seen=new Set;function go(w,s,R){if(!R.length){res.push(w);return}for(let i=0;i<R.length;i++){let t=(s+R[i])%p;if(R.length===1?t!==0:(t===0||seen.has(t)))continue;seen.add(t);go(w.concat(R[i]),t,R.filter((_,k)=>k!==i));seen.delete(t)}}go([],0,A);return res}
let m=0xE42B52AF;function r(){m^=m<<13;m^=m>>>17;m^=m<<5;return m>>>0}
let stats={sets:0,pairTests:0,cliques:0,spokeCases:0,contractedCycles:0,expandedCycles:0,closureBoundChecks:0,actualAtomIsolation:0};
for(let p of [7,11,13,17,19])for(let rep=0;rep<250;rep++){
 let A=[],n=3+r()%6; if(n>=p)n=p-1;while(A.length<n-1){let x=1+r()%(p-1);if(!A.includes(x))A.push(x)}let x=(p-A.reduce((a,b)=>a+b,0)%p)%p;if(!x||A.includes(x))continue;A.push(x);stats.sets++;
 const subset=[];for(let i=0;i<1<<n;i++)subset.push(A.filter((_,j)=>i&(1<<j)));const sum=a=>a.reduce((a,b)=>a+b,0)%p;
 const comp=new Set;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let R=A.filter((_,k)=>k!==i&&k!==j),bad=false;function ternary(k,a,b){if(bad)return;if(k===R.length){if(a===b&&(a===(p-A[i])%p||a===(p-A[j])%p))bad=true;return}ternary(k+1,a,b);ternary(k+1,(a+R[k])%p,b);ternary(k+1,a,(b+R[k])%p)}ternary(0,0,0);stats.pairTests++;if(!bad)comp.add(A[i]+","+A[j]),comp.add(A[j]+","+A[i]);}
 const atoms=subset.filter(Q=>Q.length&&!sum(Q)&&!subset.some(S=>S.length&&S.length<Q.length&&!sum(S)&&S.every(x=>Q.includes(x))));
 for(let Q of subset){if(Q.length<2||!Q.every(x=>Q.every(y=>x===y||comp.has(x+","+y))))continue;stats.cliques++;
 const internal=atoms.filter(D=>D.every(x=>Q.includes(x)));
 if(!internal.length || (internal.length===1&&internal[0].length===Q.length&&Q.length>=3)){
 let ss=new Set(subset.filter(S=>S.every(x=>Q.includes(x))).map(sum));if(ss.size<Math.min(p,1+Q.length*(Q.length+1)/2))throw Error("Balandraud bound");stats.closureBoundChecks++;
 }
 if(internal.length===1&&internal[0].length===Q.length&&Q.length>=3&&Q.every(x=>A.includes(p-x))){for(let x of Q)for(let y of A)if(x!==y&&!Q.includes(y)&&y!==p-x&&comp.has(x+","+y))throw Error("isolated atom");stats.actualAtomIsolation++}
 if(!internal.length || internal.some(D=>D.length===Q.length))continue;
 let D=internal.sort((a,b)=>a.length-b.length)[0];for(let z of Q.filter(x=>!D.includes(x))){let U=D.concat(z),R=A.filter(x=>!U.includes(x));if(subset.some(S=>S.includes(z)&&S.every(x=>U.includes(x))&&!sum(S)))throw Error("separator");stats.spokeCases++;if(R.length>5)continue;
 // independently test every proper contracted cycle, t=z anchored first, arbitrary permutation of R
 for(let w of ord([z,...R],p).filter(w=>w[0]===z)){
 stats.contractedCycles++;let occ=new Set([0]);let s=z;occ.add(s);for(let t of w.slice(1)){s=(s+t)%p;occ.add(s)}
 function exp(B,s=0,V=new Set([0])){if(!B.length)return true;for(let x of B){let t=(s+x)%p;if(B.length>1&&(V.has(t)||occ.has(t)))continue;if(B.length===1&&t!==z)continue;if(exp(B.filter(y=>y!==x),t,new Set([...V,t])))return true}return false}
 if(!exp(U))throw Error("literal expansion");stats.expandedCycles++;
 }
 }
 }
}
console.log(JSON.stringify(stats));
