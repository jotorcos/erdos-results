const mod=(a,q)=>(a%q+q)%q;function prime(x){if(x<2)return false;for(let i=2;i*i<=x;i++)if(x%i===0)return false;return true;}function choose(n,k){let z=1;for(let j=1;j<=k;j++)z=z*(n-j+1)/j;return Math.round(z)}
let cases=0,labels=0,counts=0;
function build(q,m,J,k){
 let p=Math.floor(q/2)+1;while(!prime(p))p++;if(p>=q)throw Error('source');let aPred=m+3+J.length,d=Math.round(p*(q/2-aPred)/q),tau=Math.round(q*d/p);if(d<=0||d>=p/2||Math.abs(tau+aPred-q/2)!==0.5)throw Error('adaptive rounding');
 let A=Array(m).fill(4),exc=j=>J.includes(j);for(let j=m-2;j>=0;j--)A[j]=A[j+1]+(exc(j)||exc(j+1)?4:2);
 let X=[],Y=[],L=0;for(let j=0;j<m;j++){X.push(L,L+A[j]);Y.push(L,L+A[j]+(exc(j)?1:0));L+=exc(j)?2:1;}
 let a=Y.at(-1),v=[...Y.slice().reverse().map(z=>mod(z-a,q)),...X.map(z=>mod(tau+z,q))],del=[];
 if(k>=1)del.push(tau+X[1]);if(k>=2)del.push(mod(Y[1]-a,q));if(k>=3)del.push(tau+X[4]);v=v.filter(z=>!del.includes(z));
 let w=v.map((z,i)=>mod(v[(i+1)%v.length]-z,q));
 if(v.length!==4*m-k||new Set(v).size!==v.length||new Set(w).size!==w.length||w.includes(0)||w.every(z=>w.includes(q-z)))throw Error(JSON.stringify({q,m,J,k,v,w}));
 return w.sort((a,b)=>a-b).join(',');
}
for(let m=4;m<=26;m++){
 let by={};function visit(J){(by[J.length]??=[]).push(J);for(let j=J.at(-1)+3;j<=m-2;j++)visit([...J,j]);}visit([2]);
 for(let [ff,list] of Object.entries(by)){let f=Number(ff),q0=4*m+8*f+7;
 if(list.length!==choose(m-2*f-2,f-1))throw Error('count formula');
 for(let q=q0;q<=q0+4;q+=2)for(let k=0;k<=3;k++){
 let all=new Set();for(let J of list){all.add(build(q,m,J,k));cases++;labels+=4*m-k;}if(all.size!==list.length)throw Error('duplicate');counts++;
 }
 }
}
console.log(JSON.stringify({cases,labels,counts}))
