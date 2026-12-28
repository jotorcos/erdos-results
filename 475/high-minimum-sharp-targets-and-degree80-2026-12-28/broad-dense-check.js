
const mod=(a,p)=>(a%p+p)%p;
function base(p,E,twist=false){let m=(p-1)/2,D=Array.from({length:m},(_,i)=>m-i).filter(v=>!E.includes(v));if(!D.length)return [];let d=D.shift(),W=D.map((v,i)=>i%2?-v:v);if(twist){let V=[0];for(let w of W)V.push(V.at(-1)+w);let k=2*Math.floor(d/3)-1;if(k<1||k+1>=V.length||V[k]!==2*V[k+1])return [];V=[...V.slice(0,k+1).reverse(),...V.slice(k+1)];W=V.slice(1).map((v,i)=>v-V[i])}return [...W,d,...W.slice().reverse().map(v=>-v),-d].map(v=>mod(v,p))}
function verify(A,p){if(!A.length||new Set(A).size!==A.length||A.includes(0))return false;let s=0,S=new Set([0]);for(let i=0;i<A.length;i++){s=mod(s+A[i],p);if(S.has(s)&&!(i===A.length-1&&s===0))return false;S.add(s)}return true}
function key(A,p){let S=new Set(A);return Array.from({length:p-1},(_,i)=>i+1).filter(x=>!S.has(x)).join(',')}

function algebraic(p,E,blocks,d,twist){
let m=(p-1)/2,e=E.length,a=m;while(E.includes(a))a--;let h=m-e-1,N=2*h+2,k=2*Math.floor(a/3)-1;
function rank(v){return m-v-E.filter(x=>x>v).length}
function prefix(l){if(l===0)return 0;let v=a-1;while(E.includes(v))v--;while(rank(v)<l){v--;while(E.includes(v))v--}let breaks=E.filter(x=>x>v&&x<a).sort((a,b)=>b-a),hi=a-1,sum=0,par=0;for(let lo0 of [...breaks,v-1]){let lo=lo0+1,L=hi-lo+1;if(L>0){let s=L%2?hi-(L-1)/2:L/2;sum+=par?-s:s;par=(par+L)%2}hi=lo0-1}return sum}
if(twist&&(k<1||k+1>h||prefix(k)!==2*prefix(k+1)))return null;
function pos(x){let v=Math.min(x,p-x);if(E.includes(v)||v>a)return null;if(v===a)return x===a?h:N-1;
let r=rank(v),positive=r%2===1,wpos=r-1;if(twist&&r<=k+1)positive=!positive;if(twist&&r<=k)wpos=k-r;return (x===v)===positive?wpos:2*h-wpos}
let R=blocks.flatMap((b,j)=>b.length>1||j===d?b:[]),S=[],all=blocks.flat(),seen=new Set();for(let x of all){let u=pos(x);if(u===null||seen.has(u))return null;seen.add(u)}if(all.length!==N)return null;
for(let j=0;j<blocks.length;j++){let b=blocks[j];for(let i=1;i<b.length;i++)if(mod(pos(b[i])-pos(b[i-1]),N)!==1)return null;if(j!==d){let s=mod(b.reduce((a,x)=>a+x,0),p);if(!s||S.includes(s))return null;S.push(s)}}
let D=Array.from({length:p-1},(_,i)=>i+1).filter(x=>!E.includes(Math.min(x,p-x))),targets=blocks.flatMap((b,j)=>b.length>1&&j!==d?[mod(b.reduce((a,x)=>a+x,0),p)]:[]),kept=D.filter(x=>!R.includes(x));let A=kept.concat(targets),c=p-1-A.length;
if(A.length!==S.length||new Set(A).size!==A.length||S.some(x=>!A.includes(x))||c!==2*e+R.length-targets.length||R.length>2*c||e>c/2)return null;return key(A,p)
}

function enumerate(p,twist){let result=new Map(),old=new Set(),counts={paths:0,restore:0,algebraic:0,badMutations:0};let m=(p-1)/2;
for(let e=0;e<1<<m;e++){let E=Array.from({length:m},(_,i)=>i+1).filter((x,i)=>e>>i&1),B=base(p,E,twist),N=B.length;if(!N)continue;
for(let mask=1;mask<1<<N;mask++){let i=0;while(!(mask>>i&1))i++;let blocks=[];for(let j=0;j<N;j++){let v=(i+j)%N;if(mask>>v&1)blocks.push([]);blocks.at(-1).push(B[v])}
let sum=blocks.map(b=>mod(b.reduce((a,x)=>a+x,0),p));
for(let d=-1;d<blocks.length;d++){
let A=d<0?sum:sum.slice(d+1).concat(sum.slice(0,d));if(!A.length||p-1-A.length>5||A.includes(0)||new Set(A).size!==A.length)continue;if(!verify(A,p))throw Error("bad direct order");
let k=key(A,p);if(!k)continue;if(algebraic(p,E,blocks,d,twist)!==k)throw Error('algebraic discrepancy');counts.algebraic++;let bad=blocks.map(b=>b.slice());bad[0][0]=bad[0].length>1?bad[0][1]:bad[1]?.[0]??0;if(algebraic(p,E,bad,d,twist)!==null)throw Error('bad mutation passed');counts.badMutations++;let R=blocks.flatMap((b,j)=>b.length>1||j===d?b:[]),S=new Set(A);let re=R.some(x=>S.has(x));counts.paths++;if(re)counts.restore++;if(!re)old.add(k);if(!result.has(k))result.set(k,{A,E,R,blocks,d,re});
}}
}
return {result,old,counts}}
function independent(p,twist){let out=new Set(),m=(p-1)/2;for(let e=0;e<1<<m;e++){let E=Array.from({length:m},(_,i)=>i+1).filter((x,i)=>e>>i&1),B=base(p,E,twist),N=B.length;if(!N)continue;
function rec(i,seq,removed){if(i===N){if(seq.length&&p-1-seq.length<=5&&verify(seq,p)){let k=key(seq,p);if(k)out.add(k)}return}
let s=0;for(let j=i;j<N;j++){s=mod(s+B[j],p);if(s&&!seq.includes(s))rec(j+1,[...seq,s],removed);if(!removed&&i===0)rec(j+1,seq,true)}
}
for(let j=0;j<N;j++){B.push(B.shift());rec(0,[],false)}
}return out}
function closure(S,p){let out=new Set(),gcd=(a,b)=>b?gcd(b,a%b):a;for(let C of S)for(let u=1;u<p;u++)if(gcd(u,p)===1)out.add(C.split(',').map(x=>mod(+x*u,p)).sort((a,b)=>a-b).join(','));return out}
for(let p of [7,9,11,13,15]){let a=enumerate(p,false),b=enumerate(p,true),old=closure(a.old,p),broad=closure(a.result.keys(),p),twistBroad=closure(b.result.keys(),p);
if(p<=15){for(let [z,t] of [[a,false],[b,true]]){let o=independent(p,t);if(o.size!==z.result.size||[...o].some(k=>!z.result.has(k)))throw Error("enumerator discrepancy "+p)}}
let strict=[...a.result.keys()].filter(k=>!old.has(k)),strictTwist=[...b.result.keys()].filter(k=>!broad.has(k));
console.log(JSON.stringify({p,ordinary:a.result.size,ordinaryOld:a.old.size,twist:b.result.size,oldDilated:old.size,broadDilated:broad.size,twistBroad:twistBroad.size,strict:strict.length,strictTwist:strictTwist.length,example:strict.length?{C:strict[0],...a.result.get(strict[0])}:null,exampleTwist:strictTwist.length?{C:strictTwist[0],...b.result.get(strictTwist[0])}:null,counts:a.counts,twistCounts:b.counts,oldStrictExampleNowBroad:p===13?broad.has("2,4,8"):null}))
}
