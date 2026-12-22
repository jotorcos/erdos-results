/*
 * Enumerate dense sets at p=53 by the complement in F_53^*.
 * A missing exponent mask (base g=2) is reduced by cyclic rotation.
 * Each record contains a complete concrete witness, not a search receipt.
 */
#include <array>
#include <bit>
#include <chrono>
#include <cstdint>
#include <iostream>
#include <stdexcept>
using U=uint64_t;
constexpr int P=53, M=52;
constexpr U MASK=(U(1)<<M)-1, FIELD=(U(1)<<P)-1;
U bit(int x){return U(1)<<x;}
U right(U a,int k){return ((a>>k)|(a<<(P-k)))&FIELD;}
bool canonical(U missing){
    U r=missing;
    do{
        r=((r<<1)&MASK)|(r>>(M-1));
        if(r<missing)return false;
    }while(r!=missing);
    return true;
}
struct Search{
    std::array<int,M> order{};
    U state=1,nodes=0,budget=0;
    int total=0;
    U random(){state^=state<<13;state^=state>>7;state^=state<<17;return state;}
    bool dfs(U left,U seen,int sum,int depth){
        if(++nodes>budget)return false;
        if(!left)return true;
        if(std::has_single_bit(left)){
            int a=std::countr_zero(left);
            if(seen&bit((sum+a)%P))return false;
            order[depth]=a;return true;
        }
        U candidates=left&~right(seen|bit(total),sum);
        U high=candidates&(~U(0)<<(random()%P));
        while(candidates&&nodes<=budget){
            int a=std::countr_zero(high?high:candidates);
            high&=~bit(a);candidates&=~bit(a);order[depth]=a;
            int next=(sum+a)%P;
            if(dfs(left^bit(a),seen|bit(next),next,depth+1))return true;
        }
        return false;
    }
};
bool valid(U a,const std::array<int,M>& order,int len){
    U seen=0;int sum=0;
    for(int i=0;i<len;i++){
        int x=order[i];
        if(x<1||x>=P||!(a&bit(x)))return false;
        a^=bit(x);sum=(sum+x)%P;
        if(seen&bit(sum))return false;
        seen|=bit(sum);
    }
    return !a;
}
int main(int argc,char** argv){
    if(argc!=3)throw std::runtime_error("usage: dense MIN_MISSING MAX_MISSING (inclusive, <=9)");
    int lo=std::stoi(argv[1]),hi=std::stoi(argv[2]);
    if(lo<0||hi<lo||hi>9)throw std::runtime_error("invalid bounds");
    std::ios::sync_with_stdio(false);
    std::array<int,M> exponent{};exponent[0]=1;
    for(int j=1;j<M;j++)exponent[j]=exponent[j-1]*2%P;
    std::cout<<"# p=53 g=2 dense lo="<<lo<<" hi="<<hi<<"\n";
    U overall_unresolved=0;
    for(int k=lo;k<=hi;k++){
        auto start=std::chrono::steady_clock::now();
        U processed=0,unresolved=0,max_nodes=0,noncanonical=0;
        U missing=(bit(k)-1);
        while(true){
            if(canonical(missing)){
                U target=FIELD^1;int sum=0;U m=missing;
                while(m){
                    int j=std::countr_zero(m);m&=m-1;
                    target^=bit(exponent[j]);sum=(sum+P-exponent[j])%P;
                }
                bool found=false;Search search{};
                for(U budget:{1000ull,10000ull,100000ull,1000000ull,5000000ull}){
                    search=Search{};
                    search.state=0x9e3779b97f4a7c15ull^(missing*0xbf58476d1ce4e5b9ull)^budget;
                    if(!search.state)search.state=1;
                    search.total=sum;search.budget=budget;
                    if(search.dfs(target,0,0,0)){found=true;break;}
                }
                if(!found||!valid(target,search.order,M-k)){
                    ++unresolved;std::cerr<<"unresolved missing="<<missing<<'\n';
                }else{
                    ++processed;max_nodes=std::max(max_nodes,search.nodes);
                    std::cout<<missing;
                    for(int i=0;i<M-k;i++)std::cout<<'\t'<<search.order[i];
                    std::cout<<'\n';
                }
            }else ++noncanonical;
            if(!k)break;
            // Gosper's hack: next integer with the same popcount.
            U low=missing&(-missing),t=missing+low;
            if(t>MASK)break;
            missing=t|(((missing^t)>>2)/low);
        }
        overall_unresolved+=unresolved;
        double sec=std::chrono::duration<double>(std::chrono::steady_clock::now()-start).count();
        std::cerr<<"missing="<<k<<" size="<<M-k<<" witnessed="<<processed
                 <<" skipped_noncanonical="<<noncanonical<<" unresolved="<<unresolved
                 <<" max_final_attempt_nodes="<<max_nodes<<" seconds="<<sec<<'\n';
    }
    return overall_unresolved?2:0;
}
