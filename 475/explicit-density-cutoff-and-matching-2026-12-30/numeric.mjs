const text = console.log;
// independent numerical inequalities, logs only; exact monotonic proof in audit.md
let out=[];
for(let x of [500000, Math.log(2)*1000000,1e6,1e7,1e8]){
 const beta=Math.exp(-.01*x),logR=Math.log(.011*x)+.01*x;
 const rows=[
 ['R upper log slack',.02*x-logR],
 ['degree lower log slack',(299/300-.066-.93)*x],
 ['relative error log slack',(.21-.01)*x-Math.log(2)],
 ['waste leading log slack',.008*x-Math.log(3+.264*x)-Math.log(100)],
 ['Gram bad-degree log slack',(.9866666666666667-.96)*x-Math.log(4)],
 ['deleted vertices log slack',(.998-.88)*x-Math.log(12)],
 ['two smaller degree errors log slack',.96*x-(.88*x+Math.log(13))],
 ['aborts log slack', (()=>{let e=.4*x-Math.log(180);return e>709?Infinity:Math.exp(e)-1.002*x-logR-Math.log(1800)})()],
 ['Gram failure log slack', (()=>{let e=.59*x-Math.log(8);return e>709?Infinity:Math.exp(e)-4*x-Math.log(16)})()]
 ];
 if(rows.some(x=>x[1]<=0))throw Error(JSON.stringify(rows));
 out.push([x,rows.map(([k,v])=>[k,Number.isFinite(v)?Math.round(v):'positive > max float'])]);
}
text(out)
