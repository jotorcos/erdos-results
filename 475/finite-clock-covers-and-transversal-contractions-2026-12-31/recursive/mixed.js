// Phase154 hierarchical flip, independent direct leaf expansion checks
let seed=154;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
function mod(x,p){return ((x%p)+p)%p}
function tree(n){let nodes=[],parent=[];function mk(l,r){if(r-l===1)return {mask:1<<l,leaf:l,id:-1};let m=l+1+rnd(r-l-1),id=nodes.length,x={mask:((1<<r)-1)^((1<<l)-1),id};nodes.push(x);x.a=mk(l,m);x.b=mk(m,r);for(let y of [x.a,x.b])if(y.id>=0)parent[y.id]=id;return x}return {root:mk(0,n),nodes,parent}}
function leafword(t,bits,A){if(t.id<0)return [A[t.leaf]];let a=leafword(t.a,bits,A),b=leafword(t.b,bits,A);return bits>>t.id&1?b.concat(a):a.concat(b)}
function contiguous(t,M){ // list [internal id, orientation] for one feasible pattern
 let o=[];function pre(x,S,prefix){if(S===0||S===x.mask)return true;if(x.id<0)throw Error('leaf');let a=S&x.a.mask,b=S&x.b.mask,ap=a!==0&&a!==x.a.mask,bp=b!==0&&b!==x.b.mask;if(ap&&bp)return false;
 let leftFirst;if(prefix){leftFirst=a===x.a.mask||b===0;}else{leftFirst=b===x.b.mask||a===0;}o.push([x.id,leftFirst?0:1]);
 if(ap)return pre(x.a,a,prefix);if(bp)return pre(x.b,b,prefix);return true}
 let x=t;while(x.id>=0&&(!(M&x.a.mask)||!(M&x.b.mask)))x=M&x.a.mask?x.a:x.b;
 if(M===x.mask)return [];
 if(x.id<0)throw Error('bad');o.push([x.id,0]);if(!pre(x.a,M&x.a.mask,false)||!pre(x.b,M&x.b.mask,true))return null;return o}
function clauses(T,A,p){let n=A.length,all=(1<<n)-1,C=[],max=0,impossible=false;let S=new Int32Array(all+1);for(let m=1;m<all;m++){let b=m&-m;S[m]=(S[m^b]+A[31-Math.clz32(b)])%p;if(S[m])continue;let o=contiguous(T.root,m);if(o===null)continue;let vals=new Map(o);let c=[];for(let [id,v] of o){let par=T.parent[id];if(vals.has(par))c.push([id-1,v^vals.get(par)])}
 if(c.length!==Math.max(0,o.length-1))throw Error('disconnected '+JSON.stringify(o));
 if(!c.length)impossible=true;max=Math.max(max,c.length);C.push(c)}return {C,max,impossible}}
function orientation(T,bits){let o=0;for(let i=1;i<T.nodes.length;i++){let b=(bits>>(i-1)&1)^(o>>T.parent[i]&1);o|=b<<i}return o}
function valid(a,p){let s=0,S=new Set([0]);for(let i=0;i<a.length;i++){s=(s+a[i])%p;if(i===a.length-1)return s===0;if(S.has(s))return false;S.add(s)}return false}
function sat(C,b){return C.every(c=>c.some(([i,x])=>(b>>i&1)!==x))}
function sat2(C,d){if(C.some(c=>!c.length))return false;let G=Array.from({length:2*d},()=>[]);for(let c of C){if(c.length>2)throw Error('not 2sat');let l=2*c[0][0]+(1-c[0][1]),r=c.length===2?2*c[1][0]+(1-c[1][1]):l;G[l^1].push(r);G[r^1].push(l)}function reach(i,j){let st=[i],seen=new Set(st);while(st.length){let x=st.pop();if(x===j)return true;for(let y of G[x])if(!seen.has(y)){seen.add(y);st.push(y)}}return false}
 for(let k=0;k<d;k++)if(reach(2*k,2*k+1)&&reach(2*k+1,2*k))return false;return true}
function permutations(a){if(a.length===0)return [[]];return a.flatMap((x,i)=>permutations(a.filter((_,k)=>k!==i)).map(w=>[x,...w]))}
function flat(A,p){for(let r=0;r<A.length;r++){let a=A.slice(r).concat(A.slice(0,r));let seen=new Set([0]);function search(i,s){if(i===a.length)return s===0;for(let k=1;k<=3&&i+k<=a.length;k++)for(let w of permutations(a.slice(i,i+k))){let t=s,newv=[],good=true;for(let l=0;l<w.length;l++){t=(t+w[l])%p;let end=i+l+1===a.length;if(end?t!==0:seen.has(t)||newv.includes(t)){good=false;break}newv.push(t)}if(good){for(let h of newv)if(h!==0)seen.add(h);if(search(i+k,t))return true;for(let h of newv)if(h!==0)seen.delete(h)}}return false}if(search(0,0))return true}return false}

function treeDP(T,C,h){
 if(C.some(c=>!c.length))return {bits:null,capped:false};
 let dep=[0];for(let i=1;i<T.nodes.length;i++)dep[i]=dep[T.parent[i]]+1;
 let fork=Array.from({length:T.nodes.length},()=>[]),chains=[],maxFork=0;
 for(let c0 of C){let c=c0.map(([k,b])=>[k+1,b]).sort((a,b)=>dep[a[0]]-dep[b[0]]);let min=dep[c[0][0]],top=T.parent[c[0][0]],isfork=c.length>1&&dep[c[1][0]]===min;if(isfork){let H=Math.max(...c.map(([k])=>dep[k]-dep[top]));maxFork=Math.max(maxFork,H);fork[top].push(c.map(([k,b])=>[k-1,b]));if(H>h)return {bits:null,capped:true,maxFork}}else chains.push(c)}
 // Aho-Corasick dictionary of chain patterns, outputs keyed to end-node index.
 let st=[{go:[-1,-1],fail:0,out:[]}];for(let c of chains){let cur=0;for(let i=0;i<c.length;i++){if(i&&T.parent[c[i][0]]!==c[i-1][0])throw Error('not chain');let b=c[i][1];if(st[cur].go[b]<0){st[cur].go[b]=st.length;st.push({go:[-1,-1],fail:0,out:[]})}cur=st[cur].go[b]}st[cur].out.push(c.at(-1)[0])}
 let q=[];for(let b=0;b<2;b++){if(st[0].go[b]<0)st[0].go[b]=0;else q.push(st[0].go[b])}
 for(let i=0;i<q.length;i++){let x=q[i],s=st[x];for(let b=0;b<2;b++){if(s.go[b]<0)s.go[b]=st[s.fail].go[b];else{let y=s.go[b];st[y].fail=st[s.fail].go[b];st[y].out=st[y].out.concat(st[st[y].fail].out);q.push(y)}}}
 let masks=[],short=[];function mask(x,d){if(d<=0)return 0;let m=0;for(let y of [x.a,x.b])if(y.id>=0)m|=(1<<(y.id-1))|mask(y,d-1);return m}for(let x of T.nodes){masks[x.id]=mask(x,h);short[x.id]=mask(x,h-1)}
 let memo=new Map();function dp(x,state,inherited){let id=x.id,k=[id,state,inherited].join(',');if(memo.has(k))return memo.get(k);let free=masks[id]^short[id];for(let b=free;;b=(b-1)&free){let ass=b|inherited;if(fork[id].every(c=>c.some(([i,x])=>(ass>>i&1)!==x))){let out=ass,ok=true;for(let y of [x.a,x.b])if(y.id>=0){let s=st[state].go[ass>>(y.id-1)&1];if(st[s].out.includes(y.id)){ok=false;break}let z=dp(y,s,ass&short[y.id]);if(z===null){ok=false;break}out|=z}if(ok){memo.set(k,out);return out}}if(!b)break}memo.set(k,null);return null}
 // Root has no inherited restriction: enumerate initial h-1 layers.
 let bits=null;for(let b=short[0];;b=(b-1)&short[0]){let z=dp(T.root,0,b);if(z!==null){bits=z;break}if(!b)break}return {bits,capped:false,states:st.length,memo:memo.size,maxFork}}

function mixed(T,C,h,cap){let dep=[0];for(let i=1;i<T.nodes.length;i++)dep[i]=dep[T.parent[i]]+1;let keep=[],wide=[];for(let c of C){if(!c.length)return {bits:null,capped:false,f:0};let a=c.map(([k,b])=>[k+1,b]).sort((a,b)=>dep[a[0]]-dep[b[0]]),min=dep[a[0][0]],top=T.parent[a[0][0]];if(a.length<2||dep[a[1][0]]!==min||Math.max(...a.map(([k])=>dep[k]-dep[top]))<=h){keep.push(c);continue}
 let branches=[[],[]],first=a[0][0];for(let z of a){let k=z[0];while(T.parent[k]!==top)k=T.parent[k];branches[k===first?0:1].push([z[0]-1,z[1]])}if(!branches[0].length||!branches[1].length)throw Error('bad fork');wide.push(branches)}
 if(wide.length>cap)return {bits:null,capped:true,f:wide.length};let runs=0;for(let b=0;b<(1<<wide.length);b++){let c=keep.concat(wide.map((a,i)=>a[b>>i&1]));runs++;let r=treeDP(T,c,h);if(r.capped)throw Error('cap after split');if(r.bits!==null)return {bits:r.bits,capped:false,f:wide.length,runs}}return {bits:null,capped:false,f:wide.length,runs}}
let rows=[];for(let p of [13,17,19,23,31,53]){let row={p,draws:0,tests:0,eligible:0,wideEligible:0,wideYes:0,yes:0,maxRuns:0,cap:0};for(let k=0;k<700;k++){let n=5+rnd(Math.min(12,p-1)-4),A=[];while(A.length<n-1){let a=1+rnd(p-1);if(!A.includes(a))A.push(a)}let last=mod(-A.reduce((a,b)=>a+b,0),p);if(!last||A.includes(last))continue;A.push(last);let T=tree(n),B=clauses(T,A,p),R=mixed(T,B.C,2,8);row.draws++;if(R.capped){row.cap++;continue}row.eligible++;row.wideEligible+=+(R.f>0);let yes=false;for(let b=0;b<(1<<(n-2));b++){let W=leafword(T.root,orientation(T,b),A);if(valid(W,p)){yes=true}row.tests++}
 if(yes!==(R.bits!==null))throw Error('mixed mismatch');if(R.bits!==null){row.yes++;row.wideYes+=+(R.f>0);if(!valid(leafword(T.root,orientation(T,R.bits),A),p))throw Error('bad witness')}row.maxRuns=Math.max(row.maxRuns,R.runs||0)}rows.push(row)}console.log(JSON.stringify(rows,null,2))
