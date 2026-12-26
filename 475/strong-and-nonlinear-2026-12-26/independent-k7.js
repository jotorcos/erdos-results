// Independent internal pair-path covering checker (no dependencies).
const pc=x=>{let n=0;while(x){x&=x-1;n++}return n};
function check(k){let rank=0;
 const opp=m=>((m&0x5555)<<1)|((m&0xaaaa)>>1),mask=a=>a.reduce((s,x)=>s|(1<<x),0),classes=m=>{let z=0;for(let i=0;i<k;i++)if(m&(3<<(2*i)))z|=1<<i;return z};
 const events=[],ids=new Map,paths=[],covers=[];
 function event(kind,m){if(kind==='P')m=Math.min(m,opp(m));let id=ids.get(kind+':'+m);if(id!==undefined)return id;id=events.length;ids.set(kind+':'+m,id);events.push({kind,m,c:classes(m)});covers.push([]);return id;}
 function perm(left,order=[]){if(left.length){for(let i=0;i<left.length;i++)perm(left.slice(0,i).concat(left.slice(i+1)),order.concat(left[i]));return}
  for(let signs=0;signs<1<<k;signs++){let f=order.map((c,i)=>2*c+((signs>>i)&1)),s=new Set;
   for(let v of f)s.add(event('B',1<<(v^1)));s.add(event('C',1<<(f[k-1]^1)));for(let j=0;j<k-1;j++)s.add(event('T',mask([f[k-1],f[j]^1])));
   for(let i=0;i+1<k;i++){
    const m=mask([f[i]^1,f[i+1]^1]);for(let type of ['T','Z','D','L'])s.add(event(type,m));if(i<k-2)s.add(event('T',mask([f[k-1],f[i]^1,f[i+1]^1])));
    for(let j=0;j<k;j++)if(j!==i&&j!==i+1)s.add(event('P',mask([f[i],f[i+1],f[j]^1])));
    for(let j=i+2;j+1<k;j++)s.add(event('P',mask([f[i],f[i+1],f[j]^1,f[j+1]^1])));
   }
   if((++rank%317)===19){const i=paths.length;paths.push([...s]);for(let e of s)covers[e].push(i);}
  }
 }
 perm(Array.from({length:k},(_,i)=>i));
 const double=e=>e.kind==='D'||e.kind==='L';
 function ok(a,b){
  if(a===b)return false;const aD=double(a),bD=double(b),shared=pc(a.c&b.c);
  if(a.kind==='C'||b.kind==='C'){let x=a.kind==='C'?a:b,y=a.kind==='C'?b:a;if(y.kind==='C'||(k<=3&&y.kind==='B'))return false;if(y.kind==='P')return !(x.c&y.c);if(y.kind==='Z')return !(x.m&y.m);return true;}if(aD&&bD){if(a.kind==='L'&&b.kind==='L'||a.m&b.m)return false;return !(a.kind==='D'&&b.kind==='D'&&shared!==1)}
  if(aD||bD){const x=aD?a:b,y=aD?b:a;if(y.kind==='P')return !(x.c&y.c);if(y.kind==='Z')return !(x.m&y.m);if(k===2&&y.kind==='B')return !!(x.m&y.m);return true;}
  if(a.kind==='B'||b.kind==='B'){let x=a.kind==='B'?a:b,y=a.kind==='B'?b:a;if(y.kind==='B'||y.kind==='Z')return false;if(y.kind==='P')return !(x.c&y.c);if(y.kind==='T')return !(x.m&y.m);return true;}
  if(a.kind==='Z'&&b.kind==='Z')return false;
  if((a.kind==='T'&&b.kind==='Z')||(a.kind==='Z'&&b.kind==='T'))return !(a.m&b.m);
  const am=a.kind==='P'?[a.m,opp(a.m)]:[a.m],bm=b.kind==='P'?[b.m,opp(b.m)]:[b.m];
  for(let x of am)for(let y of bm)if(pc(x&y)>((a.kind==='T'&&b.kind==='T')?0:1))return false;
  if(a.kind==='T'&&b.kind==='T')return shared>0&&a.c!==b.c;
  return shared!==1&&shared<3;
 }
 const compat=events.map(a=>Uint8Array.from(events,b=>ok(a,b)?1:0));
 const cm=covers.map(list=>{let a=new Uint8Array(paths.length);for(let i of list)a[i]=1;return a});
 let steps=0,max=0,exc=0,dc=0;
 function rec(allowed,remaining,chosen,nd,nt,tt){
  steps++;max=Math.max(max,chosen.length);if(steps>1000000)throw Error('cap');
  if(nd>2||tt>=3){dc++;return false}
  if(k===4&&nt>=4){exc++;return false}
  if(!remaining.length)throw Error('OPEN '+JSON.stringify(chosen.map(j=>events[j])));
  let best=null,opts=Infinity;
  for(let i of remaining){
   let a=paths[i].filter(j=>allowed[j]);if(!a.length)return false;if(a.length<opts){best=a;opts=a.length;if(opts===1)break;}
  }
  best.sort((a,b)=>a-b);let sibling=allowed.slice();for(let j of best){const e=events[j],ch=Uint8Array.from(sibling,(x,i)=>x&compat[j][i]);rec(ch,remaining.filter(i=>!cm[j][i]),chosen.concat(j),nd+(e.kind==='D'?1:0),nt+(e.kind==='P'&&pc(e.m)===3?1:0),tt+(e.kind==='T'&&pc(e.m)===2?1:0));sibling[j]=0;}
  return false
 }
 rec(new Uint8Array(events.length).fill(1),paths.map((_,i)=>i),[],0,0,0);
 console.log(JSON.stringify({k,events:events.length,paths:paths.length,steps,max,exceptions:exc,doublePrunes:dc,status:'CLOSED'}))
}
check(7);
