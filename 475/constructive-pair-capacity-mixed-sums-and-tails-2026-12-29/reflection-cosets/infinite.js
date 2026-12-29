console.log(JSON.stringify((function(){
// Infinite cyclic test: ambient Z, s=d, arbitrary self-inverse coset.
let seed=12345678,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n},mod=(x,d)=>(x%d+d)%d;
let cases=12000,labels=0,self=0,mixed=0;
for(let z=0;z<cases;z++){
 let d=1+rand(31),r=1+rand(40),A=new Set(),pairs=[];
 while(pairs.length<r){let a=1+rand(1000)-500,b=d-a;if(!a||!b||a===b||A.has(a)||A.has(b))continue;A.add(a);A.add(b);pairs.push([a,b])}
 let B=pairs.filter(([a])=>mod(a,d)===0).map(([a,b])=>Math.max(a,b)/d),m=B.length,real=new Set(B);
 if(m>0&&m<r)mixed++;
 for(let a=2;B.length<r;a++)if(!B.includes(a))B.push(a);
 B.sort((a,b)=>a-b);let slot=Array(r).fill(null);
 for(let i=0;i<r;i++){let a=B[i],j=i>>1;if(!real.has(a))continue;let v=i%2?a:1-a,t=i%2?r-1-j:j;slot[t]=[d*v,d*(1-v)]}
 let groups=new Map();
 for(let [a,b] of pairs)if(mod(a,d)!==0){let j=mod(a,d),k=mod(b,d);if(j>k){[a,b]=[b,a];j=k}if(j===k)self++;if(!groups.has(j))groups.set(j,[]);groups.get(j).push([a,b])}
 for(let B of groups.values()){B.sort((p,q)=>p[0]-q[0]);let i=0;for(let t=0;t<r&&i<B.length;t++)if(!slot[t])slot[t]=B[i++]}
 let O=slot.flat();if(O.length!==2*r||new Set(O).size!==2*r||O.some(x=>!A.has(x)))throw Error('labels');
 let x=0,S=new Set([0]);for(let a of O){x+=a;if(S.has(x))throw Error('prefix');S.add(x);labels++}
}
return {cases,labels,self,mixed};
})(),null,2));
