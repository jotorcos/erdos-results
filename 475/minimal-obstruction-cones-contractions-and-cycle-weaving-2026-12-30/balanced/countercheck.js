const p=11,mod=x=>(x%p+p)%p;
function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.slice(0,i).concat(a.slice(i+1))).map(w=>[x,...w]))}
function path(a){let s=0,h=new Set([0]);for(let x of a){s=mod(s+x);if(h.has(s))return false;h.add(s)}return true}
function valid(a){let s=0,h=new Set();for(let x of a){s=mod(s+x);if(h.has(s))return false;h.add(s)}return s===0}
for(let {D,a,b} of [{D:[2,3,5,7,8,9],a:4,b:6},{D:[2,3,4,6,8,9],a:5,b:7},{D:[2,3,5,7,8,9],a:6,b:4},{D:[2,3,4,6,8,9],a:7,b:5}]){
 let T=mod(a+b),F=new Set([mod(-b),mod(-b+1),mod(-b-1)]),dcount=0,single=0,pair=0,sok=0,pok=0,w0=null;
 for(let d of perms(D)){if(!path(d))continue;let s=0,ok=true;for(let x of d){s=mod(s+x);if(F.has(s)){ok=false;break}}if(!ok)continue;dcount++;w0=d;
 for(let x of [1,p-1])for(let i=0;i<=d.length;i++){single++;let dp=[...d.slice(0,i),x,...d.slice(i)];if(path(dp))sok++}
 for(let x of [1,p-1])for(let i=0;i<=d.length;i++)for(let j=i;j<=d.length;j++){pair++;let dp=[...d.slice(0,i),x,...d.slice(i,j),p-x,...d.slice(j)];if(path(dp))pok++}
 }
 if(!dcount||sok||pok)throw Error('wrong counter');
 let A=[a,b,1,p-1,...D],found=null;
 function dfs(w,U,s,H){if(found)return;if(!U.length){if(s===0)found=w;return}for(let x of U){let z=mod(s+x);if(H.has(z))continue;let h=new Set(H);h.add(z);dfs([...w,x],U.filter(y=>y!==x),z,h);if(found)return}}
 dfs([],A,0,new Set());
 if(!found||!valid(found))throw Error('no A witness');text({D,a,b,dcount,single,pair,sok,pok,w0,found})
}