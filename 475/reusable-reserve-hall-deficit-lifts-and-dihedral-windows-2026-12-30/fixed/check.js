
function solve(h,A){let q=2*h+1,r=A.length,M=Array.from({length:r},(_,j)=>A.flatMap((a,k)=>[[-a,q+1-a+j],[a,a+j]].filter(([x,m])=>m>r&&m<q&&m!==h).map(([x,m])=>[k,x,m]))),out=Array(r),nodes=0;function rec(slots,used,mid){nodes++;if(!slots)return true;let best=-1,C=null;for(let j=0;j<r;j++)if(slots>>j&1){let D=M[j].filter(([k,x,m])=>!(used>>k&1)&&!(mid>>BigInt(m)&1n));if(!D.length)return false;if(C===null||D.length<C.length){best=j;C=D;if(D.length===1)break;}}for(let [k,x,m] of C){out[best]=x;if(rec(slots^(1<<best),used|(1<<k),mid|(1n<<BigInt(m))))return true}return false}if(!rec((1<<r)-1,0,0n))return{out:null,nodes};return{out,nodes};}
function lift(h,w,m){let l=m+1,t=2*l,pre=[],post=[];for(let i=1;i<=l;i++)pre.push(-2*i);for(let i=l-1;i>=1;i--)post.push(2*i+1);post.push(2*l+1);return pre.concat(w.map(a=>a+Math.sign(a)*t),post);}
function verify(h,A,w){let q=2*h+1,f=h+1,sum=f,seen=new Set([0,f]),rep=new Set(A);if(w.length!==A.length)return false;for(let x of w){if(!rep.delete(Math.abs(x)))return false;let p=Math.abs(x),v=q+1-p;for(let y of x<0?[v,p]:[p,v]){sum=(sum+y)%q;if(seen.has(sum))return false;seen.add(sum)}}return rep.size===0;}

function contiguous(h,r){let m=h-r-1,l=m+1,t=2*l,d=Math.floor(r/t),b=r-d*t,base=[];
if(b<=2*m){for(let a=3;a<=b+1;a+=2)base.push(-a);let ev=(b+1)&~1;for(let a=ev;a>=2;a-=2)base.push(a);}
else if(l===1)base=[-2];else if(l===2)base=[-4,-3,2];else{for(let a=2;a<=2*l;a+=2)base.push(-a);for(let a=2*l-3;a>=3;a-=2)base.push(a);base.push(2*l-1);}
let w=[];for(let i=0;i<d;i++)for(let a=2;a<=2*l;a+=2)w.push(-a-i*t);for(let a of base)w.push(a+Math.sign(a)*d*t);for(let i=d-1;i>=0;i--){for(let a=2*l-1;a>=3;a-=2)w.push(a+i*t);w.push(2*l+1+i*t);}return w;}
function literal(h,A,w){let q=2*h+1;let expected=[h+1];for(let a of A)expected.push(a,q+1-a);let word=[h+1];for(let a of w){let x=Math.abs(a),y=q+1-x;word.push(...(a>0?[x,y]:[y,x]));}if(word.length!==expected.length||word.slice().sort((a,b)=>a-b).join(',')!==expected.sort((a,b)=>a-b).join(','))throw Error('wrong labels');let S=new Uint8Array(q);S[0]=1;let x=0;for(let a of word){x=(x+a)%q;if(S[x])throw Error('literal collision');S[x]=1}return word.length;}
function initial(r){return Array.from({length:r},(_,i)=>i+2)}
let seed=141;function random(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/2**32*n);}
let count=0,labels=0;for(let h=1;h<=350;h++)for(let r=0;r<h;r++){labels+=literal(h,initial(r),contiguous(h,r));count++;}
let big=0,biglabels=0;for(let z=0;z<3500;z++){let h=351+random(6000),r=random(h);biglabels+=literal(h,initial(r),contiguous(h,r));big++;}
let tries=50000,good=0,liftlabels=0;
for(let z=0;z<tries;z++){let h=2+random(80),r=random(h),A=initial(h-1);for(let j=A.length-1;j>=0;j--){let k=random(j+1);[A[j],A[k]]=[A[k],A[j]];}A=A.slice(0,r).sort((a,b)=>a-b);let m=h-r-1,w=A.filter((a,j)=>j%2===0).map(a=>-a).concat(A.filter((a,j)=>j%2!==0).reverse());if(!verify(h,A,w))continue;let t=2*(m+1);let W=lift(h,w,m),B=initial(t).concat(A.map(a=>a+t));liftlabels+=literal(h+t,B,W);good++;}
console.log(JSON.stringify({count,labels,big,biglabels,tries,good,liftlabels}));
