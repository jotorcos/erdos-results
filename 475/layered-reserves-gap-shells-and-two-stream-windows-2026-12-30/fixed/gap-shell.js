function contiguous(h,r){let m=h-r-1,l=m+1,t=2*l,d=Math.floor(r/t),b=r-d*t,base=[];
if(b<=2*m){for(let a=3;a<=b+1;a+=2)base.push(-a);let ev=(b+1)&~1;for(let a=ev;a>=2;a-=2)base.push(a);}
else if(l===1)base=[-2];else if(l===2)base=[-4,-3,2];else{for(let a=2;a<=2*l;a+=2)base.push(-a);for(let a=2*l-3;a>=3;a-=2)base.push(a);base.push(2*l-1);}
let w=[];for(let i=0;i<d;i++)for(let a=2;a<=2*l;a+=2)w.push(-a-i*t);for(let a of base)w.push(a+Math.sign(a)*d*t);for(let i=d-1;i>=0;i--){for(let a=2*l-1;a>=3;a-=2)w.push(a+i*t);w.push(2*l+1+i*t);}return w;}
function literal(h,A,w){let q=2*h+1;let expected=[h+1];for(let a of A)expected.push(a,q+1-a);let word=[h+1];for(let a of w){let x=Math.abs(a),y=q+1-x;word.push(...(a>0?[x,y]:[y,x]));}if(word.length!==expected.length||word.slice().sort((a,b)=>a-b).join(',')!==expected.sort((a,b)=>a-b).join(','))throw Error('wrong labels');let S=new Uint8Array(q);S[0]=1;let x=0;for(let a of word){x=(x+a)%q;if(S[x])throw Error('literal collision');S[x]=1}return word.length;}
function initial(r){return Array.from({length:r},(_,i)=>i+2)}

function valid(h,A,w){let q=2*h+1,p=h+1,S=new Set([0,p]),V=new Set(A);for(let z of w){let a=Math.abs(z);if(!V.delete(a))return false;for(let x of z<0?[q+1-a,a]:[a,q+1-a]){p=(p+x)%q;if(S.has(p))return false;S.add(p)}}return V.size===0;}
function fold(h,A){for(let e=0;e<2;e++){let w=A.filter((a,j)=>j%2===e).map(a=>-a).concat(A.filter((a,j)=>j%2!==e).reverse());if(valid(h,A,w))return w;}return null}
function middle(h,w){let q=2*h+1;return new Set(w.map((x,j)=>x>0?x+j:q+1+x+j))}
function shell(h,A,w,L,g,rot){let r=A.length,s=L>>1,v=Math.ceil(L/2),d=L+g,H=h+d,R=r+L,m=H-R-1,M=middle(h,w);
 if(!rot){if(s>=m)return null;if(M.has(h-v))return null;}
 else {if(s!==m&&s!==m+1||s<2)return null;if(M.has(h-v)||M.has(r+2*s-g-v))return null;}
 let pre=[],post=[],hi=(L+1)%2?L+1:L;
 for(let a=2;a<=L+1;a+=2)pre.push(-a);
 for(let a=hi-(rot?2:0);a>=3;a-=2)post.push(a);
 if(rot)post.push(hi);
 return pre.concat(w.map(x=>x+Math.sign(x)*d),post)
}
function standard(h,A,w){let m=h-A.length-1,t=2*(m+1),pre=[],post=[];for(let a=2;a<=t;a+=2)pre.push(-a);for(let a=t-1;a>=3;a-=2)post.push(a);post.push(t+1);return pre.concat(w.map(x=>x+Math.sign(x)*t),post)}
function construct(h,A,old=false){
 if(!A.length)return {w:[],shells:0};
 let direct=fold(h,A);if(direct)return{w:direct,shells:0};
 let c=A[0]-2;if(c){let x=construct(h-c,A.map(a=>a-c),old);if(x)return{w:x.w.map(a=>a+Math.sign(a)*c),shells:x.shells};}
 if(c)return null;
 let r=A.length,m=h-r-1,L=1;
 while(L<r&&A[L]===A[0]+L)L++;
 if(L===r)return {w:contiguous(h,r),shells:0};
 let t=2*(m+1);
 if(L>=t){let x=construct(h-t,A.slice(t).map(a=>a-t),old);if(x)return{w:standard(h-t,A.slice(t).map(a=>a-t),x.w),shells:x.shells};}
 if(old)return null;
 let g=A[L]-A[L-1]-1,d=L+g,A0=A.slice(L).map(a=>a-d),H0=h-d,s=L>>1;
 if(s>m+1)return null;let x=construct(H0,A0,old);if(!x)return null;
 let w=shell(H0,A0,x.w,L,g,s>=m);return w?{w,shells:x.shells+1}:null;
}
let cnt=0,ok=0,oldOK=0,newOK=0,labels=0,shells=0,ex=null,oldOnly=0;
for(let h=2;h<=18;h++)for(let m=0;m<2**(h-1);m++){let A=[];for(let a=2;a<=h;a++)if(m>>(a-2)&1)A.push(a);cnt++;let o=construct(h,A),p=construct(h,A,true);if(p){oldOK++;literal(h,A,p.w)}if(!o){if(p)oldOnly++;continue;}labels+=literal(h,A,o.w);ok++;shells+=o.shells;if(!p){newOK++;if(!ex)ex={h,A,w:o.w};}}
let seed=142;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
let random=0,randomOK=0,randomLabels=0,randomNew=0;
for(let i=0;i<20000;i++){let h=19+rnd(200),a=[];let d=1+rnd(10);for(let j=2;j<=h;j++)if(rnd(12)>=d)a.push(j);let o=construct(h,a);random++;if(o){randomOK++;randomLabels+=literal(h,a,o.w);if(!construct(h,a,true))randomNew++}}
let shellTrials=40000,shellTest=0,shellAccept=0,shellReject=0,odd=0,even=0,rotation=0,litLabels=0;
for(let i=0;i<shellTrials;i++){let h=2+rnd(50),a=[];for(let j=2;j<=h;j++)if(rnd(3))a.push(j);let w=fold(h,a);if(!w)continue;let g=1+rnd(10),m=h-a.length-1+g,L=1+rnd(Math.min(2*(m+1)+1,40)),s=L>>1,rot=s>=m;if(rot&&s<2)continue;
let d=L+g,H=h+d,A=initial(L).concat(a.map(x=>x+d)),pre=[],post=[],hi=(L+1)%2?L+1:L;for(let x=2;x<=L+1;x+=2)pre.push(-x);for(let x=hi-(rot?2:0);x>=3;x-=2)post.push(x);if(rot)post.push(hi);
let literalCandidate=pre.concat(w.map(x=>x+Math.sign(x)*d),post),a1=shell(h,a,w,L,g,rot),truth=valid(H,A,literalCandidate);if(!!a1!==truth)throw Error(JSON.stringify({h,a,w,L,g,rot,a1,truth}));shellTest++;if(a1){litLabels+=literal(H,A,a1);shellAccept++;if(L%2)odd++;else even++;if(rot)rotation++;}else shellReject++}
console.log(JSON.stringify({cnt,ok,oldOK,newOK,oldOnly,labels,shells,ex,random,randomOK,randomLabels,randomNew,shellTrials,shellTest,shellAccept,shellReject,odd,even,rotation,litLabels}));
