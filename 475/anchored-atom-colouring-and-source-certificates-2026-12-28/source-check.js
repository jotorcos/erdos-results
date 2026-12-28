
let seed=924810;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function sh(a){let b=[...a];for(let i=b.length-1;i>0;i--){let j=rnd(i+1);[b[i],b[j]]=[b[j],b[i]]}return b}
function atoms(a,p){let s=Array(1<<a.length).fill(0),Z=[];for(let m=1;m<s.length;m++){let b=m&-m;s[m]=(s[m^b]+a[31-Math.clz32(b)])%p;if(s[m]===0&&!Z.some(x=>(x&m)===x))Z.push(m)}return Z}
function valid(a,p,cyc){let s=0,S=new Set([0]);for(let i=0;i<a.length;i++){s=(s+a[i])%p;if(cyc&&i===a.length-1)return s===0;if(S.has(s))return false;S.add(s)}return !cyc}
let stats={sets:0,cycles:0,vertices:0,actualSources:0,localSources:0,coverSources:0,repSources:0,localCycles:0,coverCycles:0,repCycles:0,direct:0,mutFail:0},ex=null,strict=null;
function pop(x){let z=0;while(x){x&=x-1;z++}return z}
for(let p of [7,11,13,17,19,23,29,31,37,43])for(let iter=0;iter<2000;iter++){
 let m=3+rnd(Math.min(11,p-2)-2),B=sh(Array.from({length:p-1},(_,i)=>i+1)).slice(0,m-1),last=(p-B.reduce((a,b)=>a+b,0)%p)%p;if(!last||B.includes(last))continue;B.push(last);let t=1+rnd(p-1);if(B.includes(t))continue;
 let A=[...B,t],Z=atoms(A,p),U=Z.filter(x=>x&(1<<m)).map(x=>x^(1<<m)),q=U.length,d=A.map((_,i)=>Z.filter(x=>x&(1<<i)).length);if(q<2||Math.max(...d)>3||U.reduce((a,b)=>a&b))continue;
 let BA=Z.filter(x=>!(x&(1<<m))), X=U.map(u=>{let best=999,j=-1;for(let i=0;i<m;i++)if(u&(1<<i)){let c=BA.filter(e=>e&(1<<i)).length;if(c<best){best=c;j=i}}let s=0;for(let E of BA.filter(e=>e&(1<<j))){let out=E&~u;if(!out)throw Error('ZSF');s|=out&-out}return s});stats.sets++;
 for(let trial=0;trial<20;trial++){let C=sh(B),pos=C.map(x=>1<<B.indexOf(x));if(!valid(C,p,true))continue;stats.cycles++;let V=[0];for(let i=0;i<m-1;i++)V.push((V[V.length-1]+C[i])%p);let S=new Set(V),local=[],cover=[],rep=[];
 for(let i=0;i<m;i++){stats.vertices++;let actual=!S.has((V[i]-t+p)%p);if(actual)stats.actualSources++;let l=true,c=true,r=true;
 for(let a=0;a<q;a++){let u=U[a],g=0;for(let k=1;k<m;k++){let x=pos[(i+m-k)%m];if(x&u)break;g|=x}if(g&X[a])r=false;let E=BA.filter(e=>(e&u)&&!(e&~(u|g)));let missing=false;for(let j=0;j<m;j++)if(u&(1<<j))if(!E.some(e=>e&(1<<j)))missing=true;if(!missing)l=false;function can(used){let left=u&~used;if(!left)return true;let z=left&-left;return E.some(e=>(e&z)&&!(e&used)&&can(used|e))}if(can(0))c=false;}
 if((l||c||r)&&!actual)throw Error('false source');if(l&&!c)throw Error('cover not stronger');local.push(l);cover.push(c);rep.push(r);stats.localSources+=+l;stats.coverSources+=+c;stats.repSources+=+r}
 for(let [L,k] of [[local,'localCycles'],[cover,'coverCycles'],[rep,'repCycles']]){let i=L.findIndex((v,j)=>v&&L[(j+1)%m]);if(i<0)continue;stats[k]++;let o=C.slice(i).concat(C.slice(0,i));o.splice(1,0,t);if(!valid(o,p,false))throw Error('strong');stats.direct++;if(valid([...o.slice(0,1),...o.slice(2),t],p,false))throw Error('mut');stats.mutFail++}
 if(!strict&&cover.some((x,i)=>x&&cover[(i+1)%m])&&!local.some((x,i)=>x&&local[(i+1)%m]))strict={p,C,t,atoms:Z,U,local,cover,rep};if(!ex&&cover.some((x,i)=>x&&!local[i]))ex={p,C,t,atoms:Z,U,local,cover,rep};
 }
}
console.log(JSON.stringify({stats,ex,strict}));
