console.log(JSON.stringify((()=>{
let seed=4391;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function valid(a,q){let s=0,v=new Set([0]);for(let i=0;i<a.length-1;i++){s=(s+a[i])%q;if(v.has(s))return false;v.add(s)}return (s+a[a.length-1])%q===0}
function search(a,q,d,circ){let n=a.length,w=[],vis=1n,nodes=0;function df(mask,s){nodes++;let j=w.length;if(j===n)return true;for(let i=0;i<n;i++){let dd=Math.abs(i-j);if(circ)dd=Math.min(dd,n-dd);if(mask>>i&1||dd>d)continue;let t=(s+a[i])%q;if(j<n-1&&(vis>>BigInt(t)&1n))continue;w.push(i);let v=vis;vis|=1n<<BigInt(t);if(df(mask|1<<i,t))return true;vis=v;w.pop()}return false}let ok=df(0,0);return {ok,w:w.map(i=>a[i]),nodes}}
let fixtures=[],attempts=0,nodes=0;
for(const q of [11,13,17,19])for(let n=6;n<=Math.min(q-1,12);n++)for(let r=0;r<1500;r++){let a=Array.from({length:q-1},(_,i)=>i+1);for(let i=a.length-1;i;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}a=a.slice(0,n);if(a.reduce((s,x)=>s+x,0)%q)continue;attempts++;let x=search(a,q,2,true);nodes+=x.nodes;if(x.ok)continue;let y=search(a,q,3,false);nodes+=y.nodes;if(y.ok){fixtures.push({q,a,negative:x,positive:y});if(fixtures.length>=5)return {fixtures,attempts,nodes}}}
return {fixtures,attempts,nodes};
})(),null,2));
