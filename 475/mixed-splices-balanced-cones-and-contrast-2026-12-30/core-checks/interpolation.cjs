let ct={paths:0,labels:0,cuts:0,endpointBlocked:0,newInsertions:0,strictPath:null};let seed=148008,r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),mod=(x,p)=>(x%p+p)%p;
function pref(A,p){let P=[0];for(let a of A)P.push(mod(P.at(-1)+a,p));return P}
function path(A,p){let P=pref(A,p);return new Set(P).size===P.length}
for(let p of [7,11,13,17,19,23,29,53])for(let q=0;q<1800;q++){let k=2+Math.floor(r()*Math.min(8,p-3)),D=[];while(D.length<k){let a=1+Math.floor(r()*(p-1));if(!D.includes(a))D.push(a)}if(!path(D,p))continue;ct.paths++;let P=pref(D,p);
 for(let x=1;x<p;x++){if(D.includes(x))continue;ct.labels++;let bad=[];for(let i=0;i<=k;i++){let b=false;for(let j=0;j<=i;j++)for(let l=i;l<=k;l++)if(mod(P[j]-P[l],p)===x)b=true;let D2=[...D.slice(0,i),x,...D.slice(i)];if(b===path(D2,p))throw Error('cut');bad.push(b);ct.cuts++}if(bad[0]&&bad[k]){ct.endpointBlocked++;if(bad.some(b=>!b)){ct.newInsertions++;if(!ct.strictPath)ct.strictPath={p,D,x,good:bad.map((b,i)=>!b?i:null).filter(a=>a!==null)}}}
 }
}console.log(JSON.stringify({ct,seed}))