function build(q,A,e){let h=(q-1)/2,o=[h+1];for(let i=e;i<A.length;i+=2)o.push(q+1-A[i],A[i]);for(let i=A.length-1;i>=0;i--)if(i%2!==e)o.push(A[i],q+1-A[i]);return o;}
function ok(q,o){let s=0,S=new Set([0]);for(let a of o){s=(s+a)%q;if(S.has(s))return false;S.add(s);}return true;}
let n=0,res=0,all=0,gains={},example=null;for(let q=5;q<=37;q+=2){let h=(q-1)/2;for(let m=0;m<2**(h-1);m++){let A=[];for(let a=2;a<=h;a++)if(m>>(a-2)&1)A.push(a);let r=A.length,j=-1;for(let k=0;2*k+2<r;k++)if(A[2*k+2]===A[2*k+1]+1&&h===r-1-k+A[2*k+1])j=k;if(j<0)continue;let C=A.slice();[C[2*j+1],C[2*j+2]]=[C[2*j+2],C[2*j+1]];if(ok(q,build(q,C,0)))continue;
function test(i,e){let B=A.slice(),a=B.splice(i,1)[0],o=build(q,B,e),M=new Set();let k=0,base=true;for(let j=e;j<B.length;j+=2)M.add(h+2+k++-B[j]);for(let j=1-e,u=0;j<B.length;j+=2,u++){let t=r-2-u+B[j];if(t===h||t===r)base=false;M.add((h+1+t)%q);}let p=(h+r+a)%q,n=h+r+1-a;let P=base&&p!==0&&!M.has(p),N=base&&n<=h&&!M.has(n),v=ok(q,o.concat(a,q+1-a)),w=ok(q,o.concat(q+1-a,a));if(P!==v||N!==w)throw Error(JSON.stringify({q,A,i,e,p,n,base,P,N,v,w}));return v||w;}
if(test(2*j+2,0))continue;n++;
if(2*j+3<r&&test(2*j+3,0))continue;res++;
let found=false;for(let i=0;i<r;i++)for(let e=0;e<2;e++)if(test(i,e)){let k=(i-2*j-1)+','+e;gains[k]=(gains[k]||0)+1;found=true;}
if(found)all++;else if(!example)example={q,A,j};
}}console.log(JSON.stringify({n,res,all,gains,example}));