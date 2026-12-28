
function census(A,p){let Z=[],zeros=[];for(let m=1;m<(1<<A.length);m++){let s=A.reduce((a,x,i)=>a+((m&(1<<i))?x:0),0)%p;if(!s){zeros.push(m);if(!Z.some(x=>(x&m)===x))Z.push(m)}}return {Z,zeros}}
function prefix(A,p){let s=0,S=[0];for(let x of A)S.push(s=(s+x)%p);return S}
function strong(A,p){let S=prefix(A,p);return new Set(S).size===S.length}
function cyclic(A,p){let S=prefix(A,p);return S[S.length-1]===0&&new Set(S.slice(0,-1)).size===A.length}
let A=[5,10,13,6,15,16,8],{Z}=census(A,17),inc=A.map((x,i)=>Z.reduce((s,m,j)=>s|((m&(1<<i))?1<<j:0),0));let P=[];for(let E of Z)for(let F of Z)if((E&2)&&(F&16)&&(E===F||!(E&F)))P.push([E,F,E|F]);if(inc.some((a,i)=>inc.some((b,j)=>i!==j&&(a&b)===a))||P.some(([,,m])=>(m&68)!==68)||Z.some(m=>!(m&7)||!(m&120)))throw Error('joint');let o=[13,5,10,15,6,16,8];if(!strong(o,17))throw Error('joint prefix');
let B=[6,4,1,9,11,14],t=10,p=15,Q=census([...B,t],p),U=Q.Z.filter(m=>m&64).map(m=>m^64);if(!cyclic(B,p)||U.length!==3||U.some((u,i)=>U.slice(i+1).some(v=>u&v))||Math.max(...Array.from({length:7},(_,i)=>Q.Z.filter(m=>m&(1<<i)).length))>3)throw Error('scope');
function insert(c){let a=[];for(let i=0;i<c.length;i++)for(let k=1;k<c.length;k++){let d=c.slice(i).concat(c.slice(0,i));d.splice(k,0,t);if(strong(d,p))a.push(d)}return a}
function sw(c,i){let a=[...c],j=(i+1)%c.length;[a[i],a[j]]=[a[j],a[i]];return a}
if(insert(B).length)throw Error('original');let single=[];for(let i=0;i<6;i++){if(!cyclic(sw(B,i),p)||insert(sw(B,i)).length)throw Error('one swap');single.push(i)}
let two=[];for(let i=0;i<6;i++)for(let j=0;j<6;j++){let C=sw(sw(B,i),j);if(cyclic(C,p)&&insert(C).length)two.push({i,j,count:insert(C).length,first:insert(C)[0]})}
console.log(JSON.stringify({F17:{atoms:Z,inc,compatible:P,prefix:prefix(o,17)},C15:{atoms:Q.Z,zeroMasks:Q.zeros,tails:U,oneSwapFailures:single,twoSwapSuccesses:two}}));
