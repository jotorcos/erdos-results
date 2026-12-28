console.log(JSON.stringify((()=>{
function testK(){
let seed=12345678,rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n},out=[];
for(let spec of [[9,1],[15,1],[21,1],[27,1],[33,1],[3,9],[3,3]]){let [a,b]=spec,N=a*b,add=(x,y)=>(x%a+y%a)%a+a*((Math.floor(x/a)+Math.floor(y/a))%b),cnt=0,eligible=0,mut=0,tested=0,k3neg=0,k3eligible=0;
function run(R,K){let n=R.length,M=(1<<n)-1,S=new Int32Array(M+1);for(let m=1;m<=M;m++){let low=m&-m;S[m]=add(S[m-low],R[31-Math.clz32(low)])}if(S.slice(1).includes(0))return null;if(K.includes(S[M]))return null;let path=new Int32Array(M+1).fill(-2);path[0]=-1;for(let m=1;m<=M;m++){if(K.includes(S[m]))continue;for(let i=0;i<n;i++)if(m&1<<i&&path[m^(1<<i)]!==-2){path[m]=i;break}}if(path[M]===-2)return false;let O=[];for(let m=M;m;){let i=path[m];O.push(R[i]);m^=1<<i}O.reverse();let s=0;for(let x of O){s=add(s,x);if(K.includes(s))throw Error('witness')}return O}
for(let t=0;t<50000;t++){let n=5+rand(Math.min(3,N-6)),R=[];while(R.length<n){let x=1+rand(N-1);if(!R.includes(x))R.push(x)}let M=(1<<n)-1,S=new Int32Array(M+1),zero=false;for(let m=1;m<=M;m++){let low=m&-m;S[m]=add(S[m-low],R[31-Math.clz32(low)]);if(S[m]===0){zero=true;break}}if(zero)continue;eligible++;let s=S[M];let K=[];while(K.length<3){let x=1+rand(N-1);if(x!==s&&!K.includes(x))K.push(x)}tested++;let x=run(R,K);if(!x)throw Error('K false '+JSON.stringify({R,K,spec}));cnt++;let T=R.slice(0,3),K2=[add(T[0],T[1]),add(T[0],T[2]),add(T[1],T[2])];let u=run(T,K2);if(u!==null){k3eligible++;if(u===false)k3neg++;else throw Error('mutation missed')}}
out.push({spec,attempts:50000,eligible,tests:tested,pass:cnt,k3neg,k3eligible})}
return out};return testK()
})(),null,2));
