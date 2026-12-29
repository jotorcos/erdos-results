const mod=(a,q)=>((a%q)+q)%q;
function match(q,offs,B,F){let used=new Set,mid=new Set,chosen=[];function dfs(i){if(i===B.length)return true;for(let t of offs){let y=mod(t+B[i],q);if(!used.has(t)&&!mid.has(y)&&!F[i].has(y)){used.add(t);mid.add(y);chosen.push(t);if(dfs(i+1))return true;chosen.pop();used.delete(t);mid.delete(y);}}return false;}return dfs(0)?chosen:null;}
let seed=1387631;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}

// Actual C_q x C_e pair orders with residual path at end, allocating forbidden-target slack.
function combinations(q,h,m){let U=[];for(let a=2;a<=h;a++)U.push(a);let ans=[];while(ans.length<m){let i=rnd(U.length);ans.push(U.splice(i,1)[0]);}return ans;}
function internal(q,r,A){let h=Math.floor(q/2),k=r<=h-1?r:h-1,B=A.slice();for(let x=2;B.length<k;x++)if(!B.includes(x))B.push(x);B.sort((a,b)=>a-b);let out=[];for(let i=0;i<k;i++){if(!A.includes(B[i]))continue;let t=i%2?k-1-Math.floor(i/2):i/2,v=i%2?B[i]:q+1-B[i];out.push({t,x:[v,0],y:[mod(1-v,q),0]});}return out;}
let cycles=40000,eligible=0,accepted=0,labels=0,constrained=0,strict=0,cyclic=0,withInternal=0,largest=0,example=null;
for(let z=0;z<cycles;z++){
 let q=17+rnd(180),h=Math.floor(q/2),e=6+rnd(5),r=3+rnd(Math.min(h-2,16)),m=rnd(Math.min(r-1,h-1,4)+1),A=combinations(q,h,m),pairs=[],seen=new Set;
 for(let a of A){seen.add(a);seen.add(q+1-a);}
 let classes=Array.from({length:Math.floor(e/2)},(_,i)=>({c:i+1,P:[]}));for(let j=0;j<r-m;j++){let C=classes[rnd(classes.length)],done=false;for(let t=0;t<80;t++){let x=rnd(q),y=mod(1-x,q),u=C.c*q+x,v=(e-C.c)*q+y;if(u===v||seen.has(u)||seen.has(v))continue;seen.add(u);seen.add(v);C.P.push([[x,C.c],[y,e-C.c]]);done=true;break;}if(!done)break;}
 if(classes.reduce((t,C)=>t+C.P.length,0)!==r-m)continue;
 // desired residual full-prefix quotient values and coordinates (relative to its start).
 let Q=[[0,0]],n=1+rnd(Math.min(6,e-1));for(let i=0;i<n;i++){let c=1+rnd(e-1);Q.push([rnd(q),c]);}if(rnd(4)===0)Q.push([mod(-r,q),0]);let R=Q.slice(1).map(([a,b],i)=>[mod(a-Q[i][0],q),mod(b-Q[i][1],e)]),K=R.map(([a,b])=>b*q+a),W=Q.slice(1).map(([a,b])=>b*q+a);if(K.includes(0)||K.some(x=>seen.has(x))||new Set(K).size!==K.length||new Set(W).size!==W.length)continue;
 let F=new Map;for(let [x,c] of Q.slice(1)){if(c===0)continue;if(!F.has(c))F.set(c,new Set);F.get(c).add(mod(r+x,q));}
 classes=classes.filter(C=>C.P.length).map(C=>{let a=F.get(C.c)??new Set,b=F.get(e-C.c)??new Set;let flip=b.size<a.size;return {...C,coset:flip?e-C.c:C.c,F:flip?b:a,B:C.P.map(p=>flip?p.slice().reverse():p)};});let slack=classes.reduce((s,C)=>s+C.F.size,0),pool=classes.filter(C=>C.F.size===0).sort((a,b)=>b.P.length-a.P.length)[0];if(!pool||pool.P.length<slack)continue;
 eligible++;let slots=Array(r).fill(null),I=internal(q,r,A);for(let z of I)slots[z.t]=[z.x,z.y];let free=Array.from({length:r},(_,i)=>i).filter(i=>!slots[i]),left=[];
 for(let C of classes){if(C===pool)continue;let n=C.P.length,T=free.splice(0,n+C.F.size),b=C.B.map(p=>p[0][0]),X=match(q,T,b,b.map(()=>C.F));if(!X)throw Error('class no match');for(let i=0;i<n;i++)slots[X[i]]=C.B[i];left.push(...T.filter(t=>!X.includes(t)));}
 let T=free.concat(left),b=pool.B.map(p=>p[0][0]),X=match(q,T,b,b.map(()=>new Set));if(!X||T.length!==b.length)throw Error('reservoir');for(let i=0;i<b.length;i++)slots[X[i]]=pool.B[i];
 let order=slots.flat().concat(R),S=new Set([0]),a=0,c=0;for(let i=0;i<order.length;i++){a=mod(a+order[i][0],q);c=mod(c+order[i][1],e);let k=c*q+a;if(S.has(k)&&!(i===order.length-1&&k===0&&Q.at(-1)[1]===0))throw Error('full collision');S.add(k);}if(new Set(order.map(([x,y])=>y*q+x)).size!==order.length)throw Error('duplicate label');accepted++;labels+=order.length;constrained+=slack>0;cyclic+=Q.at(-1)[1]===0;withInternal+=m>0;largest=Math.max(largest,slack);if(slack>0&&!example)example={q,e,r,m,F:[...F].map(([c,S])=>[c,[...S]]),order};
}
console.log(JSON.stringify({cycles,eligible,accepted,labels,constrained,cyclic,withInternal,largest,example}));