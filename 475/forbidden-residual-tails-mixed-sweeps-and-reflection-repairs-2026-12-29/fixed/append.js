// Phase138 folded fixed-point criterion and isolated collision repair.
// Node.js; independent direct prefix checks on all normalized inputs.
function word(h,A,mode,swap=-1){let q=2*h+1,r=A.length,f=h+1,B=A.slice();if(swap>=0)[B[swap],B[swap+1]]=[B[swap+1],B[swap]];
 let N=[],P=[];B.forEach((x,i)=>((i&1)===mode?N:P).push(x));return [f,...N.flatMap(x=>[q+1-x,x]),...P.reverse().flatMap(x=>[x,q+1-x])];}
function direct(h,A,o){let q=2*h+1,w=A.flatMap(x=>[x,q+1-x]).concat(h+1).sort((a,b)=>a-b);if(o.slice().sort((a,b)=>a-b).join()!=w.join())throw Error('wrong labels');let t=0,S=new Set([0]);for(let x of o){t=(t+x)%q;if(S.has(t))return false;S.add(t);}return true;}
function classify(h,A){let r=A.length,j=-1;for(let i=1;i+1<r;i+=2)if(r-1-(i>>1)+A[i]===h&&A[i+1]===A[i]+1){j=i;break;}let b0=!direct(h,A,word(h,A,0)),b1=!direct(h,A,word(h,A,1));if((b0&&b1)!==(j>=0))throw Error('classification');let isolated=j>=0&&A[j]-A[j-1]>=2&&(j+2===r||A[j+2]-A[j+1]>=2),repaired=j>=0&&direct(h,A,word(h,A,0,j));if(isolated!==repaired)throw Error('isolated equivalence');return {j,isolated,repaired};}

// Append the larger member of critical consecutive representative pair.
function append(h,A){let q=2*h+1,r=A.length,j=A.findIndex((a,i)=>i%2===1&&r-1-(i>>1)+a===h&&A[i+1]===a+1);if(j<0)return null;let k=j>>1,b=A[j],c=A[j+1],B=A.filter((_,i)=>i!==j+1),base=word(h,B,0),P=[];let z=direct(h,B,base);if(!z)throw Error('base fail'); // check actually does not account extra boundary f+r; prove separately
 let blockedP=false;for(let l=k+1;2*l+2<r;l++)if(A[2*l+2]===b+2+l)blockedP=true;
 let n=2*r-k-1,N=B.filter((_,i)=>i%2===0).map((a,i)=>h+2+i-a),blockedN=n>h||N.includes(n);
 let v1=direct(h,A,base.concat(c,q+1-c)),v2=direct(h,A,base.concat(q+1-c,c));if(v1===blockedP||v2===blockedN)throw Error(JSON.stringify({h,A,j,blockedP,blockedN,v1,v2,N,n}));
 let run=1;for(let i=j;i>0&&A[i]===A[i-1]+1;i--)run++;for(let i=j;i+1<r&&A[i+1]===A[i]+1;i++)run++;if(k===0&&run<=3&&!v1)throw Error('j0 triple');
 return {v1,v2,run,k};
}
let count=0,p=0,n=0,both=0,union=0,triple=0,newBeyond=0,example=null;
for(let h=2;h<=18;h++)for(let m=0;m<2**(h-1);m++){let A=[];for(let a=2;a<=h;a++)if(m>>(a-2)&1)A.push(a);let t=append(h,A);if(!t)continue;count++;p+=t.v1;n+=t.v2;both+=t.v1&&t.v2;union+=t.v1||t.v2;triple+=t.run===3&&(t.v1||t.v2);let z=classify(h,A);if(!z.repaired&&(t.v1||t.v2)){newBeyond++;if(!example)example={q:2*h+1,A,t};}}
let seed=138032;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}let big=0,bigAccepted=0;for(let t=0;t<50000;t++){let h=19+rnd(482),r=1+rnd(Math.min(50,h-1)),A=[];while(A.length<r){let a=2+rnd(h-1);if(!A.includes(a))A.push(a);}A.sort((a,b)=>a-b);let z=append(h,A);if(z){big++;bigAccepted+=z.v1||z.v2;}}
console.log(JSON.stringify({count,p,n,both,union,triple,newBeyond,example,big,bigAccepted}));
