// Phase155: exact deletion-window + one subdivision, and literal oracle.
const mod=(x,q)=>(x%q+q)%q;let seed=20261231;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function labels(U,q){return U.map((x,i)=>mod(U[(i+1)%U.length]-x,q))}
function valid(U,A,q){let b=labels(U,q);return U.length===A.length&&new Set(U).size===U.length&&new Set(b).size===b.length&&b.every(x=>x&&A.includes(x))}
function add(M,x,y){let v=(M.get(x)||0)+y;if(v)M.set(x,v);else M.delete(x)}
function solve(U,A,q,d){let m=U.length;if(d<1||d>m-2||A.length!==m-d+1)return null;let B=labels(U,q),occ=new Map,used=new Set(U),E=new Map;for(let a of A)add(E,a,1);for(let i=0;i<m;i++){let b=B[i];add(E,b,-1);if(!occ.has(b))occ.set(b,[]);occ.get(b).push(i)}
// E_i = target minus histogram after deleting d vertices following U_i.
let merge=i=>mod(U[(i+d+1)%m]-U[i],q);
for(let j=0;j<=d;j++)add(E,B[j],1);add(E,merge(0),-1)
function inside(j,i){return mod(j-i,m)<=d} // removed old edges
function deadVertex(j,i){let k=mod(j-i,m);return k>=1&&k<=d}
function lower(a,x){let l=0,r=a.length;while(l<r){let k=(l+r)>>1;if(a[k]<x)l=k+1;else r=k}return l}
let idx=new Map(U.map((u,j)=>[u,j]));
for(let i=0;i<m;i++){
 if(E.size===3){let neg=[],pos=[];for(let [x,v] of E){if(v===-1)neg.push(x);else if(v===1)pos.push(x)}
 if(neg.length===1&&pos.length===2){
 let b=neg[0],arr=occ.get(b)||[],ends=(i+d)%m,candidates=[];
 if(merge(i)===b)candidates.push([i,(i+d+1)%m]);
 let ranges=i<=ends?[[0,i],[ends+1,m]]:[[ends+1,i]];
 for(let [lo,hi] of ranges)for(let k=lower(arr,lo);k<arr.length&&arr[k]<hi;k++){let j=arr[k];candidates.push([j,(j+1)%m]);}
 for(let [s,t] of candidates)for(let x of pos){let w=mod(U[s]+x,q),j=idx.get(w);if(j!==undefined&&!deadVertex(j,i))continue;
 let W=[]; for(let h=0;h<m;h++){if(deadVertex(h,i))continue;W.push(U[h]);if(h===s)W.push(w)}
 if(!valid(W,A,q))throw Error('witness');return {i,s,w,W};
 }
 }}
 if(i+1<m){add(E,merge(i),1);add(E,B[i],-1);add(E,B[(i+d+1)%m],1);add(E,merge(i+1),-1)}
}return null}
function oracle(U,A,q,d){let m=U.length;for(let i=0;i<m;i++){let V=U.filter((_,j)=>!(mod(j-i,m)>=1&&mod(j-i,m)<=d));for(let j=0;j<V.length;j++)for(let w=0;w<q;w++)if(!V.includes(w)){let W=V.slice();W.splice(j+1,0,w);if(valid(W,A,q))return W}}return null}
function randomParent(q,m){return shuffle([...Array(q)].map((_,i)=>i)).slice(0,m)}
let tests=0,yes=0,no=0,repeated=0,wholeWindow=0,repeatYes=0,planted=0,fixture=null,byD={},byQ={};
for(let q of [5,7,9,11,13,17,19,23,29,31])for(let iter=0;iter<1000;iter++){
 let m=3+rnd(q-2),d=1+rnd(m-2),U=randomParent(q,m),A;
 if(iter%2===0){let i=rnd(m),V=U.filter((_,j)=>!(mod(j-i,m)>=1&&mod(j-i,m)<=d)),j=rnd(V.length),H=[...Array(q)].map((_,k)=>k).filter(x=>!V.includes(x)),w=H[rnd(H.length)];V.splice(j+1,0,w);A=labels(V,q);if(new Set(A).size!==A.length)continue;planted++;}
 else {A=shuffle([...Array(q-1)].map((_,k)=>k+1)).slice(0,m-d+1);if(mod(A.reduce((a,b)=>a+b,0),q))continue}
 let a=solve(U,A,q,d),b=oracle(U,A,q,d);if(!!a!==!!b)throw Error(JSON.stringify({q,U,A,d,a,b}));tests++;if(a)yes++;else no++;let rep=new Set(labels(U,q)).size<m;if(rep){repeated++;if(a)repeatYes++}if(d===m-2)wholeWindow++;
 let row=byD[d]??=[0,0];row[0]++;if(a)row[1]++;
 row=byQ[q]??=[0,0];row[0]++;if(a)row[1]++;
 if(a&&d===1&&!fixture&&rep)fixture={q,U,A,a};
}
console.log(JSON.stringify({tests,yes,no,repeated,repeatYes,wholeWindow,planted,byD,byQ,fixture}));
