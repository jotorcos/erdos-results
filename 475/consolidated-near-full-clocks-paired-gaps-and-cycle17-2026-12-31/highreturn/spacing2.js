const mod=(a,q)=>(a%q+q)%q;let cases=0,labels=0,counts=0,asymm=0,maxM=0;
function build(p,q,m,K,bits,k){
 const exc=j=>j>=2&&j<m-1&&j%K===2;
 let A=Array(m).fill(4);
 for(let j=m-2;j>=0;j--) A[j]=A[j+1]+(exc(j)||exc(j+1)?4:2);
 let X=[],Y=[],L=0,b=0;for(let j=0;j<m;j++){let h=L+A[j],u=exc(j)?(bits>>b++&1):0;X.push(L,h);Y.push(L,h+u);L+=exc(j)?2:1;}
 const a=Y.at(-1),tau=Math.round(q*Math.floor(p/4)/p);
 let v=[...Y.slice().reverse().map(z=>mod(z-a,q)),...X.map(z=>mod(tau+z,q))];
 let del=[];if(k>=1)del.push(mod(tau+X[1],q));if(k>=2)del.push(mod(Y[1]-a,q));if(k>=3)del.push(mod(tau+X[4],q));
 v=v.filter(t=>!del.includes(t));let w=v.map((z,i)=>mod(v[(i+1)%v.length]-z,q));
 if(v.length!==4*m-k||new Set(v).size!==v.length||new Set(w).size!==w.length||w.includes(0))throw Error(JSON.stringify({p,q,m,K,bits,k,A,X,Y,v,w}));
 if(bits&&w.every(z=>w.includes(q-z)))throw Error('symmetry');
 return w.sort((a,b)=>a-b).join(',');
}
for(let p of [4,5,7,13,17,29,101])for(let m=4;m<=28;m++)for(let K=4;K<=10;K++){
 let f=Array.from({length:m-1},(_,x)=>x).filter(j=>j>=2&&j%K===2).length;
 let q0=Math.max(p+1,Math.ceil(p*(m+3*f+6)/Math.floor(p/4)));if(!(q0%2))q0++;
 for(let q=q0;q<=q0+4;q+=2)for(let k=0;k<=3;k++){
 const all=new Set();for(let b=0;b<(1<<f);b++){all.add(build(p,q,m,K,b,k));cases++;labels+=4*m-k;if(b)asymm++;maxM=m;}
 if(all.size!==(1<<f))throw Error('duplicate output');
 counts++;
 }
}
console.log(JSON.stringify({cases,labels,counts,asymm,maxM}))
