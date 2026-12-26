// Exact atom census and prefix checks for the §4 examples. No dependencies.
function caseCheck(name,blocks,good,mod=null){const A=blocks.flat(),vec=Array.isArray(A[0]),key=x=>JSON.stringify(x),zero=vec?[0,0]:0,add=(a,b)=>vec?[((a[0]+b[0])%3+3)%3,mod?((a[1]+b[1])%mod+mod)%mod:a[1]+b[1]]:a+b,neg=a=>vec?[((3-a[0])%3+3)%3,mod?((mod-a[1])%mod+mod)%mod:-a[1]]:-a;function sum(a){return a.reduce(add,zero)}if(new Set(A.map(key)).size!==A.length||A.some(x=>key(x)===key(zero)))throw Error('labels');let atoms=[];for(let m=1;m<(1<<A.length);m++){let L=A.filter((_,i)=>m>>i&1);if(key(sum(L))===key(zero)&&!atoms.some(x=>(x&m)===x))atoms.push(m)}let lin=true;for(let i=0;i<atoms.length;i++)for(let j=i+1;j<atoms.length;j++){let z=atoms[i]&atoms[j];if(z&(z-1))lin=false}if(!lin)throw Error('not linear '+name);function process(blocks){let o=blocks.flat(),at=0;for(let i=0;i+1<blocks.length;i++){at+=blocks[i].length;[o[at-1],o[at]]=[o[at],o[at-1]]}let s=zero,p=[];for(let a of o){s=add(s,a);p.push(s)}let seen=new Set(),dups=[];for(let x of p){if(seen.has(key(x)))dups.push(x);seen.add(key(x))}return {order:o,prefix:p,dups}}
let bad=process(blocks),repair=good?process(good):null;if(good&&repair.dups.length)throw Error('repair');if((name.startsWith('three triangles')||name.startsWith('two triangles'))&&bad.dups.length)throw Error('torsion/small path');console.log(JSON.stringify({name,atoms:atoms.map(m=>A.filter((_,i)=>m>>i&1)),bad,repair}));}
caseCheck('pair foreign',[[1,-1],[2,-2],[3,-3]],[[1,-1],[-2,2],[-3,3]]);
caseCheck('pair disjoint',[[1,-1],[100,-100],[40,-40],[61,-61]],[[1,-1],[100,-100],[40,-40],[-61,61]]);
caseCheck('nonpair adjacent',[[10,-11,1],[1000,100,-1100],[-101,-1010,1111]],[[10,-11,1],[1000,-1100,100],[-101,-1010,1111]]);
caseCheck('two triangles: allowed C,A,D,B',[[101,-101],[1,-1],[99,-99],[-100,100]],null);
// Three triangles in Z3 x Z and four triangles in Z3^2. The latter uses the explicit local cycle, not a pair-path.
const a=[1,0],b=[0,1],c=[2,-1],d=[1,-1],neg=x=>[(3-x[0])%3,-x[1]];
const pairs=f=>f.map(x=>[x,neg(x)]);
caseCheck('three triangles: f',[...pairs([[2,0],[0,-1],[1,1],[2,1]])],null);
caseCheck('three triangles: fprime',[...pairs([[1,0],[0,-1],[2,1],[1,1]])],null);
caseCheck('four triangle atom census',[[[1,0],[2,0]],[[0,1],[0,2]],[[1,1],[2,2]],[[1,2],[2,1]]],null,3);
let f4=[[1,0],[0,1],[1,1],[1,2],[2,0],[0,2],[2,2],[2,1]],prefix=[],s=[0,0];for(let x of f4){s=[(s[0]+x[0])%3,(s[1]+x[1])%3];prefix.push(s)}if(new Set(prefix.map(JSON.stringify)).size!==8)throw Error('four triangles');console.log(JSON.stringify({name:'four triangles explicit cycle',order:f4,prefix}));

// Formal nonpair disjoint bridge obstruction: enumerate all partitions into two transversal triples in each zero six-set.
// Existing crossing triples; variables are formal labels, not a purported realization.
const known=[['a','c','u'],['b','d','v'],['x','y','z'],['w','Y','Z']];
function share(A,B){return A.filter(v=>B.includes(v)).length}
function forced(S){let out=[];for(let j=0;j<2;j++)for(let k=0;k<2;k++){let A=[S[0][0],S[1][j],S[2][k]],B=[S[0][1],S[1][1-j],S[2][1-k]];if(![A,B].some(T=>known.some(K=>share(T,K)>=2)))out.push([A,B])}return out}
let s1=forced([['a','b'],['u','Y'],['v','Z']]),s2=forced([['a','x'],['z','Z'],['w','c']]);if(s1.length!==1||s2.length!==1)throw Error('partition forcing');
console.log(JSON.stringify({name:'nonpair disjoint abstract',s1,s2}));
