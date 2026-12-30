const P=e=>1n<<BigInt(e),check=(b,s)=>{if(!b)throw Error(s);out.push(s)},out=[];let K=10000004n;
check(K*1024n<P(34),'h');
check((K+1n)*1024n<P(35),'h+m');
check(8n*(600n*P(20)+4608n*10000n)<10000n*P(20),'LLL');
check(P(96)*10000n<P(120),'tilt');
check(P(182)>P(121)*800n**6n,'local Markov');
check(P(512)>P(2+30+200+3),'partition LLL');
check(P(512)>P(70+200)*1000n,'boundary path');
check(25n*6n*40000n<9999999n,'moment I');
check(P(512)>P(2*(41+8)),'moment II');
check(P(512)>P(503)*8n,'Azuma beats partition');
check(1024n*(P(57)+1n)*10000n<P(100),'mnxi');
let den=P(100),e=P(57)+1n;
// 5/800+1/5 + [200(4+1/m)+1000] mn xi <= 33/160+2000mn xi
check(160n*2000n*1024n*e<7n*den,'excluded <1/4');
check(8n*6400n*K*1024n*e<7n*9n*den,'improved absorption c^-43');
check(16n*3200n*K*1024n*(P(54)+1n)<13n*den,'old absorption c^-46');
console.log(JSON.stringify({checks:out,absorption:Number(6400n*K*1024n*e)/Number(9n*den)+1/8}))
