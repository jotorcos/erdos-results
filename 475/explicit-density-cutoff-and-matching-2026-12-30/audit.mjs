// Connector audit for Phase147. Independent finite controls only; analytic inequalities in audit.md.
function assert(c,msg){if(!c)throw Error(msg)}
// Exact affine log2 lower bound for parameters: a + B*b/d. Compare at B0, slope.
let rows=0,B=3500000n
let ref=[3n,-1n,9500n]
let checks=[["epsilon",0n,-1n,30000n],["zeta",-1n,-3n,30000n],["mu-low",-122n,-2n,30000n],["mu-mid",-216n,0n,1n],["mu-high",-124n,-45n,1000000n]]
for(let [name,a,b,d] of checks){assert((a-ref[0])*d*ref[2]+B*(b*ref[2]-ref[1]*d)>0n,name);assert(b*ref[2]>=ref[1]*d,name+" slope");rows++}
assert(9n*2n**25n>=300n*2n**18n,"capacity")
assert(2n**28n===2n*8n**9n,"layer t")
assert(8n**10n===2n**30n,"Q")
assert(2n**32n/2n**24n===256n,"corrected terminal constant")
assert(16n*3n**10n<4n**10n,"rectangle failure base")
assert(16n*3n**10n*512n<511n*4n**10n,"rectangle total")
assert(42n**2n+1n===1765n,"theta packing")
assert((2n**18n-80n)*2048n>1765n*2n**18n,"theta packing capacity")
assert(3n*3n<=10n,"terminal packing max overlap 9")
let mid=0,tri=0,pack=0
for(let p of [5,7,11,13,17,19,23,29,31,37,41,43,47]){
 let mod=x=>((x%p)+p)%p
 for(let u=0;u<p;u++)for(let v=0;v<p;v++)if(u!==v){
   let C=[]
   for(let x=0;x<p;x++)if(x!==u&&x!==v){
      let a=mod(x-u),b=mod(v-x)
      assert((a===b)===(mod(2*x-u-v)===0),"midpoint")
      if(a!==b)C.push([a,b])
      mid++
   }
   for(let i=0;i<C.length;i++){
      let m=C.filter((c,j)=>j!==i&&c.some(a=>C[i].includes(a))).length
      assert(m<=2,"colour overlaps"); pack++
   }
 }
 for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(a!==b&&mod(a+b)!==0){
   let A=[]
   for(let c=1;c<p;c++){
      let P=[c,mod(c+a),mod(c+a+b)], bad=P.includes(0)
      assert(new Set(P).size===3,"triple not distinct")
      assert(bad===(c===mod(-a)||c===mod(-a-b)),"triple forbidden")
      if(!bad)A.push(P)
      tri++
   }
   for(let i=0;i<A.length;i++){
     let s=new Set(A[i]),cnt=0
     for(let j=0;j<A.length;j++)if(j!==i&&A[j].some(x=>s.has(x)))cnt++
     assert(cnt<=8,"triple overlaps")
   }
 }
}
console.log(JSON.stringify({exponentRows:rows,midpointCases:mid,colourConflictCases:pack,terminalTripleCases:tri,rectangleBase:16*3**10/4**10,allPass:true},null,2))
