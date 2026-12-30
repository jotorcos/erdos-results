
function sums(a){let p=[0];for(let x of a)p.push(p.at(-1)+x);return p}
function fast(a,F){
 let n=a.length,p=sums(a),idx=new Map(p.map((x,i)=>[x,i])),targets=[...F].filter(t=>t>0&&t<p[n]);
 if(F.has(0)||F.has(p[n]))return null;
 let stacks=Array(n),prev=Array(n+1).fill(null),good=Array(n+1).fill(false);good[0]=true;
 function cap(l,m){let best=n;for(let t of targets){let j=idx.get(t-p[l]+p[m]);if(j!==undefined&&j>m)best=Math.min(best,j-1)}return best}
 function low(m,r){let best=0;for(let t of targets){let j=idx.get(t-p[r]+p[m]);if(j!==undefined&&j<m)best=Math.max(best,j)}return best}
 for(let r=1;r<=n;r++){
  let m=r-1,st=[];for(let l=0;l<m;l++)if(good[l]){let c=cap(l,m);if(c>=r)st.push([l,c])}stacks[m]=st;
  if(F.has(p[r]))continue;
  if(good[r-1]){good[r]=true;prev[r]=[r-1,r-1];continue}
  for(let m=1;m<r;m++){let s=stacks[m];while(s.length&&s.at(-1)[1]<r)s.pop();if(s.length&&s.at(-1)[0]>=low(m,r)){good[r]=true;prev[r]=[s.at(-1)[0],m];break}}
 }
 if(!good[n])return null;
 let w=[],cuts=[];for(let r=n;r>0;){let [l,m]=prev[r];cuts.push([l,m,r]);w.unshift(...a.slice(m,r),...a.slice(l,m));r=l}return {w,cuts:cuts.reverse()}
}
function oracle(a,F,one=false){if(F.has(0)||F.has(sums(a).at(-1)))return null;let n=a.length,p=sums(a),w=Array(n+1);w[0]=[];for(let l=0;l<n;l++)if(w[l])for(let r=l+1;r<=n;r++)for(let m=l;m<r;m++){if(one&&m!==l&&m!==l+1&&m!==r-1)continue;let v=a.slice(m,r).concat(a.slice(l,m)),s=p[l],ok=true;for(let x of v){s+=x;if(F.has(s)){ok=false;break}}if(ok)w[r]=w[l].concat(v)}return w[n]||null}
function valid(a,F,w){if(w.length!==a.length||w.slice().sort((x,y)=>x-y).join()!==a.slice().sort((x,y)=>x-y).join()||sums(w).some(x=>F.has(x)))throw Error('bad witness')}

function dihedral(a,F){
 let n=a.length,p=sums(a),idx=new Map(p.map((x,i)=>[x,i])),targets=[...F].filter(t=>t>0&&t<p[n]);
 if(F.has(0)||F.has(p[n]))return null;
 let stacks=Array(n),prev=Array(n+1).fill(null),good=Array(n+1).fill(false);good[0]=true;
 function cap(l,m){let best=n;for(let t of targets){let j=idx.get(t-p[l]+p[m]);if(j!==undefined&&j>m)best=Math.min(best,j-1)}return best}
 function low(m,r){let best=0;for(let t of targets){let j=idx.get(t-p[r]+p[m]);if(j!==undefined&&j<m)best=Math.max(best,j)}return best}
 function reverseOK(l,r){for(let t of targets){let j=idx.get(p[l]+p[r]-t);if(j!==undefined&&j>l&&j<r)return false}return true}
 for(let r=1;r<=n;r++){
  let m=r-1,st=[];for(let l=0;l<m;l++)if(good[l]){let c=cap(l,m);if(c>=r)st.push([l,c])}stacks[m]=st;
  if(F.has(p[r]))continue;
  if(good[r-1]){good[r]=true;prev[r]=[r-1,r-1,0];continue}
  for(let m=1;m<r;m++){let s=stacks[m];while(s.length&&s.at(-1)[1]<r)s.pop();if(s.length&&s.at(-1)[0]>=low(m,r)){good[r]=true;prev[r]=[s.at(-1)[0],m,0];break}}
  if(!good[r])for(let l=r-2;l>=0;l--)if(good[l]&&reverseOK(l,r)){good[r]=true;prev[r]=[l,l,1];break}
 }
 if(!good[n])return null;
 let w=[],cuts=[];for(let r=n;r>0;){let [l,m,rev]=prev[r];cuts.push([l,m,r,rev]);w.unshift(...(rev?a.slice(l,r).reverse():a.slice(m,r).concat(a.slice(l,m))));r=l}return {w,cuts:cuts.reverse()}
}
function fullOracle(a,F){if(F.has(0)||F.has(sums(a).at(-1)))return null;let n=a.length,p=sums(a),w=Array(n+1);w[0]=[];for(let l=0;l<n;l++)if(w[l])for(let r=l+1;r<=n;r++)for(let d=0;d<2;d++){let b=a.slice(l,r);if(d)b.reverse();for(let m=0;m<b.length;m++){let v=b.slice(m).concat(b.slice(0,m)),s=p[l],ok=true;for(let x of v){s+=x;if(F.has(s)){ok=false;break}}if(ok)w[r]=w[l].concat(v)}}return w[n]||null}
let ex=0,pass=0,rot=0,example=null,strict=0;function rec(a,i){if(a.length===4){let D=sums(a).at(-1);for(let z=0;z<2**(D-1);z++){let F=new Set;for(let t=1;t<D;t++)if(z&(1<<(t-1)))F.add(t);let w=dihedral(a,F),o=fullOracle(a,F),b=fast(a,F);if(!!w!==!!o)throw Error('mismatch');if(b&&!w)throw Error('lost');if(w){pass++;valid(a,F,w.w);if(!b){strict++;if(!example)example={a,F:[...F],w}}}if(b)rot++;ex++}return}for(let j=i;j<=6-(4-a.length)+1;j++)rec([...a,j],j+1)}rec([],1)
let seed=14161;function R(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
let rnd={count:0,passes:0,rotPasses:0,strict:0,unsorted:0,mutation:0,examples:[]};
for(let z=0;z<10000;z++){let n=4+R(14),a=Array.from({length:n},()=>1+R(25));if(z%2===0)a.sort((x,y)=>x-y);else rnd.unsorted++;let p=sums(a),F=new Set;for(let i=1;i<n;i++)if(R(3)===0)F.add(p[i]);for(let i=R(n*2);i>0;i--)F.add(1+R(p[n]-1));let w=dihedral(a,F),o=fullOracle(a,F),b=fast(a,F);if(!!w!==!!o||b&&!w)throw Error('random mismatch');rnd.count++;if(b)rnd.rotPasses++;if(w){valid(a,F,w.w);rnd.passes++;if(!b){rnd.strict++;if(rnd.examples.length<2)rnd.examples.push({a,F:[...F],w})}if(z<1000){let F2=new Set([...F,w.w[0]]);let caught=false;try{valid(a,F2,w.w)}catch(e){caught=true}if(!caught)throw Error('mutation');rnd.mutation++}}}
console.log(JSON.stringify({ex,pass,rot,strict,example,rnd},null,2));