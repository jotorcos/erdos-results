console.log(JSON.stringify((()=>{
let cases=0,yes=0,no=0;
function select(D){function go(i,S){if(i===D.length)return true;for(let x of D[i])if(!S.has(x)){S.add(x);if(go(i+1,S))return true;S.delete(x)}return false}return go(0,new Set())}
function forest(D,h){if(D.some(a=>!a.length))return false;let P=Array.from({length:h},(_,i)=>i);
 function root(i){while(P[i]!==i)i=P[i];return i}
 for(let d of D)if(d.length===2)P[root(d[0])]=root(d[1]);let V=Array(h).fill(0),E=Array(h).fill(0);for(let i=0;i<h;i++)V[root(i)]++;for(let d of D)E[root(d[0])]++;
 return E.every((n,i)=>n<=V[i])}
for(let h=1;h<=4;h++){let domains=[[]];for(let i=0;i<h;i++){domains.push([i]);for(let j=i+1;j<h;j++)domains.push([i,j])}
 function go(D,k){if(D.length===k){cases++;let a=select(D),b=forest(D,h);if(a!==b)throw Error('mismatch');if(a)yes++;else no++;return}
 for(let d of domains)go(D.concat([d]),k)}for(let k=1;k<=5;k++)go([],k)}
return {cases,yes,no};})(),null,2));
