// Infinite cyclic H=Z, group Z x C_e, residual tail.
let seed=138881;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}
function match(T,B,F){let used=new Set,mid=new Set,X=[];function dfs(i){if(i===B.length)return true;for(let t of T){let y=t+B[i];if(!used.has(t)&&!mid.has(y)&&!F[i].has(y)){used.add(t);mid.add(y);X.push(t);if(dfs(i+1))return true;X.pop();mid.delete(y);used.delete(t);}}return false;}return dfs(0)?X:null;}
let n=20000,eligible=0,labels=0,cyclic=0,constrained=0;
for(let z=0;z<n;z++){let e=5+rnd(6),r=2+rnd(14),m=rnd(Math.min(r-1,4)+1),P=Array.from({length:Math.floor(e/2)},(_,i)=>({c:i+1,B:[]})),A=[],S=new Set;
for(let i=0;i<m;i++){let a=2+rnd(80);while(A.includes(a))a++;A.push(a);S.add(a+',0');S.add((1-a)+',0');}
for(let j=0;j<r-m;j++){let C=P[rnd(P.length)],x=rnd(400)-200,y=1-x,a=x+','+C.c,b=y+','+(e-C.c);if(S.has(a)||S.has(b)){j--;continue;}S.add(a);S.add(b);C.B.push([[x,C.c],[y,e-C.c]]);}
let Q=[[0,0]],k=1+rnd(6);for(let i=0;i<k;i++)Q.push([rnd(200)-100,1+rnd(e-1)]);if(rnd(4)===0)Q.push([-r,0]);let R=Q.slice(1).map(([a,b],i)=>[a-Q[i][0],(b-Q[i][1]+e)%e]),L=R.map(x=>x.join(','));if(L.includes('0,0')||L.some(x=>S.has(x))||new Set(L).size!==L.length||new Set(Q.map(x=>x.join(','))).size!==Q.length)continue;
let F=new Map;for(let [x,c] of Q.slice(1)){if(!c)continue;if(!F.has(c))F.set(c,new Set);F.get(c).add(r+x);}
let C=P.filter(c=>c.B.length).map(c=>{let a=F.get(c.c)??new Set,b=F.get(e-c.c)??new Set;return {...c,F:b.size<a.size?b:a,B:b.size<a.size?c.B.map(p=>p.slice().reverse()):c.B};}),slack=C.reduce((s,c)=>s+c.F.size,0),res=C.filter(c=>!c.F.size).sort((a,b)=>b.B.length-a.B.length)[0];if(!res||res.B.length<slack)continue;
let B=A.slice();for(let x=2;B.length<r;x++)if(!B.includes(x))B.push(x);B.sort((a,b)=>a-b);let slots=Array(r).fill(null);for(let i=0;i<r;i++){if(!A.includes(B[i]))continue;let t=i%2?r-1-Math.floor(i/2):i/2,v=i%2?B[i]:1-B[i];slots[t]=[[v,0],[1-v,0]];}
let free=Array.from({length:r},(_,i)=>i).filter(i=>!slots[i]),left=[];for(let c of C){if(c===res)continue;let T=free.splice(0,c.B.length+c.F.size),b=c.B.map(p=>p[0][0]),X=match(T,b,b.map(()=>c.F));if(!X)throw Error('matching');for(let i=0;i<X.length;i++)slots[X[i]]=c.B[i];left.push(...T.filter(t=>!X.includes(t)));}
let T=free.concat(left),b=res.B.map(p=>p[0][0]),X=match(T,b,b.map(()=>new Set));if(!X)throw Error('res');for(let i=0;i<X.length;i++)slots[X[i]]=res.B[i];
let o=slots.flat().concat(R),a=0,c=0,V=new Set(['0,0']);for(let i=0;i<o.length;i++){a+=o[i][0];c=(c+o[i][1])%e;let v=a+','+c;if(V.has(v)&&!(i===o.length-1&&v==='0,0'))throw Error('collision');V.add(v);}eligible++;labels+=o.length;cyclic+=Q.at(-1)[1]===0;constrained+=slack>0;
}
console.log(JSON.stringify({n,eligible,labels,cyclic,constrained}));