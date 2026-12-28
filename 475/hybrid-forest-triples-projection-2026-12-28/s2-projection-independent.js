
let seed=847139;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function atomsets(a,p){let s=Array(1<<a.length).fill(0),atoms=[];for(let m=1;m<s.length;m++){let low=m&-m;s[m]=(s[m^low]+a[31-Math.clz32(low)])%p;if(s[m]===0&&!atoms.some(x=>(x&m)===x))atoms.push(m)}return atoms}
function strong(a,p){let s=0,v=new Set([0]);for(let x of a){s=(s+x)%p;if(v.has(s))return false;v.add(s)}return true}
function cyclic(a,p){let s=0,v=new Set([0]);for(let i=0;i<a.length;i++){s=(s+a[i])%p;if(i===a.length-1)return s===0;if(v.has(s))return false;v.add(s)}return false}
let count={sets:0,cycles:0,edge:0,flankBoth:0,constructed:0,mutations:0,oddBound:0,alternating:0,feasible:0,moreThanCap:0};
for(let p of [13,17,19,23,29,31])for(let iter=0;iter<1000;iter++){
 let k=4+rnd(7),b=shuffle(Array.from({length:p-1},(_,i)=>i+1)).slice(0,k-1),last=(p-b.reduce((x,y)=>x+y,0)%p)%p;
 if(!last||b.includes(last))continue;b.push(last);let t=Array.from({length:p-1},(_,i)=>i+1).find(x=>!b.includes(x));if(!t)continue;
 let a=[...b,t],atoms=atomsets(a,p),qmask=1<<k,deg=a.map((_,i)=>atoms.filter(m=>m&(1<<i)).length);if(Math.max(...deg)>3)continue;
 let tails=atoms.filter(m=>m&qmask).map(m=>m^qmask);if(tails.length<2||tails.reduce((x,y)=>x&y))continue;
 let cap=tails.reduce((v,u)=>v+Math.min(...b.map((_,i)=>u&(1<<i)?3-tails.filter(w=>w&(1<<i)).length:99)),0);
 let pairs=0;for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)if((b[i]+b[j])%p===t)pairs++;if(pairs>cap)throw Error('pair cap');
 count.sets++;
 for(let trial=0;trial<20;trial++){let c=shuffle([...b]);if(!cyclic(c,p))continue;count.cycles++;let mask=c.map(x=>1<<b.indexOf(x)),bad=0;for(let i=0;i<k;i++){let j=(i+1)%k;if(!tails.every(u=>u&(mask[i]|mask[j])))continue;count.edge++;let prev=(i+k-1)%k,next=(j+1)%k, fwd=(c[j]+c[next])%p!==t,rev=(c[prev]+c[i])%p!==t;if(!fwd&&!rev){bad++;count.flankBoth++;continue}
 let d=fwd?c:[...c].reverse(),end=fwd?j:k-1-i,idx=(end+1)%k,rot=d.slice(idx).concat(d.slice(0,idx));let out=[rot[0],t,...rot.slice(1)];if(!strong(out,p))throw Error('edge proof fail');count.constructed++;if(strong([...rot,t],p))throw Error('mutation pass');count.mutations++}
 if(k%2){if(bad>Math.max(0,pairs-1))throw Error('odd run bound');count.oddBound++}
 if(tails.length===2&&!(tails[0]&tails[1])){let indexes=Array.from({length:k},(_,i)=>i).filter(i=>(tails[0]|tails[1])&mask[i]);let tr=0,ok=0;for(let z=0;z<indexes.length;z++){let i=indexes[z],j=indexes[(z+1)%indexes.length];if(!(tails[0]&mask[i])||!(tails[1]&mask[j]))continue;tr++;let rot=c.slice((j+1)%k).concat(c.slice(0,(j+1)%k));if(strong([rot[0],t,...rot.slice(1)],p))ok++}
 count.alternating+=tr;count.feasible+=ok;if(tr>=3){count.moreThanCap++;if(!ok)throw Error('alternation fail')}}
 }
}
console.log(JSON.stringify(count));
