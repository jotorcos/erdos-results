
function build(h,k){
if(k>5){let v=build(h-4,k-4);return [-2,-4,...v.map(x=>x>0?x+4:x-4),3,5]}
let A=[];for(let i=2;i<=h;i++)if(i!==k)A.push(i);if(k<5){let neg=[],pos=[];for(let i=0;i<A.length;i++){if((i%2===0)===(k!==4))neg.push(-A[i]);else pos.unshift(A[i]);}return [...neg,...pos]}
if(h===5)return[-2,3,4];if(h===6)return[-2,-6,3,4];if(h===9)return[-2,-4,-8,7,9,3,6];if(h===10)return[-2,-4,-8,-10,7,9,3,6];
let negative=[],positive=[],lead=[];for(let i=2;i<=h;i++){if(i===5)continue;let neg=i%2===0;if(h%4===1&&(i===h||i===h-1))neg=i===h;if(h%4===2&&i===h)neg=false;if(neg)negative.push(-i);else if((h%4===1&&i===h-1)||(h%4===2&&i>=h-1))lead.push(i);else positive.unshift(i)}
let p=[];for(let i=0;i<positive.length;i+=2){p.push(positive[i+1],positive[i])}return [...negative,...lead,...p]}
let cases=0,labels=0;for(let h=2;h<=140;h++)for(let k=2;k<=h;k++){const w=build(h,k),q=2*h+1;let mask=new Uint8Array(q);mask[0]=1;let a=h+1;mask[a]=1;let used=new Uint8Array(q);used[a]=1;for(let v of w){const z=Math.abs(v),y=q+1-z;if(z===k||used[z]||used[y]||!z||z===1||z>h)throw Error('labels');used[z]=used[y]=1;for(let u of v<0?[y,z]:[z,y]){a=(a+u)%q;if(mask[a])throw Error('prefix');mask[a]=1;labels++}}if(w.length!==h-2)throw Error('length');labels++;cases++}
console.log(JSON.stringify({cases,labels,firstOldFailure:build(9,9)}));