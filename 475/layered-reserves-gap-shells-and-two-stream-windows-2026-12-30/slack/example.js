let seed=21919;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}const q=5,m=17,N=5,U=[0,1,2,3,4],a=3,t=2;function add(x,y){return[(x[0]+y[0])%q,(x[1]+y[1])%m]}function sub(x,y){return[(x[0]-y[0]+q)%q,(x[1]-y[1]+m)%m]}function key(x){return x.join(',')}let out=null;
for(let z=0;z<10000&&!out;z++){let P=[[[rnd(q),1],[rnd(q),2]],[[rnd(q),1]],[[rnd(q),3]],[[rnd(q),4]],[[rnd(q),2]]];let words=P.map(p=>{let T=[[0,0],...p,[1,0]];return T.slice(1).map((x,i)=>sub(x,T[i]))});let flat=words.flat().map(key);if(new Set(flat).size!==flat.length||flat.includes('0,0'))continue;
function clash(i,j,x,y){return P[i].some(b=>P[j].some(c=>b[1]===c[1]&&(b[0]+x-c[0]-y)%q===0))}
let as=[0,1,2,3,4],moves=0;if(!clash(0,1,as[0],as[1]))continue;for(let x of [3,4])if(!clash(0,1,x,1)){as[0]=x;moves++;break}
let Y=U.filter(x=>!as.slice(0,3).includes(x));for(let x of Y)if(!clash(0,4,as[0],x)){as[4]=x;as[3]=Y.find(y=>y!==x);break}
let order=U.map(x=>words[as.indexOf(x)]).flat(),sum=[0,0],seen=new Set(["0,0"]),valid=true;for(let i=0;i<order.length;i++){sum=add(sum,order[i]);if(i+1===order.length){if(key(sum)!=="0,0")valid=false}else if(seen.has(key(sum)))valid=false;seen.add(key(sum))}
if(valid&&moves&&U.every(x=>U.some(y=>y!==x&&clash(0,4,y,x))))out={q,m,P,words,as,order,moves};}
if(!out)throw Error('none');console.log(JSON.stringify(out));