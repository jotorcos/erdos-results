// Independent direct integer floor-offset + connected transition checker.
const sum=a=>a.reduce((x,y)=>x+y,0),mod=(x,p)=>((x%p)+p)%p;
function bruteFamily(A,p,q){let states=[];for(let h=0;h<q;h++){let s=0;let b=A.map(a=>{let old=s;s+=a;return Math.floor((p*s+h)/q)-Math.floor((p*old+h)/q)});
 if(!states.length||states.at(-1).join()!==b.join())states.push(b)}
 let v=states[0].slice(),out=[v.slice()],steps=0;
 for(let b of [...states.slice(1),states[0]]){while(v.join()!==b.join()){
 let x=v.findIndex((a,i)=>a<b[i]),y=v.findIndex((a,i)=>a>b[i]);if(x<0||y<0)throw Error('imbalance');
 v[x]++;v[y]--;steps++;out.push(v.slice())}}
 if(out.length>1)out.pop();return {out,steps,states}
}
let summary={cases:0,permutations:0,subsets:0,models:0,offsets:0,tripleLower:[],naiveMissingFixture:null,naiveCoverageFailure:null,thinCases:0,thinTests:0,thinModels:0};
for(let q of [4,5,6,7,8,9,11])for(let set=1;set<(1<<(q-1));set++){
 let A=[];for(let a=1;a<q;a++)if(set&(1<<(a-1)))A.push(a);
 if(sum(A)%q||A.length>8)continue;
 for(let p=2;p<q;p++){let {out,steps,states}=bruteFamily(A,p,q);summary.cases++;summary.models+=out.length;let gcd=(x,y)=>y?gcd(y,x%y):x,coprime=gcd(p,q)===1,thin=out.filter((_,i)=>!(i&1));if(coprime){summary.thinCases++;summary.thinModels+=thin.length;if(thin.length>Math.ceil(A.length/2))throw Error('thin size')}summary.offsets+=q;
 if(steps>A.length||out.length>Math.max(1,A.length))throw Error('size');
 // exact joint coordinate check directly via modular pair and interval integer sum; also check subset floor+ceil.
 for(let mask=0;mask<2**A.length;mask++){let X=A.filter((a,i)=>mask&(1<<i)),x=sum(X);let vals=out.map(b=>sum(b.filter((_,i)=>mask&(1<<i))));
 if(!vals.includes(Math.floor(p*x/q))||!vals.includes(Math.ceil(p*x/q)))throw Error('floor ceil');
 let got=vals.some(y=>Math.abs(p*x-q*y)<q&&(mod(y,p)!==0||p*x-q*y!==0));
 if(got!==(x%q!==0))throw Error('coverage');
 if(coprime){let t=thin.some(b=>{let y=sum(b.filter((_,i)=>mask&(1<<i))),E=p*x-q*y;return Math.abs(E)<q&&(mod(y,p)!==0||E!==0)});if(t!==got)throw Error('thin discrepancy');summary.thinTests++}summary.subsets++;let orig=states.map(b=>sum(b.filter((_,i)=>mask&(1<<i))));if(!summary.naiveCoverageFailure&&x%q!==0&&!orig.some(y=>Math.abs(p*x-q*y)<q&&(mod(y,p)!==0||p*x-q*y!==0)))summary.naiveCoverageFailure={q,p,A,X,orig,vals};
 if(!summary.naiveMissingFixture&&(!orig.includes(Math.floor(p*x/q))||!orig.includes(Math.ceil(p*x/q))))summary.naiveMissingFixture={q,p,A,X,orig,vals};
 }
 // compare all distinct-prefix checks on both deterministic ascending/reversed words and 8 rotations.
 for(let k=0;k<A.length;k++){let idx=A.map((_,i)=>(i+k)%A.length);for(let rev=0;rev<2;rev++){if(rev)idx.reverse();let pos=[0],bp=out.map(()=>[0]);for(let i of idx){pos.push(pos.at(-1)+A[i]);for(let z=0;z<out.length;z++)bp[z].push(bp[z].at(-1)+out[z][i])}
 let proper=new Set(pos.slice(0,-1).map(x=>mod(x,q))).size===A.length, joint=true;
 for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){let x=pos[j]-pos[i];if(!bp.some(b=>{let y=b[j]-b[i],e=p*x-q*y;return Math.abs(e)<q&&(e!==0||mod(y,p)!==0)}))joint=false}
 if(joint!==proper)throw Error('word discrepancy');summary.permutations++}}
 }
}
for(let q of [19,31,43,61,101,251]){let p=3,A=[];for(let a=1;a<q;a++){let r=mod(p*a,q);if(q<3*r&&3*r<2*q)A.push(a)}let n=A.length,lower=Math.ceil(Math.log2(n/2)),z=bruteFamily(A,p,q),triple=0;
// every triple of selected residues is strictly between q and 2q, hence cannot be covered if constant patterns
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let r=mod(p*A[i],q)+mod(p*A[j],q)+mod(p*A[k],q);if(!(q<r&&r<2*q))throw Error('triple');triple++}
summary.tripleLower.push({q,p,n,lower,upper:z.out.length,triple})
}console.log(JSON.stringify(summary,null,2))
