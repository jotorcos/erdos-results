// Exact rational verification of expected collision inequalities.
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function F(n,d=1){n=BigInt(n);d=BigInt(d);let g=gcd(n,d);return [n/g,d/g]}
let add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>F(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),sum=(...a)=>a.reduce(add,F(0)),less=(a,b)=>a[0]*b[1]<b[0]*a[1],fmt=a=>a[0]+"/"+a[1];
function L(q,H){return sum(F(1,3),F(q%2?0:-1,9*(q-1)),F(4,9),F(8*H,81*q*(q-1)))}
function assert(label,x){if(!less(x,F(1)))throw Error(label);console.log(JSON.stringify({label,exact:fmt(x),upper:Number(x[0])/Number(x[1])}))}
for(let q of [8,9,10]){let l=L(q,Math.floor(3*q/2));assert("incomplete-first-"+q,sum(l,F(37,81*q),F(2,3*q),F(q+1,3*q*(q-1))));assert("incomplete-second-"+q,sum(l,F(7,9*q),F(1,3*(q-1))));assert("larger-native-"+q,sum(l,F(37,81*q),F(5,6*q),F(q+1,3*q*(q-1))))}
for(let q of [8,9,10]){let H=q===8?10:Math.floor((3*q-2)/2);assert("complete-all-triple-"+q,sum(L(q,H),F(37,81*q),F(5,6*q),F(2*H+2,9*q*(q-1)),F(11,36*q*(q-2)),F(1,4*q*(q-1)),q===8?F(2,9*q*(q-1)):F(1,9*q)))}
let q=11;assert("all-q>=11-decreasing",sum(F(67,81),F(37,81*q),F(5,6*q),F(1,9*q),F(q+1,3*q*(q-1)),F(11,36*q*(q-2)),F(1,4*q*(q-1))));
