const mod=(a,q)=>(a%q+q)%q;
function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true}
function source(q){let p=q-1;while(!prime(p))p--;return p}
function check(V,q){let s=0,S=new Set;for(let v of V){s=mod(s+v,q);if(S.has(s))return false;S.add(s)}return true}
function build(q,E){let p=source(q),out=[1,2],first=E.filter(b=>b%4===2).sort((a,b)=>a-b),second=E.filter(a=>a%4===0).sort((a,b)=>b-a),m=(q-1)/2,k=E.length;
for(let b of first)out.push(q+2-b,b);for(let a of second)out.push(a,q+2-a);
let labels=[1,2,...E.flatMap(a=>[a,q+2-a])].sort((a,b)=>a-b);
if(new Set(out).size!==2*k+2||JSON.stringify(labels)!==JSON.stringify(out.slice().sort((a,b)=>a-b))||!check(out,q))throw Error('target '+q+' '+E);
let compressed=[1,...Array(k+1).fill(2)],model=[p-k-1,...Array(k+1).fill(1)];
if(model[0]<1||!check(compressed,q)||!check(model,p)||model.reduce((a,b)=>a+b,0)!==p)throw Error('model');
let S=new Set, s=0;for(let x of out){s=mod(s+x,q);S.add(s)}if(S.size!==out.length)throw Error('prefix');
return {q,p,k,out,compressed,model}}
let exact=0,random=0,full=0,dense=0,holes0=0,fixture=null,fullRows=[];let seed=734375;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
for(let q=3;q<=35;q+=2){let E=Array.from({length:(q-3)/2},(_,i)=>2*i+4);for(let mask=0;mask<2**E.length;mask++){let selected=E.filter((a,i)=>mask>>i&1),r=build(q,selected);exact++;if(r.out.length>=r.p)dense++;if(r.out.length<q-1){let s=0;for(let a of r.out){s=mod(s+a,q);if(!s){holes0++;break}}}if(selected.length===E.length&&q===11)fixture=r}}
for(let q=37;q<=1001;q+=2){let E=Array.from({length:(q-3)/2},(_,i)=>2*i+4);let r=build(q,E);full++;if(fullRows.length<4)fullRows.push(r);for(let t=0;t<40;t++){let selected=E.filter(a=>rnd()%11<(t%11));let r=build(q,selected);random++;if(r.out.length>=r.p)dense++}}
console.log(JSON.stringify({exact,random,full,dense,holes0,fixture,fullRows},null,2));