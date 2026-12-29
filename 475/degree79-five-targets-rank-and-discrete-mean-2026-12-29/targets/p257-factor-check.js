const records=require('./p257-candidate-polynomials.json');
const p=257,mod=x=>(x%p+p)%p;
function factor(e){let a=e.map((x,j)=>mod((-1)**j*x)),f=[];for(let x=0;x<p;x++){for(;;){if(a.length===1)break;let q=[a[0]];for(let j=1;j<a.length-1;j++)q.push(mod(a[j]+x*q[j-1]));let rem=mod(a[a.length-1]+x*q[q.length-1]);if(rem)break;f.push(x);a=q;}}return {f,remaining:a};}
let count=0,all=[];for(let row of records){let r=factor(row.R),k=factor(row.K);if(JSON.stringify([...new Set(r.f)])!==JSON.stringify(row.rr)||JSON.stringify([...new Set(k.f)])!==JSON.stringify(row.kk))throw Error('root mismatch z='+row.z);if(r.f.length===7&&new Set(r.f).size===7){count++;all.push({z:row.z,roots:r.f,containsInvalid:r.f.includes(255),K:k.f});}}console.log(JSON.stringify({records:records.length,count,all}));
