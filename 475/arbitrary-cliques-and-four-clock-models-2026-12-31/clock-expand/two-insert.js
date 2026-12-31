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
function solve2(U,A,q,d){let m=U.length;for(let i=0;i<m;i++){let V=U.filter((_,j)=>!(mod(j-i,m)>=1&&mod(j-i,m)<=d));let B=labels(V,q),E=new Map;for(let a of A)add(E,a,1);for(let b of B)add(E,b,-1);let roots=[],X=[];for(let [x,v] of E)if(v<0)for(let k=0;k< -v;k++)roots.push(x);else for(let k=0;k<v;k++)X.push(x);let r=roots.length;if(r>2||X.length!==r+2)continue;
 let occ=new Map;for(let j=0;j<B.length;j++){let b=B[j];if(!occ.has(b))occ.set(b,[]);occ.get(b).push(j)}let H=new Set(V);
 function witness(assign){let map=new Map,holes=new Set;function go(k){if(k===assign.length){let W=V.flatMap((u,j)=>[u,...(map.get(j)||[])]);if(!valid(W,A,q))throw Error('witness');return W}
 let [b,child]=assign[k];for(let e of occ.get(b)||[]){if(map.has(e))continue;for(let Y of permutations(child)){let s=V[e],P=[];for(let l=0;l<Y.length-1;l++){s=mod(s+Y[l],q);P.push(s)}if(P.some(w=>H.has(w)||holes.has(w))||new Set(P).size!==P.length)continue;
 map.set(e,P);P.forEach(w=>holes.add(w));let W=go(k+1);if(W)return W;P.forEach(w=>holes.delete(w));map.delete(e)}}return null}return go(0)}
 if(r===2){for(let j=1;j<4;j++){let a=[X[0],X[j]],b=X.filter((_,k)=>k!==0&&k!==j);let x=mod(a[0]+a[1],q),y=mod(b[0]+b[1],q);if((x===roots[0]&&y===roots[1])||(x===roots[1]&&y===roots[0])){let W=witness([[x,a],[y,b]]);if(W)return {i,W,r}}}}
 if(r===1){let b=roots[0],W=witness([[b,X]]);if(W)return {i,W,r};for(let x of X){let c=mod(b-x,q),Y=X.filter(y=>y!==x);if(c&&c!==b&&mod(Y[0]+Y[1],q)===c){W=witness([[b,[c,x]],[c,Y]]);if(W)return {i,W,r}}}}
 if(r===0){for(let b of B){let W=witness([[b,[b,...X]]]);if(W)return {i,W,r};let c=mod(b-X[0],q);if(c&&c!==b){W=witness([[b,[c,X[0]]],[c,[b,X[1]]]]);if(W)return {i,W,r}}}}
 }return null}
function permutations(a){if(a.length===0)return [[]];return a.flatMap((x,i)=>permutations(a.filter((_,j)=>i!==j)).map(p=>[x,...p]))}
function oracle2(U,A,q,d){for(let i=0;i<U.length;i++){let V=U.filter((_,j)=>!(mod(j-i,U.length)>=1&&mod(j-i,U.length)<=d));for(let j=0;j<V.length;j++)for(let w=0;w<q;w++)if(!V.includes(w)){let W=V.slice();W.splice(j+1,0,w);for(let h=0;h<W.length;h++)for(let z=0;z<q;z++)if(!W.includes(z)){let Z=W.slice();Z.splice(h+1,0,z);if(valid(Z,A,q))return Z}}}return null}
let totals=0,yes=0,no=0,roots=[0,0,0],strict=0,fixture=null;
for(let q of [5,7,9,11,13,17,19,23])for(let t=0;t<500;t++){let m=3+rnd(q-2),d=1+rnd(m-2),U=randomParent(q,m);if(m-d+2>q-1)continue;let A;
if(t%2){let i=rnd(m),V=U.filter((_,j)=>!(mod(j-i,m)>=1&&mod(j-i,m)<=d));for(let k=0;k<2;k++){let H=[...Array(q)].map((_,i)=>i).filter(w=>!V.includes(w)); V.splice(rnd(V.length)+1,0,H[rnd(H.length)])}A=labels(V,q);if(new Set(A).size!==A.length)continue;}else{A=shuffle([...Array(q-1)].map((_,i)=>i+1)).slice(0,m-d+2);if(mod(A.reduce((a,b)=>a+b,0),q))continue}
let a=solve2(U,A,q,d),b=oracle2(U,A,q,d);if(!!a!==!!b)throw Error(JSON.stringify({q,U,A,d,a,b}));totals++;if(a){yes++;roots[a.r]++;if(a.r===2&&!fixture)fixture={q,U,A,d,a}}else no++;
}
console.log(JSON.stringify({totals,yes,no,roots,fixture}));
