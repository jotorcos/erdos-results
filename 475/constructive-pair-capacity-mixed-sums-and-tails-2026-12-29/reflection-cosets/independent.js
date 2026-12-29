console.log(JSON.stringify((function(){
// Independent full-pair contiguous enumeration in cyclic groups where H need not split.
let rows=0,passed=0,rejected=0,zeroProper=0,mutations=0,examples={};
for(let q of [3,5,7,9])for(let d of [2,3,4]){
 let p=q*d,all=[];for(let a=1;a<p;a++){let b=(d-a+p)%p;if(b>a)all.push([a,b])}
 for(let mask=1;mask<(1<<all.length);mask++){
 let pairs=all.filter((_,i)=>mask>>i&1),r=pairs.length;if(r>5)continue;
 let m=pairs.filter(([a,b])=>a%d===0).length;
 for(let weak of [true,false]){
 let eligible=r+m<=q-(weak?0:1);
 let O=null;
 function dfs(t,S,last,words){
 if(t===r){O=words;return true}
 for(let i=0;i<r;i++)if(!(S>>i&1))for(let j of [0,1]){
 let [a,b]=j===0?pairs[i]:[pairs[i][1],pairs[i][0]],x=(t*d+a)%p,y=((t+1)*d)%p;
 if(last.has(x)||last.has(y)||x===y)continue;
 let l=new Set(last);l.add(x);l.add(y);
 if(dfs(t+1,S|1<<i,l,[...words,a,b]))return true
 }return false
 }
 let yes=dfs(0,0,new Set(weak?[]:[0]),[]);if(yes!==eligible)throw Error(JSON.stringify({q,d,pairs,weak,yes,eligible}));
 rows++;if(yes){passed++;let ss=new Set(weak?[]:[0]),x=0;for(let a of O){x=(x+a)%p;if(ss.has(x))throw Error('direct check');ss.add(x)}
 if(r===q&&m===0&&weak)zeroProper++;
 }else rejected++;
 }
 }}
return {rows,passed,rejected,zeroProper};
})(),null,2));
