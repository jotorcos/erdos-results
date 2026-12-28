
function mod(x,p){return (x%p+p)%p}
function run(p,m){let V=[0],used=1,usedB=0,st={p,m,cycles:0,tests:0,zero:0,one:0,two:0,threeplus:0,unrepaired:0,relaxedOnly:0,examples:[]};
function test(B,t){st.tests++;let W=V.map((v,i)=>mod(V[(i+m-1)%m]+V[(i+1)%m]-v,p));let masks=[];for(let z=0;z<(1<<m);z++)if(!(z&(z<<1))&&!((z&1)&&(z>>(m-1)&1)))masks.push(z);masks.sort((a,b)=>a.toString(2).replace(/0/g,'').length-b.toString(2).replace(/0/g,'').length);let best=999,bc=999,ex=null;
function ins(X){for(let a=0;a<m;a++)for(let k=1;k<m;k++){let seen=0,ok=true;for(let d=0;d<=k;d++){let x=X[(a+d)%m];if(seen>>x&1){ok=false;break}seen|=1<<x}if(!ok)continue;for(let d=k;d<=m;d++){let x=mod(X[(a+d)%m]+t,p);if(seen>>x&1){ok=false;break}seen|=1<<x}if(ok)return [a,k]}return null}
for(let z of masks){let pc=z.toString(2).replace(/0/g,'').length;if(pc>=bc)break;let X=V.map((v,i)=>z>>i&1?W[i]:v);let q=ins(X);if(q){if(best===999){best=pc;ex={mask:z,a:q[0],k:q[1]}}if(new Set(X).size===m)bc=pc;}}
if(best===999){st.unrepaired++;if(st.examples.length<3)st.examples.push({V:V.slice(),B,t,best,bc})}else if(best===0)st.zero++;else if(best===1)st.one++;else if(best===2)st.two++;else st.threeplus++;
if(bc>best&&best!==999){st.relaxedOnly++;if(st.examples.length<3)st.examples.push({V:V.slice(),B,t,best,bc,ex});}
}
function dfs(){let k=V.length;if(k===m){let z=mod(-V[m-1],p);if(!z||usedB>>z&1)return;let B=V.map((v,i)=>mod(V[(i+1)%m]-v,p));if(B[0]!==Math.min(...B))return;st.cycles++;let D=usedB|1<<z;for(let t=1;t<p;t++)if(!(D>>t&1))test(B,t);return;}
for(let x=1;x<p;x++){let b=mod(x-V[k-1],p);if((used>>x&1)||(usedB>>b&1))continue;V.push(x);used|=1<<x;usedB|=1<<b;dfs();V.pop();used^=1<<x;usedB^=1<<b;}}
dfs();console.log(JSON.stringify(st))}
for(let p of [7,9,11])for(let m=3;m<=p-2;m++)run(p,m);
