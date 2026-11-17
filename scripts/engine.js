const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a};
function ded(a,c){ // Dedekind sum s(a,c), no coprimality needed
  a=((a%c)+c)%c; if(a===0) return 0; const g=gcd(a,c); a/=g; c/=g;
  let h=a,k=c,sign=1,acc=0;
  while(h!==0){ // s(h,k) = -s(k mod h, h) + (h/k + k/h + 1/(hk))/12 - 1/4
    acc+=sign*((h/k+k/h+1/(h*k))/12-0.25); const nh=k%h; k=h; h=nh; sign=-sign;
  }
  return acc;
}
function phi(n){let r=n;for(let p=2;p*p<=n;p++)if(n%p===0){while(n%p===0)n/=p;r-=r/p}if(n>1)r-=r/n;return r}
function T1(c){let s=0;for(let D=1;D<=c;D+=2)if(c%D===0)s+=(D-1)/(2*D)*phi(2*c/D);return s}
function T2(c){let s=0;for(let r=1;r<=Math.floor(c/2);r++)s+=ded(2*r,c)-2*ded(r,c);return 4*s}
const delta=c=>c%2?(c-1)/(4*c):0;
function Sfast(c){return (T1(c)+T2(c))/2+delta(c)}
function Sexact(c){ // literal: 2c*S = sum (2j-c)(-1)^floor(dj/c); split into integral/nonintegral parts
  let N=0,N1=0;for(let d=1;d<=c;d++)for(let j=1;j<c;j++){const q=Math.floor(d*j/c);const v=(2*j-c)*(q&1?-1:1);N+=v;if((d*j)%c===0)N1+=v}
  return {N,N1,den:2*c};
}
function row(c,d){let s=0;for(let j=1;j<c;j++){s+=((2*j-c)/(2*c))*(Math.floor(d*j/c)&1?-1:1)}return s}
if (typeof module !== "undefined") module.exports={ded,T1,T2,delta,Sfast,Sexact,row,phi,gcd};
