function testTargets(){
let q=0x491ff53,rand=n=>{q^=q<<13;q^=q>>>17;q^=q<<5;return(q>>>0)%n},cases=0,short=0,long=0,runs=0,pivots=0,wrap=0,det=0;let modes={Z:0,ZC:0,F2:0,Cp:0};
for(let t=0;t<6000;t++){let n=12+rand(70),mode=Object.keys(modes)[t%4],A=[],P=10007;while(A.length<n){let v;if(mode==='Z')v=[1+rand(5*n),0];else if(mode==='ZC')v=[1+rand(5),rand(128)];else if(mode==='F2')v=[0,1n<<BigInt(A.length)];else v=[1+rand(2*n),0];if(!A.some(x=>x[0]===v[0]&&x[1]===v[1]))A.push(v)}
// ensure Cp positive total < modulus, use larger P if needed
if(mode==='Cp')P=1000003;
const plus=(a,b)=>mode==='F2'?[0,a[1]^b[1]]:mode==='Cp'?[(a[0]+b[0])%P,0]:[a[0]+b[0],(a[1]+b[1])%128];
const sub=(a,b)=>mode==='F2'?[0,a[1]^b[1]]:mode==='Cp'?[(a[0]-b[0]+P)%P,0]:[a[0]-b[0],(a[1]-b[1]+128)%128];
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],zero=[0,mode==='F2'?0n:0],S=A.reduce(plus,zero);let s=rand(n),l=1+rand(n-1),f=zero;for(let j=0;j<l;j++)f=plus(f,A[(s+j)%n]);let g=sub(S,f);
function hits(x){let sh=[],lg=[];for(let i=0;i<n;i++){let sum=zero,k=0;for(let j=1;j<n;j++){sum=plus(sum,A[(i+j-1)%n]);if(eq(sum,x)){k++;(j<=Math.floor(n/2)?sh:lg).push([i,i+j])}}if(k>1)throw Error('multiple start')}return{sh,lg}}
let F=hits(f),G=hits(g);if(F.lg.length!==G.sh.filter(([s,e])=>e-s<n/2).length)throw Error('long complement');for(let [s,e] of F.lg){if(!G.sh.some(([a,b])=>a===e%n&&b-a===n-(e-s)))throw Error('complement mismatch');long++}
for(let H of [F.sh,G.sh]){let m=H.length;short+=m;if(!m)continue;for(let j=0;j<m;j++){let e=H[j][1],next=H[(j+1)%m][1]+(j===m-1?n:0);if(!(next>e))throw Error('end order')}
for(let k=1;k<=Math.min(4,m-1);k++){let B=1+rand(Math.floor(n/3)),good=0,ss=0,ee=0;for(let i=0;i<m;i++){let start=H[i][0],end=H[i][1],last=H[(i+k)%m],carry=i+k>=m?n:0,sg=last[0]+carry-start,eg=last[1]+carry-end;ss+=sg;ee+=eg;if(sg>B||eg>B)continue;good++;runs++;let used=[];for(let j=0;j<=k;j++){let a=H[(i+j)%m],c=i+j>=m?n:0,p=a[1]+c-1;if(!(p>=a[0]+c))throw Error('pivot');for(let v of used)if(p>=v[0]&&p<v[1])throw Error('triangular');used.push([a[0]+c,a[1]+c]);pivots++}
if(last[1]+carry-start>=n||last[1]+carry-start>Math.floor(n/2)+B)throw Error('union');if(carry)wrap++}
if(ss!==k*n||ee!==k*n||good+2*k*n/(B+1)+1e-8<m)throw Error('span')}}
cases++;modes[mode]++}
for(let q=1;q<=10000;q++){let k=Math.ceil(Math.log2(16*q)),A=5*q*k,n=800*q*q;if(k>4*q||40*A>n)throw Error('constant');let r=2*13.75**2*q*q/(n*(1-2*A/n)),bound=4*q*k/(A+1)+(2*q/(1-2*A/n))*r**k;if(!(bound<1))throw Error('constant2');det++}
return{cases,modes,short,long,runs,pivots,wrap,det}}
console.log(JSON.stringify(testTargets(),null,2));
