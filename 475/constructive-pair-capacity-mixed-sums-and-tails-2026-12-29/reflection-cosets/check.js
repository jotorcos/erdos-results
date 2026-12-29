console.log(JSON.stringify((function(){
// Phase135 mixed reflection capacity test; Node.js or V8 Function.
const mod=(x,q)=>(x%q+q)%q;
function cyclic(q,reps){
 const r=reps.length,out=[];
 for(let i=0;i<r;i++){let j=i>>1,a=reps[i],v=i%2?a:q+1-a,u=i%2?r-1-j:j;out.push({a,u,v,y:u+v})}
 return out
}
function place(q,r,A,weak){
 const m=A.length,h=(q-1)/2;
 if(r+m>q-(weak?0:1))return null;
 let dual=r>h, k=dual?q-r-(weak&&r+m===q?0:1):Math.min(r,h-1);
 if(k===0)return [];
 let B=A.slice();for(let a=2;B.length<k&&a<=h;a++)if(!B.includes(a))B.push(a);
 B.sort((a,b)=>a-b); if(B.length!==k)throw Error('padding');
 let d=weak&&r+m===q?0:1;
 return cyclic(q,B).filter(e=>A.includes(e.a)).map(e=>dual?{t:mod(-e.y-d,q),v:e.v,x:mod(-e.u-d,q),a:e.a}:{t:e.u,v:e.v,x:e.y,a:e.a});
}
function verifyLocal(q,r,A,weak,P){
 if(!P||P.length!==A.length)return false;
 let S=new Set(),T=new Set(),I=new Set();
 for(let {t,v,x,a} of P){
 if(t<0||t>=r||S.has(t)||T.has(x)||I.has(a)||!A.includes(a)|| (v!==a&&v!==q+1-a)||mod(t+v,q)!==x||((!weak||x!==0)&&x<=r))return false;
 S.add(t);T.add(x);I.add(a)
 }return true
}
function brute(q,r,A,weak){
 if(r>q||r===q&&!weak)return false;
 function dfs(i,S,T){if(i===A.length)return true;for(let t=0;t<r;t++)if(!(S>>t&1))for(let v of [A[i],q+1-A[i]]){let x=mod(v+t,q);if((x>r||(weak&&x===0&&r<q))&&!(T>>x&1)&&dfs(i+1,S|1<<t,T|1<<x))return true}return false}
 return dfs(0,0,0)
}
let local=0,weakEq=0,negative=0,bruteRows=0,byQ={};
for(let q=3;q<=33;q+=2){let h=(q-1)/2,C=0;
 for(let mask=0;mask<2**(h-1);mask++){let A=[];for(let a=2;a<=h;a++)if(mask>>(a-2)&1)A.push(a);for(let r=Math.max(1,A.length);r<=q;r++)for(let weak of [false,true]){
 let eligible=r+A.length<=q-(weak?0:1);let P=place(q,r,A,weak);
 if(eligible){if(!verifyLocal(q,r,A,weak,P))throw Error(JSON.stringify({q,A,r,weak,P}));local++;C++;if(weak&&r+A.length===q)weakEq++}
 else{if(P!==null)throw Error('bad rejection');negative++}
 if(q<=15){if(brute(q,r,A,weak)!==eligible)throw Error(JSON.stringify({q,r,A,weak,eligible}));bruteRows++}
 }}byQ[q]=C
}
let cases=0,eligibleMixed=0,mixedWeakEq=0,selfInverse=0,labels=0,mutations=0,seed=20261229;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function full(q,c,pairs,weak){
 let r=pairs.length,internal=pairs.filter(p=>Math.floor(p[0]/q)===0),A=internal.map(p=>Math.min(p[0],p[1]));
 let P=place(q,r,A,weak);if(!P)return null;
 let slots=Array(r).fill(null),used=new Set();
 for(let {a,t,v} of P){slots[t]=[v,mod(1-v,q)];used.add(t)}
 let groups=new Map();
 for(let p of pairs)if(Math.floor(p[0]/q)!==0){let a=p[0],b=p[1],j=Math.floor(a/q),k=Math.floor(b/q);if(j>k){[a,b]=[b,a];j=k}if(!groups.has(j))groups.set(j,[]);groups.get(j).push([a,b])}
 for(let [j,B] of groups){let T=[];for(let t=0;t<r&&T.length<B.length;t++)if(!used.has(t))T.push(t);
 let X=new Set(),P=[];
 function dfs(i){if(i===B.length)return true;for(let t of T)if(!P.includes(t)){let x=mod((B[i][0]%q)+t,q);if(X.has(x))continue;X.add(x);P.push(t);if(dfs(i+1))return true;X.delete(x);P.pop()}return false}
 if(!dfs(0))throw Error('Snevily matching failed '+JSON.stringify({q,c,B,T}));
 for(let i=0;i<B.length;i++){slots[P[i]]=B[i];used.add(P[i])}
 }
 return slots.flat()
}
function checkFull(q,c,pairs,weak,order){
 if(!order||order.length!==pairs.length*2||new Set(order).size!==order.length)return false;
 let expected=new Set(pairs.flat());if(order.some(v=>!expected.has(v)))return false;
 let S=new Set(weak?[]:[0]),a=0,b=0;
 for(let v of order){a=mod(a+v%q,q);b=mod(b+Math.floor(v/q),c);let x=a+q*b;if(S.has(x))return false;S.add(x)}return true
}
for(let z=0;z<30000;z++){
 let q=3+2*rnd(10),c=2+rnd(7),all=[];
 for(let v=1;v<q*c;v++){let b=mod(1-v%q,q)+q*mod(-Math.floor(v/q),c);if(b>v)all.push([v,b])}
 let len=1+rnd(Math.min(q,all.length)),pairs=[];
 for(let i=0;i<len;i++){let j=rnd(all.length);pairs.push(all.splice(j,1)[0])}
 let weak=!!rnd(2),r=pairs.length,m=pairs.filter(p=>p[0]<q).length,eligible=r+m<=q-(weak?0:1);
 let O=full(q,c,pairs,weak);cases++;
 if(eligible){if(!checkFull(q,c,pairs,weak,O))throw Error(JSON.stringify({q,c,pairs,weak,O}));eligibleMixed++;labels+=O.length;if(weak&&r+m===q)mixedWeakEq++;if(c%2===0&&pairs.some(p=>Math.floor(p[0]/q)===c/2))selfInverse++;
 let bad=O.slice();bad[0]=bad[1];if(checkFull(q,c,pairs,weak,bad))throw Error('mutation accepted');mutations++;
 }else if(O!==null)throw Error('capacity rejection failed')
}
return {local,weakEq,negative,bruteRows,byQ,cases,eligibleMixed,mixedWeakEq,selfInverse,labels,mutations};
})(),null,2));
