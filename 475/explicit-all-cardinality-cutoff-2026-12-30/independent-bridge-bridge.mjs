// independent exact bridge check, Phase149
let d=6n,R=22n,CD=64n*2n**24n*7n**3n;
function choose(n,k){let r=1n;for(let i=1n;i<=k;i++)r=r*(n-i+1n)/i;return r}
let K=2n*(6n*R+1n)+2n*(3n**(2n*R+1n)-1n)+2n*(4n*R+1n)*(4n*R+2n);
let mm=(R+1n)**R,mp=mm*choose(2n*R,R)**d,L=(d+1n)*((4n*R)**d+R**(2n*d)*(mp+mm));
function upper(T,s,fac,oddDen){
 if(s*s<700000n*T)throw Error('sqrt bound');
 let a=1000n+fac*CD*s,b=1000n*2n**(T/2n);
 if(T%2n){if(oddDen*oddDen>2000000n)throw Error('sqrt2');a*=1000n;b*=oddDen}
 let num=K*a*b**(d-1n)+L*2n**T*a**d,den=b**d;
 return (1000000n*num+den-1n)/den;
}
if(upper(334n,15291n,4n,1414n)!==756279n)throw Error();
if(upper(333n,15268n,3n,1414n)!==534049n)throw Error();
if(334n*2n**333n>=2n**342n||333n*2n**332n>=2n**341n)throw Error();
if((8n*29999n)**2n*3n>=2n*2n**341n)throw Error();
console.log('old lambda factor4 T334:',String(upper(334n,15291n,4n,1414n)));
console.log('new lambda factor3 T333:',String(upper(333n,15268n,3n,1414n)));
console.log('all joins exact');