// Phase156 resource-frontier exact edit search, public reproduction.
let seed=1562026;const rand=n=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)%n;
const mod=(x,q)=>(x%q+q)%q;
function lab(U,q){return U.map((x,i)=>mod(U[(i+1)%U.length]-x,q))}
function valid(A,q){return A.length>=2&&A.every(x=>x>0&&x<q)&&new Set(A).size===A.length&&mod(A.reduce((x,y)=>x+y,0),q)===0}
function same(A,B){return A.length===B.length&&A.every(x=>B.includes(x))&&new Set(B).size===B.length}
function shuffled(xs){let a=xs.slice();for(let i=a.length-1;i>0;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function frontier(U,A,q,D,K,BD=1e9,BK=1e9){let m=U.length,n=A.length,F=U.concat(U[0]),options=Array.from({length:m},()=>[]),resources=new Map(),first=[],last=[];
 function bit(key,i){if(!resources.has(key)){resources.set(key,resources.size);first.push(i);last.push(i)}let h=resources.get(key);last[h]=i;return 1n<<BigInt(h)}
 let N=0;for(let i=0;i<m;i++)for(let j=i+1;j<=Math.min(m,i+D+1);j++){
 let start=F[i],end=F[j],seen=new Set([start]),ls=[],vs=[];
 function rec(cur,used){let a=mod(end-cur,q);if(a&&A.includes(a)&&!used.has(a)&&(!seen.has(end)||j===m&&i===0&&end===start)){
 let labels=ls.concat(a),holes=vs.slice();let mask=0n;for(let x of labels)mask|=bit('L'+x,i);for(let x of holes)mask|=bit('V'+x,i);if(j<m)mask|=bit('V'+end,i);
 options[i].push({j,labels,holes,mask});N++}
 if(ls.length>=K)return;
 for(let a of A){if(used.has(a))continue;let v=mod(cur+a,q);if(v===F[0]||v===end||seen.has(v))continue;seen.add(v);used.add(a);vs.push(v);ls.push(a);rec(v,used);ls.pop();vs.pop();seen.delete(v);used.delete(a)}}
 rec(start,new Set())}
 let active=Array(m+1).fill(0n),width=0;let w=Array(m+1).fill(0);
 for(let r=0;r<first.length;r++)for(let i=first[r]+1;i<=last[r];i++){active[i]|=1n<<BigInt(r);w[i]++}
 width=Math.max(...w);let dp=Array.from({length:m+1},()=>new Map());let nodes=0;dp[0].set('0/0/0',{mask:0n,count:0,deleted:0,back:null});for(let i=0;i<m;i++)for(let s of dp[i].values()){
 for(let o of options[i]){if((s.mask&o.mask)!==0n||s.count+o.labels.length>n)continue;let b=(s.mask|o.mask)&active[o.j],c=s.count+o.labels.length,deleted=s.deleted+o.j-i-1;if(deleted>BD||c-o.j+deleted>BK)continue;let key=b+'/'+c+'/'+deleted;if(!dp[o.j].has(key)){dp[o.j].set(key,{mask:b,count:c,deleted,back:{s,o,i}});nodes++}}}
 let x=[...dp[m].values()].find(x=>x.count===n);if(!x)return {yes:false,width,N,nodes};let paths=[];while(x.back){paths.push(x.back);x=x.back.s}paths.reverse();let W=[F[0]],ret=[0];for(let b of paths){W.push(...b.o.holes);if(b.o.j<m){W.push(F[b.o.j]);ret.push(b.o.j)}}
 if(new Set(W).size!==W.length||!same(A,lab(W,q)))throw Error('witness');
 return {yes:true,width,N,nodes,W,ret}}
function oracle(U,A,q,D,K,BD=1e9,BK=1e9,singleWindow=false){let m=U.length,n=A.length,F=U.concat(U[0]),T=[F[0]],used=Array(n).fill(false),V=new Set(T),tries=0;
 function design(){let P=T.concat(T[0]);function des(i,h,d,w){if(i===m)return h===n&&d<=BD&&n-m+d<=BK;for(let j=i+1;j<=Math.min(i+D+1,m);j++)for(let s=h+1;s<=Math.min(h+K+1,n);s++){if((j===m)!==(s===n))continue;if(F[j]!==P[s])continue;let z=j-i-1;if(d+z>BD||s-j+d+z>BK||singleWindow&&w+(z>0)>1)continue;if(des(j,s,d+z,w+(z>0)))return true}return false}return des(0,0,0,0)}
 function rec(s,k){if(k===n){tries++;return design()}for(let z=0;z<n;z++)if(!used[z]){
 let y=mod(s+A[z],q),last=k===n-1;if(last?y!==F[0]:V.has(y))continue;
 used[z]=true;if(!last){T.push(y);V.add(y)}if(rec(y,k+1))return true;if(!last){T.pop();V.delete(y)}used[z]=false}return false}
 return {yes:rec(F[0],0),tries}}
let stats={cases:0,yes:0,no:0,strict:0,offsets:0,oracleWords:0,states:0,options:0,oldReinsert:0},fixture=null;
for(let p of [5,7,11,13])for(let q of [p+2,p+4,p+6])for(let it=0;it<240;it++){
 let m=4+rand(Math.min(3,p-3)),V=shuffled(Array.from({length:p},(_,i)=>i)).slice(0,m);let B=lab(V,p);if(!valid(B,p))continue;
 let r=rand(p),U=V.map(v=>Math.floor((q*v+r)/p)),del1=1+rand(m-2),del2=(del1+2)%m;if(del2===0)del2=(del2+1)%m;
 let removed=new Set([del1,del2]);if(removed.size!==2||removed.has(0))continue;let W=U.filter((_,i)=>!removed.has(i));for(let j=0;j<2;j++){let v;do{v=rand(q)}while(W.includes(v));W.splice(1+rand(W.length),0,v)}let A=lab(W,q);if(it%2){A=shuffled(Array.from({length:q-1},(_,i)=>i+1)).slice(0,m-1);A.push(mod(-A.reduce((x,y)=>x+y,0),q))}if(!valid(A,q))continue;
 stats.cases++;let yes=false,one=false,best=null,seen=new Set();for(let z=0;z<p;z++){let U=V.map(v=>Math.floor((q*v+z)/p));if(seen.has(U.join()))continue;seen.add(U.join());stats.offsets++;let f=frontier(U,A,q,2,2,2,2),o=oracle(U,A,q,2,2,2,2);if(o.yes!==f.yes)throw Error('mismatch');stats.oracleWords+=o.tries;stats.states+=f.nodes;stats.options+=f.N;
 if(f.yes){yes=true;best??={p,q,V,U,r:z,A,W:f.W,ret:f.ret};if(!one){for(let rot=0;rot<m;rot++){let R=U.slice(rot).concat(U.slice(0,rot));let x=oracle(R,A,q,2,2,2,2,true);stats.oracleWords+=x.tries;if(x.yes){one=true;break}}}}
 // A valid one-window solution on another anchor might be absent on designated anchor; after checking all offset, verify independently if strict.
 }
 if(yes&&!one){for(let z=0;z<p&&!one;z++){let U=V.map(v=>Math.floor((q*v+z)/p));for(let rot=0;rot<m;rot++){let R=U.slice(rot).concat(U.slice(0,rot));let x=oracle(R,A,q,2,2,2,2,true);stats.oracleWords+=x.tries;if(x.yes){one=true;break}}}}
 stats.yes+=yes;stats.no+=!yes;if(yes&&!one){stats.strict++;fixture??=best}if(yes&&best.W.some(x=>best.U.includes(x)&&!best.ret.map(i=>best.U[i]).includes(x)))stats.oldReinsert++;
}
console.log(JSON.stringify({stats,fixture},null,2))
