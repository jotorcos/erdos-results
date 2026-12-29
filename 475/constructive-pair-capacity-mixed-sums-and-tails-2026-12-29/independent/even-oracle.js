const text=x=>console.log(JSON.stringify(x));
// Phase135 independent exhaustive pair-block oracle, C_q x C_e, s=(1,0).
function census(q,e){
 const N=q*e,add=(a,b)=>((a%q+b%q)%q)+q*((((a-a%q)/q)+((b-b%q)/q))%e),opp=a=>((1-a%q+q)%q)+q*((e-Math.floor(a/q))%e);
 const pairs=[];for(let a=1;a<N;a++){const b=opp(a);if(b>a)pairs.push([a,b]);}
 let stats={profiles:0,weak:0,proper:0,capacity_fail:0,mutations:0};
 for(let mask=0;mask<2**pairs.length;mask++){
  let A=pairs.filter((_,i)=>mask>>>i&1),r=A.length,m=A.filter(x=>x[0]<q&&x[1]<q).length;
  function oracle(proper){const memo=new Set();function go(used,s,seen){if(used===(1<<r)-1)return true;let k=used+":"+s+":"+seen;if(memo.has(k))return false;memo.add(k);for(let i=0;i<r;i++)if(!(used>>>i&1))for(let j=0;j<2;j++){let v=add(s,A[i][j]),w=add(v,A[i][1-j]);if(seen>>BigInt(v)&1n)continue;let final=(used|(1<<i))===(1<<r)-1;if((seen>>BigInt(w)&1n)&&!(proper&&final&&w===0))continue;if(v===w)continue;if(go(used|(1<<i),w,seen|1n<<BigInt(v)|1n<<BigInt(w)))return true;}return false}return go(0,0,proper?1n:0n);}
  let classes=A.filter(x=>x[0]>=q||x[1]>=q).map(x=>Math.min(Math.floor(x[0]/q),Math.floor(x[1]/q)));if(new Set(classes).size!==classes.length)continue;let W=r<=q&&r+m<=q,P=r+m<=q-1||(r===q&&m===0);let w=oracle(false),p=oracle(true);
  if(w!==W||p!==P)throw Error(JSON.stringify({q,e,A,r,m,w,p,W,P}));stats.profiles++;stats.weak+=w;stats.proper+=p;stats.capacity_fail+=!w;stats.mutations+=(r+m===q&&m>0&&w&&!p);
 }
 return {q,e,pairs:pairs.length,...stats};
}
const results=[];for(const [q,e] of [[2,1],[2,2],[2,3],[2,4],[4,1],[4,2],[4,3],[4,4],[6,1],[6,2],[6,3],[8,1],[8,2],[10,1],[10,2],[12,1],[12,2]])results.push(census(q,e));text(results);
