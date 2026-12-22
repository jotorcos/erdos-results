/*
 * Independent streaming verifier for sorted dense witness certificates.
 * No search code included. Input is a deterministic TSV stream (stdin).
 * Each witness is checked in residue coordinates and every complement
 * orbit is counted exactly once; an incorrect/incomplete stream fails.
 */
#include <algorithm>
#include <array>
#include <bit>
#include <charconv>
#include <cstdint>
#include <iostream>
#include <numeric>
#include <sstream>
#include <stdexcept>
#include <string>
using U=uint64_t;
constexpr int P=47,N=46;
constexpr U END=U(1)<<N;
void check(bool b,const char* msg){if(!b)throw std::runtime_error(msg);}
U choose(int n,int k){
    if(k<0||k>n)return 0;
    U z=1;
    for(int i=1;i<=k;i++)z=z*U(n-i+1)/U(i);
    return z;
}
U burnside(int n,int k){
    U sum=0;
    for(int j=0;j<n;j++){
        int d=std::gcd(n,j),len=n/d;
        if(k%len==0)sum+=choose(d,k/len);
    }
    check(sum%U(n)==0,"nonintegral orbit count");
    return sum/n;
}
struct Record{
    U mask=0;std::array<int,N> seq{};int length=0;
};
Record parse(const std::string& line){
    Record r;const char* q=line.data();const char* end=q+line.size();
    auto head=std::from_chars(q,end,r.mask);
    check(head.ec==std::errc{},"invalid complement mask");q=head.ptr;
    while(q<end){
        check(*q=='\t',"bad record separator");++q;
        check(r.length<N,"too many residues");
        auto val=std::from_chars(q,end,r.seq[r.length]);
        check(val.ec==std::errc{},"invalid residue");
        ++r.length;q=val.ptr;
    }
    return r;
}
bool witness(const Record& r,const std::array<int,N>& residues){
    // Use actual residue membership flags (not solver's DFS bitset).
    std::array<bool,P> unused{},seen{};
    for(int j=0;j<N;j++)if(!(r.mask&(U(1)<<j)))unused[residues[j]]=true;
    int sum=0;
    for(int j=0;j<r.length;j++){
        int x=r.seq[j];
        if(x<1||x>=P||!unused[x])return false;
        unused[x]=false;sum=(sum+x)%P;
        if(seen[sum])return false;
        seen[sum]=true;
    }
    return std::none_of(unused.begin(),unused.end(),[](bool x){return x;});
}
// Explicitly verify canonicality and orbit size by right rotations.
// Multiplication by g^{-1} induces this action, checked from field data.
int canonical_orbit(U a){
    U m=a;
    for(int k=1;k<=N;k++){
        m=m/2+(m%2)*(END/2);
        if(m<a)return 0;
        if(m==a)return k;
    }
    return 0;
}
int main(int argc,char**argv){
    try{
        check(argc==3,"usage: verifier LO HI < witness.tsv");
        int lo=std::stoi(argv[1]),hi=std::stoi(argv[2]);
        check(0<=lo&&lo<=hi&&hi<N,"bad expected range");
        std::ios::sync_with_stdio(false);
        std::string line;
        check(bool(std::getline(std::cin,line)),"missing header");
        check(line=="# p=47 g=5 dense lo="+std::to_string(lo)+" hi="+std::to_string(hi),"bad header/range");
        std::array<int,N> residues{};
        std::array<bool,P> visited{};
        int r=1;
        for(int j=0;j<N;j++){
            check(r>0&&r<P&&!visited[r],"not a primitive root");
            residues[j]=r;visited[r]=true;r=r*5%P;
        }
        check(r==1,"generator does not cycle");
        check(std::count(visited.begin(),visited.end(),true)==N,"incomplete field");
        for(int j=0;j<N;j++)check(residues[(j+N-1)%N]*5%P==residues[j],"scalar action mismatch");
        std::array<U,N> weights{},counts{};
        int last_k=-1;U last_mask=0;
        while(std::getline(std::cin,line)){
            auto record=parse(line);
            check(record.mask<END,"mask out of range");
            int k=std::popcount(record.mask);
            check(lo<=k&&k<=hi,"unexpected layer");
            check(record.length==N-k,"incorrect ordering length");
            check(k>last_k||(k==last_k&&record.mask>last_mask),"out-of-order or duplicate mask");
            check(witness(record,residues),"invalid ordering");
            int weight=canonical_orbit(record.mask);
            check(weight>0,"noncanonical complement or malformed orbit");
            last_k=k;last_mask=record.mask;
            weights[k]+=weight;++counts[k];
        }
        check(std::cin.eof(),"input read error");
        U total=0,orbits=0;
        for(int k=lo;k<=hi;k++){
            check(weights[k]==choose(N,k),"incomplete orbit coverage");
            check(counts[k]==burnside(N,k),"Burnside count incorrect");
            total+=weights[k];orbits+=counts[k];
        }
        std::cout<<"{\n  \"prime\": 47,\n  \"min_size\": "<<N-hi<<",\n  \"max_size\": "<<N-lo
            <<",\n  \"verified_witnesses\": "<<orbits<<",\n  \"covered_sets\": "<<total<<",\n  \"by_size\": {\n";
        for(int k=hi;k>=lo;k--)std::cout<<"    \""<<N-k<<"\": {\"sets\": "<<weights[k]<<", \"orbits\": "<<counts[k]<<"}"<<(k==lo?"\n":",\n");
        std::cout<<"  }\n}\n";
    }catch(const std::exception& e){std::cerr<<"Verification failed: "<<e.what()<<'\n';return 2;}
}
