const text=x=>console.log(JSON.stringify(x));
function solve(p,A){let h=(p-1)/2,r=A.length,f=h+1;function direct(B,C,L,R){let X=C.reduce((s,a)=>(s+a)%p,0),J=new Set([0]);let s=0;for(let x of C){s=(s+x)%p;if(s>X||J.has(s))return null;J.add(s)}if(X+B.length>=p)return null;J.delete(0);J.delete(X);
 let U=L.map((x,j)=>x-j),V=R.map((x,j)=>x-j);if(U.some(x=>x<2||x>X||J.has(x-1))||V.some(x=>x<2||x>X||J.has(X+1-x)))return null;let set=new Set(U);if(V.some(x=>set.has(X+2-x)))return null;
 let seq=L.slice().reverse().flatMap(a=>[a,p+1-a]).concat(C,R.flatMap(a=>[p+1-a,a]));s=0;let S=new Set([0]);for(let x of seq){s=(s+x)%p;if(S.has(s))throw Error(JSON.stringify({p,A,B,C,L,R,seq}));S.add(s)}return seq}
 function colors(B,C){let out=null;function dfs(i,L,R){if(out)return;if(i===B.length){out=direct(B,C,L,R);return}let a=B[i];if(!L.length||a-L.at(-1)>1)dfs(i+1,L.concat(a),R);if(!R.length||a-R.at(-1)>1)dfs(i+1,L,R.concat(a))}dfs(0,[],[]);return out}
 let z=colors(A,[f]);if(z)return 0;for(let i=0;i<r;i++){let x=A[i],y=p+1-x,B=A.filter((_,j)=>i!==j);for(let C of [[x,y,f],[x,f,y],[y,x,f],[y,f,x],[f,x,y],[f,y,x]])if(colors(B,C))return 1}return -1}
let st=[],bad=[];for(let p=5;p<=45;p+=2){let h=(p-1)/2,c=[0,0,0];for(let a=2;a<=h;a++)for(let r=1;r<=h-a+1;r++){let A=Array.from({length:r},(_,j)=>a+j),z=solve(p,A);c[z+1]++;if(z<0&&bad.length<20)bad.push({p,a,r})}st.push({p,c})}text({st,bad})
