
let seed=938473;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);let g=gcd(a,b);return[a/g,b/g]}
function add([a,b],[c,d]){return R(a*d+b*c,b*d)}function mul([a,b],[c,d]){return R(a*c,b*d)}function sub(a,[c,d]){return add(a,[-c,d])}
function le([a,b],[c,d]){return a*d<=b*c}
function pow([a,b],k){return R(a**BigInt(k),b**BigInt(k))}
function f(k){let r=1n;for(let i=2;i<=k;i++)r*=BigInt(i);return r}
function choose(n,k){if(k>n)return 0n;return f(n)/(f(k)*f(n-k))}
let stats={tested:0,types:0,pointwise:0,weightedDirections:0,unionChecks:0,sumBound:0,mutatedReject:0};
for(let p of [5,7,9,13,17,29,53,101])for(let t=0;t<700;t++){
let n=8+rand(7),A=Array.from({length:n-1},()=>1+rand(p-1));let last=(p-A.reduce((a,b)=>(a+b)%p,0))%p;if(!last)continue;A.push(last);
let m=2+rand(2),limit=Math.floor(n/m),N=BigInt(n),M=BigInt(m),rho=R(M-1n,M),nums=[0,0,0,0],ds=[3,2,4,5],W=rand(1<<n),U=((1<<n)-1)^W,pop=new Uint8Array(1<<n),su=new Uint8Array(1<<n),atoms=[],actual=R(0);
for(let s=1;s<(1<<n);s++){let b=s&-s;pop[s]=pop[s^b]+1;su[s]=(su[s^b]+A[31-Math.clz32(b)])%p;if(su[s]||pop[s]>limit)continue;actual=add(actual,R(N,choose(n,pop[s])));if(atoms.some(x=>(x&s)===x))continue;atoms.push(s);if(pop[s&U]>=3&&rand(3)!==0)nums[0]++;else nums[pop[s]>=5?3:pop[s]>=4?2:1]++}
stats.tested++;if(nums.filter(x=>x>0).length>1)stats.types++;
let betas=nums.map((e,i)=>mul(R(BigInt(ds[i]*e),N*M**BigInt(ds[i]-1)),pow(R(rho[1],rho[0]),ds[i]))); // ordinary H=3e/N
let total=R(0),init=R(0),vec=[0,0,0,0];function term(v){let l=v.reduce((s,x,i)=>s+x*ds[i],0),r=mul(R(N*f(l)),pow(R(rho[1],N*rho[0]),l));r=mul(r,R(BigInt(nums[0])**BigInt(v[0]),f(v[0])));for(let i=1;i<4;i++)r=mul(r,R(choose(nums[i],v[i])));return r}
function visit(i,l,count){if(i<4){for(let s=0;s<=Math.floor((limit-l)/ds[i])&&(i===0||s<=nums[i]);s++){vec[i]=s;visit(i+1,l+s*ds[i],count+s)}return}if(!count)return;let T=term(vec);total=add(total,T);if(count===1){init=add(init,T);return}
let bound=R(0);for(let j=0;j<4;j++)if(vec[j]){let w=R(vec[j]*ds[j],l),v=vec.slice();v[j]--;let rhs=mul(betas[j],term(v));if(!le(mul(w,T),rhs))throw Error('direction');stats.weightedDirections++;bound=add(bound,rhs)}if(!le(T,bound))throw Error('pointwise');stats.pointwise++;if(!le(T,mul(bound,R(1,10))))stats.mutatedReject++;}
visit(0,0,0);if(!le(actual,total))throw Error('union');stats.unionChecks++;
let b=betas.reduce(add,R(0));if(b[0]<b[1]){if(!le(mul(total,sub(R(1),b)),init))throw Error('sum');stats.sumBound++}
}
console.log(JSON.stringify(stats));