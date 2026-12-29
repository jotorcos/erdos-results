// Independent audit of simultaneous slot lemma; no code shared with parent.
function comps(n){if(!n)return [[]];let ret=[];for(let i=1;i<=n;i++)for(let c of comps(n-i))ret.push([i,...c]);return ret}
function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.slice(0,i).concat(a.slice(i+1))).map(p=>[x,...p]))}
function sign(a){let s=1;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(a[i]>a[j])s=-s;return s}
let coeffCases=0,coeffTerms=0;
for(let n=1;n<=8;n++){
 const ps=perms(Array.from({length:n},(_,i)=>i));
 for(let ks of comps(n)){
  let a=0,c=0,count=0,expected=1,base=[];
  for(let k of ks){for(let j=0;j<k;j++){base.push(n-1-a);expected*=j+1}a+=k}
  for(let p of ps){
   const loc=base.map((v,i)=>v-p[i]); let ok=true;let s=sign(p);a=0;
   for(let k of ks){const L=loc.slice(a,a+k);if(L.some(x=>x<0||x>=k)||new Set(L).size!==k){ok=false;break}s*=sign(L);a+=k}
   if(ok){c+=s;count++}
  }
  if(Math.abs(c)!==expected||count!==expected)throw Error('coefficient'); coeffCases++;coeffTerms+=count;
 }
}
let matchingCases=0,nodes=0,beyond=0,oneZero=0,repeated=0;
function match(q,U,b,ks,mask){
 let N=b.length,cl=[],used=ks.map(()=>new Set());for(let j=0;j<ks.length;j++)for(let k=0;k<ks[j];k++)cl.push(j);
 function rec(i,slots){nodes++;if(i===N)return true;for(let j=0;j<N;j++)if(!(slots>>j&1)&&!(mask[i]>>j&1)){let v=(U[j]+b[i])%q;if(used[cl[i]].has(v))continue;used[cl[i]].add(v);if(rec(i+1,slots|1<<j))return true;used[cl[i]].delete(v)}return false}
 if(!rec(0,0))throw Error(JSON.stringify({q,U,b,ks,mask}));
 matchingCases++;if(new Set(b).size<N)repeated++;let counts=mask.map(x=>x.toString(2).replace(/0/g,'').length);if(counts.reduce((x,y)=>x+y)>counts.filter(x=>x===0).length)beyond++;if(counts.filter(x=>x===0).length===1&&counts.reduce((x,y)=>x+y)>1)oneZero++;
}
function exhaustive(q,U,ks){let N=U.length;let cap=[],a=0;for(let k of ks){for(let j=0;j<k;j++)cap.push(a);a+=k}
 function masks(i,L,b){if(i===N){match(q,U,b,ks,L);return}for(let m=0;m<1<<N;m++)if(m.toString(2).replace(/0/g,'').length<=cap[i])masks(i+1,[...L,m],b)}
 function bs(i,b){if(i===N){masks(0,[],b);return}for(let x=0;x<q;x++)bs(i+1,[...b,x])}bs(0,[])
}
for(let ks of comps(3))exhaustive(5,[0,1,2],ks);
for(let ks of [[1,1,2],[1,2,1],[2,1,1],[1,3],[3,1],[4]])exhaustive(7,[0,1,2,3],ks);
let seed=2397821;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
for(let k=0;k<15000;k++){let N=3+rnd(6),q=2*N+1+rnd(6),U=[...Array(N+1)].map((_,i)=>i);U.splice(rnd(N+1),1);let ks=[1];if(k%2===0){for(let j=1;j<N;j++)ks.push(1)}else{let r=N-1;while(r){let t=1+rnd(r);ks.push(t);r-=t}}
 let b=U.map(()=>rnd(q)),mask=[],a=0;for(let c of ks){for(let j=0;j<c;j++){let m=0,f=k%2===0?Math.min(a,1):rnd(a+1);while(m.toString(2).replace(/0/g,'').length<f)m|=1<<rnd(N);mask.push(m)}a+=c}match(q,U,b,ks,mask);
}
const result={coeffCases,coeffTerms,matchingCases,nodes,beyond,oneZero,repeated};text(result);store('ga-result',JSON.stringify(result));