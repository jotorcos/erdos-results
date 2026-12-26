// Constructive diagnostic for q=5,6,7. Exact BigInt radix embeddings of independent triples.
// Atoms analytically are native triples plus E={y,r1,r2},F={x,y',r3}.
function perm(a){return a.length===0?[[]]:a.flatMap((v,i)=>perm(a.filter((_,j)=>i!==j)).map(p=>[v,...p]))}
function construct(bs,R){let q=bs.length, t=R[0],Q=R.reduce((a,b)=>a+b,0n),s=0n,ban=new Set(),mark=new Set();for(let i=0;i<R.length;i++){s+=R[i];if(i>=1)ban.add(-s)}s=0n;for(let i=1;i<R.length;i++){s+=R[i];if(i>=2)ban.add(-s)}
for(let i=0;i<bs.length;i++)for(let a of bs[i])for(let x=0;x<R.length;x++)for(let y=x+1;y<R.length;y++)if(a+R[x]+R[y]===0n)mark.add(i);
let free=bs.map((_,i)=>i).filter(i=>bs[i].every(x=>!ban.has(x))),unmarked=free.filter(i=>!mark.has(i));
let bridge=B=>B.map((p,j)=>j+1<B.length?B[j+1][0]-p[2]:t-p[2]);
function base(ids){for(let [x,y] of [ids,ids.slice().reverse()])for(let X of perm(bs[x]))for(let Y of perm(bs[y])){if(ban.has(X[2])||ban.has(Y[2]))continue;let g=Y[0]-X[2],h=t-Y[2];if(g!==Q&&g!==h)return [X,Y]}throw Error('base')}
function prepend(i,B,needQ){let D=bridge(B);let Y=B[0];for(let e of bs[i])for(let f of Y.slice(0,2)){let g=f-e;if(D.includes(g)||needQ&&g===Q)continue;let X=bs[i].filter(v=>v!==e).concat(e),Y2=[f,Y.find(v=>v!==f&&v!==Y[2]),Y[2]];return [X,Y2,...B.slice(1)]}throw Error('prepend')}
function prepend2(a,b,B){let D=bridge(B),Z=B[0];for(let [x,y] of [[a,b],[b,a]])for(let X of perm(bs[x]))for(let Y of perm(bs[y]))for(let f of Z.slice(0,2)){let g=f-Y[2],h=Y[0]-X[2];if(D.includes(g)||D.includes(h)||g===h)continue;let Z2=[f,Z.find(v=>v!==f&&v!==Z[2]),Z[2]];return [X,Y,Z2,...B.slice(1)]}throw Error('prepend2')}
let need=q===5?2:q===6?3:4,chosen=unmarked.slice(0,need),w=free.find(i=>!chosen.includes(i));if(chosen.length!==need||w===undefined)throw Error('reserve count');let rem=bs.map((_,i)=>i).filter(i=>!chosen.includes(i)&&i!==w);let B=prepend(w,base(rem),true);
if(q===5){B=prepend(chosen[1],B,true);B=prepend(chosen[0],B,false)}
if(q===6){B=prepend(chosen[2],B,true);B=prepend2(chosen[0],chosen[1],B)}
if(q===7){B=prepend(chosen[3],B,true);B=prepend(chosen[2],B,false);B=prepend2(chosen[0],chosen[1],B)}
let ordered=B.flat().concat(R);for(let i=1;i<=q;i++){let p=3*i;[ordered[p-1],ordered[p]]=[ordered[p],ordered[p-1]]}let sn=0n,seen=new Set([sn]);for(let x of ordered){sn+=x;if(seen.has(sn))throw Error('collision');seen.add(sn)}return true}
for(let q=5;q<=7;q++){let tested=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let h=0;h<3;h++)if(j!==h){let V=1n,bs=[];for(let k=0;k<q;k++){bs.push([V,40n*V,-41n*V]);V*=1600n}let R=[V,-bs[1][j]-V,-bs[0][i]-bs[1][h]],A=bs.flat().concat(R);if(new Set(A).size!==A.length||A.some(x=>x===0n||A.includes(-x)))throw Error('bad labels');for(let r of perm(R)){construct(bs,r);tested++}}console.log(JSON.stringify({q,valid:tested,expected:108}))}
