// Exact conservative bounds at L0=5e18. Natural logs are bounded by integers;
// derivative comparisons propagate each linear-minus-log margin to all L>=L0.
const L=5000000000000000000n, logL=44n;
const assert=(x,s)=>{if(!x)throw Error(s);console.log(s+": PASS")};
assert(27n**44n> L*10n**44n,"e^44>L0 via e>2.7");
function margin(den,num,b,c,name){assert(num*L>den*(b*logL+c),name+" at endpoint");assert(num*L>den*b,name+" derivative");}
margin(100000000n,9n,0n,2n,"surplus edit vs original");
margin(600n,1n,7n,3n,"surplus alpha density");
margin(400000000n,3n,21n,32n,"surplus reserve augmentation");
margin(10000000000n,1n,0n,4n,"unused simple positive margin");
margin(100000000000n,115n,0n,4n,"total HP edits");
margin(100000000000n,1n,42021n,12n,"HP W capacity");
assert((L**3n)/(6n*2n**79n)>5n*L+100n,"routing Chernoff via cubic bound");
assert((L/5n)**2n/16n>5n*L+100n,"surplus Chernoff via quadratic bound");
assert(2n**343n>10n**19n,"all cardinality join");
assert(335n*2n**334n<2n**343n,"Hadamard cutoff join");
console.log("These are conservative integer checks of analytic margins, not giant-field experiments.");
