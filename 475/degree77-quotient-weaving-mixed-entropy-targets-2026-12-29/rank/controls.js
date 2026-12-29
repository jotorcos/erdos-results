function main(){
function group(ds){let N=ds.reduce((a,b)=>a*b,1);const add=(a,b)=>{let r=0,k=1;for(let d of ds){r+=((a%d+b%d)%d)*k;k*=d;a=Math.floor(a/d);b=Math.floor(b/d)}return r};return {N,add,ds}}
let seed=13309;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n},sum=(A,G)=>A.reduce(G.add,0);
function find1(a,G,strong){let n=a.length,all=(1<<n)-1,dead=new Set();function dfs(mask,s,seen,ord){if(mask===all)return ord;let key=mask+"/"+seen;if(dead.has(key))return null;for(let i=0;i<n;i++)if(!(mask>>i&1)){let t=G.add(s,a[i]),next=mask|1<<i,bit=1n<<BigInt(t);if((seen&bit)&&!(strong&&next===all&&t===0))continue;let r=dfs(next,t,seen|bit,[...ord,a[i]]);if(r)return r}dead.add(key);return null}return dfs(0,0,strong?1n:0n,[])}
function find2(a,G,strong){function dfs(out,rest){if(!rest.length)return out;for(let i=0;i<rest.length;i++){let x=rest[i],s=x,bad=x===0;for(let j=out.length-1;j>=0;j--){s=G.add(s,out[j]);if(s===0&&(strong?(j>0||rest.length!==1):j>0)){bad=true;break}}if(!bad){let r=dfs([...out,x],rest.filter((_,k)=>k!==i));if(r)return r}}return null}return dfs([],a)}
function verify1(a,G,strong){for(let i=strong?0:1;i<a.length;i++){let s=0;for(let j=i;j<a.length;j++){s=G.add(s,a[j]);if(s===0&&!(strong&&i===0&&j===a.length-1))return false}}return true}
function verify2(a,G,strong){let seen=new Set(),s=0;if(strong)seen.add(0);for(let i=0;i<a.length;i++){s=G.add(s,a[i]);if(seen.has(s)&&!(strong&&i===a.length-1&&s===0))return false;seen.add(s)}return true}
function lift(R,ord,π){let rest=[...R],out=[];for(let x of ord){let i=rest.findIndex(y=>π(y)===x);out.push(rest.splice(i,1)[0])}if(rest.length)throw Error("lift");return out}
function gaps(R,B,gs){let a=[];for(let i=0;i<=R.length;i++){for(let j=0;j<B.length;j++)if(gs[j]===i)a.push(...B[j]);if(i<R.length)a.push(R[i])}return a}
function range(n,i=0){return Array.from({length:n},(_,k)=>k+i)}
function counts(){return {sets:0,weak:0,emptyX:0,singletonR:0,repeated:0,weakOnly:0,weakGap:0,strongPath:0,strongZero:0,promote:0,promoteStrict:0,promoteBoundary:0,prefixCases:0,boundarySameFail:0,mutations:0,lineSamples:0,linePairs:0,lineInternal:0}}
let C=counts(),P=counts(),example={};
function test(A,G,Q,π,mode,C){C.sets++;const find=mode===1?find1:find2,verify=mode===1?verify1:verify2;function check(a,strong){if(a.length!==A.length||[...a].sort((a,b)=>a-b).join()!==[...A].sort((a,b)=>a-b).join()||!verify(a,G,strong))throw Error("construction")}
let X=A.filter(x=>π(x)===0),R=A.filter(x=>π(x)!==0),m=R.length;if(!m)return;
let w=find(R.map(π),Q,false),s=find(R.map(π),Q,true),x=find(X,G,false);if(w&&!verify(w,Q,false)||s&&!verify(s,Q,true))throw Error("finder");
if(w&&x){let RR=lift(R,w,π),a;if(!X.length){C.emptyX++;a=RR}else if(m===1){C.singletonR++;a=[...x,...RR]}else a=[RR[0],x[0],...RR.slice(1),...x.slice(1)];check(a,false);C.weak++;if(new Set(w).size<w.length)C.repeated++;if(!s)C.weakOnly++}
for(let b=1;b<=X.length;b++){let B=range(b).map(()=>[]);for(let i=0;i<X.length;i++)B[i%b].push(X[i]);if(!B.every(D=>sum(D,G)!==0&&verify(D,G,true)))continue;
if(w&&b<=m){check(gaps(lift(R,w,π),B,range(b,1)),false);C.weakGap++}
if(s){let t=sum(s,Q),RR=lift(R,s,π);if(t!==0&&b<=m+1){check(gaps(RR,B,range(b)),true);C.strongPath++}else if(t===0&&b<=m-1){check(gaps(RR,B,range(b,1)),true);C.strongZero++}}
if(!w||b>m-1)continue;let RR=lift(R,w,π),p=0,j=0;for(let i=0;i<m;i++){p=Q.add(p,w[i]);if(p===0)j=i+1}let candidate=null;
if(j===0)candidate=gaps(RR,B,range(b));else if(j===m)candidate=gaps(RR,B,range(b,1));
else{C.prefixCases++;let lo=Math.max(0,b-(m-j)),hi=Math.min(b,j-1),t=sum(RR.slice(0,j),G);
if(mode===1&&b<=m-2){if(lo>=hi)throw Error("capacity");let k=lo;let v=G.add(t,sum(B.slice(0,k).flat(),G));if(v===0)k++;if(G.add(t,sum(B.slice(0,k).flat(),G))===0)throw Error("prefix adjustment");candidate=gaps(RR,B,[...range(k,1),...range(b-k,j+1)])}
else for(let mask=0;mask<(1<<b);mask++){let P=B.filter((_,i)=>mask>>i&1),S=B.filter((_,i)=>!(mask>>i&1)),k=P.length;if(k<lo||k>hi)continue;if(G.add(t,sum(P.flat(),G))===0)continue;candidate=gaps(RR,[...P,...S],[...range(k,1),...range(b-k,j+1)]);break}
if(!candidate){if(b<=m-2||new Set(B.map(Z=>sum(Z,G))).size>1)throw Error("promotion missing");C.boundarySameFail++;continue}
}
check(candidate,true);C.promote++;if(!s){C.promoteStrict++;example[mode]??={A,w,X,B,candidate,G:G.ds,Q:Q.ds}}if(b===m-1)C.promoteBoundary++;
let mut=candidate.slice(1);if(mut.length===A.length)throw Error("mutation");C.mutations++;
}}
for(let m of [6,8,9,10,12])for(let q=2;q<m;q++)if(m%q===0){let G=group([m]),Q=group([q]);for(let mask=1;mask<(1<<(m-1));mask++){let A=range(m-1,1).filter(j=>mask>>(j-1)&1);if(A.length<=8)test(A,G,Q,x=>x%q,1,C)}}
for(let m of [12,15,16,18,20,21,24,27,30,35,36,49,60,77])for(let q=2;q<m;q++)if(m%q===0){let G=group([m]),Q=group([q]);for(let trial=0;trial<260;trial++){let n=2+rnd(Math.min(m-2,7)),A=[];while(A.length<n){let x=1+rnd(m-1);if(!A.includes(x))A.push(x)}test(A,G,Q,x=>x%q,1,C)}}
for(let kd of [2,3,4,5,7,9])for(let qds of [[2],[3],[5],[2,2],[2,3],[3,3]]){let Q=group(qds),G=group([...qds,kd]),π=x=>x%Q.N;for(let trial=0;trial<260;trial++){let n=2+rnd(Math.min(G.N-2,6)),A=[];while(A.length<n){let x=1+rnd(G.N-1);if(!A.includes(x))A.push(x)}test(A,G,Q,π,2,P)}}
for(let p of [2,3,5,7])for(let d of [2,3]){let G=group(Array(d).fill(p));let neg=x=>{let r=0,k=1;for(let j=0;j<d;j++){r+=(p-x%p)%p*k;k*=p;x=Math.floor(x/p)}return r};let line=x=>{let arr=[],t=0;for(let j=1;j<p;j++){t=G.add(t,x);arr.push(t)}return Math.min(...arr)};
for(let t=0;t<400;t++){let A=[],n=Math.min(G.N-1,2+rnd(12));while(A.length<n){let x=1+rnd(G.N-1);if(!A.includes(x))A.push(x)}let inside=new Map(),outside=new Map(),dist=new Map();for(let x of A){let L=line(x);dist.set(L,(dist.get(L)||0)+1)}
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let L=line(G.add(A[i],neg(A[j])));let both=line(A[i])===L&&line(A[j])===L;let M=both?inside:outside;M.set(L,(M.get(L)||0)+1);P.linePairs++;if(both)P.lineInternal++}
let expected=[...dist.values()].reduce((s,z)=>s+z*(z-1)/2,0),actual=[...inside.values()].reduce((a,b)=>a+b,0),ext=[...outside.values()].reduce((a,b)=>a+b,0);if(expected!==actual||ext+expected!==n*(n-1)/2||outside.size>ext)throw Error("pair decomposition");P.lineSamples++}}
return {cyclic:C,product:P,examples:example}}

console.log(JSON.stringify(main(),null,2));
