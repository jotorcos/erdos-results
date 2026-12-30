console.log(JSON.stringify((function(){
function mod(x,p){return (x%p+p)%p}
let checks=0,arcs=0,nonconsecutive=0,checksGe2=0,roundOnly=0,splitChecks=0,seed=218188;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%n}
for(let p=3;p<=61;p++)for(let q=p+1;q<=2*p+8;q++){
let f=Array.from({length:p},(_,j)=>Math.floor(q*j/p));let ranges=[];
for(let b=1;b<p;b++){let S=new Set();for(let x=0;x<p;x++){let z=mod(f[(x+b)%p]-f[x],q);if(z!==Math.floor(q*b/p)&&z!==Math.ceil(q*b/p))throw Error("round");S.add(z);arcs++}ranges[b]=S}
for(let b=1;b<p;b++)for(let c=b+1;c<p;c++)if(q>=2*p||c-b>=2){for(let z of ranges[b])if(ranges[c].has(z))throw Error("collision");checks++;if(q>=2*p)checksGe2++;if(c-b>=2)nonconsecutive++}
}
for(let t=0;t<10000;t++){let n=2+rnd(10),q=3*n+rnd(40)+1;if(q%2===0)q++;let V=[0];while(V.length<n){let x=rnd(q);if(!V.includes(x))V.push(x)}let W=V.map((v,i)=>mod(V[(i+1)%n]-v,q));if(new Set(W).size!==n)continue;let i=rnd(n),bad=0,good=0;
for(let w=0;w<q;w++)if(!V.includes(w)){let T=W.slice();T.splice(i,1,mod(w-V[i],q),mod(V[(i+1)%n]-w,q));if(new Set(T).size!==n+1)bad++;else{let u=0,S=new Set([0]);for(let k=0;k<T.length;k++){u=mod(u+T[k],q);if(k+1<T.length&&S.has(u))throw Error("split prefix");S.add(u)}if(u!==0)throw Error("split total");good++}}
if(bad>2*(n-1)+1||good===0)throw Error("split bound");splitChecks++}
return {checks,arcs,nonconsecutive,checksGe2,splitChecks}
})(),null,2));
