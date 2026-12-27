from itertools import product
from sympy import Matrix
from sympy.matrices.normalforms import hermite_normal_form
# Independent representation: all positions except diagonal of 4x4 grid.
xy=[(i,j) for i in range(4) for j in range(4) if i!=j]
n=len(xy)
R=[[k for k,(i,j) in enumerate(xy) if i==r] for r in range(4)]
C=[[k for k,(i,j) in enumerate(xy) if j==c] for c in range(4)]
def vec(s):return [int(i in s) for i in range(n)]
O=[]
for i in range(4):
 a=[[x for x in R[j] if x not in C[i]] for j in range(4) if j!=i]
 O.append([[a[0][0],x,y] for x in a[1] for y in a[2]])
def witness(H):
 _,piv=H.T.rref()
 J=list(piv);inv=H[J,:].inv()
 K=H*inv
 for scale in [1,2]:
  for i in range(n):
   for j in range(-1,i):
    v=Matrix([scale*(int(k==i)-int(k==j)) for k in range(n)])
    w=inv*v[J,:]
    if all(x.q==1 for x in w) and K*v[J,:]==v:return scale,i,j
 return None
hist={};out=[]
for ix,extra in enumerate(product(*O[:2])):
 H=hermite_normal_form(Matrix([vec(s) for s in R+C+list(extra)]).T)
 w=witness(H)
 if w is None:raise Exception(('OPEN',ix))
 hist[w[0]]=hist.get(w[0],0)+1
 out.append([ix,*w])
print(hist)
print('scale2', [x for x in out if x[1]==2])
print('all profiles',len(out))
