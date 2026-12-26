// Diagnostic direct construction for linear mixed k=2..6 pairs.
// Independent exact subset census in F_1000000007, planted one-sign atoms creating length-4 double decompositions.
let seed=93124717;const p=1000000007,mod=x=>((x%p)+p)%p,rnd=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0,rv=()=>1+rnd()%(p-1),pc=x=>{let c=0;for(;x;x&=x-1)c++;return c};
function census(A){const L=1<<A.length,s=new Int32Array(L),z=new Uint8Array(L),atoms=[];for(let m=1;m<L;m++){let low=m&-m,r=m^low;s[m]=mod(s[r]+A[31-Math.clz32(low)]);let proper=false;for(let b=m;b;b&=b-1)if(z[m^(b&-b)]){proper=true;break}if(!proper&&!s[m])atoms.push(m);z[m]=proper||!s[m]}for(let i=0;i<atoms.length;i++)for(let j=0;j<i;j++)if(pc(atoms[i]&atoms[j])>1)return null;return {atoms,z,s}}
function shuffle(A){let B=[...A];for(let i=B.length-1;i>0;i--){let j=rnd()%(i+1);[B[i],B[j]]=[B[j],B[i]]}return B}
function valid(A){let s=0,S=new Set([0]);for(let a of A){s=mod(s+a);if(S.has(s))return false;S.add(s)}return true}
function swap(bl,R){let X=bl.flat().concat(R),j=0;for(let B of bl){j+=B.length;[X[j-1],X[j]]=[X[j],X[j-1]]}return X}
let rows=[];
for(let k=2;k<=6;k++){let eligible=0,tries=0,solved=0,planted=0;for(let i=0;i<6;i++){
 let P=Array.from({length:k},rv),a=rv(),b=rv(),B=[a,b,mod(-a-b)],u=rv(),v=rv(),R=[u,mod(-P[0]-u),v,mod(-P[1]-v),rv()],A=P.flatMap(x=>[x,mod(-x)]).concat(B,R);
 if(A.includes(0)||new Set(A).size!==A.length)continue;let c=census(A);if(!c)continue;let Nmask=((1<<8)-1)<<(2*k),Rmask=((1<<5)-1)<<(2*k+3),N=c.atoms.filter(x=>(x&Nmask)===x);if(c.z[Rmask]||N.some(x=>pc(x)>3)||N.some((x,j)=>N.slice(j+1).some(y=>!(x&y)))||!c.s[(1<<A.length)-1])continue;
 if(c.atoms.filter(x=>pc(x)===2).length!==k)continue;eligible++;let e0=(1<<0)|(1<<(2*k+3))|(1<<(2*k+4)),e1=(1<<2)|(1<<(2*k+5))|(1<<(2*k+6));if(c.atoms.includes(e0)&&c.atoms.includes(e1))planted++;
 for(let r=0;r<20;r++){let T=r===0?[...R]:shuffle(R);if(k===2&&P.flatMap(x=>[x,mod(-x)]).includes(mod(-T[0]-T[1]))){outer:for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)if(!P.flatMap(x=>[x,mod(-x)]).includes(mod(-T[a]-T[b]))){let y=T[a],z=T[b];T=[y,z,...T.filter(x=>x!==y&&x!==z)];break outer}}
 let yes=false;tries++;for(let j=0;j<800&&!yes;j++){let bl=shuffle(P).map(x=>rnd()%2?[x,mod(-x)]:[mod(-x),x]);for(let z=0;z<6;z++){let f=B[z%3],g=B[(z%3+(z<3?1:2))%3],e=B.find(x=>x!==f&&x!==g);let order=swap(bl.concat([[f,g,e]]),T);if(valid(order)){yes=true;break}}}if(!yes)throw Error('control no witness '+k);solved++;
 }}rows.push({k,eligible,planted,tries,solved});}
console.log(JSON.stringify(rows));
