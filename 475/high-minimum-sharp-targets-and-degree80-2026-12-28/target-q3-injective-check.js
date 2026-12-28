// Phase126 exact q=2,3 local avoidance certificate; no third-party deps.
for(let n of [4]){
 const full=(1<<n)-1,pc=x=>x.toString(2).replaceAll('0','').length,masks=Array.from({length:full-1},(_,i)=>i+1),cl=[];
 function rec(i,S,c){if(i===masks.length){cl.push({S,c});return}rec(i+1,S,c);let x=masks[i];if(S.every(y=>(x&y)!==x&&(x&y)!==y&&!(pc(x)===pc(y)&&pc(x^y)===2)))rec(i+1,[...S,x],c|(1<<(x-1)))}
 rec(0,[],0);
 let P=[];function perm(S,C){if(S===full){P.push(C);return}for(let i=0;i<n;i++)if(!(S&(1<<i))){let s=S|(1<<i);perm(s,s===full?C:C|(1<<(s-1)))}}perm(0,0);
 const words=Math.ceil(P.length/32),complete=Array.from({length:words},(_,i)=>i<words-1?-1:((2**(P.length-32*i)-1)|0));
 for(let f of cl){f.cov=Array(words).fill(0);for(let j=0;j<P.length;j++)if(f.c&P[j])f.cov[j>>>5]|=1<<(j%32)}
 let count=0,cuts=[],witnesses=[];
 function check(F){let used=F.reduce((s,f)=>s|f.c,0),cov=Array(words).fill(0);for(let f of F)for(let i=0;i<words;i++)cov[i]|=f.cov[i];
 if(!cov.every((x,i)=>x===complete[i]))return;
 let R=[true];for(let x=1;x<=full;x++){R[x]=(x===full||!(used&(1<<(x-1))))&&Array.from({length:n},(_,i)=>1<<i).some(b=>x&b&&R[x^b])}if(R[full])throw Error('path replay mismatch');
 let rel=[];for(let f of F)for(let x of f.S)for(let y of f.S)if(x!==y)rel.push({x,y,v:Array.from({length:n},(_,i)=>((x>>i)&1)-((y>>i)&1))});
 let w;for(let a of rel)for(let b of rel){let v=a.v.map((x,i)=>x+b.v[i]);if(v.filter(x=>x===1).length===1&&v.filter(x=>x===-1).length===1&&v.filter(Boolean).length===2){w={a:[a.x,a.y],b:[b.x,b.y],v};break}}
 if(!w){let rr=F.flatMap(f=>f.S.slice(1).map(y=>Array.from({length:n},(_,i)=>((f.S[0]>>i)&1)-((y>>i)&1))));if(rr.length!==3)throw Error('expected three relations');for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++){let co=[a,b,c],v=Array.from({length:n},(_,i)=>rr.reduce((s,r,j)=>s+co[j]*r[i],0));let nz=v.filter(Boolean);if(nz.length===2&&nz[0]===-nz[1]&&Math.abs(nz[0])<=3)w={co,v}}}if(!w)throw Error('unresolved relaxed cover');cuts.push(F.map(f=>f.S));witnesses.push(w)}
 for(let i=0;i<cl.length;i++)for(let j=i;j<cl.length;j++){let I=cl[i],J=cl[j],a=I.c|J.c;if(I.c&J.c)continue;
 if(false){count++;check([I,J]);continue}
 let req=(~(I.cov[0]|J.cov[0]))&0xffffff;
 for(let k=j;k<cl.length;k++){let K=cl[k];if(a&K.c)continue;count++;if((K.cov[0]&req)!==req)continue;check([I,J,K])}}
 console.log(JSON.stringify({n,classes:cl.length,paths:P.length,disjoint:count,cuts:cuts.length,witnesses,covers:cuts}));
}
