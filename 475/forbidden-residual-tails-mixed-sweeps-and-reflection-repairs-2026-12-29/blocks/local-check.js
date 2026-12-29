// Independent constructive local block finder, with separated target prefixes.
function make(d,P){if(!d.length||!P.length||new Set(d).size!==d.length||new Set(P).size!==P.length)return null;
 const D=d.reduce((s,x)=>s+x,0),S=P.reduce((s,x)=>s+x,0)-D;if(S<=0)return null;
 const c=Math.max(...P);if(c<=S)return null;let Q=P.filter(x=>x!==c);let v=D,T=[];for(let x of Q){v-=x;T.push(v);}
 const delta=Math.max(...d)-Math.min(...d);if(T.some((x,i)=>i>0&&T[i-1]-x<=delta))return null;
 let F=new Set(T),a=d.slice().sort((x,y)=>y-x);if(F.has(a[0])){if(a.length===1)throw Error('impossible first singleton');[a[0],a[1]]=[a[1],a[0]];}
 let t=0,swaps=0;for(let j=0;j<a.length-1;j++){t+=a[j];if(F.has(t)){t+=a[j+1]-a[j];[a[j],a[j+1]]=[a[j+1],a[j]];swaps++;if(F.has(t))throw Error('separation');}}
 let word=a.map(x=>-x).concat(Q,c);return{word,M:Math.min(a[0],...T),swaps};
}
function verify(out,ds,ps){let x=out.word,s=0,min=Infinity,max=-Infinity,A=new Set;for(let v of x.slice(0,-1)){s+=v;if(s>=0||A.has(s))throw Error('bad proper prefix');A.add(s);min=Math.min(min,s);max=Math.max(max,s);}s+=x.at(-1);if(s<=0||min!==-ds.reduce((a,b)=>a+b,0)||max!==-out.M)throw Error('bad extrema');if(x.slice().sort((a,b)=>a-b).join()!=ds.map(x=>-x).concat(ps).sort((a,b)=>a-b).join())throw Error('bad labels');}
let cases=0,accept=0,two=0,multi=0,swaps=0,labels=0;
for(let mask=1;mask<2**9;mask++){let d=[];for(let i=1;i<=9;i++)if(mask>>(i-1)&1)d.push(i);for(let b=1;b<=16;b++)for(let c=b+1;c<=28;c++){cases++;let o=make(d,[b,c]),D=d.reduce((a,b)=>a+b,0);if(!!o!==(b+c>D&&b<D))throw Error('two-positive theorem discrepancy');if(o){verify(o,d,[b,c]);accept++;two++;swaps+=o.swaps;labels+=o.word.length;}}}
let seed=138991;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
let random=80000,rc=0,rs=0,rm=0;for(let i=0;i<random;i++){let d=[],P=[],n=3+rnd(10),m=3+rnd(5),b=1+rnd(30),w=n+rnd(30);while(d.length<n){let x=b+rnd(w);if(!d.includes(x))d.push(x);}
let D=d.reduce((a,b)=>a+b,0),delta=Math.max(...d)-Math.min(...d),q=delta+1;while(P.length<m-1){let x=q+rnd(50);if(!P.includes(x))P.push(x);}let sum=P.reduce((a,b)=>a+b,0),c=Math.max(...P)+1+rnd(D+10);P.push(c);
let o=make(d,P);if(o){verify(o,d,P);rc++;rm+=P.length>=3;rs+=o.swaps;labels+=o.word.length;}}
console.log(JSON.stringify({cases,accept,two,multi,swaps,random,rc,rs,rm,labels}));
