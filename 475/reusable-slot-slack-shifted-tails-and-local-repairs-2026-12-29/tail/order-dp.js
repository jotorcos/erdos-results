// Phase139 mixed classes with interleaved unit padding, exact greedy recognition.
const mod=(a,q)=>((a%q)+q)%q;
let seed=1398841;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function key(a,b){return a+','+b;}
function local(q,e,c,P){let R=P.map(([a,b],i)=>({x:a,y:b,u:mod(a+b,q),i})),T=R.reduce((s,p)=>s+p.u,0);if(!P.length)return [];
 if(c!==e-c){R.sort((a,b)=>a.x-b.x);let t=0;for(let p of R){p.h=p.x+t;t+=p.u;}let L=R.filter(p=>p.h<R[0].h+q),J=R.filter(p=>p.h>=R[0].h+q).reverse();return L.map(p=>[[p.x,c],[p.y,e-c]]).concat(J.map(p=>[[p.y,e-c],[p.x,c]]));}
 for(let j=0;j<R.length;j++)for(let z of [R[j].x,R[j].y]){
 let L=q-T+R[j].u,X=[];for(let i=0;i<R.length;i++){let p=R[i],x=i===j?z:[p.x,p.y].find(x=>mod(z-x,q)<L);if(x===undefined)break;X.push({x,y:x===p.x?p.y:p.x,h:z-mod(z-x,q)});}
 if(X.length===R.length)return X.sort((a,b)=>a.h-b.h).map(p=>[[p.x,c],[p.y,c]]);
 }return null;}
function match(q,offs,B){let used=new Set,mid=new Set,X=[];function go(i){if(i===B.length)return true;for(let t of offs){let y=mod(t+B[i],q);if(!used.has(t)&&!mid.has(y)){used.add(t);mid.add(y);X.push(t);if(go(i+1))return true;X.pop();mid.delete(y);used.delete(t);}}return false;}return go(0)?X:null;}
function reserveFill(q,e,P,slots){let half=Math.floor((q+1)/2),A=slots.filter(x=>x<half),B=slots.filter(x=>x>=half),res=new Map;let i=0;for(let [T,flip] of [[A,false],[B,true]]){let X=P.slice(i,i+T.length).map(([a,b])=>flip?[[b,e-4],[a,4]]:[[a,4],[b,e-4]]);i+=T.length;let Y=match(q,T,X.map(p=>p[0][0]));if(!Y)throw Error('reserve transversal');for(let j=0;j<X.length;j++)res.set(Y[j],X[j]);}return res;}
function schedule(q,e,W,R,tail,T,w){let forbid=new Map;for(let [x,c] of tail){if(!c)continue;if(!forbid.has(c))forbid.set(c,new Set);forbid.get(c).add(mod(T+x,q));}
 let base=0,used=0,shifts=[],tight=0,product=0,F=[];for(let C of W){let bad=new Set,off=0;for(let p of C){let [x,c]=p[0],Z=forbid.get(c)??new Set;product+=Z.size;for(let y of Z){let a=mod(y-base-off-x,q);if(a%w===0&&a/w<=R)bad.add(a/w);}off+=mod(p[0][0]+p[1][0],q);}
 tight+=bad.size;F.push(bad);let d=used;while(bad.has(d))d++;shifts.push(d);used=d;base+=off;}
 // independent brute DP of all possible cumulative padding allocations, computing literal shifted middles.
 let states=new Set([0]);base=0;for(let C of W){let next=new Set;for(let p of states)for(let k=p;k<=R;k++){let off=base+w*k,good=true;for(let a of C){let [x,c]=a[0];if(forbid.get(c)?.has(mod(off+x,q))){good=false;break;}off+=mod(a[0][0]+a[1][0],q);}if(good)next.add(k);}states=next;base+=C.reduce((s,p)=>s+mod(p[0][0]+p[1][0],q),0);}
 if((used<=R)!==!!states.size||states.size&&used!==Math.min(...states))throw Error('greedy oracle');if(tight<=R&&used>R)throw Error('bound');
 return {used,shifts,tight,product,F};}
function chooseOrder(q,e,W,R,tail,T,w){let k=W.length,F=new Map;for(let [x,c] of tail){if(!c)continue;if(!F.has(c))F.set(c,new Set);F.get(c).add(mod(T+x,q));}
 const mass=C=>C.reduce((s,p)=>s+mod(p[0][0]+p[1][0],q),0),M=W.map(mass),B=Array(2**k).fill(0),D=Array(2**k).fill(R+1);D[0]=0;
 for(let m=1;m<2**k;m++){let low=m&-m,i=31-Math.clz32(low);B[m]=B[m^low]+M[i];}
 function next(i,base,t){let bad=new Set,offset=base;for(let p of W[i]){for(let y of F.get(p[0][1])??[]){let a=mod(y-offset-p[0][0],q);if(a%w===0&&a/w<=R)bad.add(a/w);}offset+=mod(p[0][0]+p[1][0],q);}while(bad.has(t))t++;return t;}
 for(let m=0;m<2**k;m++)if(D[m]<=R)for(let i=0;i<k;i++)if(!(m>>i&1)){let t=next(i,B[m],D[m]),v=m|1<<i;D[v]=Math.min(D[v],t);}
 let brute=R+1;function go(m,base,t){if(t>R)return;if(m===2**k-1){brute=Math.min(brute,t);return;}for(let i=0;i<k;i++)if(!(m>>i&1))go(m|1<<i,base+M[i],next(i,base,t));}go(0,0,0);if(D.at(-1)!==brute)throw Error('subset DP');return brute;}
let trials=16000,eligible=0,accept=0,strict=0,tightPass=0,guaranteed=0,cyclic=0,labels=0,mixed=0,self=0,multiple=0,usedPads=0,orderBetter=0,orderRescues=0,example=null;
for(let z=0;z<trials;z++){let q=41+rnd(240),e=10,w=2+rnd(5),R=1+rnd(Math.min(16,Math.floor((q-2)/w))),P=[],W=[],pairs=[],seen=new Set(),T=w*R;let n=2+rnd(3);
 for(let c of [1,2,3,5].slice(0,n)){let C=[],k=2+rnd(8);for(let i=0;i<k;i++){let x=rnd(q),u=1+rnd(8),y=mod(u-x,q),a=key(x,c),b=key(y,e-c);if(a===b||seen.has(a)||seen.has(b)||T+u>q)continue;seen.add(a);seen.add(b);C.push([x,y]);T+=u;}if(C.length){let word=local(q,e,c,C);if(!word)break;W.push(word);pairs.push(...C.map(p=>[p,c]));}}
 if(!W.length||W.length<n-1||T>q)continue;
 for(let i=0;i<R;i++){let x=rnd(q),y=mod(w-x,q),a=key(x,4),b=key(y,6);if(seen.has(a)||seen.has(b)){i--;continue;}seen.add(a);seen.add(b);P.push([x,y]);}
 let tail=[[0,0]],k=1+rnd(8),cosets=[1,2,3,5,7,8,9];for(let i=0;i<k;i++){let a=[rnd(q),cosets[rnd(cosets.length)]];if(!tail.some(x=>x.join()===a.join()))tail.push(a);}
 let iscyc=rnd(4)===0;if(iscyc)tail.push([mod(-T,q),0]);if(T===q)continue;
 let L=tail.slice(1).map(([a,b],i)=>[mod(a-tail[i][0],q),mod(b-tail[i][1],e)]),lk=L.map(x=>x.join());if(lk.includes('0,0')||lk.some(x=>seen.has(x))||new Set(lk).size!==lk.length)continue;
 let Z=schedule(q,e,W,R,tail.slice(1),T,w);let opt=chooseOrder(q,e,W,R,tail.slice(1),T,w);if(opt<Math.min(R+1,Z.used))orderBetter++;if(opt<=R&&Z.used>R)orderRescues++;eligible++;guaranteed+=Z.product<=R;tightPass+=Z.tight<=R;if(Z.used>R)continue;accept++;strict+=Z.product>R;usedPads+=Z.used;let offs=[],order=[],t=0,prev=0;
 for(let i=0;i<W.length;i++){let d=Z.shifts[i]-prev;for(let j=0;j<d;j++){offs.push(t);order.push(t);t+=w;}prev=Z.shifts[i];for(let p of W[i]){order.push(p);t+=mod(p[0][0]+p[1][0],q);}}
 for(let j=prev;j<R;j++){offs.push(t);order.push(t);t+=w;}
 if(t!==T||offs.length!==R)throw Error('total');
 let Y=reserveFill(q,e,P,offs),word=order.flatMap(x=>typeof x==='number'?Y.get(x):x).concat(L),S=new Set(['0,0']),a=0,b=0;
 for(let i=0;i<word.length;i++){a=mod(a+word[i][0],q);b=mod(b+word[i][1],e);let k=key(a,b);if(S.has(k)&&!(i===word.length-1&&k==='0,0'&&iscyc))throw Error('prefix collision');S.add(k);}
 if(new Set(word.map(x=>x.join())).size!==word.length||word.some(x=>x.join()==='0,0'))throw Error('labels');labels+=word.length;cyclic+=iscyc;mixed+=W.some(C=>new Set(C.map(p=>mod(p[0][0]+p[1][0],q))).size>1);self+=W.some(C=>C[0][0][1]===5);multiple+=W.length>1;
 if(!example&&Z.used>0&&Z.product>R)example={q,e,w,R,T,used:Z.used,product:Z.product,shifts:Z.shifts,word};
}
console.log(JSON.stringify({trials,eligible,accept,strict,tightPass,guaranteed,cyclic,labels,mixed,self,multiple,usedPads,orderBetter,orderRescues,example}));