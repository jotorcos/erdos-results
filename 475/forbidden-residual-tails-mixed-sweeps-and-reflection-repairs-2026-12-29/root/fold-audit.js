// Independent direct fold check, no formulas from proof except critical condition.
function direct(q,A,parity){let h=(q-1)/2,o=[h+1];for(let i=parity;i<A.length;i+=2)o.push(q+1-A[i],A[i]);for(let i=A.length-1;i>=0;i--)if(i%2!==parity)o.push(A[i],q+1-A[i]);let t=0,U=new Set([0]);for(let x of o){t=(t+x)%q;if(U.has(t))return null;U.add(t);}return o;}
let n=0,fail=0,repair=0,allNo3=0,strict=0,other=0;
for(let q=5;q<=37;q+=2){let h=(q-1)/2;for(let m=0;m<2**(h-1);m++){let A=[];for(let i=2;i<=h;i++)if(m>>(i-2)&1)A.push(i);let r=A.length,o=direct(q,A,0)??direct(q,A,1),B=A.slice(),bad=-1;
 for(let j=0;2*j+2<r;j++)if(A[2*j+2]===A[2*j+1]+1&&h===r-1-j+A[2*j+1])bad=2*j+1;
 if((!o)!==(bad>=0))throw Error('obstruction');let no3=!A.some((a,i)=>i>=2&&a===A[i-2]+2);allNo3+=no3;if(!o){fail++;let isolated=A[bad]>=A[bad-1]+2&&(bad+2>=r||A[bad+2]>=A[bad+1]+2);[B[bad],B[bad+1]]=[B[bad+1],B[bad]];o=direct(q,B,0);if(!!o!==isolated)throw Error('repair criterion');if(o)repair++;if(no3&&!o)throw Error('no-three failure');}
 if(o){let X=[h+1,...A.flatMap(a=>[a,q+1-a])].sort((a,b)=>a-b);if(o.slice().sort((a,b)=>a-b).join()!=X.join())throw Error('label');let block=[];for(let i=0;i<r;i++)if(i+A[i]<=r||i+A[i]===h)block.push(A[i]-i);if(new Set(block).size<block.length)strict++;}else other++;n++;
}}
console.log(JSON.stringify({n,fail,repair,allNo3,strict,other}));