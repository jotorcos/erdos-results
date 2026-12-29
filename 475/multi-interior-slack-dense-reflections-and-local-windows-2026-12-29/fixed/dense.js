// Standalone Node.js. q=2h+1, fixed f=h+1, one omitted reflection pair.
function base(h,k){
 const A=Array.from({length:h-1},(_,i)=>i+2).filter(a=>a!==k);
 if(k<=4){let e=k===4?1:0;return A.filter((a,i)=>i%2===e).map(a=>-a).concat(A.filter((a,i)=>i%2!==e).reverse())}
 if(k!==5)throw Error('base');
 const small={5:[-2,3,4],6:[-2,-6,3,4],9:[-2,-4,-8,7,9,3,6],10:[-2,-4,-8,-10,7,9,3,6]};
 if(small[h])return small[h];
 let neg=A.filter(a=>a%2===0),pos=A.filter(a=>a%2===1).reverse(),top=[];
 if(h%4===1){neg.pop();neg.push(h);pos.shift();top=[h-1]}
 if(h%4===2){neg.pop();pos.shift();top=[h-1,h]}
 if(pos.length%2)throw Error('odd remainder');
 for(let i=0;i<pos.length;i+=2)[pos[i],pos[i+1]]=[pos[i+1],pos[i]];
 return neg.map(a=>-a).concat(top,pos);
}
function dense(h,k){
 let t=Math.max(0,Math.floor((k-2)/4)),s=4*t,prefix=[],suffix=[];
 for(let i=0;i<t;i++)prefix.push(-2-4*i,-4-4*i);
 for(let i=t-1;i>=0;i--)suffix.push(3+4*i,5+4*i);
 return prefix.concat(base(h-s,k-s).map(a=>Math.sign(a)*(Math.abs(a)+s)),suffix);
}
function expand(h,a){let q=2*h+1;return [h+1].concat(a.flatMap(x=>x<0?[q+1+x,-x]:[x,q+1-x]))}
function check(h,k,a){
 let q=2*h+1,o=expand(h,a),expected=new Set(Array.from({length:q-1},(_,i)=>i+1).filter(x=>x!==1&&x!==k&&x!==q+1-k));
 if(o.length!==2*h-3||new Set(o).size!==o.length||o.some(x=>!expected.has(x)))throw Error('labels '+JSON.stringify({h,k,a}));
 let s=0,S=new Set([0]);for(let x of o){s=(s+x)%q;if(S.has(s))throw Error('prefix '+JSON.stringify({h,k,a,s}));S.add(s)}
 return o.length
}
let cases=0,labels=0;for(let h=2;h<=220;h++)for(let k=2;k<=h;k++){labels+=check(h,k,dense(h,k));cases++}
let seed=4027;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let large=0,biglabels=0;for(let i=0;i<5000;i++){let h=221+rnd(20000),k=2+rnd(h-1);biglabels+=check(h,k,dense(h,k));large++}
console.log(JSON.stringify({cases,labels,large,biglabels,q19:dense(9,9),q19expanded:expand(9,dense(9,9))}))
