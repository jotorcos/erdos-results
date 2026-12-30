function assert(x,m){if(!x)throw Error(m)}
let seed=338133;function rand(q){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%q}
let total=0,partial=0,good=0,negative=0,partition=0;
for(let [n,m] of [[6,1],[9,1],[12,1],[15,1],[21,1],[2,2],[3,3],[4,4],[2,6],[3,9],[5,5],[6,6]]){let q=n*m;const add=(x,y)=>(x%n+y%n)%n+n*((Math.floor(x/n)+Math.floor(y/n))%m),neg=x=>(n-x%n)%n+n*((m-Math.floor(x/n))%m);
for(let it=0;it<3000;it++){let a=1+rand(q-1),b=1+rand(q-1),c=neg(add(a,b)),D=[a,b,c];if(!c||new Set(D).size!==3)continue;
let U=new Set();for(let x=0;x<q;x++)if(rand(101)<1+it%101)U.add(x);if(!U.size)continue;total++;
let K=new Set([0]),Q=[0];for(let i=0;i<Q.length;i++)for(let d of D){let y=add(Q[i],d);if(!K.has(y)){K.add(y);Q.push(y)}}
let seen=new Set();for(let t=0;t<q;t++){if(seen.has(t))continue;let C=[...K].map(x=>add(x,t));C.forEach(x=>seen.add(x));let CU=C.filter(x=>U.has(x)),H=new Set(C.filter(x=>!U.has(x)));if(!CU.length){partition++;continue}partial++;
let ok=CU.some(v=>D.some(d=>D.some(e=>d!==e&&H.has(add(v,d))&&H.has(add(v,neg(e))))));let edge=[...H].some(x=>D.some(d=>H.has(add(x,d))));assert(ok===edge,'group iff');if(ok)good++;else{negative++;assert(H.size*3<=K.size,'group density')}}
}}
console.log(JSON.stringify({total,partial,good,negative,partition}))