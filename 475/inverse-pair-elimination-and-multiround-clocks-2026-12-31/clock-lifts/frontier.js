// Phase156 resource-frontier exact edit search, public reproduction.
let seed=1562026;const rand=n=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)%n;
const mod=(x,q)=>(x%q+q)%q;
function lab(U,q){return U.map((x,i)=>mod(U[(i+1)%U.length]-x,q))}
function valid(A,q){return A.length>=2&&A.every(x=>x>0&&x<q)&&new Set(A).size===A.length&&mod(A.reduce((x,y)=>x+y,0),q)===0}
function same(A,B){return A.length===B.length&&A.every(x=>B.includes(x))&&new Set(B).size===B.length}
function shuffled(xs){let a=xs.slice();for(let i=a.length-1;i>0;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function frontier(U,A,q,D,K){let m=U.length,n=A.length,F=U.concat(U[0]),options=Array.from({length:m},()=>[]),resources=new Map(),first=[],last=[];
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
 width=Math.max(...w);let dp=Array.from({length:m+1},()=>new Map());let nodes=0;dp[0].set('0/0',{mask:0n,count:0,back:null});for(let i=0;i<m;i++)for(let s of dp[i].values()){
 for(let o of options[i]){if((s.mask&o.mask)!==0n||s.count+o.labels.length>n)continue;let b=(s.mask|o.mask)&active[o.j],c=s.count+o.labels.length,key=b+'/'+c;if(!dp[o.j].has(key)){dp[o.j].set(key,{mask:b,count:c,back:{s,o,i}});nodes++}}}
 let x=dp[m].get('0/'+n);if(!x)return {yes:false,width,N,nodes};let paths=[];while(x.back){paths.push(x.back);x=x.back.s}paths.reverse();let W=[F[0]],ret=[0];for(let b of paths){W.push(...b.o.holes);if(b.o.j<m){W.push(F[b.o.j]);ret.push(b.o.j)}}
 if(new Set(W).size!==W.length||!same(A,lab(W,q)))throw Error('witness');
 return {yes:true,width,N,nodes,W,ret}}
function oracle(U,A,q,D,K){let m=U.length,n=A.length,F=U.concat(U[0]),T=[F[0]],used=Array(n).fill(false),V=new Set(T),tries=0;
 function design(){let P=T.concat(T[0]),reach=Array.from({length:m+1},()=>new Uint8Array(n+1));reach[0][0]=1;for(let i=0;i<m;i++)for(let h=0;h<n;h++)if(reach[i][h])for(let j=i+1;j<=Math.min(i+D+1,m);j++)for(let s=h+1;s<=Math.min(h+K+1,n);s++){if((j===m)!==(s===n))continue;if(F[j]===P[s])reach[j][s]=1}return reach[m][n]!==0}
 function rec(s,k){if(k===n){tries++;return design()}for(let z=0;z<n;z++)if(!used[z]){
 let y=mod(s+A[z],q),last=k===n-1;if(last?y!==F[0]:V.has(y))continue;
 used[z]=true;if(!last){T.push(y);V.add(y)}if(rec(y,k+1))return true;if(!last){T.pop();V.delete(y)}used[z]=false}return false}
 return {yes:rec(F[0],0),tries}}
let stats={cases:0,yes:0,no:0,planted:0,strict:0,strictReal:0,oldReinsert:0,oracleWords:0,options:0,states:0,maxWidth:0,maxOptions:0,byWidth:{}};let fixture=null,fixtureReinsert=null;
for(let q of [7,9,11,13,17,19,23])for(let t=0;t<310;t++){
 let m=3+rand(Math.min(5,q-3)),U=shuffled(Array.from({length:q},(_,i)=>i)).slice(0,m),D=rand(Math.min(3,m)),K=rand(3),A;
 if(t%2===0){let retained=[0],i=0;while(i<m){let j=Math.min(m,i+1+rand(D+1));if(j<m)retained.push(j);i=j}
 let W=[];let occ=new Set(retained.map(i=>U[i]));for(let i of retained){W.push(U[i]);let k=rand(K+1);for(let j=0;j<k&&occ.size<q;j++){let v;do{v=rand(q)}while(occ.has(v));occ.add(v);W.push(v)}}A=lab(W,q)
 }else {let n=2+rand(Math.min(6,q-2));A=shuffled(Array.from({length:q-1},(_,i)=>i+1)).slice(0,n-1);A.push(mod(-A.reduce((x,y)=>x+y,0),q))}
 if(A.length>7||!valid(A,q))continue;stats.cases++;stats.planted+=t%2===0;let f=frontier(U,A,q,D,K),o=oracle(U,A,q,D,K);if(f.yes!==o.yes)throw Error(JSON.stringify({U,A,q,D,K,f,o}));stats.yes+=f.yes;stats.no+=!f.yes;stats.oracleWords+=o.tries;stats.options+=f.N;stats.states+=f.nodes;stats.maxWidth=Math.max(stats.maxWidth,f.width);stats.maxOptions=Math.max(stats.maxOptions,f.N);stats.byWidth[f.width]=(stats.byWidth[f.width]||0)+1;
 if(f.yes&&D&&K){let ins=frontier(U,A,q,0,K).yes,del=frontier(U,A,q,D,0).yes;if(!ins&&!del){stats.strict++;if(f.ret.length<m&&f.W.length>f.ret.length){stats.strictReal++;fixture??={U,A,q,D,K,w:f.W,ret:f.ret,width:f.width}}}let retained=new Set(f.ret.map(i=>U[i]));if(f.W.some(x=>U.includes(x)&&!retained.has(x))){stats.oldReinsert++;fixtureReinsert??={U,A,q,D,K,w:f.W,ret:f.ret}}}
}
console.log(JSON.stringify({stats,fixture,fixtureReinsert},null,2))
