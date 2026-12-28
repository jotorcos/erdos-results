
let rows=[[0,1,2,3,4],[5,6,7,8,9],[10,11,12,13,14]],cols=[[0,5,6,7,10],[1,2,8,11,12],[3,4,9,13,14]],W=new Set();for(let x=0;x<729;x++){let q=x,a=Array.from({length:6},()=>{let z=q%3;q=Math.floor(q/3);return z}),v=Array(15).fill(0);[...rows,...cols].forEach((S,i)=>S.forEach(j=>v[j]=(v[j]+a[i])%3));W.add(v.join(''))};
function check(a){let v=Array(15).fill(0);for(let i=0;i<15;i++)for(let j=i;j<15;j++){v[a[j]]=1;if((j-i+1)!==15&&W.has(v.join('')))return [i,j];if(j===14)v.fill(0)}return null};
let bad=check([14,2,3,4,8,0,5,6,7,10,9,11,12,13,1]),good=check([14,2,3,4,8,0,5,6,9,10,7,11,12,13,1]);if(W.size!==243||!bad||good)throw Error('control');console.log(JSON.stringify({size:W.size,bad,good}));
