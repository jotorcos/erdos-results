
let seed=98451;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
let tests=0,comparisons=0,strict=0,negative=0;
for(let z=0;z<18000;z++){let t=1+rnd(7),old=t,Y=Array.from({length:t},(_,i)=>i),D=Y.map(i=>Y.concat(old).filter(j=>i===j||rnd(5)<2)),seen=new Set([old]),Q=[old];
for(let i=0;i<Q.length;i++)for(let y of Y)if(!seen.has(y)&&D[y].includes(Q[i])){seen.add(y);Q.push(y)}
for(let y of Y){let target=Y.filter(v=>v!==y).concat(old);let used=new Set;function visit(i){if(i===t)return true;for(let v of target)if(!used.has(v)&&D[i].includes(v)){used.add(v);if(visit(i+1))return true;used.delete(v)}return false}let b=visit(0);if(b!==seen.has(y))throw Error('reachability');comparisons++;if(b&&!D[y].includes(old))strict++;if(!b)negative++}tests++}
console.log(JSON.stringify({tests,comparisons,strict,negative}));