// Independent wave4 exact central rounding and literal count checks.
const mod=(a,q)=>(a%q+q)%q;function prime(x){if(x<2)return false;for(let i=2;i*i<=x;i++)if(x%i===0)return false;return true;}function choose(n,k){let z=1;for(let j=1;j<=k;j++)z=z*(n-j+1)/j;return Math.round(z)}
let tests=0,labels=0,counts=0,asymm=0,roundingTargets=0,roundingPairs=0;
for(let q=7;q<=311;q+=2)for(let p=Math.floor(q/2)+1;p<q;p++)if(prime(p)){
 const map=Array.from({length:p+1},(_,d)=>Math.floor((2*q*d+p)/(2*p)));for(let d=1;d<=p;d++)if(map[d]-map[d-1]<1||map[d]-map[d-1]>2)throw Error('map gap');
 for(let t=1;t<q-1;t++){let d=map.findIndex(x=>x>=t);if(d<=0||d>=p||map[d]<t||map[d]>t+1)throw Error('central map');roundingTargets++;}roundingPairs++;
}
function build(q,p,m,J,E,k,central){
 const f=J.length,exc=new Set(J),flag=new Set(E),A=Array(m).fill(4);
 for(let j=m-2;j>=0;j--)A[j]=A[j+1]+(exc.has(j+1)?4:2);
 let X=[],Y=[];for(let j=0;j<m;j++){X.push(j,j+A[j]);Y.push(j,j+A[j]+(flag.has(j)?2:0));}
 let F=A[0],a=m+3,tau;
 if(central){let t=(q-1)/2-a;let d=Math.ceil(p*(t-.5)/q);tau=Math.floor((2*q*d+p)/(2*p));if(tau!==t&&tau!==t+1||d<=0||d>=p)throw Error('central');}
 else {let d=Math.floor((p*(q-2*a)+q)/(2*q));tau=Math.floor((2*q*d+p)/(2*p));if(d<=0||d>=p)throw Error('source');}
 if(tau+a<=F||q-tau-a<=F)throw Error('anchor');
 let v=[...Y.slice().reverse().map(z=>mod(z-a,q)),...X.map(z=>mod(tau+z,q))],del=[];
 if(k===1||k===2)del.push(tau+X[1]);if(k===2)del.push(mod(Y[1]-a,q));if(k===3)del.push(tau+X[2],tau+X[3],tau+X[4]);
 v=v.filter(z=>!del.includes(z));let w=v.map((z,i)=>mod(v[(i+1)%v.length]-z,q)),W=new Set(w);
 if(v.length!==4*m-k||new Set(v).size!==v.length||W.size!==w.length||W.has(0))throw Error(JSON.stringify({q,p,m,J,E,k,v,w}));
 if(E.length){if(w.every(z=>W.has(q-z)))throw Error('symmetry');asymm++}
 let rec=w.filter(z=>z<=F&&z%2===0);if(k===1||k===2)rec.push(F);if(k===3)rec.push(F-2,F-4);rec.sort((a,b)=>b-a);
 if(rec.join(',')!==A.join(','))throw Error('A recovery');let J2=[],E2=[];for(let j=1;j<m;j++)if(rec[j-1]-rec[j]===4){J2.push(j);if(W.has(q-rec[j]-2))E2.push(j);}
 if(J2.join(',')!==J.join(',')||E2.join(',')!==E.join(','))throw Error('flag recovery');
 return w.sort((a,b)=>a-b).join(',');
}
for(let m=3;m<=12;m++){
 let domains={};function visit(j,J,E){if(j>m-2){(domains[J.length]??=[]).push([J,E]);return;}visit(j+1,J,E);visit(j+1,[...J,j],E);visit(j+1,[...J,j],[...E,j]);}visit(3,[],[]);
 for(let [ff,list] of Object.entries(domains)){
 let f=+ff;if(list.length!==choose(Math.max(0,m-4),f)*2**f)throw Error('domain count');
 let q0=4*m+4*f+7,p=Math.floor(q0/2)+1;while(!prime(p))p++;
 let controls=[[q0,p,true]];for(let p of [5,17]){let q=Math.ceil(p*(4*m+4*f+6)/(p-1));if(!(q%2))q++;controls.push([q,p,false]);}
 for(let [q,p,central] of controls)for(let k=0;k<=3;k++){let all=new Set();for(let [J,E] of list){all.add(build(q,p,m,J,E,k,central));tests++;labels+=4*m-k;}if(all.size!==list.length)throw Error('duplicate output');counts++;}
 }
}
console.log(JSON.stringify({tests,labels,counts,asymm,roundingTargets,roundingPairs}))
