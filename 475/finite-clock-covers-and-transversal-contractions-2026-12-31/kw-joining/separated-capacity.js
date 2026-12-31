// Capacity-regime regression, explicit per-step shape/actual collision check
let seed=314154;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
const mod=(x,p)=>(x%p+p)%p;
let total={cases:0,labels:0,greedyChoices:0,bridgePairs:0,remaining:0,maxRemaining:0,maxD:0,weak:0,wraps:0};
for(let it=0;it<18;it++){let a=2,R=100+rnd(50),fam=[],e=1+rnd(3),f=3;
for(let L of [36000,6000,1000]){let labels=[],sign=fam.length%2?-1:1;while(labels.length<800){let x=sign*(L+rnd(L));if(!labels.includes(x))labels.push(x)}fam.push({L,labels})}
let p=2*(72000-1)*R+1,n=2400+e,D=1+2*e+a*(Math.ceil(2*n/R)+6*f+4);if(fam.some(z=>z.labels.length<3*D))throw Error('capacity');total.maxD=Math.max(total.maxD,D);
let E=Array.from({length:e},(_,i)=>72001+i),word=[],V=new Set([0]),s=0,sum=0;
function add(x){s=mod(s+x,p);if(V.has(s))throw Error('repeat');V.add(s);word.push(x);sum+=x}
for(let i=0;i<fam.length;i++){let {labels}=fam[i];labels=labels.slice();
for(let x of E){let good=labels.filter(c=>!V.has(mod(s+c,p))&&!V.has(mod(s+c+x,p)));if(!good.length)throw Error('bridge');let c=good[rnd(good.length)];labels.splice(labels.indexOf(c),1);add(c);add(x);total.bridgePairs++}
while(labels.length){let good=labels.filter(c=>!V.has(mod(s+c,p)));if(!good.length){if(labels.length>D)throw Error('D');break}let c=good[rnd(good.length)];labels.splice(labels.indexOf(c),1);add(c);total.greedyChoices++}
E=labels;
}
if(E.length>D||word.length+E.length!==n||new Set(word.concat(E)).size!==n)throw Error('end');
total.cases++;total.labels+=n;total.remaining+=E.length;total.maxRemaining=Math.max(total.maxRemaining,E.length);total.weak+=+(E.length<=1);total.wraps=Math.max(total.wraps,Math.abs(Math.floor(sum/p)));
}
console.log(JSON.stringify(total,null,2))
