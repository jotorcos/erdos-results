// Supplementary tests of direct symmetric-cycle merging, not a proof.
function experiment(p){
const m=(p-1)/2, mod=v=>(v%p+p)%p,inv=Array(p);for(let a=1;a<p;a++)if(!inv[a])for(let b=1;b<p;b++)if(a*b%p===1){inv[a]=b;inv[b]=a;break;}
function base(C){const ds=[];for(let i=m;i>=1;i--)if(!C.includes(i)&&!C.includes(p-i))ds.push(i);if(!ds.length)return [];const [d,...rest]=ds,w=rest.map((v,i)=>i%2?-v:v);return [...w,d,...w.slice().reverse().map(v=>-v),-d].map(mod)}
function check(o,C){if(o.length!==p-1-C.length||new Set(o).size!==o.length||o.some(v=>!v||C.includes(v)))throw Error("membership");let s=0;const pref=new Set();for(const x of o){s=mod(s+x);if(pref.has(s))throw Error("collision");pref.add(s);}if(s)throw Error("nonzero total")}
function merge(o,x,y){const i=o.findIndex((v,i)=>(v===x&&o[(i+1)%o.length]===y)||(v===y&&o[(i+1)%o.length]===x));if(i<0)return null;return [mod(x+y),...o.slice(i).concat(o.slice(0,i)).slice(2)]}
function solve(C){if(C.every(x=>C.includes(p-x)))return base(C);
if(C.length===3){let [x,y,z]=C,u=inv[p-z],c=C.map(t=>mod(t*u)),o=base([1,p-1]);for(const sign of [1,-1]){const r=merge(o.map(x=>mod(sign*x)),c[0],c[1]);if(r)return r.map(t=>mod(t*inv[u]));}throw Error("no triple merge")}
for(let j=1;j<4;j++){const x=C[0],y=C[j],s=mod(x+y);if(!s||C.includes(s)||C.includes(p-s))continue;const u=inv[p-s], D=C.map(t=>mod(t*u));const [a,b]=D.filter((v,k)=>k!==0&&k!==j);
for(const sign of [1,-1]){let o=base([1,p-1]).map(v=>mod(sign*v));o=merge(o,D[0],D[j]);if(!o)continue;o=merge(o,a,b);if(o)return o.map(v=>mod(v*inv[u]));}throw Error("admissible failed "+p+" "+C);}
throw Error("no partition "+p+" "+C);}
function canon(C){return C.every(u=>{const d=C.map(x=>mod(x*inv[u])).sort((a,b)=>a-b);for(let i=0;i<C.length;i++)if(d[i]!==C[i])return d[i]>C[i];return true;})}
let triples=0,quartets=0,raw3=0,raw4=0;
for(let b=2;b<p;b++){const c=mod(-1-b);if(c<=b)continue;const C=[1,b,c];raw3++;if(!canon(C))continue;check(solve(C),C);triples++;}
for(let b=2;b<p;b++)for(let c=b+1;c<p;c++){const d=mod(-1-b-c);if(d<=c)continue;const C=[1,b,c,d];raw4++;if(!canon(C))continue;check(solve(C),C);quartets++;}
return {p,triples,quartets,raw3,raw4}
}
function main(){let triples=0,quartets=0,primes=0;for(let p=7;p<=211;p+=2){if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(d=>p%d===0))continue;const r=experiment(p);triples+=r.triples;quartets+=r.quartets;primes++;}return {primes,triples,quartets};}
console.log(JSON.stringify(main()));
