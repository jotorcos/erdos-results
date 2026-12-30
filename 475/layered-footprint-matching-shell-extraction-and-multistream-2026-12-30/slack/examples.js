
let N=4,q=17,s=[1,0];function add(a,b){return [(a[0]+b[0]+N)%N,(a[1]+b[1]+q)%q]}function neg(a){return [-a[0],-a[1]]}function key(a){return a.join(',')}
function verify(P,F,slots){let labels=[],points=[];for(let i=0;i<P.length;i++){let p=[0,0];for(let x of [...P[i],s]){labels.push(add(x,neg(p)));p=x}for(let x of P[i])points.push(add(x,[slots[i],0]));}
if(labels.some(a=>key(a)==='0,0')||new Set(labels.map(key)).size!==labels.length)throw Error('labels');if(new Set([...points,...Array.from({length:N},(_,i)=>[i,0])].map(key)).size!==points.length+N)throw Error('partial');if(points.some(x=>F.some(y=>key(y)===key(x))))throw Error('forbidden');return {labels,points}}
let P1=[[[0,4]],[[0,1]],[[0,2]],[[0,3]]],F1=[[0,1],[1,2],[2,3]],p1=[0,1,2,3];let P2=[[[0,1],[0,3]],[[0,5],[3,1]],[[0,6],[2,3]],[[0,4]]],F2=[[0,5],[2,5],[3,5],[0,6],[1,6],[3,6]],p2=[3,1,2,0];
console.log(JSON.stringify({robust:verify(P1,F1,p1),union:verify(P2,F2,p2)}))
