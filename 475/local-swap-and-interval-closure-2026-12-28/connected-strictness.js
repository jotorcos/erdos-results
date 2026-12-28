
const A=[1,14,17,8,-7,-11,-17,-15,6,4],atoms=[53,68,131,154,173,273,362,393,562,661,682,801,824,850,970],M=1023;
let count=0,hits=0;function rec(rem,pairs){if(!rem){count++;if(atoms.every(a=>pairs.some(x=>(a&x)===x)))hits++;return;}let b=rem&-rem;rec(rem^b,pairs);for(let z=rem^b;z;z&=z-1){let c=z&-z;rec(rem^b^c,[...pairs,b|c])}}rec(M,[]);
let parts=[];function partition(rem,arr){if(!rem){let F=atoms.filter(x=>!arr.includes(x)),bad=F.filter(x=>arr.filter(y=>x&y).length===2);if(!bad.length)throw Error('partition passes');parts.push({native:arr,witness:bad[0]});return;}let b=rem&-rem;for(let a of atoms)if((a&b)&&(a&rem)===a)partition(rem^a,[...arr,a]);}partition(M,[]);
let degree=A.map((x,i)=>atoms.filter(m=>m>>i&1).length+1),intersection=atoms.flatMap((x,i)=>atoms.slice(i+1).map(y=>({x,y,z:(x&y).toString(2).replace(/0/g,'').length}))).sort((a,b)=>b.z-a.z)[0];if(hits||parts.length!==7)throw Error('unexpected');console.log(JSON.stringify({A,atoms,count,hits,parts,degree,intersection}));
