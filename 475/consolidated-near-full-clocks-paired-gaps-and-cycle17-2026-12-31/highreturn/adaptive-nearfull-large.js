const q=1000003;function prime(x){if(x<2)return false;for(let i=2;i*i<=x;i++)if(x%i===0)return false;return true;}let p=(q+1)/2;while(!prime(p))p++;function choose(n,k){let z=1n;for(let j=1;j<=k;j++)z=z*BigInt(n-j+1)/BigInt(j);return z.toString()}
let out=[];for(let D of [18,20,100,1000]){let n=q-D,m=Math.ceil(n/4),k=4*m-n,f=Math.floor((D-7-k)/8),J=Array.from({length:f},(_,i)=>2+3*i),exc=new Set(J),A=new Int32Array(m),x=new Int32Array(2*m),y=new Int32Array(2*m);A[m-1]=4;
 for(let j=m-2;j>=0;j--)A[j]=A[j+1]+(exc.has(j)||exc.has(j+1)?4:2);
 let L=0;for(let j=0;j<m;j++){x[2*j]=y[2*j]=L;x[2*j+1]=L+A[j];y[2*j+1]=x[2*j+1]+(exc.has(j)?1:0);L+=exc.has(j)?2:1;}
 let a=y[2*m-1],d=Math.round(p*(q/2-a)/q),tau=Math.round(q*d/p),raw=[];for(let j=2*m-1;j>=0;j--)raw.push((y[j]-a+q)%q);for(let z of x)raw.push(tau+z);
 let del=new Set();if(k>=1)del.add(tau+x[1]);if(k>=2)del.add((y[1]-a+q)%q);if(k>=3)del.add(tau+x[4]);let vv=new Uint8Array(q),ww=new Uint8Array(q),first=-1,prev=-1,nn=0;
 for(let z of raw){if(del.has(z))continue;if(vv[z]||z<0||z>=q)throw Error('vertex');vv[z]=1;nn++;if(prev>=0){let w=(z-prev+q)%q;if(!w||ww[w])throw Error('label');ww[w]=1;}else first=z;prev=z;}
 let w=(first-prev+q)%q;if(!w||ww[w]||nn!==n)throw Error('last');ww[w]=1;
 let cnt=choose(m-2*f-2,f-1);out.push({q,p,D,n,m,k,f,d,anchor:tau+a,distinctSets:cnt.length<75?cnt:cnt.slice(0,12)+'... ('+cnt.length+' decimal digits)'});
}
console.log(JSON.stringify(out))
