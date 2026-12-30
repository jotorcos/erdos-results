const text = console.log;
let seed=413, rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
const groups=[['C7',7,(a,b)=>(a+b)%7],['C9',9,(a,b)=>(a+b)%9],['C3xC3',9,(a,b)=>(a%3+b%3)%3+3*((Math.floor(a/3)+Math.floor(b/3))%3)],['D6',6,(a,b)=>((a%3+(a>=3?-1:1)*(b%3)+3)%3)+3*((Math.floor(a/3)+Math.floor(b/3))%2)],['D10',10,(a,b)=>((a%5+(a>=5?-1:1)*(b%5)+5)%5)+5*((Math.floor(a/5)+Math.floor(b/5))%2)]];
let samples=0,entries=0,cuts=0,checks=0;
for(let [name,N,mul] of groups){
 let aof=Array.from({length:N},(_,b)=>Array.from({length:N},(_,c)=>Array.from({length:N},(_,a)=>a).find(a=>mul(a,b)===c)));
 for(let mask=0;mask<2**N;mask++){
 let a=Array.from({length:N},(_,i)=>(mask>>i)&1),qNum=1+rand(4),qDen=5;
 let q=qNum/qDen,M=aof.map(row=>row.map(i=>qDen*a[i]-qNum)),s=a.reduce((x,y)=>x+y,0);
 let gram=M.map(r=>M.map(z=>r.reduce((s,x,j)=>s+x*z[j],0)));
 for(let b=0;b<N;b++)for(let bp=0;bp<N;bp++){
 let R=0,perm=new Set();
 for(let u=0;u<N;u++){let c=mul(u,b),w=aof[bp][c];R+=a[u]*a[w];perm.add(w);if(b!==bp&&u===w)throw Error('fixed point')}
 let want=qDen*qDen*R-2*qNum*qDen*s+qNum*qNum*N;if(want!==gram[b][bp]||perm.size!==N)throw Error('gram');entries++;
 }
 let maxrow=Math.max(...gram.map(r=>r.reduce((sum,v)=>sum+Math.abs(v),0)));
 for(let maskX=0;maskX<2**N;maskX++){
 let xx=Array.from({length:N},(_,i)=>(maskX>>i)&1),k=xx.reduce((a,b)=>a+b,0);
 // both matrix orientations, exact scaled norms
 let y=M.map(r=>r.reduce((s,v,j)=>s+v*xx[j],0)),z=M[0].map((_,i)=>M.reduce((s,r,j)=>s+r[i]*xx[j],0));
 for(let vals of [y,z]){let sq=vals.reduce((s,v)=>s+v*v,0);if(sq>k*maxrow)throw Error('norm');for(let t of [1,3,7,11]){let b=vals.filter(v=>Math.abs(v)>t).length;if(b*t*t>sq)throw Error('exception count');checks++;}}
 cuts++;
 }
 samples++;
 }
}
text({samples,entries,cuts,checks,seed});