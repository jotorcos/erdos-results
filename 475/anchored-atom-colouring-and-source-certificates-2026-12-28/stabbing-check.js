
let seed=513312;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function sh(a){let b=[...a];for(let i=b.length-1;i>0;i--){let j=rnd(i+1);[b[i],b[j]]=[b[j],b[i]]}return b}
function atoms(a,p){let s=Array(1<<a.length).fill(0),Z=[];for(let m=1;m<s.length;m++){let b=m&-m;s[m]=(s[m^b]+a[31-Math.clz32(b)])%p;if(s[m]===0&&!Z.some(x=>(x&m)===x))Z.push(m)}return Z}
function valid(a,p,cyc){let s=0,S=new Set([0]);for(let i=0;i<a.length;i++){s=(s+a[i])%p;if(cyc&&i===a.length-1)return s===0;if(S.has(s))return false;S.add(s)}return !cyc}
let stats={sets:0,cycles:0,arcs:0,stabbingPass:0,construct:0,mutFail:0,strictVsShort:0,strictQ3:0,blockPacking:0},ex=null;
function pop(x){let z=0;while(x){x&=x-1;z++}return z}
for(let p of [11,13,17,19,23,29,31,37,41,43])for(let iter=0;iter<2000;iter++){
 let m=3+rnd(Math.min(11,p-2)-2),B=sh(Array.from({length:p-1},(_,i)=>i+1)).slice(0,m-1),last=(p-B.reduce((a,b)=>a+b,0)%p)%p;if(!last||B.includes(last))continue;B.push(last);let t=1+rnd(p-1);if(B.includes(t))continue;
 let A=[...B,t],Z=atoms(A,p),U=Z.filter(x=>x&(1<<m)).map(x=>x^(1<<m)),q=U.length,d=A.map((_,i)=>Z.filter(x=>x&(1<<i)).length);if(q<2||Math.max(...d)>3||U.reduce((a,b)=>a&b))continue;
 let ci=U.map(u=>Math.min(...B.map((_,i)=>u&(1<<i)?d[i]-U.filter(v=>v&(1<<i)).length:99))),D=Z.filter(x=>!(x&(1<<m))&&U.some(u=>!(x&u))).reduce((a,b)=>a|b,0),R=((1<<m)-1)^D,f=U.filter(u=>(u&R)===R).length;stats.sets++;
 for(let trial=0;trial<20;trial++){let C=sh(B),pos=C.map(x=>1<<B.indexOf(x));if(!valid(C,p,true))continue;stats.cycles++;
 let arcs=[];for(let i=0;i<m;i++){let s=0,b=0;for(let k=1;k<m;k++){let j=(i+k-1)%m;s=(s+C[j])%p;b|=pos[j];if(s===t)arcs.push({i,k,b})}}
 stats.arcs+=arcs.length;let X=0;for(let a=0;a<q;a++){let pivot=pos.findIndex(b=>b&U[a]),I=arcs.filter(z=>!(z.b&U[a])).map(z=>{let l=(z.i-pivot-1+m)%m;return {l,r:l+z.k-1,b:z.b}}).sort((a,b)=>a.r-b.r);let chosen=-1,ct=0;for(let z of I){if(z.r>=m-1)throw Error('wrap');if(chosen<z.l){chosen=z.r;X|=pos[(pivot+1+chosen)%m];ct++}}if(ct>ci[a])throw Error('capacity')}
 if(arcs.some(z=>!(z.b&X))||pop(X)>ci.reduce((a,b)=>a+b,0))throw Error('stabbing');stats.stabbingPass++;
 let hitEdge=false;for(let i=0;i<m;i++){let j=(i+1)%m;if(U.every(u=>u&(pos[i]|pos[j]))&&((C[j]+C[(j+1)%m])%p!==t||(C[(i+m-1)%m]+C[i])%p!==t))hitEdge=true}
 let transition=false;if(q===2&&!(U[0]&U[1])){let L=pos.filter(x=>x&(U[0]|U[1])),n=L.filter((x,i)=>(x&U[0])&&(L[(i+1)%L.length]&U[1])).length;transition=n>=3}
 let wins=0;for(let i=0;i<m;i++){let H=pos[i];for(let k=1;k<m;k++){if(k>1)H|=pos[(i+k-1)%m];let next=(i+k)%m;if((((H^pos[i])|pos[next])&X)||!U.every(u=>u&H))continue;let rot=C.slice(next).concat(C.slice(0,next));rot.splice(1,0,t);if(!valid(rot,p,false))throw Error('gap insertion');wins++;stats.construct++;if(valid([...rot.slice(0,1),...rot.slice(2),t],p,false))throw Error('mut');stats.mutFail++}}if(wins&&!hitEdge&&!transition&&pop(R)<=2*(q-f+f*(3-f))){stats.strictVsShort++;if(q===3)stats.strictQ3++;if(!ex)ex={p,C,t,atoms:Z,U,ci,exposed:pop(R),X:C.filter((x,i)=>X&pos[i]),arcs:arcs.map(z=>[z.i,z.k])}}
 }
}
console.log(JSON.stringify({stats,ex}));
