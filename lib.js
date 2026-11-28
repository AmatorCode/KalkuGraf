/* KalkuGraf – biblioteka funkcji (część A). Rejestruje funkcje w window.LIB. */
(function(G){
'use strict';
const LIB=G.LIB={},ARR=G.LIBARR=new Set();
const E=m=>new (G.CalcErr||Error)(m);
const req=(c,m)=>{if(!c)throw E(m)};
const def=(c,n,f,a,d,arr)=>{LIB[n]={f,c,a:a||'',d:d||''};if(arr)ARR.add(n)};
const doc=(c,n,a,d)=>{LIB[n]={doc:1,c,a,d}}; // funkcje wbudowane w silnik – tylko opis
const al=(n,src,c)=>{const s=LIB[src];if(!s)throw Error('alias '+src);LIB[n]={f:s.f,doc:s.doc,c:c||s.c,a:s.a.replace(src,n),d:s.d,al:src};if(ARR.has(src))ARR.add(n)};
G.LIBDEF={def,al,req,E};
const {PI,abs,sqrt,exp,log,sin,cos,tan,atan,atan2,floor,ceil,round,pow,min,max,sign,hypot,log10,log2,trunc,sinh,cosh,tanh,asin,acos}=Math;
const EG=0.5772156649015329,SQ2PI=sqrt(2*PI);
const V=a=>a.flat(Infinity).map(Number);
const isInt=n=>Number.isInteger(n);
const nonneg=(n,f)=>req(isInt(n)&&n>=0,f+': liczba całkowita ≥ 0');

/* ---------- funkcje pomocnicze (specjalne) ---------- */
const LC=[0.99999999999980993,676.5203681218851,-1259.1392167224028,771.32342877765313,-176.61502916214059,12.507343278686905,-0.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7];
function gamma(z){if(z<0.5){req(!(isInt(z)),'Γ nieokreślona dla liczb całkowitych ≤ 0');return PI/(sin(PI*z)*gamma(1-z))}if(isInt(z)&&z<=171){let r=1;for(let i=2;i<z;i++)r*=i;return r}z-=1;let x=LC[0];for(let i=1;i<9;i++)x+=LC[i]/(z+i);const t=z+7.5;return SQ2PI*pow(t,z+0.5)*exp(-t)*x}
function lgamma(z){if(z<0.5)return log(PI/abs(sin(PI*z)))-lgamma(1-z);z-=1;let x=LC[0];for(let i=1;i<9;i++)x+=LC[i]/(z+i);const t=z+7.5;return 0.5*log(2*PI)+(z+0.5)*log(t)-t+log(x)}
function erf(x){const s=sign(x);x=abs(x);if(x<3){let sum=0,term=x,n=0;while(abs(term)>1e-17*abs(sum)||n<3){sum+=term/(2*n+1);n++;term*=-x*x/n;if(n>200)break}return s*2/sqrt(PI)*sum}return s*(1-erfcCF(x))}
function erfcCF(x){let K=x;for(let k=80;k>=1;k--)K=x+(k/2)/K;return exp(-x*x)/(sqrt(PI)*K)}
const erfc=x=>x>=3?erfcCF(x):1-erf(x);
const ncdf=z=>0.5*erfc(-z/Math.SQRT2);
function ninv(p){req(p>0&&p<1,'p ∈ (0, 1)');const a=[-39.69683028665376,220.9460984245205,-275.9285104469687,138.357751867269,-30.66479806614716,2.506628277459239],b=[-54.47609879822406,161.5858368580409,-155.6989798598866,66.80131188771972,-13.28068155288572],c=[-7.784894002430293e-3,-0.3223964580411365,-2.400758277161838,-2.549732539343734,4.374664141464968,2.938163982698783],d=[7.784695709041462e-3,0.3224671290700398,2.445134137142996,3.754408661907416];let q,r,x;
 if(p<0.02425){q=sqrt(-2*log(p));x=(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1)}else if(p<=1-0.02425){q=p-0.5;r=q*q;x=(((((a[0]*r+a[1])*r+a[2])*r+a[3])*r+a[4])*r+a[5])*q/(((((b[0]*r+b[1])*r+b[2])*r+b[3])*r+b[4])*r+1)}else{q=sqrt(-2*log(1-p));x=-(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1)}
 const e=ncdf(x)-p,u=e*SQ2PI*exp(x*x/2);return x-u/(1+x*u/2)}
function gammaP(a,x){req(a>0,'a > 0');if(x<=0)return 0;if(x<a+1){let s=1/a,t=s;for(let n=1;n<500;n++){t*=x/(a+n);s+=t;if(abs(t)<abs(s)*1e-16)break}return s*exp(-x+a*log(x)-lgamma(a))}return 1-gammaQcf(a,x)}
function gammaQcf(a,x){let b=x+1-a,c=1e300,d=1/b,h=d;for(let i=1;i<500;i++){const an=-i*(i-a);b+=2;d=an*d+b;if(abs(d)<1e-300)d=1e-300;c=b+an/c;if(abs(c)<1e-300)c=1e-300;d=1/d;const del=d*c;h*=del;if(abs(del-1)<1e-16)break}return exp(-x+a*log(x)-lgamma(a))*h}
const gammaQ=(a,x)=>1-gammaP(a,x);
function betainc(x,a,b){if(x<=0)return 0;if(x>=1)return 1;const bt=exp(lgamma(a+b)-lgamma(a)-lgamma(b)+a*log(x)+b*log(1-x));
 const cf=(x,a,b)=>{const qab=a+b,qap=a+1,qam=a-1;let c=1,d=1-qab*x/qap;if(abs(d)<1e-300)d=1e-300;d=1/d;let h=d;for(let m=1;m<400;m++){const m2=2*m;let aa=m*(b-m)*x/((qam+m2)*(a+m2));d=1+aa*d;if(abs(d)<1e-300)d=1e-300;c=1+aa/c;if(abs(c)<1e-300)c=1e-300;d=1/d;h*=d*c;aa=-(a+m)*(qab+m)*x/((a+m2)*(qap+m2));d=1+aa*d;if(abs(d)<1e-300)d=1e-300;c=1+aa/c;if(abs(c)<1e-300)c=1e-300;d=1/d;const del=d*c;h*=del;if(abs(del-1)<1e-15)break}return h};
 return x<(a+1)/(a+b+2)?bt*cf(x,a,b)/a:1-bt*cf(1-x,b,a)/b}
function digamma(x){let r=0;if(x<=0){req(!isInt(x),'ψ nieokreślona dla liczb całkowitych ≤ 0');return digamma(1-x)-PI/tan(PI*x)}while(x<6){r-=1/x;x++}const f=1/(x*x);return r+log(x)-0.5/x-f*(1/12-f*(1/120-f*(1/252-f*(1/240-f*(1/132)))))}
function polygamma(n,x){if(n===0)return digamma(x);nonneg(n,'polygamma');const M=40;let s=0;for(let k=0;k<M;k++)s+=pow(x+k,-(n+1));const y=x+M;s+=pow(y,-n)/n+pow(y,-(n+1))/2+(n+1)*pow(y,-(n+2))/12-(n+1)*(n+2)*(n+3)*pow(y,-(n+4))/720;return (n%2?1:-1)*gamma(n+1)*s}
function eta(s){const n=60;let d=pow(3+sqrt(8),n);d=(d+1/d)/2;let b=-1,c=-d,sum=0;for(let k=0;k<n;k++){c=b-c;sum+=c/pow(k+1,s);b=(k+n)*(k-n)*b/((k+0.5)*(k+1))}return sum/d}
function zeta(s){req(s!==1,'ζ(1) = ∞');if(s<0.5)return pow(2,s)*pow(PI,s-1)*sin(PI*s/2)*gamma(1-s)*zeta(1-s);if(s>60)return 1;return eta(s)/(1-pow(2,1-s))}
function simpson(f,a,b,n=400){if(n%2)n++;const h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=(i%2?4:2)*f(a+i*h);return s*h/3}
function adapt(f,a,b,eps=1e-12,depth=40){const m=(a+b)/2,fa=f(a),fb=f(b),fm=f(m);const S=(a,b,fa,fm,fb)=>(b-a)/6*(fa+4*fm+fb);let cnt=0;
 const rec=(a,b,fa,fm,fb,w,e,d)=>{const m=(a+b)/2,l=(a+m)/2,r=(m+b)/2,fl=f(l),fr=f(r);cnt+=2;const L=S(a,m,fa,fl,fm),R=S(m,b,fm,fr,fb);if(d<=0||cnt>2e5||abs(L+R-w)<=15*e)return L+R+(L+R-w)/15;return rec(a,m,fa,fl,fm,L,e/2,d-1)+rec(m,b,fm,fr,fb,R,e/2,d-1)};
 const N=8,h=(b-a)/N;let s=0;for(let i=0;i<N;i++){const x0=a+i*h,x1=x0+h,f0=f(x0),f1=f(x1),fm2=f((x0+x1)/2);s+=rec(x0,x1,f0,fm2,f1,S(x0,x1,f0,fm2,f1),eps,depth)}return s}
function trap(f,a,b,n){const h=(b-a)/n;let s=(f(a)+f(b))/2;for(let i=1;i<n;i++)s+=f(a+i*h);return s*h}
function besselJ(n,x){if(isInt(n)){if(n<0)return (n%2?-1:1)*besselJ(-n,x);const N=Math.max(64,2*ceil(abs(x)+n)+64);return trap(t=>cos(n*t-x*sin(t)),0,PI,N)/PI}
 let s=0,t=pow(x/2,n)/gamma(n+1);for(let k=0;k<300;k++){s+=t;t*=-(x*x/4)/((k+1)*(k+1+n));if(abs(t)<1e-17*abs(s))break}return s}
function besselY(n,x){req(x>0,'Yₙ: x > 0');if(!isInt(n)){return (besselJ(n,x)*cos(n*PI)-besselJ(-n,x))/sin(n*PI)}
 const N=Math.max(64,2*ceil(x+abs(n))+64);const a=adapt(t=>sin(x*sin(t)-n*t),0,PI,1e-14)/PI;const T=Math.asinh(60/x)+1;const b=adapt(t=>(exp(n*t)+(n%2?-1:1)*exp(-n*t))*exp(-x*Math.sinh(t)),0,T,1e-13)/PI;return a-b}
function besselI(n,x){if(isInt(n)){n=abs(n);const N=Math.max(64,2*ceil(abs(x)+n)+64);return trap(t=>exp(x*cos(t))*cos(n*t),0,PI,N)/PI}let s=0,t=pow(x/2,n)/gamma(n+1);for(let k=0;k<400;k++){s+=t;t*=(x*x/4)/((k+1)*(k+1+n));if(abs(t)<1e-17*abs(s))break}return s}
function besselK(n,x){req(x>0,'Kₙ: x > 0');const T=Math.acosh(Math.max(1,60/x+1))+abs(n)/x+1;return adapt(t=>exp(-x*cosh(t))*cosh(n*t),0,T,1e-14)}
function airy(x){const c1=0.355028053887817239,c2=0.258819403792806798;if(abs(x)<=6){let f=1,g=x,tf=1,tg=x;for(let k=1;k<200;k++){tf*=x*x*x/((3*k-1)*(3*k));tg*=x*x*x/((3*k)*(3*k+1));f+=tf;g+=tg;if(abs(tf)+abs(tg)<1e-18*(abs(f)+abs(g)))break}return [c1*f-c2*g,sqrt(3)*(c1*f+c2*g)]}
 const z=2/3*pow(abs(x),1.5);if(x>0){const u=1-5/(72*z)+385/(10368*z*z);return [exp(-z)/(2*sqrt(PI)*pow(x,0.25))*u,exp(z)/(sqrt(PI)*pow(x,0.25))*(1+5/(72*z)+385/(10368*z*z))]}
 const X=-x,q=pow(X,0.25)*sqrt(PI);const p1=1-385/(10368*z*z),q1=5/(72*z);return [(sin(z+PI/4)*p1-cos(z+PI/4)*q1)/q,(cos(z+PI/4)*p1+sin(z+PI/4)*q1)/q]}
function ei(x){req(x!==0,'Ei(0) = −∞');if(abs(x)<40){let s=0,t=1;for(let k=1;k<400;k++){t*=x/k;s+=t/k;if(abs(t/k)<1e-17*abs(s))break}return EG+log(abs(x))+s}let s=1,t=1;for(let k=1;k<30;k++){t*=k/x;if(abs(t)<1e-17)break;s+=t}return exp(x)/x*s}
function lambertW(x,branch=0){req(x>=-1/Math.E,'W: x ≥ −1/e');if(x===0&&branch===0)return 0;let w;if(branch===0){w=x<-0.3?-1+sqrt(2*(1+Math.E*x)):x<3?0.6*Math.log1p(x):log(x)-log(log(x))}else{req(x<0,'W₋₁: −1/e ≤ x < 0');w=x>-0.25?log(-x)-log(-log(-x)):-1-sqrt(2*(1+Math.E*x))}
 for(let i=0;i<100;i++){const ew=exp(w),f=w*ew-x,d=ew*(w+1)-(w+2)*f/(2*w+2);const nw=w-f/d;if(abs(nw-w)<1e-15*(1+abs(nw))){w=nw;break}w=nw}return w}
function agm(a,b){for(let i=0;i<60&&abs(a-b)>1e-16*abs(a);i++)[a,b]=[(a+b)/2,sqrt(a*b)];return a}
function ellipK(k){req(abs(k)<1,'|k| < 1');return PI/(2*agm(1,sqrt(1-k*k)))}
function ellipE(k){req(abs(k)<=1,'|k| ≤ 1');if(abs(k)===1)return 1;let a=1,b=sqrt(1-k*k),c=abs(k),s=c*c/2,p=1;for(let i=0;i<60&&abs(c)>1e-17;i++){const an=(a+b)/2;c=(a-b)/2;b=sqrt(a*b);a=an;p*=2;s+=p*c*c/2}return PI/(2*a)*(1-s)}
const fresnel=(x,fn)=>adapt(t=>fn(PI*t*t/2),0,x,1e-13);
const Si=x=>x===0?0:adapt(t=>t===0?1:sin(t)/t,0,x,1e-13);
const Ci=x=>{req(x>0,'Ci: x > 0');return EG+log(x)+adapt(t=>t===0?0:(cos(t)-1)/t,0,x,1e-13)};
function erfi(x){let s=0,t=x;for(let n=0;n<400;n++){s+=t/(2*n+1);t*=x*x/(n+1);if(abs(t)<1e-17*abs(s))break}return 2/sqrt(PI)*s}
const dawson=x=>abs(x)<6?sqrt(PI)/2*exp(-x*x)*erfi(x):(1/(2*x))*(1+1/(2*x*x)+3/(4*x**4));
G.LIBMATH={gamma,lgamma,erf,erfc,ncdf,ninv,gammaP,gammaQ,betainc,digamma,zeta,adapt,simpson};

/* ---------- dokumentacja funkcji wbudowanych w silnik ---------- */
[['core','sin','sin(x)','sine (current angle unit)'],['core','cos','cos(x)','cosine'],['core','tan','tan(x)','tangent'],['core','sec','sec(x)','secant'],['core','csc','csc(x)','cosecant'],['core','cot','cot(x)','cotangent'],['core','asin','asin(x)','arcsine'],['core','acos','acos(x)','arccosine'],['core','atan','atan(x)','arctangent'],['core','acot','acot(x)','arccotangent'],['core','atan2','atan2(y, x)','angle of point (x, y)'],
 ['core','sinh','sinh(x)','hyperbolic sine'],['core','cosh','cosh(x)','hyperbolic cosine'],['core','tanh','tanh(x)','hyperbolic tangent'],['core','asinh','asinh(x)','inverse hyperbolic sine'],['core','acosh','acosh(x)','inverse hyperbolic cosine'],['core','atanh','atanh(x)','inverse hyperbolic tangent'],
 ['core','sqrt','sqrt(x)','square root √'],['core','cbrt','cbrt(x)','cube root'],['core','root','root(x, n)','n-th root'],['core','exp','exp(x)','eˣ'],['core','ln','ln(x)','natural logarithm'],['core','log','log(x[, b])','log base 10 or base b'],['core','log2','log2(x)','binary logarithm'],['core','log10','log10(x)','decimal logarithm'],
 ['core','abs','abs(x)','absolute value |x|'],['core','sign','sign(x)','sign'],['core','floor','floor(x)','round down'],['core','ceil','ceil(x)','round up'],['core','round','round(x[, n])','round to n places'],['core','trunc','trunc(x)','integer part'],['core','frac','frac(x)','fractional part'],['core','mod','mod(a, b)','modulo (sign of b)'],
 ['core','gcd','gcd(a, b, …)','greatest common divisor'],['core','lcm','lcm(a, b, …)','least common multiple'],['core','fact','fact(n)','factorial n!'],['core','gamma','gamma(x)','gamma function Γ'],['core','nCr','nCr(n, k)','combinations'],['core','nPr','nPr(n, k)','permutations'],['core','min','min(a, b, …)','minimum'],['core','max','max(a, b, …)','maximum'],
 ['core','hypot','hypot(a, b, …)','Euclidean norm'],['core','mean','mean(a, b, …)','arithmetic mean'],['core','median','median(a, b, …)','median'],['core','rand','rand()','random in [0, 1)'],['core','randint','randint(a, b)','random integer a…b'],
 ['dist','erf','erf(x)','error function'],['dist','erfc','erfc(x)','complementary error function'],['dist','normpdf','normpdf(x, μ, σ)','normal density'],['dist','normcdf','normcdf(x, μ, σ)','normal P(X ≤ x)'],['dist','invnorm','invnorm(p, μ, σ)','normal quantile'],['dist','binompdf','binompdf(n, p, k)','binomial P(X = k)'],['dist','binomcdf','binomcdf(n, p, k)','binomial P(X ≤ k)'],['dist','poisspdf','poisspdf(λ, k)','Poisson P(X = k)'],['dist','poisscdf','poisscdf(λ, k)','Poisson P(X ≤ k)'],['dist','tpdf','tpdf(x, ν)','Student t density'],['dist','tcdf','tcdf(x, ν)','Student t P(T ≤ x)'],
 ['trig','torad','torad(x)','degrees → radians'],['trig','todeg','todeg(x)','radians → degrees'],
 ['calc','der','der(f(x), a[, 2])','derivative at a'],['calc','int','int(f(x), a, b)','definite integral'],['calc','sum','sum(f(k), a, b)','sum Σ'],['calc','prod','prod(f(k), a, b)','product Π'],['calc','lim','lim(f(x), a)','limit']
].forEach(([c,n,a,d])=>doc(c,n,a,d));

/* ---------- trygonometria rozszerzona (radiany) ---------- */
const T='trig';
def(T,'asec',x=>{req(abs(x)>=1,'|x| ≥ 1');return acos(1/x)},'asec(x)','arcsecant (rad)');
def(T,'acsc',x=>{req(abs(x)>=1,'|x| ≥ 1');return asin(1/x)},'acsc(x)','arccosecant (rad)');
def('hyp','sech',x=>1/cosh(x),'sech(x)','hyperbolic secant');def('hyp','csch',x=>{req(x!==0,'x ≠ 0');return 1/sinh(x)},'csch(x)','hyperbolic cosecant');def('hyp','coth',x=>{req(x!==0,'x ≠ 0');return 1/tanh(x)},'coth(x)','hyperbolic cotangent');
def('hyp','asech',x=>{req(x>0&&x<=1,'0 < x ≤ 1');return Math.acosh(1/x)},'asech(x)','inverse hyperbolic secant');def('hyp','acsch',x=>{req(x!==0,'x ≠ 0');return Math.asinh(1/x)},'acsch(x)','inverse hyperbolic cosecant');def('hyp','acoth',x=>{req(abs(x)>1,'|x| > 1');return Math.atanh(1/x)},'acoth(x)','inverse hyperbolic cotangent');
def(T,'versin',x=>1-cos(x),'versin(x)','versine 1 − cos x');def(T,'vercos',x=>1+cos(x),'vercos(x)','vercosine');def(T,'coversin',x=>1-sin(x),'coversin(x)','coversine');def(T,'covercos',x=>1+sin(x),'covercos(x)','covercosine');
def(T,'haversin',x=>(1-cos(x))/2,'haversin(x)','haversine');def(T,'havercos',x=>(1+cos(x))/2,'havercos(x)','havercosine');def(T,'ahaversin',x=>2*asin(sqrt(x)),'ahaversin(x)','inverse haversine');
def(T,'exsec',x=>1/cos(x)-1,'exsec(x)','exsecant');def(T,'excsc',x=>1/sin(x)-1,'excsc(x)','excosecant');def(T,'chord',x=>2*sin(x/2),'chord(x)','chord length (unit circle)');
def(T,'gd',x=>2*atan(tanh(x/2)),'gd(x)','Gudermannian function');def(T,'agd',x=>2*Math.atanh(tan(x/2)),'agd(x)','inverse Gudermannian');
def(T,'sinc',x=>x===0?1:sin(x)/x,'sinc(x)','sin(x)/x');def(T,'nsinc',x=>x===0?1:sin(PI*x)/(PI*x),'nsinc(x)','normalized sinc');def(T,'tanc',x=>x===0?1:tan(x)/x,'tanc(x)','tan(x)/x');
def(T,'dms2deg',(d,m=0,s=0)=>sign(d||1)*(abs(d)+m/60+s/3600),'dms2deg(d, m, s)','degrees-minutes-seconds → degrees');
def(T,'deg2grad',x=>x*10/9,'deg2grad(x)','degrees → gradians');def(T,'grad2deg',x=>x*0.9,'grad2deg(x)','gradians → degrees');def(T,'rad2grad',x=>x*200/PI,'rad2grad(x)','radians → gradians');def(T,'grad2rad',x=>x*PI/200,'grad2rad(x)','gradians → radians');
def(T,'wrapangle',x=>{const r=((x+PI)%(2*PI)+2*PI)%(2*PI)-PI;return r},'wrapangle(x)','normalize angle to (−π, π]');def(T,'wrap360',x=>((x%360)+360)%360,'wrap360(x)','normalize degrees to [0, 360)');
const AF={deg:PI/180,rad:1,grad:PI/200};
for(const [u,k] of Object.entries(AF)){
 for(const [n,f] of [['sin',sin],['cos',cos],['tan',tan],['sec',x=>1/cos(x)],['csc',x=>1/sin(x)],['cot',x=>1/tan(x)]])def('angle',n+'_'+u,x=>{const r=f(x*k);return abs(r)<1e-14?0:r},n+'_'+u+'(x)',n+' of an angle in '+u);
 for(const [n,f] of [['asin',asin],['acos',acos],['atan',atan],['asec',x=>acos(1/x)],['acsc',x=>asin(1/x)],['acot',x=>PI/2-atan(x)]])def('angle',n+'_'+u,x=>{const r=f(x);req(!isNaN(r),'poza dziedziną');return r/k},n+'_'+u+'(x)',n+' returning '+u);
}

/* ---------- potęgi, logarytmy ---------- */
const X='exp';
def(X,'exp2',x=>2**x,'exp2(x)','2ˣ');def(X,'exp10',x=>10**x,'exp10(x)','10ˣ');def(X,'expm1',Math.expm1,'expm1(x)','eˣ − 1 (precise)');def(X,'log1p',x=>{req(x>-1,'x > −1');return Math.log1p(x)},'log1p(x)','ln(1 + x) (precise)');
def(X,'logb',(x,b)=>{req(x>0&&b>0&&b!==1,'x > 0, b > 0, b ≠ 1');return log(x)/log(b)},'logb(x, b)','logarithm base b');def(X,'lg',x=>log10(x),'lg(x)','decimal log');def(X,'lb',x=>log2(x),'lb(x)','binary log');
def(X,'sq',x=>x*x,'sq(x)','square x²');def(X,'cube',x=>x*x*x,'cube(x)','cube x³');def(X,'inv',x=>{req(x!==0,'x ≠ 0');return 1/x},'inv(x)','reciprocal 1/x');def(X,'pow',(a,b)=>pow(a,b),'pow(a, b)','power aᵇ');
def(X,'nthroot',(x,n)=>x<0&&abs(n)%2===1?-pow(-x,1/n):pow(x,1/n),'nthroot(x, n)','real n-th root');def(X,'isqrt',n=>{req(n>=0,'n ≥ 0');let r=floor(sqrt(n));while(r*r>n)r--;while((r+1)*(r+1)<=n)r++;return r},'isqrt(n)','integer square root');
def(X,'logsumexp',(...a)=>{a=V(a);const m=max(...a);return m+log(a.reduce((s,v)=>s+exp(v-m),0))},'logsumexp(a, b, …)','log Σ eˣ (stable)',1);
def(X,'sigmoid',x=>1/(1+exp(-x)),'sigmoid(x)','logistic 1/(1+e⁻ˣ)');def(X,'logit',p=>{req(p>0&&p<1,'p ∈ (0, 1)');return log(p/(1-p))},'logit(p)','log-odds');
def(X,'powmod',(b,e,m)=>powmodS(b,e,m),'powmod(b, e, m)','bᵉ mod m');
def(X,'tetration',(a,n)=>{let r=1;for(let i=0;i<n;i++)r=a**r;return r},'tetration(a, n)','power tower ⁿa');
def(X,'superroot2',x=>{req(x>0,'x > 0');return exp(lambertW(log(x)))},'superroot2(x)','solution of yʸ = x');

/* ---------- zaokrąglanie i liczby ---------- */
const R='round';
def(R,'roundup',(x,n=0)=>{const p=10**n;return sign(x)*ceil(abs(x)*p-1e-9)/p},'roundup(x, n)','round away from zero');def(R,'rounddown',(x,n=0)=>{const p=10**n;return sign(x)*floor(abs(x)*p+1e-9)/p},'rounddown(x, n)','round toward zero');
def(R,'roundeven',(x,n=0)=>{const p=10**n,y=x*p,r=round(y);return (abs(y%1)===0.5?2*round(y/2):r)/p},'roundeven(x, n)',"banker's rounding (Python round)");
def(R,'mround',(x,m)=>{req(m!==0,'m ≠ 0');return round(x/m)*m},'mround(x, m)','round to multiple of m');def(R,'ceilm',(x,m)=>ceil(x/m)*m,'ceilm(x, m)','round up to multiple');def(R,'floorm',(x,m)=>floor(x/m)*m,'floorm(x, m)','round down to multiple');
def(R,'signif',(x,n)=>x===0?0:+x.toPrecision(Math.max(1,min(100,n))),'signif(x, n)','round to n significant digits');
def(R,'clamp',(x,a,b)=>min(max(x,a),b),'clamp(x, lo, hi)','limit to range');def(R,'fmod',(a,b)=>{req(b!==0,'b ≠ 0');return a%b},'fmod(a, b)','remainder (sign of a)');
def(R,'rem',(a,b)=>{req(b!==0,'b ≠ 0');return a-b*round(a/b)},'rem(a, b)','IEEE remainder');def(R,'idiv',(a,b)=>{req(b!==0,'b ≠ 0');return floor(a/b)},'idiv(a, b)','floor division //');
def(R,'copysign',(a,b)=>abs(a)*(Object.is(b,-0)||b<0?-1:1),'copysign(a, b)','|a| with sign of b');def(R,'fabs',abs,'fabs(x)','absolute value');
def(R,'nextafter',(x,y)=>{if(x===y)return y;if(x===0)return y>0?Number.MIN_VALUE:-Number.MIN_VALUE;return fbump(x,((y>x)===(x>0))?1:-1)},'nextafter(x, y)','next float toward y');
def(R,'ulp',x=>{x=abs(x);if(!isFinite(x))return x;return fbump(x,1)-x},'ulp(x)','unit in the last place');
def(R,'frexp_m',x=>{if(x===0)return 0;const e=floor(log2(abs(x)))+1;return x/2**e},'frexp_m(x)','mantissa m of x = m·2ᵉ');def(R,'frexp_e',x=>x===0?0:floor(log2(abs(x)))+1,'frexp_e(x)','exponent e of x = m·2ᵉ');def(R,'ldexp',(m,e)=>m*2**e,'ldexp(m, e)','m·2ᵉ');
def(R,'pct',(x,p)=>x*p/100,'pct(x, p)','p percent of x');def(R,'pctof',(a,b)=>{req(b!==0,'b ≠ 0');return a/b*100},'pctof(a, b)','a as percent of b');def(R,'pctchange',(a,b)=>{req(a!==0,'a ≠ 0');return (b-a)/abs(a)*100},'pctchange(old, new)','percent change');def(R,'pctdiff',(a,b)=>abs(a-b)/((a+b)/2)*100,'pctdiff(a, b)','percent difference');
def(R,'ratio',(a,b)=>{const g=gcdN(round(a*1e6),round(b*1e6));return a/b},'ratio(a, b)','a ÷ b');def(R,'recip',x=>1/x,'recip(x)','1/x');def(R,'neg',x=>-x,'neg(x)','−x');
def(R,'isint',x=>+isInt(x),'isint(x)','1 if integer');def(R,'iseven',x=>+(isInt(x)&&x%2===0),'iseven(n)','1 if even');def(R,'isodd',x=>+(isInt(x)&&abs(x%2)===1),'isodd(n)','1 if odd');
def(R,'isclose',(a,b,rt=1e-9,at=0)=>+(abs(a-b)<=max(rt*max(abs(a),abs(b)),at)),'isclose(a, b[, rel, abs])','1 if a ≈ b');def(R,'isfinite',x=>+isFinite(x),'isfinite(x)','1 if finite');def(R,'isinf',x=>+(x===Infinity||x===-Infinity),'isinf(x)','1 if infinite');def(R,'isnan',x=>+Number.isNaN(x),'isnan(x)','1 if NaN');
def(R,'step',(x,a=0)=>+(x>=a),'step(x[, a])','Heaviside step');def(R,'heaviside',(x,h0=0.5)=>x<0?0:x>0?1:h0,'heaviside(x[, h0])','Heaviside H(x)');def(R,'ramp',x=>max(0,x),'ramp(x)','max(0, x)');def(R,'rect',x=>abs(x)<0.5?1:abs(x)===0.5?0.5:0,'rect(x)','rectangular function');def(R,'tri',x=>max(0,1-abs(x)),'tri(x)','triangular function');
def(R,'sawtooth',x=>x-floor(x),'sawtooth(x)','fractional sawtooth');def(R,'squarewave',x=>sin(x)>=0?1:-1,'squarewave(x)','square wave');def(R,'trianglewave',x=>2/PI*asin(sin(x)),'trianglewave(x)','triangle wave');
def(R,'kronecker',(a,b)=>+(a===b),'kronecker(i, j)','Kronecker delta');def(R,'cmp',(a,b)=>sign(a-b),'cmp(a, b)','compare: −1, 0, 1');
def(R,'iif',(c,a,b)=>c?a:b,'iif(cond, a, b)','if cond ≠ 0 then a else b');def(R,'and',(a,b)=>+(!!a&&!!b),'and(a, b)','logical AND');def(R,'or',(a,b)=>+(!!a||!!b),'or(a, b)','logical OR');def(R,'not',a=>+!a,'not(a)','logical NOT');def(R,'xor',(a,b)=>+(!!a!==!!b),'xor(a, b)','logical XOR');
def(R,'eq',(a,b)=>+(a===b),'eq(a, b)','1 if a = b');def(R,'lt',(a,b)=>+(a<b),'lt(a, b)','1 if a < b');def(R,'gt',(a,b)=>+(a>b),'gt(a, b)','1 if a > b');def(R,'le',(a,b)=>+(a<=b),'le(a, b)','1 if a ≤ b');def(R,'ge',(a,b)=>+(a>=b),'ge(a, b)','1 if a ≥ b');def(R,'ne',(a,b)=>+(a!==b),'ne(a, b)','1 if a ≠ b');
def(R,'lerp',(a,b,t)=>a+(b-a)*t,'lerp(a, b, t)','linear interpolation');def(R,'invlerp',(a,b,v)=>(v-a)/(b-a),'invlerp(a, b, v)','inverse interpolation');def(R,'remap',(v,a,b,c,d)=>c+(v-a)*(d-c)/(b-a),'remap(v, a, b, c, d)','map range [a,b] → [c,d]');
def(R,'smoothstep',(a,b,x)=>{const t=min(max((x-a)/(b-a),0),1);return t*t*(3-2*t)},'smoothstep(a, b, x)','smooth Hermite step');def(R,'smootherstep',(a,b,x)=>{const t=min(max((x-a)/(b-a),0),1);return t*t*t*(t*(6*t-15)+10)},'smootherstep(a, b, x)','Perlin smoother step');
def(R,'fma',(a,b,c)=>a*b+c,'fma(a, b, c)','a·b + c');def(R,'avg2',(a,b)=>(a+b)/2,'avg2(a, b)','average of two');def(R,'diff',(a,b)=>abs(a-b),'absdiff(a, b)','|a − b|');al('absdiff','diff');

/* ---------- teoria liczb ---------- */
const N='nt';
function gcdN(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
// BigInt bez literałów (starsze iPady z iOS < 14 nie znają tej składni); bez BigInt – dokładna arytmetyka na Number
const HB=typeof BigInt==='function',BI=HB?BigInt:x=>Number(x),B0=BI(0),B1=BI(1);
function BIs(x){if(!HB&&Math.abs(x)>2147483647)throw E('za duża liczba dla tego systemu (wymaga iOS/iPadOS 14+)');return BI(x)}
function fbump(x,d){const b=new Float64Array([x]),u=new Uint32Array(b.buffer);if(d>0){u[0]=(u[0]+1)>>>0;if(u[0]===0)u[1]=(u[1]+1)>>>0}else{if(u[0]===0)u[1]=(u[1]-1)>>>0;u[0]=(u[0]-1)>>>0}return b[0]}
function addmodN(a,b,m){return a>=m-b?a-(m-b):a+b}
function mulmodN(a,b,m){let r=0;a%=m;while(b>0){if(b%2===1)r=addmodN(r,a,m);a=addmodN(a,a,m);b=Math.floor(b/2)}return r}
function modpowN(b,e,m){let r=1%m;b%=m;if(b<0)b+=m;while(e>0){if(e%2===1)r=mulmodN(r,b,m);b=mulmodN(b,b,m);e=Math.floor(e/2)}return r}
function powmodS(b,e,m){req(m>0,'m > 0');return HB?Number(modpowB(BigInt(b),BigInt(e),BigInt(m))):modpowN(b,e,m)}
function modpowB(b,e,m){req(m>B0,'m > 0');let r=B1;b%=m;if(b<B0)b+=m;while(e>B0){if(e&B1)r=r*b%m;b=b*b%m;e>>=B1}return r}
function isPrime(n){if(!isInt(n)||n<2)return false;for(const p of [2,3,5,7,11,13,17,19,23,29,31,37])if(n%p===0)return n===p;if(n<1369)return true;
 if(!HB){let d=n-1,s=0;while(d%2===0){d/=2;s++}for(const a of [2,3,5,7,11,13,17,19,23,29,31,37]){let x=modpowN(a,d,n);if(x===1||x===n-1)continue;let ok=false;for(let r=1;r<s;r++){x=mulmodN(x,x,n);if(x===n-1){ok=true;break}}if(!ok)return false}return true}
 const N=BigInt(n),N1=N-B1;let d=N1,s=0;while(!(d&B1)){d>>=B1;s++}for(const a of [2,3,5,7,11,13,17,19,23,29,31,37]){let x=modpowB(BigInt(a),d,N);if(x===B1||x===N1)continue;let ok=false;for(let r=1;r<s;r++){x=x*x%N;if(x===N1){ok=true;break}}if(!ok)return false}return true}
function factorize(n){req(isInt(n)&&abs(n)<=9007199254740991,'liczba całkowita');n=abs(n);const f=[];if(n<2)return f;for(const p of [2,3,5]){while(n%p===0){f.push(p);n/=p}}let i=7;const inc=[4,2,4,2,4,6,2,6];let k=0;
 while(i*i<=n){if(n%i===0){f.push(i);n/=i}else{i+=inc[k];k=(k+1)%8}if(i>1e7&&isPrime(n))break}if(n>1)f.push(n);return f}
const fmap=n=>{const m=new Map();for(const p of factorize(n))m.set(p,(m.get(p)||0)+1);return m};
const SUPD={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
def(N,'isprime',n=>+isPrime(n),'isprime(n)','1 if n is prime');def(N,'nextprime',n=>{let k=floor(n)+1;if(k<2)return 2;while(!isPrime(k))k++;return k},'nextprime(n)','smallest prime > n');
def(N,'prevprime',n=>{let k=ceil(n)-1;req(k>=2,'brak liczby pierwszej < '+n);while(!isPrime(k))k--;return k},'prevprime(n)','largest prime < n');
let SV=null;const sieve=lim=>{if(SV&&SV.length>lim)return SV;const s=new Uint8Array(lim+1);s[0]=s[1]=1;for(let i=2;i*i<=lim;i++)if(!s[i])for(let j=i*i;j<=lim;j+=i)s[j]=1;SV=s;return s};
def(N,'primepi',x=>{req(x<=2e7,'x ≤ 20 000 000');const s=sieve(Math.max(100,floor(x)));let c=0;for(let i=2;i<=x;i++)if(!s[i])c++;return c},'primepi(x)','number of primes ≤ x');
def(N,'prime',n=>{nonneg(n,'prime');req(n>=1&&n<=1e6,'1 ≤ n ≤ 1 000 000');const lim=n<6?15:ceil(n*(log(n)+log(log(n))))+10;const s=sieve(lim);let c=0;for(let i=2;;i++)if(!s[i]&&++c===n)return i},'prime(n)','n-th prime');al('nthprime','prime');
def(N,'factor',n=>{const m=fmap(n);if(abs(n)<2)return String(n);return (n<0?'−':'')+[...m].map(([p,e])=>p+(e>1?String(e).replace(/\d/g,d=>SUPD[d]):'')).join('·')},'factor(n)','prime factorization (text)');
def(N,'primefactors',n=>factorize(n),'primefactors(n)','list of prime factors');def(N,'divisors',n=>{req(isInt(n)&&n>0&&n<=1e12,'1 ≤ n ≤ 10¹²');const d=[];for(let i=1;i*i<=n;i++)if(n%i===0){d.push(i);if(i*i!==n)d.push(n/i)}return d.sort((a,b)=>a-b)},'divisors(n)','list of divisors');
def(N,'totient',n=>{let r=n;for(const p of fmap(n).keys())r=r/p*(p-1);return r},'totient(n)',"Euler's φ(n)");al('phi_e','totient');
def(N,'sigma',(n,k=1)=>{let r=1;for(const [p,e] of fmap(n)){if(k===0)r*=e+1;else r*=(p**(k*(e+1))-1)/(p**k-1)}return r},'sigma(n[, k])','sum of k-th powers of divisors');
def(N,'numdivisors',n=>{let r=1;for(const e of fmap(n).values())r*=e+1;return r},'numdivisors(n)','number of divisors τ(n)');
def(N,'mobius',n=>{if(n===1)return 1;const m=fmap(n);for(const e of m.values())if(e>1)return 0;return m.size%2?-1:1},'mobius(n)','Möbius μ(n)');
def(N,'liouville',n=>factorize(n).length%2?-1:1,'liouville(n)','Liouville λ(n)');def(N,'omega',n=>fmap(n).size,'omega(n)','number of distinct prime factors');def(N,'bigomega',n=>factorize(n).length,'bigomega(n)','prime factors with multiplicity');
def(N,'radical',n=>[...fmap(n).keys()].reduce((a,b)=>a*b,1),'radical(n)','product of distinct primes');def(N,'lpf',n=>{const f=factorize(n);return f[f.length-1]||1},'lpf(n)','largest prime factor');def(N,'spf',n=>factorize(n)[0]||1,'spf(n)','smallest prime factor');
const aliq=n=>{let s=0;for(let i=1;i*i<=n;i++)if(n%i===0){s+=i;if(i*i!==n&&i!==1)s+=n/i}return n===1?0:s};
def(N,'aliquot',aliq,'aliquot(n)','sum of proper divisors');def(N,'isperfect',n=>+(n>1&&aliq(n)===n),'isperfect(n)','1 if perfect number');def(N,'isabundant',n=>+(aliq(n)>n),'isabundant(n)','1 if abundant');def(N,'isdeficient',n=>+(aliq(n)<n),'isdeficient(n)','1 if deficient');
def(N,'issquarefree',n=>{for(const e of fmap(n).values())if(e>1)return 0;return 1},'issquarefree(n)','1 if square-free');def(N,'issquare',n=>{const r=round(sqrt(n));return +(n>=0&&r*r===n)},'issquare(n)','1 if perfect square');def(N,'iscube',n=>{const r=round(Math.cbrt(n));return +(r*r*r===n)},'iscube(n)','1 if perfect cube');
def(N,'ispower',n=>{if(n<4)return +(n===1);for(let b=2;b<=log2(n)+1;b++){const r=round(n**(1/b));if(r**b===n)return 1}return 0},'ispower(n)','1 if perfect power');def(N,'istriangular',n=>{const k=round((sqrt(8*n+1)-1)/2);return +(k*(k+1)/2===n)},'istriangular(n)','1 if triangular number');
def(N,'isfib',n=>{const s=x=>{const r=round(sqrt(x));return r*r===x};return +(n>=0&&(s(5*n*n+4)||s(5*n*n-4)))},'isfib(n)','1 if Fibonacci number');
def(N,'ispalindrome',(n,b=10)=>{const s=abs(n).toString(b);return +(s===[...s].reverse().join(''))},'ispalindrome(n[, base])','1 if digits form palindrome');
def(N,'digitsum',(n,b=10)=>[...abs(trunc(n)).toString(b)].reduce((s,c)=>s+parseInt(c,b),0),'digitsum(n[, base])','sum of digits');def(N,'digitcount',(n,b=10)=>abs(trunc(n)).toString(b).length,'digitcount(n[, base])','number of digits');
def(N,'digitalroot',n=>n===0?0:1+(abs(n)-1)%9,'digitalroot(n)','repeated digit sum');def(N,'reversenum',n=>sign(n)*+[...String(abs(trunc(n)))].reverse().join(''),'reversenum(n)','reverse digits');
def(N,'digitprod',n=>[...String(abs(trunc(n)))].reduce((p,c)=>p*+c,1),'digitprod(n)','product of digits');def(N,'nthdigit',(n,k)=>{const s=String(abs(trunc(n)));return +s[s.length-k]||0},'nthdigit(n, k)','k-th digit from right');
def(N,'modinv',(a,m)=>{let [g,x]=egcd(a,m);req(g===1,'brak odwrotności (NWD ≠ 1)');return ((x%m)+m)%m},'modinv(a, m)','modular inverse a⁻¹ mod m');
function egcd(a,b){let [or,r]=[a,b],[os,s]=[1,0],[ot,t]=[0,1];while(r){const q=floor(or/r);[or,r]=[r,or-q*r];[os,s]=[s,os-q*s];[ot,t]=[t,ot-q*t]}return [or,os,ot]}
def(N,'egcd',(a,b)=>egcd(a,b),'egcd(a, b)','[gcd, x, y] with ax + by = gcd');
def(N,'crt',(r1,m1,r2,m2)=>{const [g,p]=egcd(m1,m2);req((r2-r1)%g===0,'brak rozwiązania');const l=m1/g*m2;let x=(r1+(((r2-r1)/g*p)%(m2/g))*m1)%l;return (x+l)%l},'crt(r1, m1, r2, m2)','Chinese remainder theorem');
def(N,'jacobi',(a,n)=>{req(n>0&&n%2===1,'n nieparzyste > 0');a=((a%n)+n)%n;let t=1;while(a){while(a%2===0){a/=2;const r=n%8;if(r===3||r===5)t=-t}[a,n]=[n,a];if(a%4===3&&n%4===3)t=-t;a%=n}return n===1?t:0},'jacobi(a, n)','Jacobi symbol');al('legendresym','jacobi');
def(N,'carmichael',n=>{let r=1;for(const [p,e] of fmap(n)){const l=p===2&&e>2?2**(e-2):(p-1)*p**(e-1);r=r/gcdN(r,l)*l}return r},'carmichael(n)','Carmichael λ(n)');
def(N,'multorder',(a,n)=>{req(gcdN(a,n)===1,'NWD(a, n) = 1');let k=1,x=a%n;while(x!==1){x=x*a%n;k++;if(k>1e7)break}return k},'multorder(a, n)','multiplicative order of a mod n');
def(N,'primroot',n=>{const t=fmap(n).size?[...fmap(n)]:[];const ph=LIB.totient.f(n),fs=[...fmap(ph).keys()];for(let g=2;g<n;g++){if(gcdN(g,n)!==1)continue;if(fs.every(p=>powmodS(g,ph/p,n)!==1))return g}throw E('brak pierwiastka pierwotnego')},'primroot(n)','smallest primitive root mod n');
def(N,'collatz',n=>{req(isInt(n)&&n>0,'n > 0');let k=0;while(n!==1){n=n%2?3*n+1:n/2;k++}return k},'collatz(n)','Collatz steps to 1');
def(N,'gcdx',(a,b)=>egcd(a,b)[1],'gcdx(a, b)','Bézout coefficient x');def(N,'coprime',(a,b)=>+(gcdN(a,b)===1),'coprime(a, b)','1 if gcd = 1');
def(N,'twinprime',n=>+(isPrime(n)&&(isPrime(n-2)||isPrime(n+2))),'istwinprime(n)','1 if twin prime');al('istwinprime','twinprime');
def(N,'mersenne',p=>2**p-1,'mersenne(p)','2ᵖ − 1');def(N,'fermatnum',n=>2**(2**n)+1,'fermatnum(n)','Fermat number 2^(2ⁿ) + 1');def(N,'repunit',n=>(10**n-1)/9,'repunit(n)','111…1 (n digits)');
def(N,'goldbach',n=>{req(n>2&&n%2===0,'n parzyste > 2');for(let p=2;p<=n/2;p++)if(isPrime(p)&&isPrime(n-p))return [p,n-p];return []},'goldbach(n)','pair of primes summing to n');
def(N,'tobase',(n,b)=>{req(b>=2&&b<=36,'2 ≤ base ≤ 36');return (n<0?'-':'')+abs(trunc(n)).toString(b).toUpperCase()},'tobase(n, b)','n written in base b (text)');
def(N,'frombase',(digits,b)=>parseInt(String(digits),b),'frombase(n, b)','read decimal-written digits as base b');
def(N,'roman',n=>{req(isInt(n)&&n>0&&n<4000,'1 … 3999');const v=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];let s='';for(const [a,r] of v)while(n>=a){s+=r;n-=a}return s},'roman(n)','Roman numerals (text)');

/* ---------- kombinatoryka i ciągi ---------- */
const K='comb';
const binom=(n,k)=>{if(k<0||k>n)return 0;k=min(k,n-k);let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return round(r)};
def(K,'comb',(n,k)=>{nonneg(n,'comb');nonneg(k,'comb');return binom(n,k)},'comb(n, k)','combinations (Python math.comb)');def(K,'perm',(n,k=n)=>{nonneg(n,'perm');let r=1;for(let i=0;i<k;i++)r*=n-i;return k>n?0:r},'perm(n[, k])','permutations (math.perm)');
def(K,'binomial',(x,k)=>{let r=1;for(let i=0;i<k;i++)r*=(x-i)/(i+1);return r},'binomial(x, k)','generalized binomial coefficient');def(K,'multichoose',(n,k)=>binom(n+k-1,k),'multichoose(n, k)','combinations with repetition');
def(K,'factorial',n=>{nonneg(n,'factorial');return gamma(n+1)},'factorial(n)','n!');def(K,'fact2',n=>{nonneg(n,'fact2');let r=1;for(let i=n;i>1;i-=2)r*=i;return r},'fact2(n)','double factorial n!!');def(K,'subfactorial',n=>{nonneg(n,'subfactorial');let a=1,b=0;if(n===0)return 1;for(let i=2;i<=n;i++)[a,b]=[b,(i-1)*(a+b)];return b},'subfactorial(n)','derangements !n');al('derangements','subfactorial');
def(K,'superfactorial',n=>{let r=1;for(let i=1;i<=n;i++)r*=gamma(i+1);return r},'superfactorial(n)','product of factorials');def(K,'hyperfactorial',n=>{let r=1;for(let i=1;i<=n;i++)r*=i**i;return r},'hyperfactorial(n)','∏ kᵏ');def(K,'primorial',n=>{let r=1;for(let i=2;i<=n;i++)if(isPrime(i))r*=i;return r},'primorial(n)','product of primes ≤ n');
def(K,'rising',(x,n)=>{let r=1;for(let i=0;i<n;i++)r*=x+i;return r},'rising(x, n)','rising factorial (Pochhammer)');al('pochhammer','rising');def(K,'falling',(x,n)=>{let r=1;for(let i=0;i<n;i++)r*=x-i;return r},'falling(x, n)','falling factorial');
def(K,'multinomial',(...a)=>{a=V(a);let s=0,r=1;for(const k of a){for(let i=1;i<=k;i++){s++;r=r*s/i}}return round(r)},'multinomial(k1, k2, …)','multinomial coefficient',1);
const ST1={},ST2={};
def(K,'stirling1',(n,k)=>{const f=(n,k)=>{if(n===k)return 1;if(k===0||k>n)return 0;const key=n+','+k;return ST1[key]??=(n-1)*f(n-1,k)+f(n-1,k-1)};return f(n,k)},'stirling1(n, k)','unsigned Stirling numbers of the 1st kind');
def(K,'stirling2',(n,k)=>{const f=(n,k)=>{if(n===k)return 1;if(k===0||k>n)return 0;const key=n+','+k;return ST2[key]??=k*f(n-1,k)+f(n-1,k-1)};return f(n,k)},'stirling2(n, k)','Stirling numbers of the 2nd kind');
def(K,'bell',n=>{let row=[1];for(let i=0;i<n;i++){const nr=[row[row.length-1]];for(const v of row)nr.push(nr[nr.length-1]+v);row=nr}return row[0]},'bell(n)','Bell number');
def(K,'lah',(n,k)=>k<1||k>n?0:binom(n-1,k-1)*gamma(n+1)/gamma(k+1),'lah(n, k)','Lah number');
def(K,'catalan',n=>binom(2*n,n)/(n+1),'catalan(n)','Catalan number');def(K,'motzkin',n=>{let a=1,b=1;if(n<2)return 1;for(let i=2;i<=n;i++)[a,b]=[b,((2*i+1)*b+(3*i-3)*a)/(i+2)];return round(b)},'motzkin(n)','Motzkin number');
def(K,'schroder',n=>{const s=[1,2];for(let i=2;i<=n;i++)s.push((3*(2*i-1)*s[i-1]-(i-2)*s[i-2])/(i+1));return round(s[n])},'schroder(n)','large Schröder number');
def(K,'partitions',n=>{nonneg(n,'partitions');const p=[1];for(let i=1;i<=n;i++){let s=0;for(let k=1;;k++){const g1=k*(3*k-1)/2,g2=k*(3*k+1)/2;if(g1>i)break;const sg=k%2?1:-1;s+=sg*p[i-g1];if(g2<=i)s+=sg*p[i-g2]}p.push(s)}return p[n]},'partitions(n)','number of integer partitions p(n)');
def(K,'compositions',n=>n<1?+(n===0):2**(n-1),'compositions(n)','number of compositions');def(K,'derangeprob',n=>LIB.subfactorial.f(n)/gamma(n+1),'derangeprob(n)','probability of a derangement');
def(K,'eulerian',(n,k)=>{let s=0;for(let j=0;j<=k;j++)s+=(j%2?-1:1)*binom(n+1,j)*(k+1-j)**n;return round(s)},'eulerian(n, k)','Eulerian number');
const S='seq';
const linrec=(a,b,c,d)=>n=>{let x=a,y=b;if(n===0)return x;for(let i=1;i<n;i++)[x,y]=[y,c*y+d*x];return y};
def(S,'fib',n=>{if(n<0)return (n%2?1:-1)*LIB.fib.f(-n);if(n>75)return round(((1+sqrt(5))/2)**n/sqrt(5));return linrec(0,1,1,1)(n)},'fib(n)','Fibonacci number Fₙ');al('fibonacci','fib');
def(S,'lucas',n=>linrec(2,1,1,1)(n),'lucas(n)','Lucas number Lₙ');def(S,'pell',n=>linrec(0,1,2,1)(n),'pell(n)','Pell number');def(S,'pelllucas',n=>linrec(2,2,2,1)(n),'pelllucas(n)','Pell–Lucas number');def(S,'jacobsthal',n=>linrec(0,1,1,2)(n),'jacobsthal(n)','Jacobsthal number');
def(S,'tribonacci',n=>{let a=0,b=0,c=1;if(n<2)return 0;for(let i=2;i<n;i++)[a,b,c]=[b,c,a+b+c];return c},'tribonacci(n)','Tribonacci number');def(S,'padovan',n=>{let a=1,b=1,c=1;for(let i=0;i<n;i++)[a,b,c]=[b,c,a+b];return a},'padovan(n)','Padovan number');def(S,'perrin',n=>{let a=3,b=0,c=2;for(let i=0;i<n;i++)[a,b,c]=[b,c,a+b];return a},'perrin(n)','Perrin number');
def(S,'harmonic',(n,m=1)=>{let s=0;for(let k=1;k<=n;k++)s+=1/k**m;return s},'harmonic(n[, m])','harmonic number Hₙ');
def(S,'bernoulli',n=>{nonneg(n,'bernoulli');if(n===1)return -0.5;if(n%2)return 0;if(n>=2)return (n%4===0?-1:1)*2*gamma(n+1)*zeta(n)/(2*PI)**n;const a=[];for(let m=0;m<=n;m++){a[m]=1/(m+1);for(let j=m;j>=1;j--)a[j-1]=j*(a[j-1]-a[j])}return a[0]},'bernoulli(n)','Bernoulli number Bₙ');
def(S,'eulernum',n=>{if(n%2)return 0;const E=[1];for(let m=2;m<=n;m+=2){let s=0;for(let k=0;k<m;k+=2)s+=binom(m,k)*E[k/2];E.push(-s)}return E[n/2]},'eulernum(n)','Euler number Eₙ');
def(S,'triangular',n=>n*(n+1)/2,'triangular(n)','triangular number');def(S,'pentagonal',n=>n*(3*n-1)/2,'pentagonal(n)','pentagonal number');def(S,'hexagonal',n=>n*(2*n-1),'hexagonal(n)','hexagonal number');def(S,'heptagonal',n=>n*(5*n-3)/2,'heptagonal(n)','heptagonal number');def(S,'octagonal',n=>n*(3*n-2),'octagonal(n)','octagonal number');
def(S,'polygonal',(s,n)=>((s-2)*n*n-(s-4)*n)/2,'polygonal(s, n)','s-gonal number');def(S,'centeredpoly',(s,n)=>s*n*(n-1)/2+1,'centeredpoly(s, n)','centered polygonal number');def(S,'tetrahedral',n=>n*(n+1)*(n+2)/6,'tetrahedral(n)','tetrahedral number');def(S,'sqpyramidal',n=>n*(n+1)*(2*n+1)/6,'sqpyramidal(n)','square pyramidal number');
def(S,'octahedral',n=>n*(2*n*n+1)/3,'octahedral(n)','octahedral number');def(S,'starnum',n=>6*n*(n-1)+1,'starnum(n)','star number');def(S,'pronic',n=>n*(n+1),'pronic(n)','pronic number n(n+1)');def(S,'cubenum',n=>n**3,'cubenum(n)','cube number');
def(S,'arith',(a,d,n)=>a+(n-1)*d,'arith(a1, d, n)','n-th term of arithmetic sequence');def(S,'arithsum',(a,d,n)=>n*(2*a+(n-1)*d)/2,'arithsum(a1, d, n)','sum of arithmetic sequence');
def(S,'geom',(a,r,n)=>a*r**(n-1),'geom(a1, r, n)','n-th term of geometric sequence');def(S,'geomsum',(a,r,n)=>r===1?a*n:a*(1-r**n)/(1-r),'geomsum(a1, r, n)','sum of geometric sequence');def(S,'geomseries',(a,r)=>{req(abs(r)<1,'|r| < 1');return a/(1-r)},'geomseries(a, r)','infinite geometric series');
def(S,'sumpow',(n,p)=>{let s=0;for(let k=1;k<=n;k++)s+=k**p;return s},'sumpow(n, p)','1ᵖ + 2ᵖ + … + nᵖ');def(S,'sylvester',n=>{let s=2;for(let i=0;i<n;i++)s=s*s-s+1;return s},'sylvester(n)','Sylvester sequence');
def(S,'lookandsay',n=>{let s='1';for(let i=1;i<n;i++)s=s.replace(/(\d)\1*/g,m=>m.length+m[0]);return +s},'lookandsay(n)','look-and-say term');def(S,'recaman',n=>{const seen=new Set([0]);let a=0;for(let i=1;i<=n;i++){const b=a-i;a=b>0&&!seen.has(b)?b:a+i;seen.add(a)}return a},'recaman(n)','Recamán sequence');

/* ---------- funkcje specjalne ---------- */
const P='special';
def(P,'lgamma',lgamma,'lgamma(x)','ln|Γ(x)|');def(P,'rgamma',x=>isInt(x)&&x<=0?0:1/gamma(x),'rgamma(x)','1/Γ(x)');def(P,'beta',(a,b)=>exp(lgamma(a)+lgamma(b)-lgamma(a+b))*(gamma(a)*gamma(b)/gamma(a+b)<0?-1:1),'beta(a, b)','beta function B(a, b)');
def(P,'betainc',(x,a,b)=>betainc(x,a,b),'betainc(x, a, b)','regularized incomplete beta Iₓ(a, b)');def(P,'gammainc',(a,x)=>gammaP(a,x),'gammainc(a, x)','regularized lower incomplete gamma P(a, x)');def(P,'gammaincc',(a,x)=>gammaQ(a,x),'gammaincc(a, x)','regularized upper incomplete gamma Q(a, x)');
def(P,'lowergamma',(a,x)=>gammaP(a,x)*gamma(a),'lowergamma(a, x)','lower incomplete gamma γ(a, x)');def(P,'uppergamma',(a,x)=>gammaQ(a,x)*gamma(a),'uppergamma(a, x)','upper incomplete gamma Γ(a, x)');
def(P,'digamma',digamma,'digamma(x)','digamma ψ(x)');def(P,'trigamma',x=>polygamma(1,x),'trigamma(x)','trigamma ψ₁(x)');def(P,'polygamma',(n,x)=>polygamma(n,x),'polygamma(n, x)','polygamma ψ⁽ⁿ⁾(x)');
def(P,'zeta',zeta,'zeta(s)','Riemann zeta ζ(s)');def(P,'eta',s=>s===1?Math.LN2:s>0?eta(s):(1-2**(1-s))*zeta(s),'eta(s)','Dirichlet eta η(s)');def(P,'hurwitz',(s,a)=>{req(s>1&&a>0,'s > 1, a > 0');let r=0;const M=30;for(let k=0;k<M;k++)r+=pow(a+k,-s);const y=a+M;return r+pow(y,1-s)/(s-1)+pow(y,-s)/2+s*pow(y,-s-1)/12-s*(s+1)*(s+2)*pow(y,-s-3)/720},'hurwitz(s, a)','Hurwitz zeta ζ(s, a)');
def(P,'polylog',(s,z)=>{req(abs(z)<1||(z===1&&s>1),'|z| < 1');if(z===1)return zeta(s);let r=0,t=1;for(let k=1;k<3000;k++){t*=z;const d=t/pow(k,s);r+=d;if(abs(d)<1e-17*abs(r))break}return r},'polylog(s, z)','polylogarithm Liₛ(z)');
def(P,'besselj',(n,x)=>besselJ(n,x),'besselj(n, x)','Bessel Jₙ(x)');def(P,'bessely',(n,x)=>besselY(n,x),'bessely(n, x)','Bessel Yₙ(x)');def(P,'besseli',(n,x)=>besselI(n,x),'besseli(n, x)','modified Bessel Iₙ(x)');def(P,'besselk',(n,x)=>besselK(n,x),'besselk(n, x)','modified Bessel Kₙ(x)');
def(P,'j0',x=>besselJ(0,x),'j0(x)','Bessel J₀');def(P,'j1',x=>besselJ(1,x),'j1(x)','Bessel J₁');def(P,'y0',x=>besselY(0,x),'y0(x)','Bessel Y₀');def(P,'y1',x=>besselY(1,x),'y1(x)','Bessel Y₁');def(P,'i0',x=>besselI(0,x),'i0(x)','modified Bessel I₀');def(P,'i1',x=>besselI(1,x),'i1(x)','modified Bessel I₁');def(P,'k0',x=>besselK(0,x),'k0(x)','modified Bessel K₀');def(P,'k1',x=>besselK(1,x),'k1(x)','modified Bessel K₁');
def(P,'sphjn',(n,x)=>{req(x!==0||n===0,'x ≠ 0');if(x===0)return 1;let a=sin(x)/x,b=sin(x)/(x*x)-cos(x)/x;if(n===0)return a;for(let k=1;k<n;k++)[a,b]=[b,(2*k+1)/x*b-a];return b},'sphjn(n, x)','spherical Bessel jₙ(x)');
def(P,'sphyn',(n,x)=>{req(x!==0,'x ≠ 0');let a=-cos(x)/x,b=-cos(x)/(x*x)-sin(x)/x;if(n===0)return a;for(let k=1;k<n;k++)[a,b]=[b,(2*k+1)/x*b-a];return b},'sphyn(n, x)','spherical Bessel yₙ(x)');
def(P,'airyai',x=>airy(x)[0],'airyai(x)','Airy Ai(x)');def(P,'airybi',x=>airy(x)[1],'airybi(x)','Airy Bi(x)');
def(P,'ei',ei,'ei(x)','exponential integral Ei(x)');def(P,'e1',x=>{req(x>0,'x > 0');return -ei(-x)},'e1(x)','exponential integral E₁(x)');def(P,'li',x=>{req(x>0&&x!==1,'x > 0, x ≠ 1');return ei(log(x))},'li(x)','logarithmic integral');def(P,'Li',x=>ei(log(x))-ei(log(2)),'Li(x)','offset logarithmic integral');
def(P,'expn',(n,x)=>{req(x>0,'x > 0');if(n===0)return exp(-x)/x;let e=-ei(-x);for(let k=1;k<n;k++)e=(exp(-x)-x*e)/k;return e},'expn(n, x)','generalized exponential integral Eₙ(x)');
def(P,'si',Si,'si(x)','sine integral Si(x)');def(P,'ci',Ci,'ci(x)','cosine integral Ci(x)');def(P,'shi',x=>adapt(t=>t===0?1:sinh(t)/t,0,x,1e-13),'shi(x)','hyperbolic sine integral');def(P,'chi',x=>EG+log(x)+adapt(t=>t===0?0:(cosh(t)-1)/t,0,x,1e-13),'chi(x)','hyperbolic cosine integral');
def(P,'fresnels',x=>fresnel(x,sin),'fresnels(x)','Fresnel S(x)');def(P,'fresnelc',x=>fresnel(x,cos),'fresnelc(x)','Fresnel C(x)');
def(P,'erfinv',y=>{req(y>-1&&y<1,'y ∈ (−1, 1)');return ninv((y+1)/2)/Math.SQRT2},'erfinv(y)','inverse error function');def(P,'erfcinv',y=>{req(y>0&&y<2,'y ∈ (0, 2)');return ninv(1-y/2)/Math.SQRT2},'erfcinv(y)','inverse complementary error function');
def(P,'erfi',erfi,'erfi(x)','imaginary error function');def(P,'dawson',dawson,'dawson(x)','Dawson function F(x)');def(P,'erfcx',x=>x<25?exp(x*x)*erfc(x):1/(x*sqrt(PI))*(1-1/(2*x*x)),'erfcx(x)','scaled erfc eˣ²·erfc(x)');
def(P,'lambertw',(x,k=0)=>lambertW(x,k),'lambertw(x[, k])','Lambert W (k = 0 or −1)');def(P,'wrightomega',x=>lambertW(exp(x)),'wrightomega(x)','Wright omega');
def(P,'ellipk',k=>ellipK(k),'ellipk(k)','complete elliptic integral K(k)');def(P,'ellipe',k=>ellipE(k),'ellipe(k)','complete elliptic integral E(k)');
def(P,'ellipf',(phi,k)=>adapt(t=>1/sqrt(1-k*k*sin(t)**2),0,phi,1e-13),'ellipf(φ, k)','incomplete elliptic integral F(φ, k)');def(P,'ellipeinc',(phi,k)=>adapt(t=>sqrt(1-k*k*sin(t)**2),0,phi,1e-13),'ellipeinc(φ, k)','incomplete elliptic integral E(φ, k)');
def(P,'agm',(a,b)=>agm(a,b),'agm(a, b)','arithmetic–geometric mean');
def(P,'struve0',x=>2/PI*adapt(t=>sin(x*cos(t)),0,PI/2,1e-13),'struve0(x)','Struve H₀(x)');def(P,'struve1',x=>2*x/PI*adapt(t=>sin(x*cos(t))*sin(t)**2,0,PI/2,1e-13),'struve1(x)','Struve H₁(x)');
def(P,'owenst',(h,a)=>adapt(x=>exp(-h*h*(1+x*x)/2)/(1+x*x),0,a,1e-14)/(2*PI),'owenst(h, a)',"Owen's T function");
def(P,'clausen',x=>adapt(t=>t===0?0:-log(abs(2*sin(t/2))),0,x,1e-12),'clausen(x)','Clausen function Cl₂(x)');
def(P,'debye1',x=>x===0?1:adapt(t=>t===0?1:t/(exp(t)-1),0,x,1e-13)/x,'debye1(x)','Debye function D₁(x)');
def(P,'kelvinber',x=>{let s=0,t=1;for(let k=0;k<200;k++){s+=t*(k%2?-1:1);t*=(x/2)**4/(((2*k+1)*(2*k+2))**2);if(abs(t)<1e-17)break}return s},'kelvinber(x)','Kelvin function ber(x)');
def(P,'gaussian',(x,mu=0,s=1)=>exp(-((x-mu)**2)/(2*s*s)),'gaussian(x[, μ, σ])','Gaussian bell (peak 1)');def(P,'lorentzian',(x,x0=0,g=1)=>g*g/((x-x0)**2+g*g),'lorentzian(x[, x0, γ])','Lorentzian (peak 1)');

/* ---------- wielomiany ortogonalne ---------- */
const O='poly';
const rec3=(p0,p1,next)=>(n,x)=>{nonneg(n,'n');if(n===0)return p0(x);let a=p0(x),b=p1(x);for(let k=1;k<n;k++)[a,b]=[b,next(k,x,a,b)];return b};
def(O,'legendre',rec3(()=>1,x=>x,(k,x,a,b)=>((2*k+1)*x*b-k*a)/(k+1)),'legendre(n, x)','Legendre polynomial Pₙ(x)');
def(O,'hermite',rec3(()=>1,x=>2*x,(k,x,a,b)=>2*x*b-2*k*a),'hermite(n, x)','Hermite (physicists) Hₙ(x)');def(O,'hermitee',rec3(()=>1,x=>x,(k,x,a,b)=>x*b-k*a),'hermitee(n, x)','Hermite (probabilists) Heₙ(x)');
def(O,'laguerre',rec3(()=>1,x=>1-x,(k,x,a,b)=>((2*k+1-x)*b-k*a)/(k+1)),'laguerre(n, x)','Laguerre Lₙ(x)');
def(O,'genlaguerre',(n,al_,x)=>rec3(()=>1,x=>1+al_-x,(k,x,a,b)=>((2*k+1+al_-x)*b-(k+al_)*a)/(k+1))(n,x),'genlaguerre(n, α, x)','generalized Laguerre');
def(O,'chebyshevt',(n,x)=>abs(x)<=1?cos(n*acos(x)):rec3(()=>1,x=>x,(k,x,a,b)=>2*x*b-a)(n,x),'chebyshevt(n, x)','Chebyshev Tₙ(x)');def(O,'chebyshevu',rec3(()=>1,x=>2*x,(k,x,a,b)=>2*x*b-a),'chebyshevu(n, x)','Chebyshev Uₙ(x)');
def(O,'gegenbauer',(n,al_,x)=>rec3(()=>1,x=>2*al_*x,(k,x,a,b)=>(2*x*(k+al_)*b-(k+2*al_-1)*a)/(k+1))(n,x),'gegenbauer(n, α, x)','Gegenbauer Cₙ⁽ᵅ⁾(x)');
def(O,'assoclegendre',(l,m,x)=>{req(abs(x)<=1&&m>=0&&m<=l,'0 ≤ m ≤ l, |x| ≤ 1');let pmm=1;const s=sqrt((1-x)*(1+x));let f=1;for(let i=1;i<=m;i++){pmm*=-f*s;f+=2}if(l===m)return pmm;let pm1=x*(2*m+1)*pmm;if(l===m+1)return pm1;let pl=0;for(let ll=m+2;ll<=l;ll++){pl=(x*(2*ll-1)*pm1-(ll+m-1)*pmm)/(ll-m);pmm=pm1;pm1=pl}return pl},'assoclegendre(l, m, x)','associated Legendre Pₗᵐ(x)');
def(O,'bernpoly',(n,x)=>{let s=0;for(let k=0;k<=n;k++)s+=binom(n,k)*LIB.bernoulli.f(k)*x**(n-k);return n>=1?s+(n>=1?0:0):s},'bernpoly(n, x)','Bernoulli polynomial');
def(O,'polyval',(...a)=>{a=V(a);const x=a.pop();return a.reduce((s,c)=>s*x+c,0)},'polyval(c₀…cₙ, x)','evaluate polynomial (highest first), last arg x',1);

/* ---------- statystyka opisowa (listy) ---------- */
const D='stat';
const srt=a=>[...a].sort((x,y)=>x-y);const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
const q7=(s,p)=>{const i=(s.length-1)*p,lo=floor(i),hi=ceil(i);return s[lo]+(s[hi]-s[lo])*(i-lo)};
const ss=a=>{const m=mean(a);return a.reduce((s,v)=>s+(v-m)**2,0)};
const nn=(a,k=1,f='')=>{a=V(a);req(a.length>=k,(f||'funkcja')+': za mało danych');return a};
const dd=(n,f,a,d)=>def(D,n,(...x)=>f(nn(x,n.includes('var')||n.includes('stdev')||n==='sem'?2:1,n)),a||n+'(a, b, …)',d,1);
dd('total',a=>a.reduce((s,v)=>s+v,0),0,'sum of values');dd('count',a=>a.length,0,'number of values');dd('product',a=>a.reduce((s,v)=>s*v,1),0,'product of values');
dd('fmean',mean,0,'arithmetic mean');dd('geomean',a=>{req(a.every(v=>v>0),'wartości > 0');return exp(mean(a.map(log)))},0,'geometric mean');dd('harmmean',a=>{req(a.every(v=>v>0),'wartości > 0');return a.length/a.reduce((s,v)=>s+1/v,0)},0,'harmonic mean');
dd('rms',a=>sqrt(mean(a.map(v=>v*v))),0,'root mean square');dd('cubicmean',a=>Math.cbrt(mean(a.map(v=>v**3))),0,'cubic mean');dd('midrange',a=>(min(...a)+max(...a))/2,0,'(min + max)/2');dd('spread',a=>max(...a)-min(...a),0,'range max − min');
dd('variance',a=>ss(a)/(a.length-1),0,'sample variance s²');dd('pvariance',a=>ss(a)/a.length,0,'population variance σ²');dd('stdev',a=>sqrt(ss(a)/(a.length-1)),0,'sample standard deviation s');dd('pstdev',a=>sqrt(ss(a)/a.length),0,'population standard deviation σ');
dd('sem',a=>sqrt(ss(a)/(a.length-1)/a.length),0,'standard error of the mean');dd('cv',a=>sqrt(ss(a)/(a.length-1))/mean(a),0,'coefficient of variation');
dd('mad',a=>mean(a.map(v=>abs(v-mean(a)))),0,'mean absolute deviation');dd('medad',a=>{const m=q7(srt(a),.5);return q7(srt(a.map(v=>abs(v-m))),.5)},0,'median absolute deviation');
dd('skew',a=>{const m=mean(a),s=sqrt(ss(a)/a.length);return mean(a.map(v=>((v-m)/s)**3))},0,'skewness (population)');dd('kurt',a=>{const m=mean(a),s=sqrt(ss(a)/a.length);return mean(a.map(v=>((v-m)/s)**4))-3},0,'excess kurtosis');
dd('median_low',a=>{const s=srt(a);return s[floor((s.length-1)/2)]},0,'low median');dd('median_high',a=>{const s=srt(a);return s[floor(s.length/2)]},0,'high median');
dd('mode',a=>{const m=new Map();a.forEach(v=>m.set(v,(m.get(v)||0)+1));let best=a[0],c=0;for(const [k,v] of m)if(v>c){c=v;best=k}return best},0,'most common value');dd('multimode',a=>{const m=new Map();a.forEach(v=>m.set(v,(m.get(v)||0)+1));const mx=max(...m.values());return [...m].filter(e=>e[1]===mx).map(e=>e[0])},0,'all most common values');
dd('q1',a=>q7(srt(a),.25),0,'first quartile');dd('q3',a=>q7(srt(a),.75),0,'third quartile');dd('iqr',a=>{const s=srt(a);return q7(s,.75)-q7(s,.25)},0,'interquartile range');
dd('sumsq',a=>a.reduce((s,v)=>s+v*v,0),0,'sum of squares');dd('devsq',ss,0,'sum of squared deviations');dd('sorted',srt,0,'sorted list');dd('reversed',a=>[...a].reverse(),0,'reversed list');dd('unique',a=>[...new Set(a)],0,'distinct values');
dd('cumsum',a=>{let s=0;return a.map(v=>s+=v)},0,'cumulative sums');dd('cumprod',a=>{let s=1;return a.map(v=>s*=v)},0,'cumulative products');dd('diffs',a=>a.slice(1).map((v,i)=>v-a[i]),0,'consecutive differences');
dd('normalize',a=>{const lo=min(...a),hi=max(...a);return a.map(v=>(v-lo)/(hi-lo))},0,'scale to [0, 1]');dd('zscores',a=>{const m=mean(a),s=sqrt(ss(a)/(a.length-1));return a.map(v=>(v-m)/s)},0,'standard scores');
dd('softmax',a=>{const m=max(...a),e=a.map(v=>exp(v-m)),s=e.reduce((x,y)=>x+y,0);return e.map(v=>v/s)},0,'softmax');dd('len',a=>a.length,'len(list)','length of list');dd('argmax',a=>a.indexOf(max(...a)),0,'index of maximum');dd('argmin',a=>a.indexOf(min(...a)),0,'index of minimum');
dd('trimmean10',a=>{const s=srt(a),k=floor(s.length*0.1);return mean(s.slice(k,s.length-k))},0,'10% trimmed mean');dd('entropy',a=>{const s=a.reduce((x,y)=>x+y,0);return -a.reduce((h,v)=>v>0?h+v/s*log2(v/s):h,0)},0,'Shannon entropy (bits) of weights');
def(D,'percentile',(p,...a)=>q7(srt(V(a)),p/100),'percentile(p, a, b, …)','p-th percentile',1);def(D,'quantile',(p,...a)=>q7(srt(V(a)),p),'quantile(p, a, b, …)','p-quantile (0…1)',1);def(D,'trimmean',(p,...a)=>{const s=srt(V(a)),k=floor(s.length*p);return mean(s.slice(k,s.length-k))},'trimmean(p, a, …)','trimmed mean (fraction p each side)',1);
def(D,'wmean',(v,w)=>{v=V([v]);w=V([w]);req(v.length===w.length,'listy tej samej długości');return v.reduce((s,x,i)=>s+x*w[i],0)/w.reduce((s,x)=>s+x,0)},'wmean((v…), (w…))','weighted mean',1);
const two=(f)=>(x,y)=>{x=V([x]);y=V([y]);req(x.length===y.length&&x.length>1,'dwie listy tej samej długości');return f(x,y)};
const cov=(x,y)=>{const mx=mean(x),my=mean(y);return x.reduce((s,v,i)=>s+(v-mx)*(y[i]-my),0)/(x.length-1)};
def(D,'covariance',two(cov),'covariance((x…), (y…))','sample covariance',1);def(D,'correlation',two((x,y)=>cov(x,y)/sqrt(cov(x,x)*cov(y,y))),'correlation((x…), (y…))','Pearson correlation r',1);
def(D,'slope',two((x,y)=>cov(x,y)/cov(x,x)),'slope((x…), (y…))','linear regression slope',1);def(D,'intercept',two((x,y)=>mean(y)-cov(x,y)/cov(x,x)*mean(x)),'intercept((x…), (y…))','linear regression intercept',1);
def(D,'rsquared',two((x,y)=>(cov(x,y)/sqrt(cov(x,x)*cov(y,y)))**2),'rsquared((x…), (y…))','coefficient of determination R²',1);
def(D,'spearman',two((x,y)=>{const rk=a=>{const s=a.map((v,i)=>[v,i]).sort((p,q)=>p[0]-q[0]);const r=[];let i=0;while(i<s.length){let j=i;while(j+1<s.length&&s[j+1][0]===s[i][0])j++;for(let k=i;k<=j;k++)r[s[k][1]]=(i+j)/2+1;i=j+1}return r};const a=rk(x),b=rk(y);return cov(a,b)/sqrt(cov(a,a)*cov(b,b))}),'spearman((x…), (y…))','Spearman rank correlation',1);
def(D,'ttest1',(m0,...a)=>{a=V(a);const s=sqrt(ss(a)/(a.length-1));return (mean(a)-m0)/(s/sqrt(a.length))},'ttest1(μ0, a, b, …)','one-sample t statistic',1);def(D,'zscore',(x,m,s)=>(x-m)/s,'zscore(x, μ, σ)','standard score');
def(D,'dot',two((x,y)=>x.reduce((s,v,i)=>s+v*y[i],0)),'dot((u…), (v…))','dot product',1);

/* ---------- wektory i listy ---------- */
const W='vec';
const vv=(n,f,a,d)=>def(W,n,f,a,d,1);
vv('norm',(...a)=>hypot(...V(a)),'norm((x, y, …))','vector length');vv('unit',(...a)=>{a=V(a);const l=hypot(...a);req(l>0,'wektor zerowy');return a.map(v=>v/l)},'unit((x, y, …))','unit vector');
vv('cross',(u,v)=>{u=V([u]);v=V([v]);req(u.length===3&&v.length===3,'wektory 3D');return [u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]},'cross((u…), (v…))','cross product (3D)');
vv('vangle',(u,v)=>{u=V([u]);v=V([v]);const d=u.reduce((s,x,i)=>s+x*v[i],0);return acos(max(-1,min(1,d/(hypot(...u)*hypot(...v)))))},'vangle((u…), (v…))','angle between vectors (rad)');
vv('vadd',(u,v)=>V([u]).map((x,i)=>x+V([v])[i]),'vadd((u…), (v…))','vector sum');vv('vsub',(u,v)=>V([u]).map((x,i)=>x-V([v])[i]),'vsub((u…), (v…))','vector difference');vv('vscale',(u,k)=>V([u]).map(x=>x*k),'vscale((u…), k)','scalar multiple');
vv('proj',(u,v)=>{u=V([u]);v=V([v]);const k=u.reduce((s,x,i)=>s+x*v[i],0)/v.reduce((s,x)=>s+x*x,0);return v.map(x=>x*k)},'proj((u…), (v…))','projection of u onto v');
vv('distance',(u,v)=>{u=V([u]);v=V([v]);return hypot(...u.map((x,i)=>x-v[i]))},'distance((p…), (q…))','Euclidean distance');vv('manhattan',(u,v)=>{u=V([u]);v=V([v]);return u.reduce((s,x,i)=>s+abs(x-v[i]),0)},'manhattan((p…), (q…))','Manhattan distance');vv('chebdist',(u,v)=>{u=V([u]);v=V([v]);return max(...u.map((x,i)=>abs(x-v[i])))},'chebdist((p…), (q…))','Chebyshev distance');
vv('cosinesim',(u,v)=>{u=V([u]);v=V([v]);return u.reduce((s,x,i)=>s+x*v[i],0)/(hypot(...u)*hypot(...v))},'cosinesim((u…), (v…))','cosine similarity');vv('triple',(a,b,c)=>LIB.dot.f(a,LIB.cross.f(b,c)),'triple((a…), (b…), (c…))','scalar triple product');
vv('linspace',(a,b,n=50)=>{req(n>=2&&n<=10000,'2 ≤ n ≤ 10000');return Array.from({length:n},(_,i)=>a+(b-a)*i/(n-1))},'linspace(a, b, n)','n evenly spaced values');
vv('arange',(a,b,s=1)=>{if(b===undefined){b=a;a=0}req(s!==0&&abs((b-a)/s)<=1e5,'krok ≠ 0, ≤ 100 000 elementów');const r=[];for(let x=a;s>0?x<b-1e-12:x>b+1e-12;x+=s)r.push(+x.toPrecision(15));return r},'arange([a,] b[, step])','range of values');al('range','arange');
vv('repeat',(x,n)=>Array(n).fill(x),'repeat(x, n)','list of n copies');vv('item',(...a)=>{const k=a.pop();a=V(a);return a[k<0?a.length+k:k]},'item(list, i)','element at index i (0-based)');
vv('take',(...a)=>{const k=a.pop();return V(a).slice(0,k)},'take(list, n)','first n elements');vv('drop',(...a)=>{const k=a.pop();return V(a).slice(k)},'drop(list, n)','remove first n elements');vv('concat',(...a)=>V(a),'concat(a, b, …)','join lists');
vv('countif_gt',(...a)=>{const t=a.pop();return V(a).filter(v=>v>t).length},'countif_gt(list, t)','count values > t');vv('countif_eq',(...a)=>{const t=a.pop();return V(a).filter(v=>v===t).length},'countif_eq(list, t)','count values = t');
vv('pol2cart_x',(r,t)=>r*cos(t),'pol2cart_x(r, θ)','x from polar (rad)');vv('pol2cart_y',(r,t)=>r*sin(t),'pol2cart_y(r, θ)','y from polar (rad)');vv('cart2pol_r',(x,y)=>hypot(x,y),'cart2pol_r(x, y)','radius from Cartesian');vv('cart2pol_t',(x,y)=>atan2(y,x),'cart2pol_t(x, y)','angle from Cartesian (rad)');
vv('pol2cart',(r,t)=>[r*cos(t),r*sin(t)],'pol2cart(r, θ)','polar → (x, y)');vv('cart2pol',(x,y)=>[hypot(x,y),atan2(y,x)],'cart2pol(x, y)','Cartesian → (r, θ)');
vv('sph2cart',(r,th,ph)=>[r*sin(th)*cos(ph),r*sin(th)*sin(ph),r*cos(th)],'sph2cart(r, θ, φ)','spherical → (x, y, z)');vv('cart2sph',(x,y,z)=>{const r=hypot(x,y,z);return [r,r?acos(z/r):0,atan2(y,x)]},'cart2sph(x, y, z)','Cartesian → (r, θ, φ)');
vv('cyl2cart',(r,ph,z)=>[r*cos(ph),r*sin(ph),z],'cyl2cart(ρ, φ, z)','cylindrical → (x, y, z)');vv('midpoint',(u,v)=>V([u]).map((x,i)=>(x+V([v])[i])/2),'midpoint((p…), (q…))','midpoint');
vv('quadroots',(a,b,c)=>{req(a!==0,'a ≠ 0');const D=b*b-4*a*c;if(D<0)return [];if(D===0)return [-b/(2*a)];const q=-(b+sign(b||1)*sqrt(D))/2;return [q/a,c/q].sort((x,y)=>x-y)},'quadroots(a, b, c)','real roots of ax² + bx + c');
vv('linsolve2',(a,b,e,c,d,f)=>{const D=a*d-b*c;req(D!==0,'układ osobliwy');return [(e*d-b*f)/D,(a*f-e*c)/D]},'linsolve2(a, b, e, c, d, f)','solve ax+by=e, cx+dy=f');
vv('det2',(a,b,c,d)=>a*d-b*c,'det2(a, b, c, d)','2×2 determinant');vv('det3',(a,b,c,d,e,f,g,h,i)=>a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g),'det3(a…i)','3×3 determinant (row-wise)');

/* ---------- geometria ---------- */
const Gm='geo';const g=(n,f,a,d)=>def(Gm,n,f,a,d);
g('circlearea',r=>PI*r*r,'circlearea(r)','circle area');g('circlecirc',r=>2*PI*r,'circlecirc(r)','circle circumference');g('circleareaD',d=>PI*d*d/4,'circleareaD(d)','circle area from diameter');
g('arclength',(r,t)=>r*t,'arclength(r, θ)','arc length (θ rad)');g('sectorarea',(r,t)=>r*r*t/2,'sectorarea(r, θ)','sector area (θ rad)');g('segmentarea',(r,t)=>r*r*(t-sin(t))/2,'segmentarea(r, θ)','circular segment area');g('chordlen',(r,t)=>2*r*sin(t/2),'chordlen(r, θ)','chord length');
g('annulusarea',(R,r)=>PI*(R*R-r*r),'annulusarea(R, r)','ring area');g('ellipsearea',(a,b)=>PI*a*b,'ellipsearea(a, b)','ellipse area');
g('ellipseperim',(a,b)=>{const h=((a-b)/(a+b))**2;return PI*(a+b)*(1+3*h/(10+sqrt(4-3*h)))},'ellipseperim(a, b)','ellipse perimeter (Ramanujan)');g('eccentricity',(a,b)=>sqrt(1-min(a,b)**2/max(a,b)**2),'eccentricity(a, b)','ellipse eccentricity');
g('triarea',(b,h)=>b*h/2,'triarea(b, h)','triangle area ½bh');g('heron',(a,b,c)=>{const s=(a+b+c)/2,v=s*(s-a)*(s-b)*(s-c);req(v>=0,'nieprawidłowy trójkąt');return sqrt(v)},'heron(a, b, c)','triangle area from sides');g('triareaSAS',(a,b,C)=>a*b*sin(C)/2,'triareaSAS(a, b, γ)','area from two sides and angle (rad)');
g('triareaXY',(x1,y1,x2,y2,x3,y3)=>abs((x2-x1)*(y3-y1)-(x3-x1)*(y2-y1))/2,'triareaXY(x1, y1, x2, y2, x3, y3)','triangle area from vertices');
g('lawcos',(a,b,C)=>sqrt(a*a+b*b-2*a*b*cos(C)),'lawcos(a, b, γ)','third side (law of cosines, rad)');g('lawcosangle',(a,b,c)=>acos((a*a+b*b-c*c)/(2*a*b)),'lawcosangle(a, b, c)','angle opposite c (rad)');
g('lawsin',(a,A,B)=>a*sin(B)/sin(A),'lawsin(a, α, β)','side b from law of sines (rad)');g('pythag',(a,b)=>hypot(a,b),'pythag(a, b)','hypotenuse');g('pythagleg',(c,a)=>{req(c>=a,'c ≥ a');return sqrt(c*c-a*a)},'pythagleg(c, a)','other leg');
g('inradius',(a,b,c)=>LIB.heron.f(a,b,c)/((a+b+c)/2),'inradius(a, b, c)','inscribed circle radius');g('circumradius',(a,b,c)=>a*b*c/(4*LIB.heron.f(a,b,c)),'circumradius(a, b, c)','circumscribed circle radius');
g('equitriarea',a=>sqrt(3)/4*a*a,'equitriarea(a)','equilateral triangle area');g('equitriheight',a=>sqrt(3)/2*a,'equitriheight(a)','equilateral triangle height');
g('rectarea',(a,b)=>a*b,'rectarea(a, b)','rectangle area');g('rectperim',(a,b)=>2*(a+b),'rectperim(a, b)','rectangle perimeter');g('rectdiag',(a,b)=>hypot(a,b),'rectdiag(a, b)','rectangle diagonal');g('squarearea',a=>a*a,'squarearea(a)','square area');g('squarediag',a=>a*Math.SQRT2,'squarediag(a)','square diagonal');
g('trapezoidarea',(a,b,h)=>(a+b)*h/2,'trapezoidarea(a, b, h)','trapezoid area');g('parallelogramarea',(b,h)=>b*h,'parallelogramarea(b, h)','parallelogram area');g('rhombusarea',(d1,d2)=>d1*d2/2,'rhombusarea(d1, d2)','rhombus area');g('kitearea',(d1,d2)=>d1*d2/2,'kitearea(d1, d2)','kite area');
g('polyarea',(n,s)=>n*s*s/(4*tan(PI/n)),'polyarea(n, s)','regular polygon area');g('polyperim',(n,s)=>n*s,'polyperim(n, s)','regular polygon perimeter');g('polyapothem',(n,s)=>s/(2*tan(PI/n)),'polyapothem(n, s)','apothem');g('polycircumr',(n,s)=>s/(2*sin(PI/n)),'polycircumr(n, s)','circumradius of regular polygon');
g('polyinterior',n=>(n-2)*180/n,'polyinterior(n)','interior angle (degrees)');g('polyanglesum',n=>(n-2)*180,'polyanglesum(n)','sum of interior angles (degrees)');g('polydiagonals',n=>n*(n-3)/2,'polydiagonals(n)','number of diagonals');
g('hexarea',s=>3*sqrt(3)/2*s*s,'hexarea(s)','regular hexagon area');g('octarea',s=>2*(1+Math.SQRT2)*s*s,'octarea(s)','regular octagon area');
g('cubevol',a=>a**3,'cubevol(a)','cube volume');g('cubearea',a=>6*a*a,'cubearea(a)','cube surface');g('cubediag',a=>a*sqrt(3),'cubediag(a)','cube space diagonal');
g('cuboidvol',(a,b,c)=>a*b*c,'cuboidvol(a, b, c)','cuboid volume');g('cuboidarea',(a,b,c)=>2*(a*b+b*c+a*c),'cuboidarea(a, b, c)','cuboid surface');g('cuboiddiag',(a,b,c)=>hypot(a,b,c),'cuboiddiag(a, b, c)','cuboid diagonal');
g('spherevol',r=>4/3*PI*r**3,'spherevol(r)','sphere volume');g('spherearea',r=>4*PI*r*r,'spherearea(r)','sphere surface');g('hemispherevol',r=>2/3*PI*r**3,'hemispherevol(r)','hemisphere volume');
g('capvol',(r,h)=>PI*h*h*(3*r-h)/3,'capvol(r, h)','spherical cap volume');g('caparea',(r,h)=>2*PI*r*h,'caparea(r, h)','spherical cap surface');
g('cylvol',(r,h)=>PI*r*r*h,'cylvol(r, h)','cylinder volume');g('cylarea',(r,h)=>2*PI*r*(r+h),'cylarea(r, h)','cylinder surface');g('cyllateral',(r,h)=>2*PI*r*h,'cyllateral(r, h)','cylinder lateral surface');
g('conevol',(r,h)=>PI*r*r*h/3,'conevol(r, h)','cone volume');g('conearea',(r,h)=>PI*r*(r+hypot(r,h)),'conearea(r, h)','cone surface');g('coneslant',(r,h)=>hypot(r,h),'coneslant(r, h)','cone slant height');
g('frustumvol',(R,r,h)=>PI*h*(R*R+R*r+r*r)/3,'frustumvol(R, r, h)','cone frustum volume');g('frustumarea',(R,r,h)=>PI*(R+r)*hypot(R-r,h)+PI*(R*R+r*r),'frustumarea(R, r, h)','frustum surface');
g('pyramidvol',(A,h)=>A*h/3,'pyramidvol(base, h)','pyramid volume');g('sqpyramidvol',(a,h)=>a*a*h/3,'sqpyramidvol(a, h)','square pyramid volume');g('sqpyramidarea',(a,h)=>a*a+2*a*hypot(a/2,h),'sqpyramidarea(a, h)','square pyramid surface');
g('tetravol',a=>a**3/(6*Math.SQRT2),'tetravol(a)','regular tetrahedron volume');g('tetraarea',a=>sqrt(3)*a*a,'tetraarea(a)','tetrahedron surface');g('octavol',a=>Math.SQRT2/3*a**3,'octavol(a)','octahedron volume');
g('dodecavol',a=>(15+7*sqrt(5))/4*a**3,'dodecavol(a)','dodecahedron volume');g('icosavol',a=>5*(3+sqrt(5))/12*a**3,'icosavol(a)','icosahedron volume');
g('torusvol',(R,r)=>2*PI*PI*R*r*r,'torusvol(R, r)','torus volume');g('torusarea',(R,r)=>4*PI*PI*R*r,'torusarea(R, r)','torus surface');
g('ellipsoidvol',(a,b,c)=>4/3*PI*a*b*c,'ellipsoidvol(a, b, c)','ellipsoid volume');g('prismvol',(A,h)=>A*h,'prismvol(base, h)','prism volume');g('barrelvol',(D,d,h)=>PI*h*(2*D*D+d*d)/12,'barrelvol(D, d, h)','barrel volume (approx.)');
g('dist2',(x1,y1,x2,y2)=>hypot(x2-x1,y2-y1),'dist2(x1, y1, x2, y2)','distance between points (2D)');g('dist3',(x1,y1,z1,x2,y2,z2)=>hypot(x2-x1,y2-y1,z2-z1),'dist3(x1, y1, z1, x2, y2, z2)','distance (3D)');
g('slope2',(x1,y1,x2,y2)=>{req(x2!==x1,'linia pionowa');return (y2-y1)/(x2-x1)},'slope2(x1, y1, x2, y2)','slope of a line');g('lineangle',(x1,y1,x2,y2)=>atan2(y2-y1,x2-x1),'lineangle(x1, y1, x2, y2)','line direction (rad)');
g('pointlinedist',(a,b,c,x,y)=>abs(a*x+b*y+c)/hypot(a,b),'pointlinedist(a, b, c, x, y)','distance from (x, y) to ax+by+c=0');
g('haversine',(la1,lo1,la2,lo2,R=6371)=>{const r=PI/180,d=sin((la2-la1)*r/2)**2+cos(la1*r)*cos(la2*r)*sin((lo2-lo1)*r/2)**2;return 2*R*asin(sqrt(d))},'haversine(lat1, lon1, lat2, lon2[, R])','great-circle distance in km (degrees)');
g('bearing',(la1,lo1,la2,lo2)=>{const r=PI/180,y=sin((lo2-lo1)*r)*cos(la2*r),x=cos(la1*r)*sin(la2*r)-sin(la1*r)*cos(la2*r)*cos((lo2-lo1)*r);return (atan2(y,x)/r+360)%360},'bearing(lat1, lon1, lat2, lon2)','initial bearing (degrees)');
g('solidangle',(r,A)=>A/(r*r),'solidangle(r, area)','solid angle (sr)');g('goldenrect',a=>a*(1+sqrt(5))/2,'goldenrect(a)','golden ratio length');

G.LIBHELP={binom,isPrime,factorize,gamma,lgamma,ninv,ncdf,gammaP,betainc,mean,ss,V,q7,srt};
})(window);
/* KalkuGraf – biblioteka funkcji (część B): fizyka, chemia, finanse, daty, bity, rozkłady, Python/NumPy/SciPy, jednostki. */
(function(G){
'use strict';
const LIB=G.LIB,ARR=G.LIBARR,{def,al,req,E}=G.LIBDEF,H=G.LIBHELP,M=G.LIBMATH;
const HB=typeof BigInt==='function',BI=HB?BigInt:x=>Number(x),B1=BI(1);
function BIs(x){if(!HB&&Math.abs(x)>2147483647)throw E('za duża liczba dla tego systemu (wymaga iOS/iPadOS 14+)');return BI(x)}
const {PI,abs,sqrt,exp,log,sin,cos,tan,atan,atan2,floor,ceil,round,pow,min,max,sign,hypot,log10,log2,trunc,sinh,cosh,tanh,asin,acos}=Math;
const V=H.V,isInt=Number.isInteger;
const C0=299792458,HP=6.62607015e-34,GN=6.67430e-11,G0=9.80665,KB=1.380649e-23,NA=6.02214076e23,QE=1.602176634e-19,EPS0=8.8541878128e-12,RG=8.314462618,SB=5.670374419e-8,ME=9.1093837015e-31;

/* ---------- fizyka (SI) ---------- */
const F='phys';const p=(n,f,a,d)=>def(F,n,f,a,d);
p('kinetic',(m,v)=>m*v*v/2,'kinetic(m, v)','kinetic energy ½mv² [J]');p('potential',(m,h,g=G0)=>m*g*h,'potential(m, h[, g])','gravitational potential energy mgh');p('momentum',(m,v)=>m*v,'momentum(m, v)','momentum p = mv');
p('force',(m,a)=>m*a,'force(m, a)','force F = ma');p('weight',m=>m*G0,'weight(m)','weight on Earth [N]');p('work',(F,s,th=0)=>F*s*cos(th),'work(F, s[, θ])','work W = Fs·cosθ');p('power',(W,t)=>W/t,'power(W, t)','power P = W/t');
p('pressure',(F,A)=>F/A,'pressure(F, A)','pressure p = F/A');p('density',(m,V)=>m/V,'density(m, V)','density ρ = m/V');p('hydrostatic',(rho,h,g=G0)=>rho*g*h,'hydrostatic(ρ, h[, g])','hydrostatic pressure ρgh');p('buoyancy',(rho,V,g=G0)=>rho*V*g,'buoyancy(ρ, V[, g])','Archimedes force');
p('velocity',(s,t)=>s/t,'velocity(s, t)','average speed s/t');p('accel',(dv,t)=>dv/t,'accel(Δv, t)','acceleration Δv/t');p('suvat_s',(u,a,t)=>u*t+a*t*t/2,'suvat_s(u, a, t)','distance s = ut + ½at²');p('suvat_v',(u,a,t)=>u+a*t,'suvat_v(u, a, t)','final velocity v = u + at');
p('suvat_v2',(u,a,s)=>sqrt(u*u+2*a*s),'suvat_v2(u, a, s)','v = √(u² + 2as)');p('freefall_t',(h,g=G0)=>sqrt(2*h/g),'freefall_t(h[, g])','free fall time');p('freefall_v',(h,g=G0)=>sqrt(2*g*h),'freefall_v(h[, g])','impact speed');
p('proj_range',(v,th,g=G0)=>v*v*sin(2*th)/g,'proj_range(v, θ[, g])','projectile range (θ rad)');p('proj_height',(v,th,g=G0)=>(v*sin(th))**2/(2*g),'proj_height(v, θ[, g])','projectile max height');p('proj_time',(v,th,g=G0)=>2*v*sin(th)/g,'proj_time(v, θ[, g])','projectile flight time');
p('centripetal',(v,r)=>v*v/r,'centripetal(v, r)','centripetal acceleration v²/r');p('centforce',(m,v,r)=>m*v*v/r,'centforce(m, v, r)','centripetal force');p('angvel',(T)=>2*PI/T,'angvel(T)','angular velocity 2π/T');
p('gravity',(m1,m2,r)=>GN*m1*m2/(r*r),'gravity(m1, m2, r)','Newton gravitational force');p('gfield',(M,r)=>GN*M/(r*r),'gfield(M, r)','gravitational field strength');p('escapevel',(M,r)=>sqrt(2*GN*M/r),'escapevel(M, r)','escape velocity');p('orbitvel',(M,r)=>sqrt(GN*M/r),'orbitvel(M, r)','circular orbital velocity');
p('orbitperiod',(M,a)=>2*PI*sqrt(a**3/(GN*M)),'orbitperiod(M, a)','Kepler orbital period');p('pendulum',(L,g=G0)=>2*PI*sqrt(L/g),'pendulum(L[, g])','pendulum period');p('springperiod',(m,k)=>2*PI*sqrt(m/k),'springperiod(m, k)','mass-spring period');
p('hooke',(k,x)=>k*x,'hooke(k, x)','spring force F = kx');p('springenergy',(k,x)=>k*x*x/2,'springenergy(k, x)','elastic energy ½kx²');p('torque',(F,r,th=PI/2)=>F*r*sin(th),'torque(F, r[, θ])','torque τ = rF·sinθ');
p('inertia_rod',(m,L)=>m*L*L/12,'inertia_rod(m, L)','moment of inertia, rod (center)');p('inertia_disk',(m,r)=>m*r*r/2,'inertia_disk(m, r)','moment of inertia, disk');p('inertia_sphere',(m,r)=>2/5*m*r*r,'inertia_sphere(m, r)','moment of inertia, solid sphere');p('rotke',(I,w)=>I*w*w/2,'rotke(I, ω)','rotational kinetic energy');
p('friction',(mu,N)=>mu*N,'friction(μ, N)','friction force');p('drag',(rho,v,Cd,A)=>rho*v*v*Cd*A/2,'drag(ρ, v, Cd, A)','drag force');p('reynolds',(rho,v,L,mu)=>rho*v*L/mu,'reynolds(ρ, v, L, μ)','Reynolds number');
p('ohm_v',(I,R)=>I*R,'ohm_v(I, R)','voltage U = IR');p('ohm_i',(U,R)=>U/R,'ohm_i(U, R)','current I = U/R');p('ohm_r',(U,I)=>U/I,'ohm_r(U, I)','resistance R = U/I');p('epower',(U,I)=>U*I,'epower(U, I)','electric power P = UI');p('epower_r',(I,R)=>I*I*R,'epower_r(I, R)','power P = I²R');
p('rseries',(...a)=>V(a).reduce((s,v)=>s+v,0),'rseries(R1, R2, …)','resistors in series');p('rparallel',(...a)=>1/V(a).reduce((s,v)=>s+1/v,0),'rparallel(R1, R2, …)','resistors in parallel');p('cseries',(...a)=>1/V(a).reduce((s,v)=>s+1/v,0),'cseries(C1, C2, …)','capacitors in series');p('cparallel',(...a)=>V(a).reduce((s,v)=>s+v,0),'cparallel(C1, C2, …)','capacitors in parallel');
['rseries','rparallel','cseries','cparallel'].forEach(n=>ARR.add(n));
p('vdivider',(Vin,R1,R2)=>Vin*R2/(R1+R2),'vdivider(Uin, R1, R2)','voltage divider output');p('rcconst',(R,C)=>R*C,'rcconst(R, C)','RC time constant');p('rlconst',(R,L)=>L/R,'rlconst(R, L)','RL time constant');
p('capenergy',(C,U)=>C*U*U/2,'capenergy(C, U)','capacitor energy');p('indenergy',(L,I)=>L*I*I/2,'indenergy(L, I)','inductor energy');p('xc',(f,C)=>1/(2*PI*f*C),'xc(f, C)','capacitive reactance');p('xl',(f,L)=>2*PI*f*L,'xl(f, L)','inductive reactance');
p('resonance',(L,C)=>1/(2*PI*sqrt(L*C)),'resonance(L, C)','LC resonant frequency');p('coulomb',(q1,q2,r)=>q1*q2/(4*PI*EPS0*r*r),'coulomb(q1, q2, r)','Coulomb force');p('efield',(q,r)=>q/(4*PI*EPS0*r*r),'efield(q, r)','electric field of point charge');
p('lorentzf',(q,v,B,th=PI/2)=>q*v*B*sin(th),'lorentzf(q, v, B[, θ])','magnetic Lorentz force');p('wirefield',(I,r)=>4e-7*PI*I/(2*PI*r),'wirefield(I, r)','magnetic field of straight wire');p('solenoid',(n,I)=>4e-7*PI*n*I,'solenoid(n, I)','solenoid field (n turns/m)');
p('wavespeed',(f,l)=>f*l,'wavespeed(f, λ)','wave speed v = fλ');p('wavelength',(v,f)=>v/f,'wavelength(v, f)','wavelength λ = v/f');p('period',f=>1/f,'period(f)','period T = 1/f');
p('photonenergy',f=>HP*f,'photonenergy(f)','photon energy E = hf');p('photonwl',l=>HP*C0/l,'photonwl(λ)','photon energy from wavelength');p('debroglie',(m,v)=>HP/(m*v),'debroglie(m, v)','de Broglie wavelength');
p('lorentzgamma',v=>{req(abs(v)<C0,'|v| < c');return 1/sqrt(1-(v/C0)**2)},'lorentzgamma(v)','Lorentz factor γ');p('timedilation',(t,v)=>t*LIB.lorentzgamma.f(v),'timedilation(t0, v)','dilated time');p('lengthcontr',(L,v)=>L/LIB.lorentzgamma.f(v),'lengthcontr(L0, v)','contracted length');
p('massenergy',m=>m*C0*C0,'massenergy(m)','E = mc²');p('relmomentum',(m,v)=>LIB.lorentzgamma.f(v)*m*v,'relmomentum(m, v)','relativistic momentum');
p('idealgas_p',(n,T,V)=>n*RG*T/V,'idealgas_p(n, T, V)','ideal gas pressure');p('idealgas_v',(n,T,P)=>n*RG*T/P,'idealgas_v(n, T, p)','ideal gas volume');p('idealgas_t',(P,V,n)=>P*V/(n*RG),'idealgas_t(p, V, n)','ideal gas temperature');p('idealgas_n',(P,V,T)=>P*V/(RG*T),'idealgas_n(p, V, T)','amount of gas');
p('heat',(m,c,dT)=>m*c*dT,'heat(m, c, ΔT)','heat Q = mcΔT');p('latentheat',(m,L)=>m*L,'latentheat(m, L)','latent heat Q = mL');p('conduction',(k,A,dT,d)=>k*A*dT/d,'conduction(k, A, ΔT, d)','heat conduction rate');
p('stefan',(T,A=1,e=1)=>e*SB*A*T**4,'stefan(T[, A, ε])','radiated power');p('wien',T=>2.897771955e-3/T,'wien(T)','peak wavelength (Wien)');p('carnot',(Tc,Th)=>1-Tc/Th,'carnot(Tc, Th)','Carnot efficiency');
p('thermalexp',(L,a,dT)=>L*a*dT,'thermalexp(L, α, ΔT)','linear thermal expansion');p('rmsspeed',(T,M)=>sqrt(3*RG*T/M),'rmsspeed(T, M)','RMS speed of gas molecules (M kg/mol)');
p('doppler',(f,v,vs=0,vo=0)=>f*(v+vo)/(v-vs),'doppler(f, v, vs, vo)','Doppler frequency');p('decibel',(I,I0=1e-12)=>10*log10(I/I0),'decibel(I[, I0])','sound level in dB');p('db2ratio',d=>10**(d/10),'db2ratio(dB)','power ratio from dB');p('ratio2db',r=>10*log10(r),'ratio2db(r)','dB from power ratio');p('db2amp',d=>10**(d/20),'db2amp(dB)','amplitude ratio from dB');
p('snell',(n1,n2,t1)=>{const s=n1*sin(t1)/n2;req(abs(s)<=1,'całkowite wewnętrzne odbicie');return asin(s)},'snell(n1, n2, θ1)','refraction angle (rad)');p('critangle',(n1,n2)=>asin(n2/n1),'critangle(n1, n2)','critical angle (rad)');
p('lens_f',(dO,dI)=>1/(1/dO+1/dI),'lens_f(do, di)','focal length from distances');p('lens_di',(f,dO)=>1/(1/f-1/dO),'lens_di(f, do)','image distance');p('magnification',(dI,dO)=>-dI/dO,'magnification(di, do)','lens magnification');p('diopter',f=>1/f,'diopter(f)','optical power D = 1/f');
p('halflife',(N0,t,T)=>N0*0.5**(t/T),'halflife(N0, t, T½)','remaining amount');p('decayconst',T=>Math.LN2/T,'decayconst(T½)','decay constant λ');p('meanlife',T=>T/Math.LN2,'meanlife(T½)','mean lifetime τ');
p('bmi',(m,h)=>m/(h*h),'bmi(kg, m)','body mass index');p('efficiency',(out,inp)=>out/inp*100,'efficiency(out, in)','efficiency in %');p('gforce',a=>a/G0,'gforce(a)','acceleration in g');

/* ---------- chemia ---------- */
const Ch='chem';const c=(n,f,a,d)=>def(Ch,n,f,a,d);
c('ph',h=>-log10(h),'ph([H⁺])','pH from concentration');c('poh',oh=>-log10(oh),'poh([OH⁻])','pOH');c('hconc',ph=>10**-ph,'hconc(pH)','[H⁺] from pH');c('ph2poh',ph=>14-ph,'ph2poh(pH)','pOH = 14 − pH');
c('pka',ka=>-log10(ka),'pka(Ka)','pKa');c('hendersonhass',(pKa,A,HA)=>pKa+log10(A/HA),'hendersonhass(pKa, [A⁻], [HA])','buffer pH');c('molarity',(n,V)=>n/V,'molarity(n, V)','concentration mol/L');c('moles',(m,Mm)=>m/Mm,'moles(m, M)','amount n = m/M');
c('dilution',(c1,v1,v2)=>c1*v1/v2,'dilution(c1, V1, V2)','c2 from C1V1 = C2V2');c('molality',(n,kg)=>n/kg,'molality(n, kg)','molality');c('particles',n=>n*NA,'particles(n)','number of particles');c('massfrac',(m,mt)=>m/mt*100,'massfrac(m, mtotal)','mass percent');
c('nernst',(E0,n,Q,T=298.15)=>E0-RG*T/(n*96485.33212)*log(Q),'nernst(E0, n, Q[, T])','Nernst potential');c('arrhenius',(A,Ea,T)=>A*exp(-Ea/(RG*T)),'arrhenius(A, Ea, T)','rate constant');c('gibbs',(dH,T,dS)=>dH-T*dS,'gibbs(ΔH, T, ΔS)','Gibbs free energy');
c('keq',(dG,T=298.15)=>exp(-dG/(RG*T)),'keq(ΔG, T)','equilibrium constant');c('beerlambert',(eps,l,cc)=>eps*l*cc,'beerlambert(ε, l, c)','absorbance');c('molarvolume',(n,T=273.15,P=101325)=>n*RG*T/P,'molarvolume(n[, T, p])','gas volume [m³]');
c('halflife1',k=>Math.LN2/k,'halflife1(k)','first-order half-life');c('firstorder',(c0,k,t)=>c0*exp(-k*t),'firstorder(c0, k, t)','first-order concentration');c('osmotic',(i,M_,T)=>i*M_*RG*T,'osmotic(i, c, T)','osmotic pressure');
c('celsius2kelvin',x=>x+273.15,'celsius2kelvin(t)','°C → K');c('kelvin2celsius',x=>x-273.15,'kelvin2celsius(T)','K → °C');
const EL='H 1.008 He 4.0026 Li 6.94 Be 9.0122 B 10.81 C 12.011 N 14.007 O 15.999 F 18.998 Ne 20.180 Na 22.990 Mg 24.305 Al 26.982 Si 28.085 P 30.974 S 32.06 Cl 35.45 Ar 39.948 K 39.098 Ca 40.078 Sc 44.956 Ti 47.867 V 50.942 Cr 51.996 Mn 54.938 Fe 55.845 Co 58.933 Ni 58.693 Cu 63.546 Zn 65.38 Ga 69.723 Ge 72.630 As 74.922 Se 78.971 Br 79.904 Kr 83.798 Rb 85.468 Sr 87.62 Y 88.906 Zr 91.224 Nb 92.906 Mo 95.95 Tc 98 Ru 101.07 Rh 102.91 Pd 106.42 Ag 107.87 Cd 112.41 In 114.82 Sn 118.71 Sb 121.76 Te 127.60 I 126.90 Xe 131.29 Cs 132.91 Ba 137.33 La 138.91 Ce 140.12 Pr 140.91 Nd 144.24 Pm 145 Sm 150.36 Eu 151.96 Gd 157.25 Tb 158.93 Dy 162.50 Ho 164.93 Er 167.26 Tm 168.93 Yb 173.05 Lu 174.97 Hf 178.49 Ta 180.95 W 183.84 Re 186.21 Os 190.23 Ir 192.22 Pt 195.08 Au 196.97 Hg 200.59 Tl 204.38 Pb 207.2 Bi 208.98 Po 209 At 210 Rn 222 Fr 223 Ra 226 Ac 227 Th 232.04 Pa 231.04 U 238.03 Np 237 Pu 244 Am 243 Cm 247 Bk 247 Cf 251 Es 252 Fm 257 Md 258 No 259 Lr 266 Rf 267 Db 268 Sg 269 Bh 270 Hs 277 Mt 278 Ds 281 Rg 282 Cn 285 Nh 286 Fl 289 Mc 290 Lv 293 Ts 294 Og 294'.split(' ');
const ELM={};for(let i=0;i<EL.length;i+=2)ELM[EL[i]]=+EL[i+1];G.ELEMENTS=ELM;
c('atomicmass',z=>{req(isInt(z)&&z>=1&&z<=118,'Z = 1…118');return +EL[2*z-1]},'atomicmass(Z)','standard atomic weight by atomic number');
Object.entries(ELM).forEach(([s,m])=>def(Ch,'M_'+s,()=>m,'M_'+s+'()','molar mass of '+s+' [g/mol]'));

/* ---------- finanse ---------- */
const Fi='fin';const f=(n,fn,a,d)=>def(Fi,n,fn,a,d);
f('simpleint',(P,r,t)=>P*r*t/100,'simpleint(P, r%, t)','simple interest');f('compound',(P,r,n,t)=>P*(1+r/100/n)**(n*t),'compound(P, r%, n, t)','compound amount (n per year)');f('continuous',(P,r,t)=>P*exp(r/100*t),'continuous(P, r%, t)','continuous compounding');
f('fv',(r,n,pmt,pv=0,type=0)=>{r/=100;if(r===0)return -(pv+pmt*n);return -(pv*(1+r)**n+pmt*(1+r*type)*((1+r)**n-1)/r)},'fv(r%, n, pmt[, pv, type])','future value (spreadsheet FV)');
f('pv',(r,n,pmt,fv_=0,type=0)=>{r/=100;if(r===0)return -(fv_+pmt*n);return -(fv_+pmt*(1+r*type)*((1+r)**n-1)/r)/(1+r)**n},'pv(r%, n, pmt[, fv, type])','present value (PV)');
f('pmt',(r,n,pv,fv_=0,type=0)=>{r/=100;if(r===0)return -(pv+fv_)/n;return -(r*(pv*(1+r)**n+fv_))/((1+r*type)*((1+r)**n-1))},'pmt(r%, n, pv[, fv, type])','payment per period (PMT)');
f('nper',(r,pmt,pv,fv_=0)=>{r/=100;if(r===0)return -(pv+fv_)/pmt;return log((pmt-fv_*r)/(pmt+pv*r))/log(1+r)},'nper(r%, pmt, pv[, fv])','number of periods (NPER)');
f('rate',(n,pmt,pv,fv_=0)=>{let r=0.05;for(let i=0;i<200;i++){const g=x=>pv*(1+x)**n+pmt*((1+x)**n-1)/x+fv_;const d=(g(r+1e-7)-g(r-1e-7))/2e-7;const nr=r-g(r)/d;if(abs(nr-r)<1e-12){r=nr;break}r=nr}return r*100},'rate(n, pmt, pv[, fv])','interest rate per period % (RATE)');
f('npv',(r,...cf)=>V(cf).reduce((s,v,i)=>s+v/(1+r/100)**(i+1),0),'npv(r%, cf1, cf2, …)','net present value (NPV)');f('irr',(...cf)=>{cf=V(cf);let r=0.1;for(let i=0;i<300;i++){let fv_=0,d=0;cf.forEach((v,t)=>{fv_+=v/(1+r)**t;d-=t*v/(1+r)**(t+1)});const nr=r-fv_/d;if(!isFinite(nr))break;if(abs(nr-r)<1e-12){r=nr;break}r=nr}return r*100},'irr(cf0, cf1, …)','internal rate of return %');
['npv','irr'].forEach(n=>ARR.add(n));
f('effrate',(r,n)=>((1+r/100/n)**n-1)*100,'effrate(r%, n)','effective annual rate');f('nomrate',(e,n)=>n*((1+e/100)**(1/n)-1)*100,'nomrate(eff%, n)','nominal rate');
f('loanpayment',(P,r,years,n=12)=>{const i=r/100/n,N=years*n;return i===0?P/N:P*i/(1-(1+i)**-N)},'loanpayment(P, r%, years[, n])','instalment of annuity loan');f('loantotal',(P,r,y,n=12)=>LIB.loanpayment.f(P,r,y,n)*y*n,'loantotal(P, r%, years[, n])','total repaid');f('loaninterest',(P,r,y,n=12)=>LIB.loanpayment.f(P,r,y,n)*y*n-P,'loaninterest(P, r%, years[, n])','total interest');
f('cagr',(a,b,n)=>((b/a)**(1/n)-1)*100,'cagr(start, end, years)','compound annual growth rate %');f('roi',(gain,cost)=>(gain-cost)/cost*100,'roi(gain, cost)','return on investment %');f('rule72',r=>72/r,'rule72(r%)','years to double (rule of 72)');f('doubling',r=>log(2)/log(1+r/100),'doubling(r%)','exact doubling time');
f('addvat',(net,v=23)=>net*(1+v/100),'addvat(net[, VAT%])','gross price');f('removevat',(gross,v=23)=>gross/(1+v/100),'removevat(gross[, VAT%])','net price');f('vatamount',(net,v=23)=>net*v/100,'vatamount(net[, VAT%])','VAT amount');
f('discount',(p,d)=>p*(1-d/100),'discount(price, d%)','price after discount');f('markup',(cost,m)=>cost*(1+m/100),'markup(cost, m%)','price with markup');f('margin',(price,cost)=>(price-cost)/price*100,'margin(price, cost)','gross margin %');f('markuppct',(price,cost)=>(price-cost)/cost*100,'markuppct(price, cost)','markup %');
f('breakeven',(fixed,price,varc)=>fixed/(price-varc),'breakeven(fixed, price, variable)','break-even units');f('deprsl',(cost,salvage,life)=>(cost-salvage)/life,'deprsl(cost, salvage, life)','straight-line depreciation');f('deprdb',(cost,salvage,life,per)=>{const r=1-(salvage/cost)**(1/life);return cost*(1-r)**(per-1)*r},'deprdb(cost, salvage, life, period)','declining-balance depreciation');
f('deprddb',(cost,salvage,life,per,fac=2)=>{let v=cost,d=0;for(let i=1;i<=per;i++){d=min(v*fac/life,max(0,v-salvage));v-=d}return d},'deprddb(cost, salvage, life, period[, factor])','double-declining balance');
f('inflate',(v,r,y)=>v*(1+r/100)**y,'inflate(value, r%, years)','value after inflation');f('realrate',(nom,inf)=>((1+nom/100)/(1+inf/100)-1)*100,'realrate(nominal%, inflation%)','real interest rate');f('tip',(b,t)=>b*t/100,'tip(bill, t%)','tip amount');
f('perpetuity',(c,r)=>c/(r/100),'perpetuity(C, r%)','present value of perpetuity');f('annuitydue_fv',(pmt,r,n)=>pmt*(((1+r/100)**n-1)/(r/100))*(1+r/100),'annuitydue_fv(pmt, r%, n)','FV of annuity due');
f('savingsgoal',(goal,r,years,n=12)=>{const i=r/100/n,N=years*n;return i===0?goal/N:goal*i/((1+i)**N-1)},'savingsgoal(goal, r%, years[, n])','monthly saving needed');f('payback',(inv,cf)=>inv/cf,'payback(investment, cash/yr)','payback period');
f('sharpe',(r,rf,s)=>(r-rf)/s,'sharpe(return, riskfree, σ)','Sharpe ratio');f('pe',(price,eps)=>price/eps,'pe(price, EPS)','price-to-earnings');f('dividendyield',(d,p)=>d/p*100,'dividendyield(div, price)','dividend yield %');

/* ---------- data i czas ---------- */
const Dt='date';const dt=(n,fn,a,d)=>def(Dt,n,fn,a,d);
const jdn=(y,m,d)=>{const a=floor((14-m)/12),Y=y+4800-a,Mo=m+12*a-3;return d+floor((153*Mo+2)/5)+365*Y+floor(Y/4)-floor(Y/100)+floor(Y/400)-32045};
dt('julianday',(y,m,d)=>jdn(y,m,d),'julianday(y, m, d)','Julian day number');dt('daysbetween',(y1,m1,d1,y2,m2,d2)=>jdn(y2,m2,d2)-jdn(y1,m1,d1),'daysbetween(y1, m1, d1, y2, m2, d2)','days between dates');
dt('weekday',(y,m,d)=>(jdn(y,m,d)%7)+1,'weekday(y, m, d)','ISO weekday 1 = Monday … 7 = Sunday');dt('isleap',y=>+((y%4===0&&y%100!==0)||y%400===0),'isleap(y)','1 if leap year');dt('daysinmonth',(y,m)=>new Date(Date.UTC(y,m,0)).getUTCDate(),'daysinmonth(y, m)','days in month');
dt('dayofyear',(y,m,d)=>jdn(y,m,d)-jdn(y,1,1)+1,'dayofyear(y, m, d)','ordinal day');dt('isoweek',(y,m,d)=>{const dt_=new Date(Date.UTC(y,m-1,d));const day=dt_.getUTCDay()||7;dt_.setUTCDate(dt_.getUTCDate()+4-day);const ys=new Date(Date.UTC(dt_.getUTCFullYear(),0,1));return ceil(((dt_-ys)/864e5+1)/7)},'isoweek(y, m, d)','ISO week number');
dt('easter',y=>{const a=y%19,b=floor(y/100),c_=y%100,d=floor(b/4),e=b%4,f_=floor((b+8)/25),g=floor((b-f_+1)/3),h=(19*a+b-d-g+15)%30,i=floor(c_/4),k=c_%4,l=(32+2*e+2*i-h-k)%7,m=floor((a+11*h+22*l)/451),mo=floor((h+l-7*m+114)/31),dd=((h+l-7*m+114)%31)+1;return mo*100+dd},'easter(y)','Easter Sunday as MMDD (e.g. 405 = 5 April)');
dt('addays',(y,m,d,n)=>{const t=new Date(Date.UTC(y,m-1,d+n));return t.getUTCFullYear()*10000+(t.getUTCMonth()+1)*100+t.getUTCDate()},'adddays(y, m, d, n)','date + n days as YYYYMMDD');al('adddays','addays');
dt('age',(y,m,d)=>{const n=new Date();let a=n.getFullYear()-y;if(n.getMonth()+1<m||(n.getMonth()+1===m&&n.getDate()<d))a--;return a},'age(y, m, d)','age in full years today');dt('unixtime',()=>floor(Date.now()/1000),'unixtime()','current Unix time [s]');
dt('today',()=>{const n=new Date();return n.getFullYear()*10000+(n.getMonth()+1)*100+n.getDate()},'today()','today as YYYYMMDD');dt('now_h',()=>{const n=new Date();return n.getHours()+n.getMinutes()/60+n.getSeconds()/3600},'now_h()','current time in hours');
dt('hms2h',(h,m=0,s=0)=>h+m/60+s/3600,'hms2h(h, m, s)','time → decimal hours');dt('h2min',h=>h*60,'h2min(h)','hours → minutes');dt('secs',(h,m=0,s=0)=>h*3600+m*60+s,'secs(h, m, s)','time → seconds');
dt('moonphase',(y,m,d)=>{const p=((jdn(y,m,d)-2451550.1)/29.530588853)%1;return p<0?p+1:p},'moonphase(y, m, d)','moon phase 0…1 (0 = new moon)');

/* ---------- bity ---------- */
const B='bit';const bb=(n,fn,a,d)=>def(B,n,fn,a,d);
const I32=x=>{req(isInt(x),'liczby całkowite');return x|0};
bb('band',(a,b)=>Number(BIs(a)&BIs(b)),'band(a, b)','bitwise AND');bb('bor',(a,b)=>Number(BIs(a)|BIs(b)),'bor(a, b)','bitwise OR');bb('bxor',(a,b)=>Number(BIs(a)^BIs(b)),'bxor(a, b)','bitwise XOR');bb('bnot',a=>Number(~BIs(a)),'bnot(a)','bitwise NOT (−a−1)');
bb('shl',(a,n)=>HB?Number(BI(a)<<BI(n)):a*2**n,'shl(a, n)','shift left a << n');bb('shr',(a,n)=>HB?Number(BI(a)>>BI(n)):Math.floor(a/2**n),'shr(a, n)','shift right a >> n');bb('rotl32',(a,n)=>((I32(a)<<n)|(I32(a)>>>(32-n)))>>>0,'rotl32(a, n)','rotate left (32-bit)');bb('rotr32',(a,n)=>((I32(a)>>>n)|(I32(a)<<(32-n)))>>>0,'rotr32(a, n)','rotate right (32-bit)');
bb('popcount',a=>[...BI(a<0?-a:a).toString(2)].filter(c_=>c_==='1').length,'popcount(n)','number of 1 bits');al('bit_count','popcount');bb('bitlength',a=>a===0?0:BI(abs(a)).toString(2).length,'bitlength(n)','bits needed (int.bit_length)');al('bit_length','bitlength');
bb('parity',a=>LIB.popcount.f(a)%2,'parity(n)','parity of 1 bits');bb('getbit',(a,k)=>Number((BIs(a)>>BIs(k))&B1),'getbit(n, k)','bit k');bb('setbit',(a,k)=>Number(BIs(a)|(B1<<BIs(k))),'setbit(n, k)','set bit k');bb('clearbit',(a,k)=>Number(BIs(a)&~(B1<<BIs(k))),'clearbit(n, k)','clear bit k');bb('togglebit',(a,k)=>Number(BIs(a)^(B1<<BIs(k))),'togglebit(n, k)','toggle bit k');
bb('gray',a=>a^(a>>1),'gray(n)','Gray code');bb('ungray',a=>{let r=a;while(a>>=1)r^=a;return r},'ungray(g)','inverse Gray code');bb('ctz',a=>{req(a!==0,'n ≠ 0');let k=0;while(!((a>>k)&1))k++;return k},'ctz(n)','trailing zero bits');bb('clz32',a=>Math.clz32(a),'clz32(n)','leading zeros (32-bit)');
bb('lowbit',a=>a&-a,'lowbit(n)','lowest set bit value');bb('ispow2',a=>+(a>0&&(a&(a-1))===0),'ispow2(n)','1 if power of 2');bb('nextpow2',a=>2**ceil(log2(a)),'nextpow2(n)','next power of 2 ≥ n');bb('twos',(a,w=8)=>a<0?2**w+a:a,'twos(n[, bits])',"two's complement value");
bb('bin',a=>(a<0?'-':'')+'0b'+abs(trunc(a)).toString(2),'bin(n)','binary text (Python bin)');bb('oct',a=>(a<0?'-':'')+'0o'+abs(trunc(a)).toString(8),'oct(n)','octal text');bb('hex',a=>(a<0?'-':'')+'0x'+abs(trunc(a)).toString(16),'hex(n)','hex text');

/* ---------- uczenie maszynowe i interpolacja ---------- */
const Ml='ml';const m_=(n,fn,a,d)=>def(Ml,n,fn,a,d);
m_('relu',x=>max(0,x),'relu(x)','ReLU');m_('leakyrelu',(x,a=0.01)=>x>0?x:a*x,'leakyrelu(x[, a])','leaky ReLU');m_('elu',(x,a=1)=>x>0?x:a*(exp(x)-1),'elu(x[, a])','ELU');m_('selu',x=>1.0507009873554805*(x>0?x:1.6732632423543772*(exp(x)-1)),'selu(x)','SELU');
m_('softplus',x=>x>30?x:Math.log1p(exp(x)),'softplus(x)','softplus ln(1+eˣ)');m_('softsign',x=>x/(1+abs(x)),'softsign(x)','softsign');m_('swish',x=>x/(1+exp(-x)),'swish(x)','swish / SiLU');al('silu','swish');
m_('gelu',x=>0.5*x*(1+M.erf(x/Math.SQRT2)),'gelu(x)','GELU');m_('mish',x=>x*tanh(LIB.softplus.f(x)),'mish(x)','Mish');m_('hardsigmoid',x=>max(0,min(1,x/6+0.5)),'hardsigmoid(x)','hard sigmoid');m_('hardtanh',x=>max(-1,min(1,x)),'hardtanh(x)','hard tanh');
m_('bce',(y,p)=>-(y*log(p)+(1-y)*log(1-p)),'bce(y, p)','binary cross-entropy');m_('sqerr',(y,p)=>(y-p)**2,'sqerr(y, ŷ)','squared error');m_('huber',(e,d=1)=>abs(e)<=d?e*e/2:d*(abs(e)-d/2),'huber(e[, δ])','Huber loss');
m_('cosineinterp',(a,b,t)=>a+(b-a)*(1-cos(PI*t))/2,'cosineinterp(a, b, t)','cosine interpolation');m_('easeinout',t=>t<0.5?2*t*t:1-(-2*t+2)**2/2,'easeinout(t)','ease-in-out (quadratic)');m_('bezier3',(p0,p1,p2,p3,t)=>(1-t)**3*p0+3*(1-t)**2*t*p1+3*(1-t)*t*t*p2+t**3*p3,'bezier3(p0, p1, p2, p3, t)','cubic Bézier');
m_('catmullrom',(p0,p1,p2,p3,t)=>0.5*(2*p1+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t**3),'catmullrom(p0, p1, p2, p3, t)','Catmull-Rom spline');m_('bilinear',(q11,q21,q12,q22,x,y)=>q11*(1-x)*(1-y)+q21*x*(1-y)+q12*(1-x)*y+q22*x*y,'bilinear(q11, q21, q12, q22, x, y)','bilinear interpolation (unit square)');
m_('interp',(x,x0,y0,x1,y1)=>y0+(y1-y0)*(x-x0)/(x1-x0),'interp(x, x0, y0, x1, y1)','linear interpolation between two points');

/* ---------- rozkłady prawdopodobieństwa (25 × 8 funkcji) ---------- */
const lg=M.lgamma,gP=M.gammaP,bI=M.betainc,ncdf=M.ncdf,ninv=M.ninv;
const lc=(x,k)=>x===0?(k===0?0:-Infinity):k*log(x);
const DIST={
 norm:{p:['μ','σ'],d:[0,1],pdf:(x,m,s)=>exp(-((x-m)**2)/(2*s*s))/(s*sqrt(2*PI)),cdf:(x,m,s)=>ncdf((x-m)/s),ppf:(q,m,s)=>m+s*ninv(q),mean:m=>m,var:(m,s)=>s*s,n:'normal'},
 lognorm:{p:['μ','σ'],d:[0,1],pdf:(x,m,s)=>x<=0?0:exp(-((log(x)-m)**2)/(2*s*s))/(x*s*sqrt(2*PI)),cdf:(x,m,s)=>x<=0?0:ncdf((log(x)-m)/s),ppf:(q,m,s)=>exp(m+s*ninv(q)),mean:(m,s)=>exp(m+s*s/2),var:(m,s)=>(exp(s*s)-1)*exp(2*m+s*s),n:'log-normal'},
 expon:{p:['λ'],d:[1],pdf:(x,l)=>x<0?0:l*exp(-l*x),cdf:(x,l)=>x<0?0:1-exp(-l*x),ppf:(q,l)=>-log(1-q)/l,mean:l=>1/l,var:l=>1/(l*l),n:'exponential'},
 uniform:{p:['a','b'],d:[0,1],pdf:(x,a,b)=>x<a||x>b?0:1/(b-a),cdf:(x,a,b)=>min(1,max(0,(x-a)/(b-a))),ppf:(q,a,b)=>a+q*(b-a),mean:(a,b)=>(a+b)/2,var:(a,b)=>(b-a)**2/12,n:'uniform'},
 t:{p:['ν'],d:[10],pdf:(x,v)=>exp(lg((v+1)/2)-lg(v/2))/sqrt(v*PI)*(1+x*x/v)**(-(v+1)/2),cdf:(x,v)=>{const ib=bI(v/(v+x*x),v/2,0.5);return x>=0?1-ib/2:ib/2},mean:v=>v>1?0:NaN,var:v=>v>2?v/(v-2):v>1?Infinity:NaN,n:"Student's t"},
 chi2:{p:['k'],d:[2],pdf:(x,k)=>x<0?0:exp((k/2-1)*log(x)-x/2-(k/2)*log(2)-lg(k/2)),cdf:(x,k)=>x<=0?0:gP(k/2,x/2),mean:k=>k,var:k=>2*k,lo:0,n:'chi-squared'},
 f:{p:['d1','d2'],d:[5,10],pdf:(x,a,b)=>x<=0?0:exp(0.5*(a*log(a*x)+b*log(b)-(a+b)*log(a*x+b))-log(x)-(lg(a/2)+lg(b/2)-lg((a+b)/2))),cdf:(x,a,b)=>x<=0?0:bI(a*x/(a*x+b),a/2,b/2),mean:(a,b)=>b>2?b/(b-2):NaN,var:(a,b)=>b>4?2*b*b*(a+b-2)/(a*(b-2)**2*(b-4)):NaN,lo:0,n:'F (Fisher–Snedecor)'},
 gamma:{p:['k','θ'],d:[2,1],pdf:(x,k,th)=>x<0?0:exp((k-1)*log(x)-x/th-lg(k)-k*log(th)),cdf:(x,k,th)=>x<=0?0:gP(k,x/th),mean:(k,th)=>k*th,var:(k,th)=>k*th*th,lo:0,n:'gamma'},
 beta:{p:['α','β'],d:[2,5],pdf:(x,a,b)=>x<0||x>1?0:exp((a-1)*log(x)+(b-1)*log(1-x)-(lg(a)+lg(b)-lg(a+b))),cdf:(x,a,b)=>bI(min(1,max(0,x)),a,b),mean:(a,b)=>a/(a+b),var:(a,b)=>a*b/((a+b)**2*(a+b+1)),lo:0,hi:1,n:'beta'},
 weibull:{p:['k','λ'],d:[1.5,1],pdf:(x,k,l)=>x<0?0:k/l*(x/l)**(k-1)*exp(-((x/l)**k)),cdf:(x,k,l)=>x<0?0:1-exp(-((x/l)**k)),ppf:(q,k,l)=>l*(-log(1-q))**(1/k),mean:(k,l)=>l*exp(lg(1+1/k)),var:(k,l)=>l*l*(exp(lg(1+2/k))-exp(2*lg(1+1/k))),n:'Weibull'},
 cauchy:{p:['x0','γ'],d:[0,1],pdf:(x,a,g)=>1/(PI*g*(1+((x-a)/g)**2)),cdf:(x,a,g)=>0.5+atan((x-a)/g)/PI,ppf:(q,a,g)=>a+g*tan(PI*(q-0.5)),mean:()=>NaN,var:()=>NaN,n:'Cauchy'},
 logistic:{p:['μ','s'],d:[0,1],pdf:(x,m,s)=>{const e=exp(-(x-m)/s);return e/(s*(1+e)**2)},cdf:(x,m,s)=>1/(1+exp(-(x-m)/s)),ppf:(q,m,s)=>m+s*log(q/(1-q)),mean:m=>m,var:(m,s)=>s*s*PI*PI/3,n:'logistic'},
 laplace:{p:['μ','b'],d:[0,1],pdf:(x,m,b)=>exp(-abs(x-m)/b)/(2*b),cdf:(x,m,b)=>x<m?exp((x-m)/b)/2:1-exp(-(x-m)/b)/2,ppf:(q,m,b)=>q<0.5?m+b*log(2*q):m-b*log(2-2*q),mean:m=>m,var:(m,b)=>2*b*b,n:'Laplace'},
 rayleigh:{p:['σ'],d:[1],pdf:(x,s)=>x<0?0:x/(s*s)*exp(-x*x/(2*s*s)),cdf:(x,s)=>x<0?0:1-exp(-x*x/(2*s*s)),ppf:(q,s)=>s*sqrt(-2*log(1-q)),mean:s=>s*sqrt(PI/2),var:s=>(4-PI)/2*s*s,n:'Rayleigh'},
 pareto:{p:['xm','α'],d:[1,3],pdf:(x,xm,a)=>x<xm?0:a*xm**a/x**(a+1),cdf:(x,xm,a)=>x<xm?0:1-(xm/x)**a,ppf:(q,xm,a)=>xm/(1-q)**(1/a),mean:(xm,a)=>a>1?a*xm/(a-1):Infinity,var:(xm,a)=>a>2?xm*xm*a/((a-1)**2*(a-2)):Infinity,n:'Pareto'},
 gumbel:{p:['μ','β'],d:[0,1],pdf:(x,m,b)=>{const z=(x-m)/b;return exp(-(z+exp(-z)))/b},cdf:(x,m,b)=>exp(-exp(-(x-m)/b)),ppf:(q,m,b)=>m-b*log(-log(q)),mean:(m,b)=>m+b*0.5772156649015329,var:(m,b)=>PI*PI*b*b/6,n:'Gumbel'},
 triang:{p:['a','b','c'],d:[0,1,0.5],pdf:(x,a,b,c)=>x<a||x>b?0:x<c?2*(x-a)/((b-a)*(c-a)):x===c?2/(b-a):2*(b-x)/((b-a)*(b-c)),cdf:(x,a,b,c)=>x<=a?0:x>=b?1:x<=c?(x-a)**2/((b-a)*(c-a)):1-(b-x)**2/((b-a)*(b-c)),mean:(a,b,c)=>(a+b+c)/3,var:(a,b,c)=>(a*a+b*b+c*c-a*b-a*c-b*c)/18,n:'triangular (a ≤ c ≤ b)'},
 erlang:{p:['k','λ'],d:[2,1],pdf:(x,k,l)=>x<0?0:exp(k*log(l)+(k-1)*log(x)-l*x-lg(k)),cdf:(x,k,l)=>x<=0?0:gP(k,l*x),mean:(k,l)=>k/l,var:(k,l)=>k/(l*l),lo:0,n:'Erlang'},
 maxwell:{p:['a'],d:[1],pdf:(x,a)=>x<0?0:sqrt(2/PI)*x*x*exp(-x*x/(2*a*a))/a**3,cdf:(x,a)=>x<=0?0:M.erf(x/(Math.SQRT2*a))-sqrt(2/PI)*x*exp(-x*x/(2*a*a))/a,mean:a=>2*a*sqrt(2/PI),var:a=>a*a*(3*PI-8)/PI,lo:0,n:'Maxwell–Boltzmann'},
 halfnorm:{p:['σ'],d:[1],pdf:(x,s)=>x<0?0:sqrt(2)/(s*sqrt(PI))*exp(-x*x/(2*s*s)),cdf:(x,s)=>x<0?0:M.erf(x/(s*Math.SQRT2)),ppf:(q,s)=>s*Math.SQRT2*G.LIB.erfinv.f(q),mean:s=>s*sqrt(2/PI),var:s=>s*s*(1-2/PI),n:'half-normal'},
 binom:{disc:1,p:['n','p'],d:[10,0.5],pmf:(k,n,p)=>k<0||k>n||!isInt(k)?0:exp(lg(n+1)-lg(k+1)-lg(n-k+1)+lc(p,k)+lc(1-p,n-k)),mean:(n,p)=>n*p,var:(n,p)=>n*p*(1-p),hi:(n)=>n,n:'binomial'},
 poisson:{disc:1,p:['λ'],d:[3],pmf:(k,l)=>k<0||!isInt(k)?0:exp(-l+lc(l,k)-lg(k+1)),mean:l=>l,var:l=>l,n:'Poisson'},
 geom:{disc:1,p:['p'],d:[0.3],pmf:(k,p)=>k<1||!isInt(k)?0:(1-p)**(k-1)*p,mean:p=>1/p,var:p=>(1-p)/(p*p),lo:1,n:'geometric (trials to 1st success)'},
 nbinom:{disc:1,p:['r','p'],d:[3,0.5],pmf:(k,r,p)=>k<0||!isInt(k)?0:exp(lg(k+r)-lg(k+1)-lg(r)+lc(p,r)+lc(1-p,k)),mean:(r,p)=>r*(1-p)/p,var:(r,p)=>r*(1-p)/(p*p),n:'negative binomial (failures)'},
 hypergeom:{disc:1,p:['N','K','n'],d:[50,10,5],pmf:(k,N,K,n)=>k<max(0,n+K-N)||k>min(n,K)||!isInt(k)?0:exp(lg(K+1)-lg(k+1)-lg(K-k+1)+lg(N-K+1)-lg(n-k+1)-lg(N-K-n+k+1)-(lg(N+1)-lg(n+1)-lg(N-n+1))),mean:(N,K,n)=>n*K/N,var:(N,K,n)=>n*K/N*(N-K)/N*(N-n)/(N-1),hi:(N,K,n)=>min(n,K),n:'hypergeometric'},
 bernoulli:{disc:1,p:['p'],d:[0.5],pmf:(k,p)=>k===1?p:k===0?1-p:0,mean:p=>p,var:p=>p*(1-p),hi:()=>1,n:'Bernoulli'},
 dunif:{disc:1,p:['a','b'],d:[1,6],pmf:(k,a,b)=>k<a||k>b||!isInt(k)?0:1/(b-a+1),mean:(a,b)=>(a+b)/2,var:(a,b)=>((b-a+1)**2-1)/12,lo:(a)=>a,hi:(a,b)=>b,n:'discrete uniform'},
 zipf:{disc:1,p:['s','N'],d:[1,10],pmf:(k,s,N)=>k<1||k>N||!isInt(k)?0:1/(k**s*LIB.harmonic.f(N,s)),mean:(s,N)=>LIB.harmonic.f(N,s-1)/LIB.harmonic.f(N,s),var:(s,N)=>LIB.harmonic.f(N,s-2)/LIB.harmonic.f(N,s)-(LIB.harmonic.f(N,s-1)/LIB.harmonic.f(N,s))**2,lo:1,hi:(s,N)=>N,n:'Zipf (finite)'}};
G.DISTS=DIST;
for(const [k,D] of Object.entries(DIST)){
 const ps=D.p.join(', '),fill=a=>D.p.map((_,i)=>a[i]===undefined?D.d[i]:a[i]);
 let cdf,pdf;
 if(D.disc){pdf=(x,...a)=>D.pmf(x,...fill(a));const lo=(...a)=>typeof D.lo==='function'?D.lo(...a):(D.lo||0);cdf=(x,...a)=>{a=fill(a);x=floor(x);const l=lo(...a);if(x<l)return 0;let s=0;for(let i=l;i<=x;i++){s+=D.pmf(i,...a);if(i-l>2e6)break}return min(1,s)}}
 else{pdf=(x,...a)=>D.pdf(x,...fill(a));cdf=(x,...a)=>D.cdf(x,...fill(a))}
 const ppf=(q,...a)=>{req(q>=0&&q<=1,'p ∈ [0, 1]');a=fill(a);if(D.ppf)return D.ppf(q,...a);
  if(D.disc){let k=typeof D.lo==='function'?D.lo(...a):(D.lo||0);let s=0;const hi=D.hi?D.hi(...a):1e7;for(;k<=hi;k++){s+=D.pmf(k,...a);if(s>=q-1e-12)return k}return hi}
  let lo=D.lo??-1,hi=D.hi??1;while(D.lo===undefined&&D.cdf(lo,...a)>q)lo*=2;while(D.hi===undefined&&D.cdf(hi,...a)<q)hi*=2;for(let i=0;i<200;i++){const m=(lo+hi)/2;if(D.cdf(m,...a)<q)lo=m;else hi=m}return (lo+hi)/2};
 const nm=D.n;
 def('dist',k+'_'+(D.disc?'pmf':'pdf'),pdf,k+'_'+(D.disc?'pmf':'pdf')+'(x, '+ps+')',nm+(D.disc?' probability P(X = x)':' density'));if(D.disc)al(k+'_pdf',k+'_pmf');
 def('dist',k+'_cdf',cdf,k+'_cdf(x, '+ps+')',nm+' P(X ≤ x)');def('dist',k+'_sf',(x,...a)=>1-cdf(x,...a),k+'_sf(x, '+ps+')',nm+' P(X > x)');
 def('dist',k+'_ppf',ppf,k+'_ppf(p, '+ps+')',nm+' quantile (inverse CDF)');def('dist',k+'_mean',(...a)=>D.mean(...fill(a)),k+'_mean('+ps+')',nm+' mean');def('dist',k+'_var',(...a)=>D.var(...fill(a)),k+'_var('+ps+')',nm+' variance');
 def('dist',k+'_std',(...a)=>sqrt(D.var(...fill(a))),k+'_std('+ps+')',nm+' standard deviation');def('rand',k+'_rvs',(...a)=>ppf(Math.random(),...a),k+'_rvs('+ps+')','random sample from '+nm);
 def('dist',k+'_interval',(lo,hi,...a)=>cdf(hi,...a)-(D.disc?cdf(lo-1,...a):cdf(lo,...a)),k+'_interval(a, b, '+ps+')',nm+' P(a ≤ X ≤ b)');
}

/* ---------- liczby losowe (Python random) ---------- */
const Rn='rand';const r=(n,fn,a,d)=>def(Rn,n,fn,a,d);
const gauss=()=>{let u=0;while(!u)u=Math.random();return sqrt(-2*log(u))*cos(2*PI*Math.random())};
const gammav=(k,th)=>{if(k<1)return gammav(k+1,th)*Math.random()**(1/k);const d=k-1/3,c_=1/sqrt(9*d);for(;;){let x,v;do{x=gauss();v=1+c_*x}while(v<=0);v=v*v*v;const u=Math.random();if(u<1-0.0331*x**4||log(u)<0.5*x*x+d*(1-v+log(v)))return d*v*th}};
r('random.random',()=>Math.random(),'random.random()','float in [0, 1)');r('random.uniform',(a,b)=>a+(b-a)*Math.random(),'random.uniform(a, b)','float in [a, b]');r('random.randint',(a,b)=>a+floor(Math.random()*(b-a+1)),'random.randint(a, b)','integer a ≤ N ≤ b');
r('random.randrange',(a,b,s=1)=>{if(b===undefined){b=a;a=0}const n=ceil((b-a)/s);req(n>0,'pusty zakres');return a+s*floor(Math.random()*n)},'random.randrange([a,] b[, step])','random from range');
r('random.gauss',(m=0,s=1)=>m+s*gauss(),'random.gauss(μ, σ)','normal random');al('random.normalvariate','random.gauss');r('random.lognormvariate',(m,s)=>exp(m+s*gauss()),'random.lognormvariate(μ, σ)','log-normal random');
r('random.expovariate',(l=1)=>-log(1-Math.random())/l,'random.expovariate(λ)','exponential random');r('random.triangular',(lo=0,hi=1,mo=(lo+hi)/2)=>{const u=Math.random(),c_=(mo-lo)/(hi-lo);return u<c_?lo+sqrt(u*(hi-lo)*(mo-lo)):hi-sqrt((1-u)*(hi-lo)*(hi-mo))},'random.triangular(lo, hi, mode)','triangular random');
r('random.gammavariate',(k,th)=>gammav(k,th),'random.gammavariate(k, θ)','gamma random');r('random.betavariate',(a,b)=>{const x=gammav(a,1);return x/(x+gammav(b,1))},'random.betavariate(α, β)','beta random');
r('random.paretovariate',a=>(1-Math.random())**(-1/a),'random.paretovariate(α)','Pareto random');r('random.weibullvariate',(l,k)=>l*(-log(1-Math.random()))**(1/k),'random.weibullvariate(λ, k)','Weibull random');
r('random.vonmisesvariate',(mu,k)=>{if(k<1e-6)return 2*PI*Math.random();const s=0.5/k,rr=s+sqrt(1+s*s);for(;;){const u1=Math.random(),z=cos(PI*u1),d=z/(rr+z),u2=Math.random();if(u2<1-d*d||u2<=(1-d)*exp(d)){const q=1/rr,f_=(q+z)/(1+q*z),u3=Math.random();let th=u3>0.5?mu+acos(f_):mu-acos(f_);return ((th%(2*PI))+2*PI)%(2*PI)}}},'random.vonmisesvariate(μ, κ)','von Mises random');
r('random.getrandbits',k=>floor(Math.random()*2**min(k,52)),'random.getrandbits(k)','random k-bit integer');r('random.binomialvariate',(n=1,p_=0.5)=>{let s=0;for(let i=0;i<n;i++)if(Math.random()<p_)s++;return s},'random.binomialvariate(n, p)','binomial random');
def(Rn,'random.choice',(...a)=>{a=V(a);return a[floor(Math.random()*a.length)]},'random.choice(list)','random element',1);def(Rn,'random.shuffle',(...a)=>{a=V(a);for(let i=a.length-1;i>0;i--){const j=floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},'random.shuffle(list)','shuffled copy',1);
def(Rn,'random.sample',(...a)=>{const k=a.pop();a=V(a);req(k<=a.length,'k ≤ długość listy');return LIB['random.shuffle'].f(a).slice(0,k)},'random.sample(list, k)','k unique elements',1);
r('dice',(n=1,s=6)=>{let t=0;for(let i=0;i<n;i++)t+=1+floor(Math.random()*s);return t},'dice(n, sides)','roll n dice');r('coin',()=>Math.random()<0.5?1:0,'coin()','coin flip 0/1');r('randn',()=>gauss(),'randn()','standard normal random');

/* ---------- Python: builtins, math, statistics; NumPy; SciPy ---------- */
const PB='py';
def(PB,'divmod',(a,b)=>{req(b!==0,'b ≠ 0');return [floor(a/b),a-b*floor(a/b)]},'divmod(a, b)','[a // b, a % b]');def(PB,'float',x=>+x,'float(x)','to float');def(PB,'bool',x=>+!!x,'bool(x)','1 if x ≠ 0');
def(PB,'any',(...a)=>+V(a).some(Boolean),'any(list)','1 if any element ≠ 0',1);def(PB,'all',(...a)=>+V(a).every(Boolean),'all(list)','1 if all elements ≠ 0',1);
const pm=(n,src,d)=>{if(LIB[src]){al('math.'+n,src,'pymath');if(d)LIB['math.'+n].d=d}else def('pymath','math.'+n,src,'math.'+n+'(x)',d)};
const CORE={acos:Math.acos,acosh:Math.acosh,asin:Math.asin,asinh:Math.asinh,atan:Math.atan,atan2:Math.atan2,atanh:Math.atanh,cbrt:Math.cbrt,ceil:Math.ceil,cos:Math.cos,cosh:Math.cosh,exp:Math.exp,floor:Math.floor,sin:Math.sin,sinh:Math.sinh,sqrt:x=>{req(x>=0,'math domain error');return sqrt(x)},tan:Math.tan,tanh:Math.tanh,trunc:Math.trunc,log10:Math.log10,log2:Math.log2};
for(const [n,fn] of Object.entries(CORE))def('pymath','math.'+n,fn,'math.'+n+'(x)','Python math.'+n+' (radians)');
def('pymath','math.log',(x,b)=>{req(x>0,'math domain error');return b===undefined?log(x):log(x)/log(b)},'math.log(x[, base])','natural log or log base b');def('pymath','math.degrees',x=>x*180/PI,'math.degrees(x)','radians → degrees');def('pymath','math.radians',x=>x*PI/180,'math.radians(x)','degrees → radians');
def('pymath','math.dist',(p_,q)=>LIB.distance.f(p_,q),'math.dist(p, q)','Euclidean distance',1);def('pymath','math.fsum',(...a)=>{let s=0,c_=0;for(const v of V(a)){const y=v-c_,t=s+y;c_=(t-s)-y;s=t}return s},'math.fsum(list)','accurate sum',1);
def('pymath','math.prod',(...a)=>V(a).reduce((x,y)=>x*y,1),'math.prod(list)','product',1);def('pymath','math.sumprod',(p_,q)=>LIB.dot.f(p_,q),'math.sumprod(p, q)','sum of products',1);def('pymath','math.hypot',(...a)=>hypot(...V(a)),'math.hypot(*coords)','Euclidean norm',1);
def('pymath','math.gcd',(...a)=>LIB.gcdx?V(a).reduce((x,y)=>{x=abs(x);y=abs(y);while(y)[x,y]=[y,x%y];return x},0):0,'math.gcd(*ints)','greatest common divisor',1);def('pymath','math.lcm',(...a)=>V(a).reduce((x,y)=>{if(!x||!y)return 0;let g_=abs(x),h=abs(y);while(h)[g_,h]=[h,g_%h];return abs(x/g_*y)},1),'math.lcm(*ints)','least common multiple',1);
def('pymath','math.pow',(a,b)=>pow(a,b),'math.pow(x, y)','x ** y (float)');def('pymath','math.remainder',(a,b)=>LIB.rem.f(a,b),'math.remainder(x, y)','IEEE remainder');def('pymath','math.isqrt',n=>LIB.isqrt.f(n),'math.isqrt(n)','integer square root');
def('pymath','math.frexp',x=>[LIB.frexp_m.f(x),LIB.frexp_e.f(x)],'math.frexp(x)','[mantissa, exponent]');def('pymath','math.modf',x=>[x-trunc(x),trunc(x)],'math.modf(x)','[fractional, integer]');
[['comb','comb'],['perm','perm'],['factorial','factorial'],['copysign','copysign'],['erf','erfinv'],['expm1','expm1'],['exp2','exp2'],['fabs','fabs'],['fmod','fmod'],['gamma','rgamma'],['lgamma','lgamma'],['isclose','isclose'],['isfinite','isfinite'],['isinf','isinf'],['isnan','isnan'],['ldexp','ldexp'],['log1p','log1p'],['nextafter','nextafter'],['ulp','ulp'],['fma','fma']].forEach(([n,s])=>{if(n==='erf')def('pymath','math.erf',M.erf,'math.erf(x)','error function');else if(n==='gamma')def('pymath','math.gamma',M.gamma,'math.gamma(x)','gamma function');else pm(n,s)});
def('pymath','math.erfc',M.erfc,'math.erfc(x)','complementary error function');
const ST='pystat';const sa=(n,src)=>al('statistics.'+n,src,ST);
[['mean','fmean'],['fmean','fmean'],['geometric_mean','geomean'],['harmonic_mean','harmmean'],['median_low','median_low'],['median_high','median_high'],['mode','mode'],['multimode','multimode'],['pstdev','pstdev'],['pvariance','pvariance'],['stdev','stdev'],['variance','variance'],['correlation','correlation'],['covariance','covariance']].forEach(([n,s])=>sa(n,s));
def(ST,'statistics.median',(...a)=>{const s=H.srt(V(a));return H.q7(s,.5)},'statistics.median(data)','median',1);def(ST,'statistics.quantiles',(...a)=>{let n=4;if(a.length>1&&!Array.isArray(a[a.length-1]))n=a.pop();const s=H.srt(V(a)),N=s.length;const out=[];for(let i=1;i<n;i++){const m=i*(N+1)/n,j=floor(m),d=m-j;out.push(j<1?s[0]:j>=N?s[N-1]:s[j-1]+(s[j]-s[j-1])*d)}return out},'statistics.quantiles(data[, n])','cut points (exclusive method)',1);
def(ST,'statistics.linear_regression',(x,y)=>[LIB.slope.f(x,y),LIB.intercept.f(x,y)],'statistics.linear_regression(x, y)','[slope, intercept]',1);def(ST,'statistics.median_grouped',(...a)=>{let w=1;const s=H.srt(V(a)),x=H.q7(s,.5),L=x-w/2,cf=s.filter(v=>v<L).length,f_=s.filter(v=>v>=L&&v<L+w).length;return L+w*(s.length/2-cf)/f_},'statistics.median_grouped(data)','grouped median',1);
const NP='np';const na=(n,src)=>{if(LIB['np.'+n])return;if(LIB[src])al('np.'+n,src,NP);else if(LIB['math.'+src])al('np.'+n,'math.'+src,NP)};
const NPL=[['sin','math.sin'],['cos','math.cos'],['tan','math.tan'],['arcsin','math.asin'],['arccos','math.acos'],['arctan','math.atan'],['arctan2','math.atan2'],['sinh','math.sinh'],['cosh','math.cosh'],['tanh','math.tanh'],['arcsinh','math.asinh'],['arccosh','math.acosh'],['arctanh','math.atanh'],['exp','math.exp'],['exp2','exp2'],['expm1','expm1'],['log','math.log'],['log2','math.log2'],['log10','math.log10'],['log1p','log1p'],['sqrt','math.sqrt'],['cbrt','math.cbrt'],['square','sq'],['abs','fabs'],['absolute','fabs'],['fabs','fabs'],['floor','math.floor'],['ceil','math.ceil'],['trunc','math.trunc'],['fix','math.trunc'],['rint','roundeven'],['round','roundeven'],['around','roundeven'],['deg2rad','math.radians'],['rad2deg','math.degrees'],['degrees','math.degrees'],['radians','math.radians'],['hypot','math.hypot'],['sinc','nsinc'],['mean','fmean'],['average','fmean'],['median','statistics.median'],['std','pstdev'],['var','pvariance'],['sum','total'],['prod','product'],['cumsum','cumsum'],['cumprod','cumprod'],['diff','diffs'],['sort','sorted'],['unique','unique'],['ptp','spread'],['argmax','argmax'],['argmin','argmin'],['linspace','linspace'],['arange','arange'],['dot','dot'],['cross','cross'],['clip','clamp'],['mod','mod'],['fmod','fmod'],['remainder','mod'],['gcd','math.gcd'],['lcm','math.lcm'],['heaviside','heaviside'],['reciprocal','recip'],['negative','neg'],['power','pow'],['float_power','pow'],['percentile','percentile'],['quantile','quantile'],['sign','sign_'],['copysign','copysign'],['nextafter','nextafter'],['logaddexp','logaddexp'],['nanmean','fmean'],['nanstd','pstdev'],['nansum','total'],['corrcoef','correlation'],['cov','covariance'],['interp1','interp'],['isfinite','isfinite'],['isnan','isnan'],['isinf','isinf'],['spacing','ulp'],['ldexp','ldexp'],['frexp','math.frexp'],['modf','math.modf'],['divmod','divmod'],['flip','reversed'],['max','amax'],['min','amin'],['amax','amax'],['amin','amin'],['maximum','fmax'],['minimum','fmin'],['count_nonzero','count_nonzero']];NPL.forEach(([n,s])=>na(n,s));
def(NP,'amax',(...a)=>max(...V(a)),'amax(list)','maximum',1);def(NP,'amin',(...a)=>min(...V(a)),'amin(list)','minimum',1);def(NP,'fmax',(a,b)=>max(a,b),'fmax(a, b)','element-wise max');def(NP,'fmin',(a,b)=>min(a,b),'fmin(a, b)','element-wise min');def(NP,'count_nonzero',(...a)=>V(a).filter(Boolean).length,'count_nonzero(list)','count non-zero',1);
def(NP,'sign_',x=>sign(x),'sign_(x)','sign');def(NP,'logaddexp',(a,b)=>max(a,b)+Math.log1p(exp(-abs(a-b))),'logaddexp(a, b)','ln(eᵃ + eᵇ)');
['amax','amin','fmax','fmin','count_nonzero','sign_','logaddexp'].forEach(n=>na(n,n));NPL.forEach(([n,s])=>na(n,s));
const SP='sp';const spa=(n,src,a,d)=>{if(typeof src==='function')def(SP,'sp.'+n,src,'sp.'+n+a,d);else{al('sp.'+n,src,SP)}};
[['gamma','math.gamma'],['gammaln','lgamma'],['loggamma','lgamma'],['rgamma','rgamma'],['beta','beta'],['betainc','betainc_sp'],['gammainc','gammainc'],['gammaincc','gammaincc'],['digamma','digamma'],['psi','digamma'],['polygamma','polygamma'],['zeta','zeta_sp'],['erf','math.erf'],['erfc','math.erfc'],['erfinv','erfinv'],['erfcinv','erfcinv'],['erfi','erfi'],['erfcx','erfcx'],['dawsn','dawson'],['expit','sigmoid'],['logit','logit'],['expi','ei'],['exp1','e1'],['expn','expn'],['jv','besselj'],['yv','bessely'],['iv','besseli'],['kv','besselk'],['jn','besselj'],['yn','bessely'],['j0','j0'],['j1','j1'],['y0','y0'],['y1','y1'],['i0','i0'],['i1','i1'],['k0','k0'],['k1','k1'],['lambertw','lambertw'],['wrightomega','wrightomega'],['factorial','factorial'],['factorial2','fact2'],['comb','comb'],['perm','perm'],['binom','binomial'],['logsumexp','logsumexp'],['softmax','softmax'],['spherical_jn','sphjn'],['spherical_yn','sphyn'],['eval_legendre','legendre'],['eval_hermite','hermite'],['eval_hermitenorm','hermitee'],['eval_laguerre','laguerre'],['eval_genlaguerre','genlaguerre'],['eval_chebyt','chebyshevt'],['eval_chebyu','chebyshevu'],['eval_gegenbauer','gegenbauer'],['owens_t','owenst'],['sinc','nsinc'],['cbrt','math.cbrt'],['exp10','exp10'],['exp2','exp2'],['agm','agm'],['bernoulli','bernoulli'],['euler','eulernum'],['stirling2','stirling2'],['struve0','struve0'],['airy_ai','airyai'],['airy_bi','airybi'],['shichi_shi','shi'],['shichi_chi','chi'],['sici_si','si'],['sici_ci','ci'],['fresnel_s','fresnels'],['fresnel_c','fresnelc'],['ndtr','normcdf_'],['ndtri','ndtri'],['boxcox','boxcox'],['xlogy','xlogy'],['xlog1py','xlog1py'],['entr','entr'],['rel_entr','rel_entr'],['huber','huber']].forEach(([n,s])=>{
 if(!LIB[s]){const extra={betainc_sp:(a,b,x)=>M.betainc(x,a,b),zeta_sp:(s_,q)=>q===undefined?M.zeta(s_):LIB.hurwitz.f(s_,q),normcdf_:x=>M.ncdf(x),ndtri:p_=>M.ninv(p_),boxcox:(x,l)=>l===0?log(x):(x**l-1)/l,xlogy:(x,y)=>x===0?0:x*log(y),xlog1py:(x,y)=>x===0?0:x*Math.log1p(y),entr:x=>x>0?-x*log(x):x===0?0:-Infinity,rel_entr:(x,y)=>x>0&&y>0?x*log(x/y):x===0&&y>=0?0:Infinity};
  const sig={betainc_sp:'(a, b, x)',zeta_sp:'(s[, q])',normcdf_:'(x)',ndtri:'(p)',boxcox:'(x, λ)',xlogy:'(x, y)',xlog1py:'(x, y)',entr:'(x)',rel_entr:'(x, y)'}[s],dsc={betainc_sp:'regularized incomplete beta (SciPy order)',zeta_sp:'Riemann/Hurwitz zeta',normcdf_:'standard normal CDF',ndtri:'inverse standard normal CDF',boxcox:'Box-Cox transform',xlogy:'x·ln y',xlog1py:'x·ln(1+y)',entr:'−x·ln x',rel_entr:'x·ln(x/y)'}[s];
  def(SP,'sp.'+n,extra[s],'sp.'+n+sig,dsc)}else al('sp.'+n,s,SP)});
def(SP,'sp.ellipk',m=>{req(m<1,'m < 1');return LIB.ellipk.f(sqrt(m))},'sp.ellipk(m)','complete elliptic K (parameter m = k²)');def(SP,'sp.ellipe',m=>LIB.ellipe.f(sqrt(m)),'sp.ellipe(m)','complete elliptic E (m = k²)');
LIB['math.gcd'].f=(...a)=>V(a).reduce((x,y)=>{x=abs(x);y=abs(y);while(y)[x,y]=[y,x%y];return x},0);
/* zespolone (cmath) – opis; implementacja w module liczb zespolonych */
G.CMATH=['phase','rect','sqrt','exp','log','log10','sin','cos','tan','sinh','cosh','tanh'];
G.CMATH.forEach(n=>{LIB['cmath.'+n]={doc:1,cx:1,c:'cmath',a:'cmath.'+n+(n==='rect'?'(r, φ)':n==='isclose'?'(a, b)':'(z)'),d:'complex '+n+' (Complex tab)'}});
/* stałe w stylu Pythona i scipy.constants */
G.LIBCONST={'math.pi':PI,'math.e':Math.E,'math.tau':2*PI,'math.inf':Infinity,'math.nan':NaN,'np.pi':PI,'np.e':Math.E,'np.inf':Infinity,'np.euler_gamma':0.5772156649015329,'sc.c':C0,'sc.speed_of_light':C0,'sc.h':HP,'sc.hbar':HP/(2*PI),'sc.G':GN,'sc.g':G0,'sc.e':QE,'sc.elementary_charge':QE,'sc.k':KB,'sc.Boltzmann':KB,'sc.N_A':NA,'sc.Avogadro':NA,'sc.R':RG,'sc.gas_constant':RG,'sc.epsilon_0':EPS0,'sc.mu_0':1.25663706212e-6,'sc.m_e':ME,'sc.m_p':1.67262192369e-27,'sc.m_n':1.67492749804e-27,'sc.m_u':1.6605390666e-27,'sc.sigma':SB,'sc.Stefan_Boltzmann':SB,'sc.Wien':2.897771955e-3,'sc.Rydberg':10973731.568160,'sc.alpha':7.2973525693e-3,'sc.fine_structure':7.2973525693e-3,'sc.atm':101325,'sc.bar':1e5,'sc.au':1.495978707e11,'sc.light_year':9.4607304725808e15,'sc.parsec':3.0856775814913673e16,'sc.F':96485.33212,'sc.eV':QE,'sc.zero_Celsius':273.15,'sc.inch':0.0254,'sc.foot':0.3048,'sc.mile':1609.344,'sc.pound':0.45359237,'sc.calorie':4.184,'sc.hour':3600,'sc.day':86400,'sc.year':31536000,'sc.golden':(1+sqrt(5))/2,'sc.pi':PI};

/* ---------- jednostki (id, symbol, PL, EN, współczynnik do jednostki bazowej) ---------- */
const U=[
['len','Długość','Length',[['mm','mm','milimetr','millimetre',1e-3],['cm','cm','centymetr','centimetre',1e-2],['dm','dm','decymetr','decimetre',0.1],['m','m','metr','metre',1],['km','km','kilometr','kilometre',1e3],['um','µm','mikrometr','micrometre',1e-6],['nm','nm','nanometr','nanometre',1e-9],['pm','pm','pikometr','picometre',1e-12],['angstrom','Å','angstrem','ångström',1e-10],['inch','in','cal','inch',0.0254],['ft','ft','stopa','foot',0.3048],['yd','yd','jard','yard',0.9144],['mi','mi','mila','mile',1609.344],['nmi','NM','mila morska','nautical mile',1852],['fathom','ftm','sążeń','fathom',1.8288],['furlong','fur','furlong','furlong',201.168],['chain','ch','łańcuch','chain',20.1168],['mil','mil','mil (1/1000 cala)','mil (thou)',2.54e-5],['au','au','jednostka astronomiczna','astronomical unit',1.495978707e11],['ly','ly','rok świetlny','light-year',9.4607304725808e15],['pc','pc','parsek','parsec',3.0856775814913673e16],['pt','pt','punkt typograficzny','typographic point',0.0254/72]]],
['mass','Masa','Mass',[['ug','µg','mikrogram','microgram',1e-9],['mg','mg','miligram','milligram',1e-6],['g','g','gram','gram',1e-3],['dag','dag','dekagram','decagram',1e-2],['kg','kg','kilogram','kilogram',1],['q','q','kwintal','quintal',100],['t','t','tona','tonne',1e3],['ct','ct','karat','carat',2e-4],['gr','gr','gran','grain',6.479891e-5],['oz','oz','uncja','ounce',0.028349523125],['ozt','ozt','uncja trojańska','troy ounce',0.0311034768],['lb','lb','funt','pound',0.45359237],['st','st','kamień','stone',6.35029318],['tonus','ton US','tona amerykańska','short ton',907.18474],['tonuk','ton UK','tona brytyjska','long ton',1016.0469088],['amu','u','jednostka masy atomowej','atomic mass unit',1.6605390666e-27],['slug','slug','slug','slug',14.59390294]]],
['temp','Temperatura','Temperature',[['C','°C','stopień Celsjusza','degree Celsius',[v=>v+273.15,v=>v-273.15]],['K','K','kelwin','kelvin',[v=>v,v=>v]],['F','°F','stopień Fahrenheita','degree Fahrenheit',[v=>(v-32)*5/9+273.15,v=>(v-273.15)*9/5+32]],['Ra','°R','stopień Rankine’a','degree Rankine',[v=>v*5/9,v=>v*9/5]],['Re','°Ré','stopień Réaumura','degree Réaumur',[v=>v*1.25+273.15,v=>(v-273.15)*0.8]]]],
['area','Powierzchnia','Area',[['mm2','mm²','milimetr kw.','square millimetre',1e-6],['cm2','cm²','centymetr kw.','square centimetre',1e-4],['dm2','dm²','decymetr kw.','square decimetre',1e-2],['m2','m²','metr kw.','square metre',1],['are','a','ar','are',100],['ha','ha','hektar','hectare',1e4],['km2','km²','kilometr kw.','square kilometre',1e6],['in2','in²','cal kw.','square inch',6.4516e-4],['ft2','ft²','stopa kw.','square foot',0.09290304],['yd2','yd²','jard kw.','square yard',0.83612736],['acre','ac','akr','acre',4046.8564224],['mi2','mi²','mila kw.','square mile',2589988.110336]]],
['vol','Objętość','Volume',[['ml','ml','mililitr','millilitre',1e-6],['cl','cl','centylitr','centilitre',1e-5],['dl','dl','decylitr','decilitre',1e-4],['l','l','litr','litre',1e-3],['hl','hl','hektolitr','hectolitre',0.1],['m3','m³','metr sześc.','cubic metre',1],['cm3','cm³','centymetr sześc.','cubic centimetre',1e-6],['mm3','mm³','milimetr sześc.','cubic millimetre',1e-9],['galus','gal US','galon amer.','US gallon',3.785411784e-3],['galuk','gal UK','galon bryt.','imperial gallon',4.54609e-3],['qtus','qt US','kwarta amer.','US quart',9.46352946e-4],['ptus','pt US','pinta amer.','US pint',4.73176473e-4],['ptuk','pt UK','pinta bryt.','imperial pint',5.6826125e-4],['flozus','fl oz US','uncja płynu amer.','US fluid ounce',2.95735295625e-5],['flozuk','fl oz UK','uncja płynu bryt.','imperial fluid ounce',2.84130625e-5],['cupus','cup US','filiżanka amer.','US cup',2.365882365e-4],['tbsp','łyżka','łyżka (15 ml)','tablespoon (15 ml)',1.5e-5],['tsp','łyżeczka','łyżeczka (5 ml)','teaspoon (5 ml)',5e-6],['ft3','ft³','stopa sześc.','cubic foot',0.028316846592],['in3','in³','cal sześc.','cubic inch',1.6387064e-5],['yd3','yd³','jard sześc.','cubic yard',0.764554857984],['bbl','bbl','baryłka ropy','oil barrel',0.158987294928]]],
['speed','Prędkość','Speed',[['mps','m/s','metr na sekundę','metre per second',1],['kmh','km/h','kilometr na godzinę','kilometre per hour',1/3.6],['mph','mph','mila na godzinę','mile per hour',0.44704],['kn','kn','węzeł','knot',1852/3600],['fps','ft/s','stopa na sekundę','foot per second',0.3048],['kms','km/s','kilometr na sekundę','kilometre per second',1e3],['mpmin','m/min','metr na minutę','metre per minute',1/60],['mach','Ma','mach (20 °C)','Mach (20 °C)',343],['clight','c','prędkość światła','speed of light',299792458]]],
['time','Czas','Time',[['ns','ns','nanosekunda','nanosecond',1e-9],['us','µs','mikrosekunda','microsecond',1e-6],['ms','ms','milisekunda','millisecond',1e-3],['s','s','sekunda','second',1],['min','min','minuta','minute',60],['h','h','godzina','hour',3600],['d','d','doba','day',86400],['wk','tydz.','tydzień','week',604800],['mo','mies.','miesiąc (średni)','month (average)',2629746],['yr','rok','rok (gregoriański)','year (Gregorian)',31556952],['decade','dek.','dekada','decade',315569520],['century','w.','wiek','century',3155695200],['millennium','tys.','tysiąclecie','millennium',31556952000]]],
['press','Ciśnienie','Pressure',[['Pa','Pa','paskal','pascal',1],['hPa','hPa','hektopaskal','hectopascal',100],['kPa','kPa','kilopaskal','kilopascal',1e3],['MPa','MPa','megapaskal','megapascal',1e6],['GPa','GPa','gigapaskal','gigapascal',1e9],['bar','bar','bar','bar',1e5],['mbar','mbar','milibar','millibar',100],['atm','atm','atmosfera','atmosphere',101325],['at','at','atm. techniczna','technical atmosphere',98066.5],['mmHg','mmHg','milimetr słupa rtęci','millimetre of mercury',133.322387415],['inHg','inHg','cal słupa rtęci','inch of mercury',3386.389],['Torr','Torr','tor','torr',101325/760],['psi','psi','funt na cal kw.','pound per square inch',6894.757293168],['ksi','ksi','kilofunt na cal kw.','kilopound per square inch',6894757.293168],['mH2O','mH₂O','metr słupa wody','metre of water',9806.65]]],
['energy','Energia','Energy',[['J','J','dżul','joule',1],['kJ','kJ','kilodżul','kilojoule',1e3],['MJ','MJ','megadżul','megajoule',1e6],['GJ','GJ','gigadżul','gigajoule',1e9],['cal','cal','kaloria','calorie',4.184],['kcal','kcal','kilokaloria','kilocalorie',4184],['Wh','Wh','watogodzina','watt-hour',3600],['kWh','kWh','kilowatogodzina','kilowatt-hour',3.6e6],['MWh','MWh','megawatogodzina','megawatt-hour',3.6e9],['eV','eV','elektronowolt','electronvolt',1.602176634e-19],['keV','keV','kiloelektronowolt','kiloelectronvolt',1.602176634e-16],['MeV','MeV','megaelektronowolt','megaelectronvolt',1.602176634e-13],['BTU','BTU','BTU','British thermal unit',1055.05585262],['ftlbf','ft·lbf','stopofunt','foot-pound',1.3558179483314004],['erg','erg','erg','erg',1e-7],['therm','thm','therm','therm',105505585.262],['toe','toe','tona oleju ekwiwalentnego','tonne of oil equivalent',41.868e9],['tTNT','t TNT','tona TNT','ton of TNT',4.184e9]]],
['power','Moc','Power',[['W','W','wat','watt',1],['mW','mW','miliwat','milliwatt',1e-3],['kW','kW','kilowat','kilowatt',1e3],['MW','MW','megawat','megawatt',1e6],['GW','GW','gigawat','gigawatt',1e9],['PS','KM','koń mechaniczny','metric horsepower',735.49875],['hp','hp','horsepower','mechanical horsepower',745.69987158227],['BTUh','BTU/h','BTU na godzinę','BTU per hour',0.29307107017],['kcalh','kcal/h','kilokaloria na godzinę','kilocalorie per hour',4184/3600],['TR','TR','tona chłodnicza','ton of refrigeration',3516.8528]]],
['data','Dane','Data',[['bit','bit','bit','bit',0.125],['B','B','bajt','byte',1],['kB','kB','kilobajt','kilobyte',1e3],['MB','MB','megabajt','megabyte',1e6],['GB','GB','gigabajt','gigabyte',1e9],['TB','TB','terabajt','terabyte',1e12],['PB','PB','petabajt','petabyte',1e15],['KiB','KiB','kibibajt','kibibyte',1024],['MiB','MiB','mebibajt','mebibyte',1048576],['GiB','GiB','gibibajt','gibibyte',1073741824],['TiB','TiB','tebibajt','tebibyte',1099511627776],['PiB','PiB','pebibajt','pebibyte',1125899906842624],['kbit','kbit','kilobit','kilobit',125],['Mbit','Mbit','megabit','megabit',125000],['Gbit','Gbit','gigabit','gigabit',125000000]]],
['angle','Kąt','Angle',[['rad','rad','radian','radian',1],['deg','°','stopień','degree',Math.PI/180],['arcmin','′','minuta kątowa','arcminute',Math.PI/10800],['arcsec','″','sekunda kątowa','arcsecond',Math.PI/648000],['gon','gon','grad','gradian',Math.PI/200],['turn','obr.','pełny obrót','turn',2*Math.PI],['mrad','mrad','miliradian','milliradian',1e-3],['natomil','mil','tysięczna (NATO)','NATO mil',2*Math.PI/6400]]],
['freq','Częstotliwość','Frequency',[['Hz','Hz','herc','hertz',1],['kHz','kHz','kiloherc','kilohertz',1e3],['MHz','MHz','megaherc','megahertz',1e6],['GHz','GHz','gigaherc','gigahertz',1e9],['THz','THz','teraherc','terahertz',1e12],['rpm','rpm','obroty na minutę','revolutions per minute',1/60],['radps','rad/s','radian na sekundę','radian per second',1/(2*Math.PI)]]],
['force','Siła','Force',[['N','N','niuton','newton',1],['mN','mN','miliniuton','millinewton',1e-3],['kN','kN','kiloniuton','kilonewton',1e3],['MN','MN','meganiuton','meganewton',1e6],['dyn','dyn','dyna','dyne',1e-5],['kgf','kgf','kilogram-siła','kilogram-force',9.80665],['lbf','lbf','funt-siła','pound-force',4.4482216152605],['ozf','ozf','uncja-siła','ounce-force',0.27801385095378125],['kip','kip','kip','kip',4448.2216152605],['pdl','pdl','poundal','poundal',0.138254954376]]],
['fuel','Spalanie','Fuel economy',[['l100km','l/100 km','litry na 100 km','litres per 100 km',[v=>100/v,v=>100/v]],['kml','km/l','kilometry na litr','kilometres per litre',[v=>v,v=>v]],['mpgus','mpg US','mile na galon amer.','miles per US gallon',[v=>v*0.425143707,v=>v/0.425143707]],['mpguk','mpg UK','mile na galon bryt.','miles per imperial gallon',[v=>v*0.354006189,v=>v/0.354006189]]]],
['dens','Gęstość','Density',[['kgm3','kg/m³','kilogram na m³','kilogram per cubic metre',1],['gcm3','g/cm³','gram na cm³','gram per cubic centimetre',1000],['gl','g/l','gram na litr','gram per litre',1],['kgl','kg/l','kilogram na litr','kilogram per litre',1000],['lbft3','lb/ft³','funt na stopę sześc.','pound per cubic foot',16.01846337],['lbgal','lb/gal','funt na galon amer.','pound per US gallon',119.8264273],['ozin3','oz/in³','uncja na cal sześc.','ounce per cubic inch',1729.994044]]],
['accel','Przyspieszenie','Acceleration',[['mps2','m/s²','metr na s²','metre per second squared',1],['g0','g','przyspieszenie ziemskie','standard gravity',9.80665],['fts2','ft/s²','stopa na s²','foot per second squared',0.3048],['Gal','Gal','gal','gal',0.01],['kmhs','km/h/s','km/h na sekundę','km/h per second',1/3.6]]],
['torque','Moment siły','Torque',[['Nm','N·m','niutonometr','newton-metre',1],['kNm','kN·m','kiloniutonometr','kilonewton-metre',1e3],['kgfm','kgf·m','kilogram-siła·metr','kilogram-force metre',9.80665],['lbfft','lbf·ft','funt-siła·stopa','pound-foot',1.3558179483314004],['lbfin','lbf·in','funt-siła·cal','pound-inch',0.1129848290276167],['ozfin','ozf·in','uncja-siła·cal','ounce-inch',0.007061551814],['dyncm','dyn·cm','dyna·centymetr','dyne-centimetre',1e-7]]],
['flow','Przepływ','Flow rate',[['m3s','m³/s','m³ na sekundę','cubic metre per second',1],['ls','l/s','litr na sekundę','litre per second',1e-3],['lmin','l/min','litr na minutę','litre per minute',1e-3/60],['lh','l/h','litr na godzinę','litre per hour',1e-3/3600],['m3h','m³/h','m³ na godzinę','cubic metre per hour',1/3600],['gpm','gal/min','galon amer. na minutę','US gallon per minute',3.785411784e-3/60],['cfm','ft³/min','stopa sześc. na minutę','cubic foot per minute',0.028316846592/60],['cfs','ft³/s','stopa sześc. na sekundę','cubic foot per second',0.028316846592]]],
['charge','Ładunek','Electric charge',[['Coul','C','kulomb','coulomb',1],['kC','kC','kilokulomb','kilocoulomb',1e3],['mAh','mAh','miliamperogodzina','milliampere-hour',3.6],['Ah','Ah','amperogodzina','ampere-hour',3600],['qe','e','ładunek elementarny','elementary charge',1.602176634e-19]]],
['magnet','Indukcja magnetyczna','Magnetic flux density',[['T','T','tesla','tesla',1],['mT','mT','militesla','millitesla',1e-3],['uT','µT','mikrotesla','microtesla',1e-6],['nT','nT','nanotesla','nanotesla',1e-9],['Gs','G','gaus','gauss',1e-4]]],
['radio','Radioaktywność','Radioactivity',[['Bq','Bq','bekerel','becquerel',1],['kBq','kBq','kilobekerel','kilobecquerel',1e3],['MBq','MBq','megabekerel','megabecquerel',1e6],['GBq','GBq','gigabekerel','gigabecquerel',1e9],['Ci','Ci','kiur','curie',3.7e10],['mCi','mCi','milikiur','millicurie',3.7e7],['uCi','µCi','mikrokiur','microcurie',3.7e4],['dpm','dpm','rozpady na minutę','disintegrations per minute',1/60]]],
['absdose','Dawka pochłonięta','Absorbed dose',[['Gy','Gy','grej','gray',1],['mGy','mGy','miligrej','milligray',1e-3],['radd','rad','rad','rad',0.01]]],
['eqdose','Dawka równoważna','Equivalent dose',[['Sv','Sv','siwert','sievert',1],['mSv','mSv','milisiwert','millisievert',1e-3],['uSv','µSv','mikrosiwert','microsievert',1e-6],['rem','rem','rem','rem',0.01],['mrem','mrem','milirem','millirem',1e-5]]],
['illum','Natężenie oświetlenia','Illuminance',[['lx','lx','luks','lux',1],['fc','fc','stopokandela','foot-candle',10.763910417],['ph','ph','fot','phot',1e4]]],
['visc','Lepkość dynamiczna','Dynamic viscosity',[['Pas','Pa·s','paskalosekunda','pascal-second',1],['mPas','mPa·s','milipaskalosekunda','millipascal-second',1e-3],['P','P','puaz','poise',0.1],['cP','cP','centypuaz','centipoise',1e-3]]]];
G.UNITS=U;
const seen=new Set();
for(const [cid,pl,en,list] of U){
 const to=u=>Array.isArray(u[4])?u[4][0]:x=>x*u[4],from=u=>Array.isArray(u[4])?u[4][1]:x=>x/u[4];
 for(const a of list)for(const b of list){if(a===b)continue;let n=a[0]+'_to_'+b[0];if(seen.has(n)||LIB[n])n=cid+'_'+n;seen.add(n);const ta=to(a),fb=from(b);def('conv',n,x=>fb(ta(x)),n+'(x)',a[1]+' → '+b[1]+' ('+en.toLowerCase()+')')}
}
})(window);
