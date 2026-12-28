let a=[];for(let n of [521,1279,4423]){let p=(1n<<BigInt(n))-1n,s=4n;for(let i=0;i<n-2;i++)s=(s*s-2n)%p;if(s!==0n)throw Error('not prime');a.push({n,LL:true})}console.log(JSON.stringify(a));
