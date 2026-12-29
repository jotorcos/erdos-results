// Phase138: exact mixed-selfinverse nonwrap arc criterion & independent oracle.
// Pair labels represented by H coordinates in a selfinverse coset C=c+H,
// with d=2c in H. Real ambient test uses nonsplit C_(2q), c=1 and H=2Z/(2q).
function mod(a,q){return ((a%q)+q)%q;}
function arc(q,d,P){let U=P.map(([a,b])=>mod(a+b+d,q)),T=U.reduce((a,b)=>a+b,0);if(!P.length||U.includes(0)||T>q)return null;for(let j=0;j<P.length;j++)for(let y of P[j]){let L=q-T+U[j],R=[];for(let i=0;i<P.length;i++){let [a,b]=P[i],x=i===j?y:mod(y-a,q)<L?a:mod(y-b,q)<L?b:null;if(x===null)break;R.push([mod(x-y,q)===0?0:-mod(y-x,q),x,x===a?b:a]);}if(R.length===P.length)return R.sort((a,b)=>a[0]-b[0]).flatMap(x=>x.slice(1));}return null;}
function oracle(q,d,P){let r=P.length,U=P.map(([a,b])=>mod(a+b+d,q)),T=U.reduce((a,b)=>a+b,0);for(let m=0;m<2**r;m++){let X=P.map((p,i)=>[p[(m>>i)&1],U[i]]).sort((a,b)=>a[0]-b[0]);for(let k=0;k<r;k++){let M=0,prev=-Infinity,first=0,last=0;for(let j=0;j<r;j++){let [x,u]=X[(k+j)%r];if(x<prev)x+=q;prev=x;if(j===0)first=x;last=x+M;M+=u;}if(last-first<q)return true;}}return false;}
function valid(q,d,P,W){let t=0,par=0,V=new Set([0]),T=P.reduce((s,[x,y])=>s+mod(x+y+d,q),0);for(let j=0;j<W.length;j++){let x=W[j];if(d===0){t=mod(t+x,q);par^=1;}else t=mod(t+2*x+d,2*q);let key=d===0?t+par*q:t;if(V.has(key)&&!(j===W.length-1&&T===q&&key===0))return false;V.add(key);}return true;}
function gap(q,d,P){if(P.length===0)return 0;let U=[...new Set(P.map(([a,b])=>mod(a+b,q)))],best=1;for(let a=0;a<q;a++)for(let l=2;l<=Math.floor((q+3)/2);l++){let good=true;for(let k=1;k<=2*l-3;k++)if(U.includes(mod(2*a+k,q))){good=false;break;}if(!good)break;best=Math.max(best,l);}return best;}
function dfsFull(q,d,P){let n=P.length,T=P.reduce((s,[x,y])=>s+mod(x+y+d,q),0);let V=new Set([0]);function f(mask,t){if(mask===(1<<n)-1)return true;for(let i=0;i<n;i++)if(!(mask>>i&1)){let [a,b]=P[i],end=mod(t+2*(a+b+d),2*q),last=(mask|(1<<i))===(1<<n)-1;if(V.has(end)&&!(last&&T===q&&end===0))continue;for(let x of [a,b]){let mid=mod(t+2*x+d,2*q);if(V.has(mid)||mid===end)continue;V.add(mid);if(!(last&&end===0))V.add(end);if(f(mask|1<<i,end))return true;V.delete(mid);if(!(last&&end===0))V.delete(end);}}return false;}return f(0,0);}
let count=0,acc=0,gapYes=0,extra=0,full=0,zero=0,bad=null,ex=null;
function visit(q,d,P,fullcheck){let U=P.map(([a,b])=>mod(a+b+d,q)),T=U.reduce((a,b)=>a+b,0);if(!P.length||U.includes(0)||T>q)return;
count++;zero+=T===q;let W=arc(q,d,P),O=oracle(q,d,P);if(!!W!==O)throw Error('oracle '+JSON.stringify({q,d,P,W,O}));if(W){acc++;if(!valid(q,d,P,W))throw Error('direct '+JSON.stringify({q,d,P,W}));}
let l=gap(q,d,P),yes=T-Math.min(...U)<=l;if(yes){gapYes++;if(!W)throw Error('gap');}else if(W){extra++;if(!ex)ex={q,d,P,U,T,l,W};}
if(!W&&fullcheck&&d%2){full++;if(!dfsFull(q,d,P)&&!bad)bad={q,d,P,U,T};}}
for(let q=3;q<=12;q++)for(let d of [0,1]){function rec(start,mask,T,P){if(P.length)visit(q,d,P,q<=10);for(let a=start;a<q;a++)if(!(mask>>a&1))for(let b=a+1;b<q;b++)if(!(mask>>b&1)){let u=mod(a+b+d,q);if(u>0&&T+u<=q)rec(a+1,mask|1<<a|1<<b,T+u,P.concat([[a,b]]));}}rec(0,0,0,[]);}
console.log(JSON.stringify({exhaustive:count,acc,gapYes,extra,full,zero,bad,ex}));
let seed=138137;function rng(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
let accepted=0,trials=0,labels=0,mixed=0,large=0,all=0,gapAccept=0,strict=0;
for(let i=0;i<20000;i++){let q=13+rng(500),d=1,Umax=1+rng(Math.max(1,Math.floor(q/3))),r=2+rng(Math.min(14,Math.floor(q/2)-1)),P=[],S=new Set,T=0;for(let z=0;z<r;z++){let x=rng(q),u=1+rng(Umax),y=mod(u-d-x,q);if(x===y||S.has(x)||S.has(y)||T+u>q)continue;P.push([x,y]);S.add(x);S.add(y);T+=u;}if(P.length<2)continue;trials++;let U=P.map(([x,y])=>mod(x+y+d,q)),g=q-(Math.max(...U)-Math.min(...U)+1),ell=Math.floor((g+(q%2?3:2))/2);let W=arc(q,d,P);if(T-Math.min(...U)<=ell){gapAccept++;if(!W)throw Error('simple threshold');}if(W){if(!valid(q,d,P,W))throw Error('direct-random');accepted++;labels+=W.length;mixed+=new Set(U).size>1;large+=P.length>6;if(T-Math.min(...U)>ell)strict++;}}
console.log(JSON.stringify({trials,accepted,labels,mixed,large,gapAccept,strict}));

// Regression: Phase137 fixed-orientation cut failure (q73,d33).
{let q=73,d=33,P=[[1,40],[23,19],[11,31],[54,61],[7,35],[12,29],[50,64],[26,16],[2,39],[57,58],[69,45],[5,36],[52,62],[9,33],[0,42],[47,68],[49,66],[48,67],[55,59]];let W=arc(q,d,P);console.log(JSON.stringify({q,d,P,W,ok:!!W&&valid(q,d,P,W),T:P.reduce((s,[x,y])=>s+mod(x+y+d,q),0)}));}
