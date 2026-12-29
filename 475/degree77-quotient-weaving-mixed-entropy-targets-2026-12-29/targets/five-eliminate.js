console.log(JSON.stringify((() => {
const A=[[1,1,-1,2],[1,1,1,0],[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[0,1,-1,1],[2,1,0,1]], M=[3,29,102,168,208];
let primes=new Set;let max=0;function note(v){let x=Math.abs(v);max=Math.max(max,x);for(let d=2;d*d<=x;d++)if(x%d===0){primes.add(d);while(x%d===0)x/=d;}if(x>1)primes.add(x);}
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),zero=v=>v.every(x=>x===0),gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),norm=v=>{let g=v.reduce(gcd,0);if(!g)return v;note(g);if(v.find(x=>x!==0)<0)g=-g;return v.map(x=>x/g)};
const S=[[0,0,0,0]];for(let i=1;i<256;i++){let b=i&-i;S[i]=add(S[i^b],A[Math.log2(b)])}
let F=[];for(let P=1;P<256;P++){if((P.toString(2).match(/1/g)||[]).length===2&&!M.some(m=>(m&P)===P&&m!==P))F.push(S[P]);}
let forbidden=[];for(let P=1;P<256;P++){forbidden.push(S[P]);if(!M.includes(P))forbidden.push(sub(S[P],S[3]));}for(let i=0;i<8;i++){for(let j=i+1;j<8;j++)forbidden.push(sub(A[i],A[j]));for(let f of F){forbidden.push(sub(f,A[i]));forbidden.push(sub(f,S[255^(1<<i)]));}}
let fb=[...new Map(forbidden.map(v=>[String(norm(v)),norm(v)])).values()];
function run(p=0){
let stats={nodes:0,reject:0,ends:0,ranks:{},example:null};
const mod=x=>p?((x%p)+p)%p:x, normalize=v=>p?v.map(mod):norm(v);
function reduce(v,B){v=normalize(v);for(let r of B){let k=r.findIndex(x=>x!==0);if(v[k]) {note(r[k]);v=normalize(v.map((x,i)=>mod(x*r[k]-v[k]*r[i])));}}return v;}
function insert(v,B){v=reduce(v,B);if(zero(v))return B;let k=v.findIndex(x=>x!==0);return [...B,v].sort((a,b)=>a.findIndex(x=>x!==0)-b.findIndex(x=>x!==0));}
function rec(i,groups,B){stats.nodes++;if(groups.length>6)return;if(fb.some(v=>zero(reduce(v,B)))){stats.reject++;return;}if(i===F.length){stats.ends++;stats.ranks[B.length]=(stats.ranks[B.length]||0)+1;stats.example??={B,groups};return;}
for(let k=0;k<groups.length;k++)rec(i+1,groups,insert(sub(F[i],F[groups[k]]),B));if(groups.length<6)rec(i+1,[...groups,i],B);
}
rec(0,[],[]);return stats;
}
let result=run(), genericFactors=[...primes].sort((a,b)=>a-b),genericMax=max;let exceptions=genericFactors.filter(p=>p>53).map(p=>[p,run(p)]);return {F,forbidden:fb.length,result,max:genericMax,primes:genericFactors,exceptions}
})(),null,2));
