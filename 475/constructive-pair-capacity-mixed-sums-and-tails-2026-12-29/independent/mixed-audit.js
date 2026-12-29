const text=x=>console.log(JSON.stringify(x));
// Independent test of mixed-sum chain construction on all disjoint pair choices of length <=3 (q<=17), plus seeded bigger controls.
function verify(q,P,L,R){
 const mod=x=>((x%q)+q)%q;let A=P.flatMap(([a,s])=>[a,mod(s-a)]);
 if(new Set(A).size!==A.length||A.includes(0))return false;
 const chains=[L,R].map(C=>C.map(i=>P[i]).sort((a,b)=>a[0]-b[0]));
 if(chains.some(C=>C.some(([a,s],i)=>!(s>0&&s<a&&a<q)||i>0&&a-C[i-1][0]<=s)))return false;
 if(chains.reduce((v,C)=>v+(C.length?C.at(-1)[0]:0),0)>=q)return false;
 const B=chains[0].flatMap(([a,s])=>[mod(s-a),a]).concat(chains[1].slice().reverse().flatMap(([a,s])=>[a,mod(s-a)]));let sum=0,S=new Set([0]);
 for(const x of B){sum=mod(sum+x);if(S.has(sum))throw Error(JSON.stringify({q,P,L,R,B}));S.add(sum)}
 const real=chains[0].flatMap(([a,s])=>[s-a,a]).concat(chains[1].slice().reverse().flatMap(([a,s])=>[a,s-a]));sum=0;S=new Set([0]);for(const x of real){sum+=x;if(S.has(sum))throw Error('real');S.add(sum)}
 return true;
}
let stats=[];for(let q=5;q<=17;q+=2){let pairs=[];for(let a=2;a<q;a++)for(let s=1;s<a;s++)if((s-a+q)%q!==a)pairs.push([a,s]);let tests=0,accepted=0,mixed=0;function run(P,j){for(let mask=0;mask<2**P.length;mask++){let L=[],R=[];for(let i=0;i<P.length;i++)(mask>>i&1?L:R).push(i);tests++;if(verify(q,P,L,R)){accepted++;mixed+=new Set(P.map(x=>x[1])).size>1}}if(P.length===3)return;for(let i=j;i<pairs.length;i++)run(P.concat([pairs[i]]),i+1)}run([],0);stats.push({q,tests,accepted,mixed})}text(stats);
let seed=20261229;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%n}let tested=0,yes=0,mix=0;for(let j=0;j<20000;j++){let q=101+2*rnd(500),P=[],L=[],R=[];for(let c=0;c<2;c++){let a=1;while(a<q/2-15&&rnd(8)!==0){let s=1+rnd(8);a+=s+1+rnd(7);if(a>=q/2)break;const i=P.length;P.push([a,s]);(c?R:L).push(i)}}tested++;if(verify(q,P,L,R)){yes++;mix+=new Set(P.map(x=>x[1])).size>1}}text({tested,yes,mix});
