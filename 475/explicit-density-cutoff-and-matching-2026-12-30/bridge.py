import math, random, json
from itertools import combinations
def check_threshold():
 D=6; R=4*D-2; CD=64*2**24*(D+1)**3
 K=2*(6*R+1)+2*(3**(2*R+1)-1)+2*(4*R+1)*(4*R+2)
 mm=(R+1)**R; mp=mm*math.comb(2*R,R)**D
 L=(D+1)*((4*R)**D+R**(2*D)*(mm+mp))
 out=[]
 for t in (333,334,335,336,337):
  u=1+4*CD*math.isqrt(t-1)+4*CD
  den=2**(t//2)
  if t%2: u*=5; den*=7
  num=K*u*den**(D-1)+L*2**t*u**D; dd=den**D
  out.append([t,num<dd,(num*10**6+dd-1)//dd])
 assert out[2][1] and out[2][2]==739350
 assert not out[1][1]
 return out
def det(M):
 M=[r[:] for r in M]; n=len(M); sign=1; old=1
 for k in range(n-1):
  z=next((i for i in range(k,n) if M[i][k]),None)
  if z is None: return 0
  if z!=k: M[z],M[k]=M[k],M[z];sign=-sign
  pivot=M[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    x=M[i][j]*pivot-M[i][k]*M[k][j]
    assert x%old==0
    M[i][j]=x//old
   M[i][k]=0
  old=pivot
 return sign*M[-1][-1]
def rank_rows(rows,n,q):
 basis={}; idx=[]
 for i,rr in enumerate(rows):
  r=rr[:]
  for j,b in sorted(basis.items()):
   c=r[j]%q
   if c: r=[(v-c*w)%q for v,w in zip(r,b)]
  j=next((j for j,v in enumerate(r) if v%q),None)
  if j is not None:
   a=pow(r[j],-1,q);basis[j]=[v*a%q for v in r];idx.append(i)
   if len(idx)==n: break
 return idx
def test():
 rng=random.Random(147); data={'sets':0,'full_rank_certificates':0,'zero_rows':0,'p_rank_checks':0,'mutations_rejected':0}
 worst=0
 for p in (7,11,13,17,23,29,53,101):
  for t in range(400):
   n=rng.randrange(2,min(p-1,12)+1);A=rng.sample(range(1,p),n)
   sums=[0]*(1<<n);rows=[]
   for m in range(1,1<<n):
    e=m&-m;sums[m]=(sums[m-e]+A[e.bit_length()-1])%p
    if sums[m]==0:rows.append([(m>>j)&1 for j in range(n)])
   data['sets']+=1; data['zero_rows']+=len(rows)
   idx=rank_rows(rows,n,1009);jdx=rank_rows(rows,n,p)
   assert len(jdx)<n
   data['p_rank_checks']+=1
   if len(idx)==n:
    M=[rows[i][:] for i in idx];d=det(M)
    assert d and d%p==0 and d*d<=n**n
    data['full_rank_certificates']+=1
    worst=max(worst,abs(d))
    # one changed entry in a valid row must violate A's modular nullspace
    i=rng.randrange(n);j=rng.randrange(n);M[i][j]^=1
    assert sum(a*b for a,b in zip(M[i],A))%p!=0
    data['mutations_rejected']+=1
 return data,worst
print(json.dumps({'threshold':check_threshold(),'rank':test(),'bridge_log2':(8*29999)**2}))
