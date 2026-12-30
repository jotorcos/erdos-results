const P=e=>2n**BigInt(e),ok=[];function A(name,b){if(!b)throw Error(name);ok.push(name)}
// From 2^512 t^3<=n and t>=1: t/n,t²/n,t³/n <=2^-512, n>=2^512.
A('h/n',34-512<-1);
A('sampling',36-512<-1);
A('local LLL',2+30+200-512<-3);
A('local collision',40-512<-200);
A('class size',512-12>20);
A('Azuma/partition event',512-(240+30+3+200+30)>=9);
A('Azuma/t dominates log union',P(222)>P(213)+3n);
A('walk failure',70-512<-210);
A('boundary moment second half',41-256<-8);
A('mnxi',10000n*1024n*(P(55)+1n)<P(100));
A('interior position cap',3n*(5n*1024n+1n)<=16n*1024n);
A('new final absorption',16n*6400n*(10000000n+4n)*1024n*(P(55)+1n)<39n*P(100));
console.log(JSON.stringify({checks:ok.length,passed:ok}));