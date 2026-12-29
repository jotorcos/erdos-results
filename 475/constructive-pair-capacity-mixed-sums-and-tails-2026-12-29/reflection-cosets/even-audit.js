console.log(JSON.stringify((function(){
// Independent even-order audit.
let local=0,localStrict=0,localWeak=0,base=0,bruteRows=0,rows=0,eligible=0,rejected=0,antipodalExcluded=0,largeExcluded=0,zeroProper=0;
function mod(x,q){return (x%q+q)%q}
for(let q=2;q<=32;q+=2){let h=q/2;
 for(let mask=0;mask<2**Math.max(0,h-1);mask++){
 let A=[];for(let a=2;a<=h;a++)if(mask>>(a-2)&1)A.push(a);
 let k=A.length,m=k,baseSlots=new Set(),baseY=new Set();
 function formula(B){return B.map((a,i)=>{let j=i>>1,v=i%2?a:q+1-a,u=i%2?B.length-1-j:j;return {a,u,v,y:u+v}})}
 for(let {u,y} of formula(A)){if(u<0||u>=k||y<k+2||y>=q||baseSlots.has(u)||baseY.has(y))throw Error('base');baseSlots.add(u);baseY.add(y)}base++;
 for(let r=Math.max(1,m);r<=q;r++)for(let weak of [false,true]){
 let ok=r+m<=q-(weak?0:1);if(!ok)continue;
 let t=new Set(),x=new Set(),c=new Set();
 // independent target slots: construct auxiliary matching as proof, then invert actual coordinates
 let strict=r+m<q,L=r>h?q-r-(strict?1:0):Math.min(r,h-1);
 let B=A.slice();for(let z=h;B.length<L&&z>=2;z--)if(!A.includes(z))B.push(z);B.sort((a,b)=>a-b);
 if(B.length!==L)throw Error('padding')
 for(let {a,u,v,y} of formula(B))if(A.includes(a)){
 let slot=r>h?mod(-y-(strict?1:0),q):u,mid=mod(slot+v,q);
 if(slot<0||slot>=r||t.has(slot)||x.has(mid)||c.has(a)||(mid<=r&&(!weak||mid!==0||r===q)))throw Error(JSON.stringify({q,A,r,weak,slot,mid}));t.add(slot);x.add(mid);c.add(a)}
 if(c.size!==m)throw Error('lost pair');
 local++;if(weak)localWeak++;else localStrict++;
 }
 }}
for(let q of [2,4,6,8,10,12])for(let d of [2,3,4]){
 let p=q*d,all=[];for(let a=1;a<p;a++){let b=mod(d-a,p);if(b>a)all.push([a,b])}
 // Generate combinations with r<=5, not full masks.
 function examine(pairs){
 let r=pairs.length,m=pairs.filter(([a])=>a%d===0).length,classes=new Map();
 for(let [a,b] of pairs){if(a%d===0)continue;let j=a%d,k=b%d;if(j>k){[a,b]=[b,a];j=k}if(!classes.has(j))classes.set(j,[]);classes.get(j).push((a-j)/d)}
 let bad=false;for(let B of classes.values()){if(B.length>(mod(2*[...classes.entries()].find(([_,a])=>a===B)[0],d)===0?3:6)){largeExcluded++;bad=true;break}}
 if(bad)return;
 for(let weak of [true,false]){
 let expected=r+m<=q-(weak?0:1);
 let W=null;
 function dfs(t,S,last,words){
 if(t===r){W=words;return true}
 for(let i=0;i<r;i++)if(!(S>>i&1))for(let j of [0,1]){
 let [a,b]=j===0?pairs[i]:[pairs[i][1],pairs[i][0]],x=mod(t*d+a,p),y=mod((t+1)*d,p);
 if(last.has(x)||last.has(y)||x===y)continue;
 let l=new Set(last);l.add(x);l.add(y);
 if(dfs(t+1,S|1<<i,l,[...words,a,b]))return true
 }return false
 }
 let yes=dfs(0,0,new Set(weak?[]:[0]),[]);if(yes!==expected)throw Error(JSON.stringify({q,d,pairs,weak,yes,expected}));
 rows++;if(yes){eligible++;let ss=new Set(weak?[]:[0]),x=0;for(let v of W){x=mod(x+v,p);if(ss.has(x))throw Error('direct check');ss.add(x)}
 if(r===q&&m===0&&weak)zeroProper++;
 }else rejected++;
 }
 }
 function rec(i,A){if(A.length)examine(A);if(A.length===(q<=8?6:5))return;for(let j=i;j<all.length;j++)rec(j+1,[...A,all[j]])}
 rec(0,[])
}
return {base,local,localStrict,localWeak,rows,eligible,rejected,antipodalExcluded,largeExcluded,zeroProper};
})(),null,2));
