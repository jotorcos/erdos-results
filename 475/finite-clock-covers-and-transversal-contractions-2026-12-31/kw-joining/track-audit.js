// Independent track audit. Direct pair differences, all translates on bounded groups.
let seed=89154;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
const mod=(x,p)=>(x%p+p)%p;
let result={ordinary:0,bridges:0,opposite:0,windows:0,translations:0,pairChecks:0,maxHits:0,maxWraps:0};
for(let p of [97,101,121,211,509,1009])for(let iter=0;iter<350;iter++){
let a=2+rand(3),L=1+rand(5),M=Math.floor((p-1)/4),Lold=L*(1+rand(4)),R=Math.floor((p-1)/(2*(a*Lold-1)));if(R<2)continue;
let bridge=iter%2===0,sign=rand(2)?1:-1,signOld=sign;if(bridge&&Lold>=(a+1)*L&&rand(2))signOld=-sign;
let word=[],len=8+rand(16);if(bridge){result.bridges++;result.opposite+=+(signOld!==sign);for(let i=0;i<len;i++){word.push(sign*(L+rand((a-1)*L)));word.push(signOld*(Lold+rand((a-1)*Lold)))}}else{result.ordinary++;for(let i=0;i<len;i++)word.push(signOld*(Lold+rand((a-1)*Lold)))}
let s=0,V=[0];for(let x of word){s+=x;V.push(mod(s,p))}result.maxWraps=Math.max(result.maxWraps,Math.abs(Math.floor(s/p)));
let h=1+rand(L),T=new Set;for(let x=h;x<a*h;x++)if(rand(4)!==0)T.add(mod((rand(2)?sign:-sign)*x,p)); // use fixed sign, regenerate
let tSign=rand(2)?1:-1;T=new Set;for(let x=h;x<a*h;x++)if(rand(4)!==0)T.add(mod(tSign*x,p));if(!T.size)T.add(mod(tSign*h,p));
let stride=bridge?2:1,cap=Math.floor((a-1)*h/L)+1;
for(let parity=0;parity<stride;parity++){let track=[];for(let j=parity;j<V.length;j+=stride)track.push(j);for(let i=0;i<track.length;i++){let window=track.slice(i,i+Math.floor(R/stride)+1);result.windows++;
for(let tr=0;tr<p;tr++){let hits=[];for(let j=0;j<window.length;j++)if(T.has(mod(V[window[j]]-tr,p)))hits.push(j);result.translations++;result.maxHits=Math.max(result.maxHits,hits.length);
if(hits.length>cap)throw Error('window');for(let j=1;j<hits.length;j++){result.pairChecks++;if(hits[j]-hits[0]>=cap)throw Error('pair spacing')}}}}
}console.log(JSON.stringify(result,null,2))
