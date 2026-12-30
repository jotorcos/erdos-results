console.log(JSON.stringify((function(){
function mod(x,q){return (x%q+q)%q}
let seed=151;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%n}
function gap(V,A,p,q){let D=q-p,h=0,hs=[[0,0],[p,D]];for(let i=0;i<V.length;i++){let x=V[i],y=V[(i+1)%V.length],b=mod(y-x,p);h+=A[i]-b-(y<x?D:0);if(i+1<V.length)hs.push([y,h]);}if(h!==0)return false;hs.sort((x,y)=>x[0]-y[0]);return hs.every((x,i)=>i===0||x[1]>=hs[i-1][1])}
function brute(V,A,p,q){let D=q-p,f=[0];function rec(j){if(j===p){return V.every((x,i)=>mod(f[V[(i+1)%V.length]]-f[x],q)===A[i])}for(let y=f.at(-1)+1;y<=q-p+j;y++){f.push(y);if(rec(j+1))return true;f.pop()}return false}return rec(1)}
let tests=0,yes=0,no=0,invalid=0,winding=0;for(let t=0;t<30000;t++){let p=3+rnd(8),q=p+1+rnd(4),n=2+rnd(p-1),V=[0];while(V.length<n){let v=rnd(p);if(!V.includes(v))V.push(v)}let B=V.map((x,i)=>mod(V[(i+1)%n]-x,p));if(new Set(B).size!==n)continue;let f=[0],left=q-p;for(let j=1;j<p;j++){let d=rnd(left+1);left-=d;f.push(f.at(-1)+d+1)}let A=V.map((x,i)=>mod(f[V[(i+1)%n]]-f[x],q));if(t%2===0)A[rnd(n)]=1+rnd(q-1);if(new Set(A).size!==n){invalid++;continue}let g=gap(V,A,p,q),b=brute(V,A,p,q);if(g!==b)throw Error("gap mismatch");if(g){yes++;if(A.reduce((x,y)=>x+y,0)*p!==B.reduce((x,y)=>x+y,0)*q)throw Error("winding");winding++;}else no++;tests++}return {tests,yes,no,invalid,winding}
})(),null,2));
