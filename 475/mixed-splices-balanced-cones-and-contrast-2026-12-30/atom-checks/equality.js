function mod(x,p){return (x%p+p)%p}let config=0,nodes=0,found=null;
outer:for(let p of [12,15,18,21,24,27])for(let a=1;a<p;a++)for(let b=a+1;b<p;b++){let c=mod(-a-b,p);if(c<=b||a%3===0||b%3!==a%3||c%3!==a%3)continue;
let D=[a,b,c],H=Array.from({length:p},(_,x)=>x).filter(x=>x%3===1),U=Array.from({length:p},(_,x)=>x).filter(x=>x%3!==1),seen=new Set([0]),used=new Set(D),path=[0],ctr=0;config++;
function dfs(v){nodes++;ctr++;if(ctr>200000)return false;if(path.length===U.length){let d=mod(-v,p);return !used.has(d)&&d!==0}
for(let x of U)if(!seen.has(x)){let d=mod(x-v,p);if(used.has(d))continue;seen.add(x);used.add(d);path.push(x);if(dfs(x))return true;path.pop();seen.delete(x);used.delete(d)}return false}
if(dfs(0)){found={p,D,H,U,path,B:path.map((x,i)=>mod(path[(i+1)%path.length]-x,p))};break outer}
}
console.log(JSON.stringify({config,nodes,found}))