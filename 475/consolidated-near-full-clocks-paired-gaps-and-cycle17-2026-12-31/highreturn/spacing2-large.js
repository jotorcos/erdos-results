// Large independent spacing-2 witnesses; byte arrays directly check vertices/edges.
const q=1000003;let out=[];
for(let [p,K] of [[4,4],[101,10],[1009,100],[1009,1000],[10007,1000]]){
 let d=Math.floor(p/4),tau=Math.round(q*d/p),f=m=>1+Math.floor((m-4)/K),m=Math.floor(q/4);while(p*(m+3*f(m)+6)>q*d)m--;
 let A=new Int32Array(m),x=new Int32Array(2*m),y=new Int32Array(2*m),exc=j=>j>=2&&j<m-1&&j%K===2;A[m-1]=4;
 for(let j=m-2;j>=0;j--)A[j]=A[j+1]+(exc(j)||exc(j+1)?4:2);
 let L=0,b=0;for(let j=0;j<m;j++){x[2*j]=y[2*j]=L;x[2*j+1]=L+A[j];y[2*j+1]=x[2*j+1]+(exc(j)?(b++%2):0);L+=exc(j)?2:1;}
 let a=y[2*m-1],raw=[];for(let j=2*m-1;j>=0;j--)raw.push((y[j]-a+q)%q);for(let z of x)raw.push(tau+z);
 for(let k=0;k<=3;k++){
 let del=new Set();if(k>=1)del.add(tau+x[1]);if(k>=2)del.add((y[1]-a+q)%q);if(k>=3)del.add(tau+x[4]);
 let vs=new Uint8Array(q),ls=new Uint8Array(q),first=-1,prev=-1,n=0;
 for(let z of raw){if(del.has(z))continue;if(z<0||z>=q||vs[z])throw Error('vertex');vs[z]=1;n++;if(first<0)first=z;else {let w=(z-prev+q)%q;if(!w||ls[w])throw Error('label');ls[w]=1;}prev=z;}
 let w=(first-prev+q)%q;if(!w||ls[w]||n!==4*m-k)throw Error('final');ls[w]=1;
 if(k===0)out.push({p,K,m,n,f:f(m),density:n/q,log10Family:f(m)*Math.log10(2)});
 }
}
console.log(JSON.stringify(out))
