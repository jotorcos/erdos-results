function dense(){
let rows=0,labels=0,mut=0;
for(let c=3;c<=120;c++){let q,I,J;
if(c%2){q=(c-1)/2;I=Array.from({length:2*q},(_,i)=>q+1+i);J=[]}
else if(c%4===0){q=c/4;I=Array.from({length:2*q},(_,i)=>q+1+i);J=Array.from({length:2*q},(_,i)=>3*q+1+i)}
else{q=(c+2)/4;I=Array.from({length:2*q-1},(_,i)=>q-1+i).filter(x=>x!==q);J=Array.from({length:2*q},(_,i)=>3*q-2+i)}
for(let m of [5*q+1,5*q+2,5*q+11,8*q+9])for(let sign of [1,-1]){
let P=2*m+1,mod=x=>(x%P+P)%P,base=[];for(let i=m-1;i>=1;i--)if(i!==q)base.push(i*((base.length%2)?-1:1));let S=[...base,m,...base.slice().reverse().map(x=>-x),-m],C=I.map((x,i)=>x*sign*(i%2?-1:1)),D=J.map((x,i)=>-x*sign*(i%2?-1:1)),R=[C,D].filter(x=>x.length),omitted=[...C,...D];if(!D.length)omitted.push(sign*q);
if(omitted.length!==c||new Set(omitted.map(Math.abs)).size!==c||omitted.reduce((a,b)=>a+b,0)!==0)throw Error('C');
let cuts=new Map(),skip=new Set;
for(let B of R){let start=S.findIndex((x,i)=>i+B.length<=S.length&&S.slice(i,i+B.length).every(y=>B.includes(y)));if(start<0)throw Error('missing');cuts.set(start,B.reduce((a,b)=>a+b,0));for(let i=start+1;i<start+B.length;i++)skip.add(i)}
let O=S.flatMap((x,i)=>skip.has(i)?[]:[cuts.get(i)??x]).map(mod);let want=new Set(Array.from({length:P-1},(_,i)=>i+1).filter(x=>!omitted.map(mod).includes(x)));function verify(o){if(o.length!==want.size||new Set(o).size!==o.length||o.some(x=>!want.has(x)))return false;let set=new Set(),a=0;for(let x of o){a=mod(a+x);if(set.has(a))return false;set.add(a)}return a===0}if(!verify(O))throw Error('order');rows++;labels+=O.length;let B=O.slice();B[0]=B[1];if(verify(B))throw Error('mutation');mut++}
}return{rows,labels,mut}}
console.log(JSON.stringify(dense(),null,2));
