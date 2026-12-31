const A=[11,8,12,10,16,15,6,17],B=[11,-11,209,-211,2,-220,20,200];let masks=[],atoms=[],edges=[];
for(let s=1;s<256;s++){let a=0,b=0;for(let i=0;i<8;i++)if(s>>i&1){a+=A[i];b+=B[i]}if((a%19===0)!==(b===0))throw Error('mask mismatch');if(!b){masks.push(s);if(!atoms.some(t=>(t&s)===t))atoms.push(s);}}
for(let y of [2,3,4,5,6,7]){let good=true;for(let i=0;i<atoms.length;i++)for(let j=0;j<i;j++){let v=atoms[i]&atoms[j],w=atoms[i]|atoms[j];if(v===2&&!(w>>y&1)||v===1<<y&&!(w>>1&1))good=false;}if(good)edges.push(A[y]);}
if(!edges.includes(16)||!edges.includes(6))throw Error('gap not eligible');
let certs=0,labels=0,maxDefect=0;for(let k=2;k<=10;k++)for(let shift=0;shift<6;shift++){
 const local=[12,16,6,10,15,17],V=Array(k).fill(0),seen=new Set(),word=[],pos=[];let d=k-1;
 for(let j=0;j<k;j++){let v=local.slice(shift).concat(local.slice(0,shift));if(v.at(-1)===16&&v[0]===6)continue;for(let z of v){word.push([j,z]);if(z===16)word.push([j,11]);}pos.push([j,8]);}
 if(pos.length!==k)continue;word.push(...pos);
 seen.add(V.join(','));for(let i=0;i<word.length;i++){let [j,z]=word[i];V[j]=(V[j]+z)%19;let key=V.join(',');if(seen.has(key)&&!(i===word.length-1&&V.every(x=>!x)))throw Error('repeat');seen.add(key)}
 if(V.some(Boolean)||word.length!==8*k||new Set(word.map(x=>x.join(','))).size!==8*k)throw Error('wrong word');certs++;labels+=word.length;maxDefect=Math.max(maxDefect,d);
}
console.log(JSON.stringify({masks,atoms,edges,certs,labels,maxDefect}))
