console.log(JSON.stringify((()=>{
// Phase121 average atom degree <=3, exact arithmetic certificate. Node.js or hosted V8.
function main(){
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a<0n?-a:a}
class Q{constructor(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g}
add(y){return new Q(this.a*y.b+y.a*this.b,this.b*y.b)} neg(){return new Q(-this.a,this.b)} sub(y){return this.add(y.neg())} mul(y){return new Q(this.a*y.a,this.b*y.b)} div(y){return new Q(this.a*y.b,this.b*y.a)} pow(k){k=BigInt(k);return k<0n?new Q(this.b**(-k),this.a**(-k)):new Q(this.a**k,this.b**k)} lt(y){return this.a*y.b<y.a*this.b} val(){return Number(this.a*10n**15n/this.b)/1e15}}
const q=(a,b)=>new Q(a,b),one=q(1),zero=q(0);
function assert(v){if(!v)throw Error('assert')}
let factorial=[1n];for(let i=1;i<=20;i++)factorial.push(factorial[i-1]*BigInt(i));
function exp(x){if(x.a<0n){let [l,h]=exp(x.neg());return[one.div(h),one.div(l)]}assert(x.lt(q(20)));let low=zero;for(let i=0;i<19;i++)low=low.add(x.pow(i).div(q(factorial[i])));return [low,low.add(x.pow(19).div(q(factorial[19])).div(one.sub(x.div(q(20)))))]}
function prodBound(factors,cap){let n=1n;for(let [v,e] of factors)n=n*e.b/gcd(n,e.b);let num=1n,den=1n;for(let [v,e] of factors){let k=e.a*(n/e.b);if(k<0n){v=one.div(v);k=-k}num*=v.a**k;den*=v.b**k}assert(num*cap.b**n<den*cap.a**n)}
function solve(cfg){let {N,db,T,M,H,q0,C,Density,cm,F1,ends,zs,slopes,caps}=cfg,cut=ends[0],D=M.sub(cut);
assert(M.lt(one.sub(T.mul(q(2))).sub(q(1,N)))&&T.add(q(1,N)).lt(H)&&H.lt(M));
let m=one.sub(T.mul(q(2))).mul(q(N));assert(q(3).mul(m).div(m.sub(q(6))).lt(C));assert(one.lt(q0.mul(exp(T.sub(q(1,N)))[0])));
assert(q(441,128).lt(exp(q(13,21))[0].pow(2)));assert(q(2).mul(exp(db.sub(one).mul(q(4,63)))[1].pow(2)).lt(F1.pow(2)));
let checks=0;for(let i=0;i<zs.length;i++){let z=zs[i],s=slopes[i],u=z.pow(3),P=one.add(z.pow(2)).pow(3),du=one.div(s).sub(one.div(u)),dp=one.add(one.div(q(2).mul(s))).sub(P.div(q(2).mul(u)));assert(!du.lt(zero)&&!dp.lt(one));for(let t of [ends[i],ends[i+1]]){let ent=[[q0.div(z),t],[t.div(M),t],[one.sub(t.div(M)),M.sub(t)]];prodBound([...ent,[one.add(du.mul(u)),q(1,3)],[exp(s.mul(db.sub(du)).div(q(3)))[1],one]],caps[i]);prodBound([...ent,[P.add(q(2).mul(dp.sub(one)).mul(u)),q(1,6)],[exp(s.mul(db.sub(dp)).div(q(3)))[1],one]],caps[i]);checks+=2}}
let ra=cut.add(q(1,N)).mul(q0.pow(2)).div(D.pow(2)),rb=db.add(q(1,2)).mul(q(2,3)).mul(cut.add(q(3,N))).mul(q0.pow(2)).div(D.pow(2));assert(ra.lt(one)&&rb.lt(one));
let small=q(3).mul(C).mul(q0.pow(2)).div(D.pow(4).mul(q(N))).mul(q(1,3).add(ra.div(one.sub(ra)))).add(q(2).mul(db).mul(C).mul(q0).div(D.pow(3).mul(q(N)))).add(q(2).mul(db.add(q(1,2))).mul(C).mul(q0).div(D.pow(3).mul(q(N))).mul(rb.div(one.sub(rb))));
function POW(c){if(N<=5000)return c.pow(N);let x=c.pow(1000),scale=1000000n;assert(N%1000===0);return q((scale*x.a+x.b-1n)/x.b,scale).pow(N/1000)}
let short=zero;for(let i=0;i<zs.length;i++){short=short.add(ends[i+1].sub(ends[i]).mul(q(N)).add(q(2)).mul(POW(caps[i])));assert(caps[i].mul(q(N+1,N).pow(3)).lt(one))}short=short.mul(C).div(q0.pow(2)).mul(q(N*(N+1)));
let density=q(N*(N-1)).div(one.sub(T).mul(q(N)).mul(one.sub(T).mul(q(N)).sub(one))).mul(exp(T.div(one.sub(T.mul(q(2))).sub(q(1,N))))[1]).mul(one.add(T.div(one.sub(T.mul(q(2))))));assert(density.lt(Density));
let common=[[one.sub(T).div(one.sub(T.mul(q(2)))),one.sub(T)],[exp(T)[0],q(-1)],[T,T],[one.sub(T),one.sub(T)]];prodBound([...common,[F1,one]],cm);assert(cm.mul(q(N+3,N+1)).lt(one));
let middle=Density.mul(C).mul(q((N+1)*(N+2))).mul(POW(cm)),total=small.add(short).add(middle);assert(total.lt(one));return {N,dbar:db.val(),checks,small:small.val(),short:short.val(),middle:middle.val(),total:total.val(),pass:true}}
let cfgs=[{N:1500,db:q(7,2),T:q(275,1000),M:q(449,1000),H:q(276,1000),q0:q(761,1000),C:q(31,10),Density:q(57,10),cm:q(988,1000),F1:q(16575,10000),ends:[35,70,120,170,220,250,276].map(x=>q(x,1000)),zs:[165,230,360,425,465,495].map(x=>q(x,1000)),slopes:[4,10,28,38,45,51].map(x=>q(x,1000)),caps:[949,927,919,938,955,976].map(x=>q(x,1000))},{N:50000,db:q(37,10),T:q(282,1000),M:q(4359,10000),H:q(2821,10000),q0:q(755,1000),C:q(31,10),Density:q(62,10),cm:q(9994,10000),F1:q(16787,10000),ends:[350,700,1200,1700,2200,2500,2821].map(x=>q(x,10000)),zs:[165,220,355,420,455,495].map(x=>q(x,1000)),slopes:[4,9,27,37,42,51].map(x=>q(x,1000)),caps:[950,929,926,947,967,996].map(x=>q(x,1000))}];
return cfgs.map(solve)};return main()
})(),null,2));
