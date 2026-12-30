function mod(x,p){return (x%p+p)%p}
let seed=3453;function rand(p){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%p}
let nodes=0,found=null,config=0;
outer:for(let p of [13,17,19,23,29])for(let a=1;a<p;a++)for(let b=a+1;b<p;b++){let c=mod(-a-b,p);if(c<=b)continue;let D=[a,b,c];for(let mask=1;mask<(1<<p)&&p<=23;mask++){if(mask&1)continue;let H=[];for(let x=1;x<p;x++)if(mask>>x&1)H.push(x);if(H.length!==4)continue;let HS=new Set(H);if(H.some(x=>D.some(d=>HS.has(mod(x+d,p)))))continue;let U=Array.from({length:p},(_,x)=>x).filter(x=>!HS.has(x)),UU=new Set(U),used=new Set(D),path=[0],seen=new Set(path),ctr=0;config++;
function dfs(v){nodes++;ctr++;if(ctr>100000)return false;if(path.length===U.length){let d=mod(-v,p);return !used.has(d)&&d!==0}
let choices=U.filter(x=>!seen.has(x)&&!used.has(mod(x-v,p)));for(let x of choices){let d=mod(x-v,p);seen.add(x);used.add(d);path.push(x);if(dfs(x))return true;path.pop();seen.delete(x);used.delete(d)}return false}
if(dfs(0)){found={p,D,H,U,path,B:path.map((x,i)=>mod(path[(i+1)%path.length]-x,p))};break outer}
}}
console.log(JSON.stringify({config,nodes,found}))