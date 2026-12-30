function run(){
let seed=124871;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
let res={exact:0,random:0,triangleGraph:0,triangleEligible:0,pairGraph:0,pairEligible:0,lowerFailures:[],checks:0};let rows={};
function validate(A,p,kind){
let n=A.length, mod=x=>(x%p+p)%p,S=new Set(A);let row=rows[p]??=( {exact:0,random:0,pairEligible:0,pairGraph:0,triangleEligible:0,triangleGraph:0} );res[kind]++;row[kind]++;
function connected(l,adj){let q=[0],seen=new Set(q);for(let i=0;i<q.length;i++)for(let j=0;j<l;j++)if(!seen.has(j)&&adj(q[i],j)){seen.add(j);q.push(j)}return q.length===l}
for(let s=1;s<p;s++){let P=A.filter(a=>S.has(mod(s-a))&&a<mod(s-a)).map(a=>[a,mod(s-a)]),Q=A.filter(a=>S.has(mod(-s-a))&&a<mod(-s-a)).map(a=>[a,mod(-s-a)]);let ok=connected(P.length+Q.length,(i,j)=>{if((i<P.length)===(j<P.length))return false;let u=i<P.length?P[i]:P[j],v=i<P.length?Q[j-P.length]:Q[i-P.length];return u.every(a=>!v.includes(a))});res.pairGraph++;row.pairGraph++;if(2*n-p>=9){res.pairEligible++;row.pairEligible++;if(!ok)throw Error('pair graph');}if(!ok&&2*n-p>=7&&res.lowerFailures.length<10)res.lowerFailures.push({p,A,s,P,Q})}
if(3*n-2*p>=14){res.triangleEligible++;row.triangleEligible++;for(let x=1;x<p;x++){let T=A.filter(a=>S.has(mod(a+x)));if(!connected(T.length,(i,j)=>{let a=T[i],b=T[j],c=mod(-a-b-x);let literal=S.has(c)&&new Set([mod(a+x),b,c]).size===3&&new Set([a,mod(b+x),c]).size===3;let alg=S.has(c)&&![a+x,a-x,-2*a-2*x,-2*a-x,mod(-(a+x)*(p+1)/2),mod(-(a+2*x)*(p+1)/2)].map(mod).includes(b);if(literal!==alg)throw Error('formula');res.checks++;return literal}))throw Error('triangle graph');res.triangleGraph++;row.triangleGraph++}}
}
for(let p of [11,13,17,19])for(let mask=1;mask<(1<<(p-1));mask++){let A=[];for(let i=1;i<p;i++)if(mask>>(i-1)&1)A.push(i);if(2*A.length-p>=7)validate(A,p,'exact')}
for(let p of [23,29,31,43,59,101,211])for(let delta of [7,9,11,Math.ceil(p/3)+14,Math.ceil(p/2)]){let n=Math.min(p-1,Math.ceil((p+delta)/2));for(let k=0;k<100;k++){let A=Array.from({length:p-1},(_,i)=>i+1);for(let j=A.length-1;j>0;j--){let i=Math.floor(rnd()*(j+1));[A[i],A[j]]=[A[j],A[i]]}validate(A.slice(0,n).sort((a,b)=>a-b),p,'random')}}
return {res,rows}
} console.log(JSON.stringify(run(),null,2))