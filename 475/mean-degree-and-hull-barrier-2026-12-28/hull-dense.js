console.log(JSON.stringify((()=>{
function cover(p,k){let count=0,zsf=0,neg=0,mask=(1<<p)-1;function C(n,r){let z=1;for(let i=1;i<=r;i++)z=z*(n-i+1)/i;return Math.round(z)}function dfs(start,left,nonempty,haszero){if(!left){count++;if(!haszero)zsf++;return}for(let a=start;a<=p-left;a++){let shifted=((nonempty<<a)|(nonempty>>>(p-a)))&mask;let b=nonempty|shifted|(1<<a),got=haszero||!!(b&1);dfs(a+1,left-1,b,got)}}dfs(1,k,0,false);if(count!==C(p-1,k)||zsf)throw Error('coverage');return {p,k,count,zsf,complement:p-1-k,minIntersection:2*(p-2-k)-p}}
return [cover(19,6),cover(23,7)]
})(),null,2));
