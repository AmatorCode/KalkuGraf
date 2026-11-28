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
