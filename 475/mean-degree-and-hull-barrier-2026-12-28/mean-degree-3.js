// Phase121 average atom degree <=3, exact arithmetic certificate. Node.js or hosted V8.
function main(){
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a<0n?-a:a}
class Q{constructor(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g}
add(y){return new Q(this.a*y.b+y.a*this.b,this.b*y.b)} neg(){return new Q(-this.a,this.b)} sub(y){return this.add(y.neg())} mul(y){return new Q(this.a*y.a,this.b*y.b)} div(y){return new Q(this.a*y.b,this.b*y.a)} pow(k){k=BigInt(k);return k<0n?new Q(this.b**(-k),this.a**(-k)):new Q(this.a**k,this.b**k)} lt(y){return this.a*y.b<y.a*this.b} val(){return Number(this.a*10n**15n/this.b)/1e15}}
const q=(a,b)=>new Q(a,b),one=q(1),zero=q(0),N=436,T=q(127,500),M=q(428,875),H=q(899,3500),cut=q(7,200),D=M.sub(cut),C=q(311,100),q0=q(389,500),cm=q(9641,10000);
function assert(v){if(!v)throw Error('assert')}
let factorial=[1n];for(let i=1;i<=20;i++)factorial.push(factorial[i-1]*BigInt(i));
function exp(x){let low=zero;for(let i=0;i<19;i++)low=low.add(x.pow(i).div(q(factorial[i])));return [low,low.add(x.pow(19).div(q(factorial[19])).div(one.sub(x.div(q(20)))))]}
function prodBound(factors,cap){let n=1n;for(let [v,e] of factors)n=n*e.b/gcd(n,e.b);let num=1n,den=1n;for(let [v,e] of factors){let k=e.a*(n/e.b);if(k<0n){v=one.div(v);k=-k}num*=v.a**k;den*=v.b**k}assert(num*cap.b**n<den*cap.a**n)}
// Old conservative constants valid for all n>=350; check original endpoints.
let old=q(350),m=one.sub(T.mul(q(2))).mul(old);assert(q(3).mul(m).div(m.sub(q(6))).lt(C));assert(one.lt(q0.mul(exp(T.sub(one.div(old)))[0])));assert(H.lt(M));
// Common affine log tangent for unpaired and paired average degrees.
assert(q(441,128).lt(exp(q(13,21))[0].pow(2))); // (21/(4sqrt8))^2 =441/128
assert(q(2).mul(exp(q(8,63))[1].pow(2)).lt(q(16057,10000).pow(2)));
let ends=[cut,q(7,100),q(12,100),q(17,100),q(22,100),H],zs=[q(164,1000),q(224,1000),q(326,1000),q(372,1000),q(399,1000)],caps=[q(947,1000),q(922,1000),q(910,1000),q(927,1000),q(950,1000)];
for(let i=0;i<5;i++){let z=zs[i];for(let t of [ends[i],ends[i+1]]){let ent=[[q0.div(z),t],[t.div(M),t],[one.sub(t.div(M)),M.sub(t)]];prodBound([...ent,[one.add(z.pow(3)),one]],caps[i]);prodBound([...ent,[one.add(z.pow(2)),q(1,2)],[one.add(z.pow(3)),q(2,3)]],caps[i])}}
let ra=cut.add(q(1,N)).mul(q0.pow(2)).div(D.pow(2)),rb=q(7,3).mul(cut.add(q(3,N))).mul(q0.pow(2)).div(D.pow(2));assert(ra.lt(one)&&rb.lt(one));
let small=q(3).mul(C).mul(q0.pow(2)).div(D.pow(4).mul(q(N))).mul(q(1,3).add(ra.div(one.sub(ra)))).add(q(6).mul(C).mul(q0).div(D.pow(3).mul(q(N)))).add(q(7).mul(C).mul(q0).div(D.pow(3).mul(q(N))).mul(rb.div(one.sub(rb))));
let short=zero;for(let i=0;i<5;i++){short=short.add(ends[i+1].sub(ends[i]).mul(q(N)).add(q(2)).mul(caps[i].pow(N)));assert(caps[i].mul(q(N+1,N).pow(3)).lt(one))}short=short.mul(C).div(q0.pow(2)).mul(q(N*(N+1)));
let density=q(350*349).div(one.sub(T).mul(old).mul(one.sub(T).mul(old).sub(one))).mul(exp(T.div(one.sub(T.mul(q(2))).sub(one.div(old))))[1]).mul(one.add(T.div(one.sub(T.mul(q(2))))));assert(density.lt(q(459,100)));
let common=[[one.sub(T).div(one.sub(T.mul(q(2)))),one.sub(T)],[exp(T)[0],q(-1)],[T,T],[one.sub(T),one.sub(T)]];
prodBound([...common,[q(16057,10000),one]],cm);assert(cm.mul(q(N+3,N+1)).lt(one));
let middle=q(459,100).mul(C).mul(q((N+1)*(N+2))).mul(cm.pow(N)),total=small.add(short).add(middle);assert(total.lt(one));
return {N,slabs:10,small:small.val(),short:short.val(),middle:middle.val(),total:total.val(),pass:true}}
console.log(JSON.stringify(main()));
