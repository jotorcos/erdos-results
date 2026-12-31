let s=1793;function rnd(n){s=(Math.imul(s,1664525)+1013904223)|0;return(s>>>0)%n}function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const p=100003,R=22,m=2;function pref(a){let x=0;return [0,...a.map(v=>x=((x+v)%p+p)%p)]}function good(a,weak=false){let v=pref(a);if(weak)v=v.slice(1);return new Set(v).size===v.length}function opt(g){let ret=[];for(let i=0;i<2;i++)for(let j=2;j<4;j++){let b=[g[i],g[j]];ret.push({b,x:g.filter(x=>!b.includes(x))})}return ret}
let count={cases:0,completed:0,weakCompleted:0,shortIntervals:0,geometryChecks:0};
for(let rep=0;rep<600;rep++){let A=shuffle(Array.from({length:51},(_,i)=>2000+i)).slice(0,39+rnd(8)),B=shuffle(Array.from({length:42},(_,i)=>-(i+1))).slice(0,20+rnd(5));let J=B.slice(0,6);B=B.slice(6);let gs=[];for(let q of[A,B]){let k=Math.floor(q.length/4);for(let i=0;i<k;i++){let g=q.slice(4*i,4*i+4),extra=i===k-1?q.slice(4*k):[];gs.push(opt(g).map(z=>({b:z.b,x:z.x.concat(extra)})))}}gs.push(opt(J.slice(0,4)));
 if(2*R*2050>=p||2000<=R*42)throw Error('hyp');count.cases++;let v=[],prev=[];
 for(let i=0;i<gs.length;i++){let T=gs[i].map(q=>(q.b.reduce((s,x)=>s+x,0)+p)%p),V=pref(v),scale=Math.min(...gs[i].flatMap(q=>q.b.map(Math.abs))),a=Math.max(...gs[i].flatMap(q=>q.b.map(Math.abs)))/scale,U=(Math.floor(m*a)+1)*(Math.ceil(V.length/(R+1))+6)+8*m;
 for(let j=0;j<20;j++){let g=rnd(p),S=new Set(T.map(t=>(t+g)%p));if(V.filter(x=>S.has(x)).length>U)throw Error('geom');count.geometryChecks++}
 let pass=gs[i].filter(q=>good(v.concat(q.b,prev))).filter(q=>i===gs.length-1||gs[i+1].filter(next=>good(v.concat(q.b,prev,next.b.slice(0,1)))).length>=3);if(!pass.length)break;let q=pass[rnd(pass.length)];v.push(...q.b,...prev);prev=q.x;if(i===gs.length-1){count.completed++;let rest=J.filter(x=>!q.b.includes(x)),word=shuffle(rest).concat(v);if(good(word,true))count.weakCompleted++;
 for(let i=0;i<word.length;i++){let z=0;for(let j=i;j<Math.min(word.length,i+R);j++){z+=word[j];if(z===0||z%p===0)throw Error('short');count.shortIntervals++}}}
 }
}console.log(JSON.stringify(count));
