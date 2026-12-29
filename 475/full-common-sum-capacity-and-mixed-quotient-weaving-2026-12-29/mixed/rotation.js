// node rotation.js
let seed=1010197;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}
const mod=(a,q)=>(a%q+q)%q;
function cut(q,arr){
 let a=arr.slice().sort((x,y)=>x.x-y.x),n=a.length,T=a.reduce((s,o)=>s+o.u,0),L=q+T,p=[],t=0;
 for(let o of a){p.push(o.x+t);t+=o.u}
 let index=new Map(p.map((x,i)=>[x,i])),diff=new Int32Array(n+1),B=0;
 function range(lo,hi){diff[lo]++;diff[hi]--}
 for(let i=0;i<n;i++){let j=index.get(mod(p[i]+q,L));if(j===undefined)continue;B++; // cut k before index k, crosses i→j iff k in (i,j]
 if(i<j)range(i+1,j+1);else{range(i+1,n);range(0,j+1)}}
 let good=[],s=0;for(let k=0;k<n;k++){s+=diff[k];if(s===B)good.push(k)}
 return {a,good,B,T};
}
function brute(q,a){let good=[];for(let k=0;k<a.length;k++){let t=0,z=new Set;for(let j=0;j<a.length;j++){let o=a[(k+j)%a.length];z.add(mod(o.x+t,q));t+=o.u}if(z.size===a.length)good.push(k)}return good}
function dfs(q,a){let n=a.length;function go(mask,t,z){if(mask===(1<<n)-1)return true;for(let i=0;i<n;i++)if(!(mask>>i&1)){let v=mod(a[i].x+t,q);if(z.has(v))continue;z.add(v);if(go(mask|1<<i,t+a[i].u,z))return true;z.delete(v)}return false}return go(0,0,new Set)}
let counts={generated:0,eligible:0,selfEligible:0,accepted:0,strictBeyondGap:0,failed:0,failedSmall:0,permRepair:0,twoOrientationRepair:0,checkedRotations:0,labels:0,mutationRejected:0},first=null,hard=null,strict=null;
for(let trial=0;trial<100000;trial++){counts.generated++;let q=7+rnd(194),n=2+rnd(Math.min(25,q-2)),self=trial%2===0,arr=[],T=0,X=new Set,Y=new Set;for(let i=0;i<n;i++){let u=1+rnd(Math.max(1,Math.floor((q-1)/n)*2)),x=rnd(q),y=mod(u-x,q);if(X.has(x)||Y.has(y)||(self&&(x===y||X.has(y)||Y.has(x))))continue;X.add(x);Y.add(y);arr.push({x,y,u});T+=u}if(arr.length<2||T>=q)continue;counts.eligible++;if(self)counts.selfEligible++;let c=cut(q,arr),b=brute(q,c.a);counts.checkedRotations+=arr.length;counts.labels+=2*arr.length;if(JSON.stringify(c.good)!==JSON.stringify(b))throw Error("cut mismatch");let n2=c.a.length,gap=false;for(let i=0;i<n2;i++){let j=(i+1)%n2;let d=mod(c.a[j].x-c.a[i].x,q);if(d>T-c.a[i].u)gap=true}if(gap&&!b.length)throw Error("gap");if(c.B*T<q+T&&!b.length)throw Error("measure");
if(b.length){counts.accepted++;if(!gap){counts.strictBeyondGap++;if(!strict&&arr.length>=6&&new Set(arr.map(x=>x.u)).size>=3)strict={q,self,arr,good:b,B:c.B};}let k=b[0],z=new Set,t=0;for(let j=0;j<n2;j++){let o=c.a[(k+j)%n2];let v=mod(o.x+t,q);if(z.has(v))throw Error("direct");z.add(v);t+=o.u;}if(z.size!==n2)throw Error("bad")}
else{counts.failed++;if(!first)first={q,self,arr,B:c.B};if(n2<=9){counts.failedSmall++;if(dfs(q,arr)){counts.permRepair++}else if(!hard)hard={q,self,arr,B:c.B};}if(!self){let y=cut(q,arr.map(o=>({x:o.y,y:o.x,u:o.u})));if(y.good.length){counts.twoOrientationRepair++;continue}for(let k=1;k<n2;k++){let A=c.a.slice(0,k),D=c.a.slice(k).map(o=>({x:o.y,y:o.x,u:o.u}));if(cut(q,A).good.length&&cut(q,D).good.length){counts.twoOrientationRepair++;break}}}}
}
console.log(JSON.stringify({counts,first,hard,strict},null,2));