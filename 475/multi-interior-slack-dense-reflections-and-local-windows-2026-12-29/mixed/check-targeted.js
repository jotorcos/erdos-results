let seed=260122, rand=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%n),m=(a,q)=>(a%q+q)%q;
function arc(P,q,T){return P.some(([x,y,u])=>[x,y].some(z=>P.every(([a,b])=>m(z-a,q)<q-T+u||m(z-b,q)<q-T+u)))}
function words(P,q,t,F){let D=new Map;
function rec(mask,M,W,t){if(mask===(1<<P.length)-1){let k=[...M].sort((a,b)=>a-b).join(',');if(!D.has(k))D.set(k,{M:[...M],W});return}
for(let i=0;i<P.length;i++)if(!(mask>>i&1)){let [x,y,u]=P[i];for(let [a,b] of [[x,y],[y,x]]){let z=m(t+a,q);if(M.has(z)||F.has(z))continue;M.add(z);rec(mask|1<<i,M,[...W,a,b],t+u);M.delete(z)}}}
rec(0,new Set,[],t);return [...D.values()]}
function solve(P,q,w,F){let t=0,C=[];for(let i=0;i<P.length;i+=w){let S=P.slice(i,i+w);C.push(words(S,q,t,F));t+=S.reduce((a,b)=>a+b[2],0)}
let E=new Map,B=new Map;C.forEach((v,i)=>{for(let a of v)for(let z of a.M){if(!B.has(z))B.set(z,i);E.set(z,i)}});let D=new Map([['',{V:[],W:[]}]]),states=1,front=0;
for(let i=0;i<C.length;i++){front=Math.max(front,[...E].filter(([z,j])=>B.get(z)<=i&&j>i).length);let N=new Map;for(let p of D.values())for(let a of C[i]){if(a.M.some(z=>p.V.includes(z)))continue;let V=[...p.V,...a.M].filter(z=>E.get(z)>i).sort((a,b)=>a-b),k=V.join(',');if(!N.has(k))N.set(k,{V,W:[...p.W,...a.W]})}D=N;states+=D.size;if(!D.size)return {ok:false,states,front}}
return {ok:true,W:D.values().next().value.W,states,front}}
function brute(P,q,w,F){let S=new Set(F);function rec(i,mask,t){if(i===P.length)return true;for(let j=i-i%w;j<Math.min(P.length,i-i%w+w);j++)if(!(mask>>j&1)){let [x,y,u]=P[j];for(let z of [x,y]){let a=m(t+z,q);if(S.has(a))continue;S.add(a);if(rec(i+1,mask|1<<j,t+u))return true;S.delete(a)}}return false}return rec(0,0,0)}
function direct(P,q,W,F,T){let S=new Set([0]),v=0;for(let k=0;k<W.length;k++){v=m(v+2*W[k]+1,2*q);if(k%2===0&&F.has((v-1)/2))throw Error('forbidden');if(S.has(v)&&!(k===W.length-1&&T===q&&v===0))throw Error('prefix');S.add(v)}
if(P.flatMap(x=>x.slice(0,2)).sort((a,b)=>a-b).join(',')!==[...W].sort((a,b)=>a-b).join(','))throw Error('labels')}
let R={tested:0,accept1:0,accept2:0,accept3:0,strict2:0,strict3:0,beyondArc:0,cyclic:0,withF:0,smallBrute:0,states:0,maxFront:0,example:null};
for(let it=0;it<8000;it++){let q=7+rand(45),r=2+rand(Math.min(9,Math.floor(q/2))-1),P=[],S=new Set,T=0;
for(let i=0;i<r;i++){let choices=[];for(let x=0;x<q;x++)if(!S.has(x))for(let u=1;u<=Math.min(q-T-(r-i-1),8);u++){let y=m(u-1-x,q);if(y!==x&&!S.has(y))choices.push([x,y,u])}if(!choices.length)break;let a=choices[rand(choices.length)];P.push(a);S.add(a[0]);S.add(a[1]);T+=a[2]}if(P.length!==r)continue;
let F=new Set;for(let j=0,k=rand(4);j<k;j++)F.add(rand(q));
let A=[1,2,3].map(w=>solve(P,q,w,F));if(A[0].ok&&(!A[1].ok||!A[2].ok))throw Error('nesting');R.tested++;
for(let i=0;i<3;i++){let z=A[i];R.states+=z.states;R.maxFront=Math.max(R.maxFront,z.front);if(z.ok){R['accept'+(i+1)]++;direct(P,q,z.W,F,T)}}
if(A[1].ok&&!A[0].ok)R.strict2++;if(A[2].ok&&!A[1].ok&&!A[0].ok)R.strict3++;
if(A[2].ok&&!arc(P,q,T)){R.beyondArc++;if(!R.example&&!F.size&&!A[0].ok)R.example={P,q,T,W:A[2].W}}
if(A[2].ok){if(T===q)R.cyclic++;if(F.size)R.withF++}
if(r<=7&&R.smallBrute<2000){for(let w=1;w<=3;w++)if(brute(P,q,w,F)!==A[w-1].ok)throw Error('brute');R.smallBrute++}}
return R;