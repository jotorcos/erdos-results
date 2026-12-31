#include <bits/stdc++.h>
using namespace std;
// Exact independent inverse-assignment search, with literal color-contained
// matching pruning, not directed graph-cycle DFS. Odd n <= 17.
struct Match{uint32_t m,endpoints;};
struct Stats{long long nodes=0,assigns=0,prunes=0,empty=0,solutions=0;};
Stats solve(int n){
 uint32_t full=(1u<<n)-1;vector<vector<Match>> through(n);for(uint32_t m=1;m<=full;m++){uint32_t shift=((m<<1)&full)|(m>>(n-1));if(m&shift)continue;Match t{m,m|shift};for(uint32_t z=m;z;z&=z-1)through[__builtin_ctz(z)].push_back(t);}
 Stats st;vector<int> pi(n,-1);
 auto closed=[&](int i,uint32_t assigned){for(auto t:through[i])if((t.m&assigned)==t.m){bool ok=true;for(uint32_t z=t.m;z;z&=z-1){int j=__builtin_ctz(z);if(!(t.endpoints&(1u<<pi[j]))){ok=false;break;}}if(ok)return true;}return false;};
 for(int d0=4;d0<=n-3;d0+=2){
  vector<uint32_t> rowOptions(n,0); // inverse: permissible rows for each color
  for(int i=0;i<n;i++)for(int d=d0;d<=n-3;d+=2)rowOptions[(i+d)%n]|=1u<<i;
  fill(pi.begin(),pi.end(),-1);pi[0]=d0;
  auto dfs=[&](auto&&self,uint32_t assigned,uint32_t colored)->void{
   st.nodes++;if(assigned==full){st.solutions++;return;}
   int c=-1,best=n+1;uint32_t options=0;
   for(int a=0;a<n;a++)if(!(colored&(1u<<a))){uint32_t q=rowOptions[a]&~assigned;int k=__builtin_popcount(q);if(!k){st.empty++;return;}if(k<best){best=k;c=a;options=q;}}
   for(uint32_t z=options;z;z&=z-1){int i=__builtin_ctz(z);pi[i]=c;st.assigns++;uint32_t A=assigned|(1u<<i);
    if(closed(i,A))st.prunes++;else self(self,A,colored|(1u<<c));pi[i]=-1;}
  };
  if(!closed(0,1))dfs(dfs,1,1u<<d0);
 }
 return st;
}
int main(){for(int n:{7,9,11,13,15,17}){Stats s=solve(n);cout<<"{\"n\":"<<n<<",\"nodes\":"<<s.nodes<<",\"assigns\":"<<s.assigns<<",\"matchingPrunes\":"<<s.prunes<<",\"empty\":"<<s.empty<<",\"solutions\":"<<s.solutions<<"}\n";if(s.solutions)return 1;}}
