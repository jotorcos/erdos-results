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

// Enumerate all binary trees with fixed initial leaf order.
function allTrees(l,r){if(r-l===1)return [{mask:1<<l,leaf:l,id:-1}];let out=[];for(let m=l+1;m<r;m++)for(let a of allTrees(l,m))for(let b of allTrees(m,r))out.push({mask:a.mask|b.mask,a,b});return out}
function indexTree(root){let nodes=[],parent=[];function copy(x,p){if(x.id===-1)return {...x};let y={mask:x.mask,id:nodes.length};nodes.push(y);if(p>=0)parent[y.id]=p;y.a=copy(x.a,y.id);y.b=copy(x.b,y.id);return y}return{root:copy(root,-1),nodes,parent}}
let A=[2,5,8,7,6,4,9,12,1,11],p=13,found=null,count=0,yes=0,two=0;let flatYes=flat(A,p);for(let root of allTrees(0,A.length)){let T=indexTree(root),B=clauses(T,A,p);count++;if(B.impossible)continue;for(let b=0;b<(1<<(A.length-2));b++)if(sat(B.C,b)){let w=leafword(T.root,orientation(T,b),A);if(!valid(w,p))throw Error('invalid');yes++;if(B.max<=2)two++;if(!found||found.max>B.max)found={A,p,tree:T.root,witness:w,max:B.max,clauses:B.C};break}}console.log(JSON.stringify({flatYes,count,yes,two,found},null,2))
