// Independent exhaustive small strictness and graceful cycle checks.
let p=13,m=6,all=(1<<p)-2,om=[2,4,8],targets=new Set();
for(let u=1;u<p;u++){let mask=all;for(let x of om)mask^=1<<((u*x)%p);targets.add(mask)}
let partitions=0,legal=0,found=0;
function base(D){let d=D.at(-1),w=D.slice(0,-1).reverse().map((x,i)=>i%2?-x:x);return [...w,d,...w.slice().reverse().map(x=>-x),-d]}
for(let mask=1;mask<(1<<m);mask++){let D=[];for(let i=0;i<m;i++)if(mask>>i&1)D.push(i+1);let a=base(D),n=a.length;if(n<9)continue;
for(let bits=1;bits<(1<<n);bits++){let b=[];for(let i=0;i<n;i++)if(bits>>i&1)b.push(i);if(b.length!==9&&b.length!==10)continue;let sums=[];
for(let j=0;j<b.length;j++){let end=b[(j+1)%b.length]+(j===b.length-1?n:0),s=0;for(let k=b[j];k<end;k++)s+=a[k%n];sums.push((s%p+p)%p)}
partitions++;for(let del=-1;del<sums.length;del++){if((del===-1?sums.length:sums.length-1)!==9)continue;let seen=0,ok=true;for(let j=0;j<sums.length;j++)if(j!==del){let x=sums[j];let blocklen=(b[(j+1)%b.length]+(j===b.length-1?n:0))-b[j];if(!x||seen>>x&1||(blocklen>1&&D.includes(Math.min(x,p-x)))){ok=false;break}seen|=1<<x}if(ok){legal++;if(targets.has(seen))found++}}}
}
if(found)throw 'previous base admits example';
let cycles=0,cuts=0,mut=0;
function check(a,p,zero){let v=0,seen=new Set([0]);for(let i=0;i<a.length;i++){v=((v+a[i])%p+p)%p;if(seen.has(v)&&!(zero&&i===a.length-1&&v===0))return false;seen.add(v)}return zero?v===0:true}
for(let t=1;t<=300;t++){let m=3*t,p=2*m+1,V=Array.from({length:m},(_,i)=>i%2?m-1-(i>>1):i>>1);V=[...V.slice(0,2*t).reverse(),...V.slice(2*t)];let w=V.slice(1).map((x,i)=>x-V[i]),a=[...w,m,...w.slice().reverse().map(x=>-x),-m];if(new Set(a.map(x=>(x+p)%p)).size!==p-1||!check(a,p,true))throw 'cycle';cycles++;
for(let j=0;j<7;j++){let start=(t*113+j*17)%a.length,c=1+(t*31+j*19)%(a.length-1);let b=Array.from({length:a.length-c},(_,k)=>a[(start+c+k)%a.length]);if(!check(b,p,false))throw 'cut';cuts++;if(b.length>=2){b[1]=-b[0];if(check(b,p,false))throw 'mutation';mut++}}
}
console.log(JSON.stringify({partitions,legal,found,cycles,cuts,mut}));
