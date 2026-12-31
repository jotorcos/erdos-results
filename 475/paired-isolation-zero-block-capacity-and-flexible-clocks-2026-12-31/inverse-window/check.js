const mod=(a,p)=>(a%p+p)%p;
function cycle(R,p){let s=0,V=[0];for(let i=0;i<R.length-1;i++){s=mod(s+R[i],p);V.push(s)}return mod(R.reduce((a,b)=>a+b,0),p)==0&&new Set(V).size===R.length?V:null}
function windows(R,a,p){let n=R.length;let v=cycle(R,p);if(!v)return [];let S=new Map(v.map((x,i)=>[x,i])),res=[];
for(let sign of [a,p-a])for(let i=0;i<n;i++){let j=1;for(let k=0;k<=j;k++){let t=S.get(mod(v[(i+k)%n]+sign,p));if(t!==undefined){let u=mod(t-i,n);if(u===0||u===n-1){j=n;break}j=Math.max(j,u+1)}if(j>=n)break;}if(j<n){let w=Array.from({length:n},(_,k)=>R[(i+k)%n]);res.push({i,j,sign,order:[sign,...w.slice(0,j),mod(-sign,p),...w.slice(j)]})}}
return res}
function literal(R,a,p){let n=R.length,res=[];for(let sign of [a,p-a])for(let i=0;i<n;i++){let w=Array.from({length:n},(_,k)=>R[(i+k)%n]);for(let j=1;j<n;j++){let o=[sign,...w.slice(0,j),mod(-sign,p),...w.slice(j)];if(cycle(o,p))res.push({i,j,sign,order:o})}}return res}
function swap(R,i){let w=R.slice();let j=(i+1)%w.length;[w[i],w[j]]=[w[j],w[i]];return w}
let seed=12345678;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function directCounts(V,a,p){
    const n=V.length,I=new Map(V.map((x,i)=>[x,i])),oldGood=(e,z)=>!I.has(mod(V[e]+z,p))&&!I.has(mod(V[(e+1)%n]+z,p)),base=[a,p-a].map(z=>V.reduce((s,_,e)=>s+Number(oldGood(e,z)),0)),all=[];
    for(let i=0;i<n;i++){let old=V[i],w=mod(V[mod(i-1,n)]+V[(i+1)%n]-old,p);
        if(I.has(w)){all.push(null);continue}
        let C=new Set([i]);for(let x of [old,w])for(let z of [a,p-a])if(I.has(mod(x+z,p)))C.add(I.get(mod(x+z,p)));
        let E=new Set;for(let j of C){E.add(j);E.add(mod(j-1,n))}
        let seen=x=>x===w||(x!==old&&I.has(x)),v=j=>j===i?w:V[j],newGood=(e,z)=>!seen(mod(v(e)+z,p))&&!seen(mod(v((e+1)%n)+z,p));
        let ans=[a,p-a].map((z,k)=>{let r=base[k];for(let e of E)r+=Number(newGood(e,z))-Number(oldGood(e,z));return r});
        all.push(ans);
    }return {base,all}
}
function literalCounts(R,a,p){let V=cycle(R,p);if(!V)return null;let S=new Set(V);return [a,p-a].map(z=>V.reduce((s,x,j)=>s+Number(!S.has(mod(x+z,p))&&!S.has(mod(V[(j+1)%V.length]+z,p))),0))}
let counts={draw:0,valid:0,windows:0,swapCounts:0,windowChecks:0,shortestChecks:0,betterWindows:0,trapped:0,allSwapsFailed:0};let examples={};
for(let p of [7,11,13,17,19,23,29,31,37,43,59,101])for(let n=2;n<=Math.min(15,p-3);n++)for(let z=0;z<350;z++){
    counts.draw++;let a=1;let v=shuffle([...Array(p).keys()]).slice(0,n);let R=v.map((x,i)=>mod(v[(i+1)%v.length]-x,p));if(new Set(R).size!==n||R.some(x=>x===0||x===1||x===p-1))continue;counts.valid++;
    let out=windows(R,a,p),actual=literal(R,a,p);counts.windowChecks++;
    let shortest={};for(let e of actual){let k=e.i+':'+e.sign;shortest[k]=Math.min(shortest[k]??n,e.j);counts.windows++}
    if(out.length!==Object.keys(shortest).length)throw Error('window count mismatch');for(let e of out){counts.shortestChecks++;if(!cycle(e.order,p)||e.j!==shortest[e.i+':'+e.sign])throw Error('bad closure')}
    let x=directCounts(cycle(R,p),a,p);if(JSON.stringify(x.base)!==JSON.stringify(literalCounts(R,a,p)))throw Error('base mismatch');
    for(let i=0;i<n;i++){let w=swap(R,mod(i-1,n));counts.swapCounts++;let y=literalCounts(w,a,p);if(JSON.stringify(x.all[i])!==JSON.stringify(y))throw Error('swap mismatch')}
    if(!x.base.some(t=>t)){counts.trapped++;if(!x.all.some(v=>v&&v.some(t=>t))){counts.allSwapsFailed++;if(out.length){counts.betterWindows++;examples.strict??={p,R,out:out[0]}}}}
}
console.log(JSON.stringify({counts,examples},null,2));