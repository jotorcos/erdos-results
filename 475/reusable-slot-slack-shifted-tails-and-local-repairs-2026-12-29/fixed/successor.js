function build(q,A,e){let h=(q-1)/2,o=[h+1];for(let i=e;i<A.length;i+=2)o.push(q+1-A[i],A[i]);for(let i=A.length-1;i>=0;i--)if(i%2!==e)o.push(A[i],q+1-A[i]);return o;}
function ok(q,o){let s=0,S=new Set([0]);for(let a of o){s=(s+a)%q;if(S.has(s))return false;S.add(s);}return true;}
let n=0,short=0,tested=0,pos=0,neg=0,union=0,res=0,newres=0,strict=0,example=null,critical4=0,critical4total=0;
for(let q=5;q<=37;q+=2){let h=(q-1)/2;for(let m=0;m<2**(h-1);m++){let A=[];for(let a=2;a<=h;a++)if(m>>(a-2)&1)A.push(a);let r=A.length,j=-1;for(let k=0;2*k+2<r;k++)if(A[2*k+2]===A[2*k+1]+1&&h===r-1-k+A[2*k+1])j=k;if(j<0)continue;n++;let b=A[2*j+1],c=b+1;
let C=A.slice();[C[2*j+1],C[2*j+2]]=[C[2*j+2],C[2*j+1]];let cc=A.slice();cc.splice(2*j+2,1);let bas=build(q,cc,0),old=ok(q,build(q,C,0))||ok(q,bas.concat(c,q+1-c))||ok(q,bas.concat(q+1-c,c));res+=!old;
if(2*j+3>=r)continue;tested++;let B=A.slice(),d=B.splice(2*j+3,1)[0],o=build(q,B,0);if(!ok(q,o))throw Error('base');
let p=d-b+j,nn=h+r+1-d,k=Math.ceil(B.length/2),N=[];for(let i=0;2*i<B.length;i++)N.push(h+2+i-B[2*i]);let P=[];for(let i=0;2*i+1<B.length;i++){let t=r-2-i+B[2*i+1];if(t>h)P.push(t-h);}
let pp=!P.includes(p)&&!N.includes(p),qq=nn<=h&&!N.includes(nn),v=ok(q,o.concat(d,q+1-d)),w=ok(q,o.concat(q+1-d,d));
if(j===0&&d===b+2&&A[2*j+4]===b+3){let ell=1;while(A[1+ell]===b+ell)ell++;if(ell===4||ell===5){short++;if(!v)throw Error('short run');}}
if(v!==pp||w!==qq)throw Error(JSON.stringify({q,A,j,p,nn,pp,qq,v,w}));pos+=v;neg+=w;union+=v||w;if(!old&&(v||w)){newres++;if(!example)example={q,A,j,d,o:o.concat(...(v?[d,q+1-d]:[q+1-d,d]))};}
if(d===b+2&&2*j+4<r&&A[2*j+4]===b+3){critical4total++;critical4+=v||w;}
}}
console.log(JSON.stringify({n,tested,pos,neg,union,res,newres,example,critical4,critical4total,short}));