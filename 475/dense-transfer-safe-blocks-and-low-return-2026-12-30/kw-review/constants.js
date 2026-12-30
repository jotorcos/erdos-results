const P=e=>2n**BigInt(e),ok=[];
function A(name,b){if(!b)throw Error(name);ok.push(name)}
// n>=2^1024, t^4<=n, 2^512*t^3<=n.  m=2^10 t, h<2^34 t.
A('h/n',34-768 < -1);
A('sampling log ratio',36-512 < -1);
A('small beta LLL exponent',2+30+200-512 < -3);
A('local collision expectation',40-512 < -200); 
A('theta vs epsilon delta',P(199)>P(121)*800n**6n);
A('LLL constants',8n*(600n*P(20)+4608n*10000n)<10000n*P(20));
A('tilted class probability',P(24)>10000n);
A('class size',1024-256-12>20);
A('Azuma/partition event',512-(240+30+3+200+30)>=9);
A('Azuma/log union',3*1024/8-290>=94);
A('hitting walk failure',70-512< -210);
A('moment sum first half',25n*6n*40000n<9999999n);
A('moment sum second half',41-256< -8);
A('mnxi',10000n*1024n*(P(54)+1n)<P(100));
A('final bound',16n*3200n*(10000000n+4n)*1024n*(P(54)+1n)<13n*P(100));
A('original n^(1/6) scope',1024/2>=512);
A('full n^(1/4) scope',2048/4>=512);
console.log(JSON.stringify({checks:ok.length,passed:ok}));