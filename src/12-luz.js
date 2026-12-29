/* Luz: el volumen del cómic. El vuelo se dibuja con tinta en un lienzo aparte y aquí se ilumina en la tarjeta gráfica:
   relieve, materiales, sombras, atmósfera, nubes, agua, resplandor y revelado final. La tinta nunca recibe luz: el contorno
   queda negro y los grises se imprimen con puntos. Si el equipo no puede, el juego vuelve solo al dibujo plano. */
const Luz = (() => {
  const MAXF = 6, VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const BASE = `precision highp float;uniform vec2 uR,uPx,uSol,uDes,uVel;uniform sampler2D uN,uEsc,uS1,uS2,uFon,uH;uniform float uT,uDia,uAtm,uFue;uniform vec3 uNoc,uCA,uCB,uCS;uniform vec4 uF[${MAXF}];uniform vec3 uFc[${MAXF}];
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h2(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float B(vec2 u){return texture2D(uN,u).b;}float W(vec2 u){return texture2D(uN,u).a;}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);vec2 r=texture2D(uN,(i.xy+vec2(37.,17.)*i.z+f.xy+.5)/256.).rg;return mix(r.x,r.y,f.z);}
vec2 U(vec2 p){return vec2(p.x/uR.x,1.-p.y/uR.y);}float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
vec3 focos(vec2 p){vec3 c=vec3(0.);for(int i=0;i<${MAXF};i++){float r=uF[i].z;if(r>0.){vec2 d=p-uF[i].xy;c+=uFc[i]*uF[i].w*r*r/(dot(d,d)*3.+r*r*.6)*smoothstep(r*3.,r*.4,length(d));}}return c;}
/* reflejo de un material según su rugosidad (GGX) */
float brillo(vec3 N,vec3 L,float ro){vec3 H=normalize(L+vec3(0.,0.,1.));float a=ro*ro,a2=a*a,nh=max(dot(N,H),0.),d=nh*nh*(a2-1.)+1.;return a2/(3.1416*d*d+.0004)*max(dot(N,L),0.)*.25;}
/* cáusticas: la red de luz que deja el agua en movimiento */
float caus(vec2 p){p+=.05*(vec2(B(p+uT*.01),B(p+.4-uT*.012))-.5);float a=W(p+uT*vec2(.011,.007)),b=W(p*1.31+.4-uT*vec2(.008,.012));return pow(max(a,b),5.)*smoothstep(.3,.9,a+b)*1.5;}
float est(vec2 p,float s,float q,vec2 v){vec2 g=p/s,i=floor(g),f=fract(g)-.5,r=h2(i);if(r.x<q)return 0.;f-=(r.yx-.5)*.6;float l=min(length(v)/s,.7);if(l>.02){vec2 d=normalize(v);f-=d*clamp(dot(f,d),-l*.5,l*.5);}return smoothstep(1.+r.y*1.3,.2,length(f)*s)*(.4+.6*r.y)/(1.+l*1.4);}
vec3 espacio(vec2 p){vec2 w=(p+uDes)/1024.;vec2 q=w+.16*(vec2(B(w*2.),B(w*2.+.37))-.5);float n=B(q),m=B(q*2.+.5),o=B(q*3.+.2);
vec3 c=uNoc*(.45+.55*n);c+=uCB*smoothstep(.45,.95,n*.6+m*.4)*.3;c+=uCA*pow(smoothstep(.35,.9,n*m*1.7),2.)*.42;c*=1.-.55*smoothstep(.55,.85,o);return c;}
vec3 astros(vec2 p){float a=est(p+uDes,34.,.7,uVel)+est(p+uDes*1.0,87.,.72,uVel)*1.6+est(p+uDes*.5,21.,.8,uVel*.5)*.5;return mix(vec3(1.,.95,.85),uCB*2.,h1(floor((p+uDes)/87.))*.4)*a*1.5;}
/* partículas del aire: nieve, polvo, brasas y esporas */
uniform vec4 uPar;uniform vec3 uParC;vec3 motas(vec2 p){if(uPar.w<=0.)return vec3(0.);float a=0.;for(int i=0;i<3;i++){float k=float(i),s=70.-k*18.;vec2 q=p+uDes*(1.15-k*.25)-uPar.xy*uT*(1.-k*.22)+vec2(sin(uT*.8+p.y*.011+k*2.)*uPar.z,k*41.);a+=est(q,s,1.-uPar.w,uPar.xy*.05+uVel)*(1.-k*.25);}return uParC*a;}
`;
  const CIELO = `uniform vec2 uAnc,uCam;uniform vec3 uCen,uHor,uWar,uT0,uT1,uT2,uNub;uniform float uZo,uHz,uEsp,uPue,uAgua,uHie,uPai,uTer,uHx,uHd,uSem,uRay,uLuna;
float alto(float x){float i=clamp((x-uHx)/uHd,0.,125.99),k=floor(i);vec4 a=texture2D(uH,vec2((k+.5)/128.,.5)),b=texture2D(uH,vec2((k+1.5)/128.,.5));return mix(a.r*255.+a.g,b.r*255.+b.g,i-k)*3.-640.;}
/* dispersión atmosférica: el aire es más denso cerca del horizonte y manda la luz hacia adelante */
vec3 aire(vec2 p){float a=(uHz-p.y)/uR.y,den=exp(-max(a,0.)*2.4),d=length(p-uSol)/uR.y,mu=cos(min(d*1.5,3.14)),ray=.72+.28*mu*mu,mie=.02/pow(1.6-1.5*mu,1.5);
vec3 c=mix(uCen,uHor,den)*ray*(.1+.82*uDia)+uNoc*.5*(1.-uDia);c=mix(c,uWar*(.35+.65*uDia+.2*mu),uPue*den*(.3+.7*exp(-d*1.8)));c+=uCS*mie*(.25+uDia*.75)*(1.-.5*uEsp);
c+=uCS*smoothstep(.043,.037,d)*(uLuna>.5?.9:3.);return c;}
vec3 fondo(vec2 p){float e=max(uEsp,(1.-uDia)*.75);vec3 c=uEsp<1.?aire(p):vec3(0.);if(e>0.){vec3 s=espacio(p)+astros(p);if(uEsp>=1.){float d=length(p-uSol)/uR.y;s+=uCS*(smoothstep(.034,.028,d)*3.+.0016/(d*d+.006));c=s;}else c=mix(c,s,uEsp)+s*(1.-uEsp)*(1.-uDia)*.55;}return c;}
/* geometría procedural: tres cordilleras que nacen del ruido */
vec3 sierras(vec2 p,vec3 c){if(uPai<=0.)return c;for(int i=0;i<3;i++){float k=float(i),x=(p.x+uDes.x*(.12+k*.14))/900.+k*.31+uSem;float am=(.24-k*.035)*uPai,h=B(vec2(x*.7,.13+k*.2))*.7+B(vec2(x*2.9,.4+k*.1))*.24+B(vec2(x*9.,.7))*.06,y=uHz-(h-.3)*am*uR.y+k*.02*uR.y;
if(p.y>y){float h3=B(vec2((x+.004)*.7,.13+k*.2))*.7+B(vec2((x+.004)*2.9,.4+k*.1))*.24;vec2 q=vec2(x*5.,(p.y-y)/420.+k);float r=B(q),rx=B(q+vec2(.012,0.))-r,ry=B(q+vec2(0.,.012))-r,s=sign(uSol.x-p.x);
float l=clamp(.5+(h-.06-h3)*s*4.-rx*s*5.-ry*4.,.08,1.3);vec3 al=mix(uT2,uT1,r);al=mix(al,uT0,smoothstep(.1,0.,(p.y-y)/uR.y-r*.05)*.7);
vec3 m=al*(uCS*l*(.2+.8*uDia)+uHor*.16+uNoc*.35);float f=uAtm*(.68-k*.2)+.35*uAtm*smoothstep(-.02,.16,(p.y-y)/uR.y);c=mix(m,mix(uHor*(.12+.88*uDia),uWar,uPue*.5)+uNoc*.2*(1.-uDia),clamp(f,0.,.92));}}return c;}
/* nubes volumétricas: se camina hacia adentro y en cada paso se pregunta cuánta luz llega */
vec3 nubes(vec2 p,vec3 c){if(uNub.x<=0.)return c;float ev=smoothstep(uNub.y-190.,uNub.y+130.,p.y)*smoothstep(uNub.z+150.,uNub.z-130.,p.y);if(ev<=0.)return c;vec2 w=(p+uDes*.8)/175.;vec2 L=normalize(uSol-p)*.42;float T=1.;vec3 a=vec3(0.);vec3 os=mix(uNoc*.8,uCen*.7+uHor*.12,.75*uDia)+uWar*uPue*.12,cl=(uHor*.22+uCS*.72)*(.2+.8*uDia)+uWar*uPue*.35;
for(int i=0;i<PASOS;i++){vec3 q=vec3(w.x+uT*.018,w.y*1.55,float(i)*(1.5/float(PASOS))+uSem*7.);float d=(n3(q)*.6+n3(q*2.13)*.27+n3(q*4.4)*.13-1.+uNub.x*ev)*1.5;if(d>0.){float o=max(0.,n3(q+vec3(L,-.2))*.62+n3((q+vec3(L,-.2))*2.13)*.3-.92+uNub.x*ev);float lu=smoothstep(.25,.75,exp(-o*8.));float e=1.-exp(-d*90./float(PASOS));a+=T*e*mix(os,cl,lu);T*=1.-e;if(T<.04)break;}}return c*T+a;}
void main(){vec2 p=vec2(gl_FragCoord.x*uPx.x,uR.y-gl_FragCoord.y*uPx.y);vec3 c;vec2 w=(p-uAnc)/uZo+uCam;float te=-1.,al=0.;if(uTer>.5){al=alto(w.x);te=w.y-al;}
if(te<=0.){if(uAgua>0.&&p.y>uHz){/* reflejo planar: el cielo se vuelve a mirar de cabeza */float pr=(p.y-uHz)/uR.y,o=(B(vec2((p.x+uDes.x*.4)/(300.+900.*pr),pr*3.2/(pr+.18)-uT*.02))-.5);vec2 q=vec2(p.x+o*46.*(.3+pr*3.),2.*uHz-p.y+o*70.*(.2+pr*2.));q.y=min(q.y,uHz-1.);vec3 r=sierras(q,fondo(q));vec3 ho=uCB*.35*(.15+.85*uDia)+uNoc*.25;c=mix(r,ho,clamp(pr*1.9,0.,.72));c+=uCS*pow(max(0.,1.-abs(p.x-uSol.x+o*60.)/(40.+pr*420.)),2.)*smoothstep(.02,.2,o)*1.2*(.3+.7*uDia);c+=uCB*caus(vec2(p.x+uDes.x*.4,p.y*2.2)/420.)*pr*.9*uDia;}
else{c=fondo(p);c=nubes(p,c);c=sierras(p,c);}
/* rayos: la luz se corta con lo que tenga delante */
}else{/* terreno: normal, rugosidad, oclusión, sombra propia, luz que atraviesa el hielo y reflejo */
float hx=alto(w.x+7.)-alto(w.x-7.);vec2 g=w/260.;float r=B(g+uSem),rx=B(g+vec2(.02,0.)+uSem)-r,ry=B(g+vec2(0.,.02)+uSem)-r,su=exp(-te/26.);vec3 N=normalize(vec3(hx/14.*su-rx*3.4,-ry*3.4-1.1*su,1.));vec2 s2=uSol-p;vec3 L=normalize(vec3(normalize(s2)*.85,.55));if(uSol.y>p.y)L=normalize(vec3(L.x,-.5,.6));
float vet=te+(r-.5)*46.;vec3 a=mix(uT0,uT1,smoothstep(26.,40.,vet));a=mix(a,uT2,smoothstep(120.,250.,vet)*.8);a*=.82+.36*B(g*3.7);float gri=smoothstep(.06,.0,abs(W(g*1.3)-.42)*.6);a*=1.-.35*gri*(1.-uHie);
float so=1.;vec2 st=vec2(sign(s2.x)*16.,-max(6.,16.*abs(s2.y)/(abs(s2.x)+60.)));for(int i=1;i<6;i++){vec2 q=w+vec2(0.,-te)+st*float(i);so=min(so,smoothstep(-16.,10.,alto(q.x)-q.y+4.));}
vec2 sp=p-vec2(0.,te*uZo);float no=0.;for(int i=1;i<4;i++)no=max(no,texture2D(uS1,U(sp+normalize(vec2(s2.x,-abs(s2.y)-40.))*float(i)*13.*uZo)).a);so*=1.-.6*no*smoothstep(46.,0.,te);
float oc=mix(.42,1.,exp(-te/210.))*(1.-.3*smoothstep(.55,.1,r)),nl=max(dot(N,L),0.),ro=mix(.75,.24,max(uHie,uAgua*.4))+.25*(r-.5);
c=a*(uCS*nl*so*(.18+.92*uDia)*1.25+mix(uHor,uNoc*2.,1.-uDia*uAtm)*.3*oc+uNoc*.22);c*=mix(.75,1.,oc);c+=uCS*brillo(N,L,clamp(ro,.12,1.))*so*.35*(.2+.8*uDia);
c+=mix(uT0*uCB,uCA*uT0,.15)*uHie*exp(-te/85.)*(.35+.4*uDia)*(.6+.8*r);c+=uCB*uHie*caus(w/420.)*exp(-te/130.)*.8;
float fl=smoothstep(9.,1.,abs(hx))*max(uHie,uAgua*.7+.12)*exp(-te/44.);if(fl>.02){vec4 e=texture2D(uEsc,U(sp-vec2((r-.5)*9.,te*uZo*1.15)));c=mix(c,e.rgb*e.rgb,e.a*fl*.55);}c+=a*focos(p)*exp(-te/90.);c+=uCS*exp(-te/5.)*max(dot(normalize(vec2(hx/14.,-1.)),normalize(s2)),0.)*.35*so*uDia;}
float ra=0.;if(uRay>0.){vec2 q=p,d=(uSol-p)/float(RAYOS);float k=0.;for(int i=0;i<RAYOS;i++){q+=d;k+=1.-texture2D(uS1,U(q)).a;}float m=length(p-uSol)/uR.y;ra=uRay*pow(k/float(RAYOS),3.)*exp(-m*2.7)*(.75+.5*B(vec2(atan(p.y-uSol.y,p.x-uSol.x)*.32,.3+uT*.004)));if(te>0.)ra*=.25;}
if(uAtm>0.&&uEsp<1.){/* niebla volumétrica pegada al suelo */float b=uTer>.5?exp(-max(-te,0.)/120.)*exp(-max(te,0.)/18.):exp(-abs(p.y-uHz)/(uR.y*.09));vec2 q=(p+uDes*.9)/360.;float n=B(q+vec2(uT*.006,0.))*.6+B(q*2.1-vec2(uT*.01,.3))*.4;float f=clamp(b*uAtm*(n*1.5-.35),0.,.75)*(1.-uEsp);c=mix(c,(uHor*(.12+.88*uDia)+uNoc*.3+focos(p)*1.4),f);}
c+=motas(p)*(.3+.7*uDia+.4*uEsp);gl_FragColor=vec4(sqrt(clamp(c*.25,0.,1.)),clamp(ra,0.,1.));}`;
  const SUELO = `uniform vec2 uAnc,uCam;uniform vec3 uT0,uT1,uT2,uHor;uniform float uZo,uRad,uAgua,uHie,uSem,uAlt,uCra;
float crat(vec2 w,float s,out float bo){vec2 g=w/s,i=floor(g);vec2 r=h2(i+uSem);float ra=.14+.24*r.x;bo=0.;if(h1(i+9.+uSem)<.45)return 0.;float d=length(fract(g)-.5-(r-.5)*(.96-2.*ra))/ra;bo=smoothstep(1.,.8,d);return (smoothstep(1.35,1.,d)*smoothstep(.72,1.,d)*.9-smoothstep(1.,.35,d)*1.)*ra*s*.02;}
float al(vec2 w){float b;return B(w/620.+uSem)*1.5+B(w/170.)*.5+B(w/52.+.3)*.16+(crat(w,210.,b)+crat(w+77.,96.,b))*uCra;}
void main(){vec2 p=vec2(gl_FragCoord.x*uPx.x,uR.y-gl_FragCoord.y*uPx.y);vec2 w=(p-uAnc)/uZo+uCam;float R=length(w);vec3 c;vec3 L=normalize(vec3(normalize(uSol-uR*.5),uAlt));
if(R<uRad){float h=al(w),e=5.;vec3 N=normalize(vec3((h-al(w+vec2(e,0.)))*3.4,(h-al(w+vec2(0.,e)))*3.4,1.));float m=B(w/310.+.21+uSem),f=B(w/60.),bo,b2;crat(w,210.,bo);crat(w+77.,96.,b2);
vec3 a=mix(uT0,uT1,smoothstep(.42,.62,m*.75+f*.25));a=mix(a,uT2,max(bo,b2)*.3*uCra);a*=.86+.28*B(w/29.);float ro=mix(.85,.4,uHie)+.3*(f-.5),lago=uAgua>1.5?1.:uAgua*smoothstep(.3,.24,B(w/620.+uSem)*.8+f*.06);
if(uHie>0.){float v=smoothstep(.035,.0,abs(m-.5))+smoothstep(.03,0.,abs(B(w/420.+.6)-.47))*.7;a=mix(a,uT2,min(v,1.)*.55);ro+=v*.3;}
/* sombras direccionales suaves: el dibujo desenfocado, corrido hacia donde no llega el sol */
vec2 d=L.xy/max(L.z,.35)*uZo;float s=texture2D(uS1,U(p+d*5.)).a*.4+texture2D(uS1,U(p+d*11.)).a*.4+texture2D(uS2,U(p+d*17.)).a*.35;s=clamp(s,0.,1.);float oc=(1.-.42*texture2D(uS2,U(p)).a)*mix(.72,1.,smoothstep(.55,1.35,h));
float nl=max(dot(N,L),0.),wr=max((dot(N,L)+.35)/1.35,0.);nl=mix(nl,wr,uHie*.8);vec3 ci=mix(uNoc*1.3,uHor,uAtm*uDia*.8);c=a*(uCS*nl*(1.-.78*s)*(.28+1.*uDia)*1.12+ci*.34*oc+.05);c+=uCS*brillo(N,L,clamp(ro,.16,1.))*(1.-s)*.4;
c+=a*uCB*uHie*(.25+.45*smoothstep(.9,.4,h))*(.4+.6*uDia);c+=uCB*uHie*caus(w/520.)*.3*smoothstep(.95,.5,h)*(1.-s);
if(lago>0.){vec2 o=vec2(B(w/90.+uT*.012)-.5,B(w/90.+.5-uT*.012)-.5);if(uAgua>1.5){vec2 q=mat2(.6,-.8,.8,.6)*w;o=vec2(B(w/430.+uT*.006),B(q/510.-uT*.005))*.62+vec2(B(q/173.-uT*.01),B(w/211.+.5+uT*.009))*.38-.5;}vec3 re=mix(espacio(w*.7+o*120.),uHor*uDia+uNoc*.3,uAtm*.75);vec3 NL=normalize(vec3(o*1.3,1.));vec3 ag=mix(uCB*.4,re,.5)+uCB*(uAgua>1.5?caus(mat2(.8,-.6,.6,.8)*w/610.+B(w/900.)*.9)*smoothstep(.35,.75,B(w/760.+.37))*1.15:caus(w/420.))*(.3+.5*uDia)+uCS*brillo(NL,L,.2)*.8;ag*=1.-.5*s;vec4 es=texture2D(uEsc,U(p-vec2(o.x*16.,24.)));ag=mix(ag,es.rgb*es.rgb,es.a*.35);c=mix(c,ag,smoothstep(0.,.6,lago));}
c+=a*focos(p)*1.2;c*=1.-.65*smoothstep(uRad-70.,uRad,R);float n=B(w/480.+uT*vec2(.007,.003))*.6+B(w/210.-uT*vec2(.009,.004))*.4;c=mix(vec3(lum(c)),c,.84);c=mix(c,(uHor*(.15+.85*uDia)+focos(p)),clamp((n-.48)*uAtm*1.15,0.,.42));
}else{c=(espacio(p)+astros(p))*.8;float k=(R-uRad);c+=uHor*uAtm*exp(-k/46.)*(.25+.75*uDia)*(.5+.5*dot(normalize(w),L.xy));c=mix(c,uT2*.25,exp(-k/9.));}
c+=motas(p)*(.4+.6*uDia);gl_FragColor=vec4(sqrt(clamp(c*.25,0.,1.)),0.);}`;
  /* copia pequeña: en el canal alfa va el volumen; en el color, solo lo que emite luz */
  const CHICO = `void main(){vec2 u=gl_FragCoord.xy*uPx/uR,d=uPx/uR*.25;vec4 c=(texture2D(uEsc,u+d)+texture2D(uEsc,u-d)+texture2D(uEsc,u+vec2(d.x,-d.y))+texture2D(uEsc,u+vec2(-d.x,d.y)))*.25;float M=max(c.r,max(c.g,c.b)),m=min(c.r,min(c.g,c.b)),s=(M-m)/(M+.001);gl_FragColor=vec4(c.rgb*c.rgb*smoothstep(.55,.85,s)*smoothstep(.7,.98,M),smoothstep(.55,.95,c.a));}`;
  const BORRO = `uniform vec2 uD;void main(){vec2 u=gl_FragCoord.xy*uPx/uR;vec4 c=texture2D(uEsc,u)*.227;c+=(texture2D(uEsc,u+uD*1.385)+texture2D(uEsc,u-uD*1.385))*.316;c+=(texture2D(uEsc,u+uD*3.231)+texture2D(uEsc,u-uD*3.231))*.0703;gl_FragColor=c;}`;
  const REVELA = `uniform vec3 uLuzC,uSomC;uniform float uCel,uTon,uLim;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 p=vec2(gl_FragCoord.x*uPx.x,uR.y-gl_FragCoord.y*uPx.y),u=U(p);vec2 fr=mat2(.707,-.707,.707,.707)*p/uCel;float pt=length(fract(fr)-.5)*1.36;
vec4 e=texture2D(uEsc,u),bg=texture2D(uFon,u);vec3 b=bg.rgb*bg.rgb*4.;
/* desenfoque de movimiento: solo hacia los bordes, para que el centro se lea */
float bo=smoothstep(.3,.62,length((u-.5)*vec2(1.,.9)));vec2 v=uVel*bo;if(dot(v,v)>4.){vec4 s=e;vec3 t=b;for(int i=1;i<4;i++){vec2 o=v*float(i)/3.*.6;s+=texture2D(uEsc,U(p+o))+texture2D(uEsc,U(p-o));vec3 q=texture2D(uFon,U(p+o)).rgb,q2=texture2D(uFon,U(p-o)).rgb;t+=(q*q+q2*q2)*4.;}e=s/7.;b=t/7.;}
vec4 s1=texture2D(uS1,u),s2=texture2D(uS2,u);vec3 c=vec3(0.);float a=e.a;
if(a>.004){vec3 al=pow(e.rgb/a,vec3(2.2));float ti=smoothstep(.015,.09,lum(al));vec2 g=vec2(texture2D(uS1,U(p+vec2(4.,0.))).a-texture2D(uS1,U(p-vec2(4.,0.))).a,texture2D(uS1,U(p+vec2(0.,4.))).a-texture2D(uS1,U(p-vec2(0.,4.))).a);
float l0=lum(e.rgb),lx=lum(texture2D(uEsc,U(p+vec2(1.3,0.))).rgb)-l0,ly=lum(texture2D(uEsc,U(p+vec2(0.,1.3))).rgb)-l0;vec3 N=normalize(vec3(-g*2.4-vec2(lx,ly)*.35,1.));
vec3 L=normalize(vec3(normalize(uSol-p+.01)*.8,.72));float nl=dot(N,L),k=smoothstep(.12,.62,nl);float M=max(al.r,max(al.g,al.b)),sa=(M-min(al.r,min(al.g,al.b)))/(M+.01);
float tr=mix(k,step(pt,k*1.15),.55);vec3 li=mix(uSomC,uLuzC,tr);li*=1.-.22*s2.a*(1.-k);c=al*li;c+=uCS*brillo(N,L,mix(.34,.75,sa))*ti*.32*(.3+.7*uDia);
c+=uCS*pow(1.-N.z,1.4)*max(dot(N.xy,L.xy),0.)*1.5*ti*(.35+.65*uDia);c+=al*uCS*(1.-s1.a)*.45*smoothstep(.35,.8,M)*ti;c+=al*focos(p)*(.35+.65*(1.-N.z))*1.1;c=mix(al*.92,c,uFue);}
vec3 re=s1.rgb*.35+s2.rgb*.95;re+=focos(p)*.09*(1.-a);re+=uCS*bg.a*.55*(1.-.55*a);b+=re;c+=re*.45;
/* etalonaje: ACES, sombras hacia la noche de la temporada y un poco más de color */
b=pow(aces(b*uTon),vec3(.4545));float lb=lum(b);float l2=floor(lb*7.+(1.-pt)*.98)/7.;b*=mix(1.,clamp((l2+.02)/(lb+.02),.55,1.45),.42);c=pow(aces(c*.86),vec3(.4545));
vec3 o=mix(b,c,a);float l=lum(o);o=mix(vec3(l),o,1.13);o=mix(o,pow(uNoc,vec3(.4545)),.1*(1.-smoothstep(0.,.35,l))*(1.-a));vec2 q=u-.5;o*=1.-dot(q,q)*.34*(1.-a*.6);o*=.985+.03*h1(floor(p*1.6));gl_FragColor=vec4(o,1.);}`;

  let cv = null, gl = null, falla = false, quad = null, ruido = null, texE = null, texH = null, altos = null, progs = {}, blancos = {}; const Q = { alta: { pasos: 9, rayos: 14, e: .56 }, ligera: { pasos: 5, rayos: 6, e: .36 } };
  const lin = h => [1, 3, 5].map(i => Math.pow(parseInt(h.substr(i, 2), 16) / 255, 2.2)), mz = (a, b, t) => a.map((v, i) => mez(v, b[i], t));
  function compila(n, fs, def) {
    const k = n + (def || ''); if (progs[k]) return progs[k]; const s = (t, x) => { const o = gl.createShader(t); gl.shaderSource(o, x); gl.compileShader(o); return o; }, pr = gl.createProgram(); gl.attachShader(pr, s(gl.VERTEX_SHADER, VS)); const f = s(gl.FRAGMENT_SHADER, (def || '') + BASE + fs); gl.attachShader(pr, f); gl.bindAttribLocation(pr, 0, 'p'); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(n + ': ' + (gl.getShaderInfoLog(f) || gl.getProgramInfoLog(pr))); const u = {}; for (let i = gl.getProgramParameter(pr, gl.ACTIVE_UNIFORMS) - 1; i >= 0; i--) { const q = gl.getActiveUniform(pr, i), m = q.name.replace('[0]', ''); u[m] = [gl.getUniformLocation(pr, q.name), q.type, q.size]; } return progs[k] = { pr, u };
  }
  function texR() { // ruido procedural en un solo mosaico: azar para volumen (R, G), fractal (B) y celdas (A)
    const N = 256, d = new Uint8Array(N * N * 4), z = azar(4147), R = new Float32Array(N * N), F = new Float32Array(N * N); for (let i = 0; i < N * N; i++) R[i] = z(); const val = (x, y, p, o) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, a = f * f * (3 - 2 * f), b = g * g * (3 - 2 * g), q = (u, v) => R[((u % p + p) % p + o) % N + ((v % p + p) % p + o * 3) % N * N]; return mez(mez(q(i, j), q(i + 1, j), a), mez(q(i, j + 1), q(i + 1, j + 1), a), b); };
    let mi = 9, ma = -9; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let s = 0, a = .5; for (let o = 0, p = 4; o < 6; o++, p *= 2, a *= .5) s += a * val(x / N * p, y / N * p, p, o * 31); F[y * N + x] = s; mi = Math.min(mi, s); ma = Math.max(ma, s); }
    const C = 14, pc = Array.from({ length: C * C }, () => [z(), z()]); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const k = (y * N + x) * 4, u = x / N * C, v = y / N * C, i = Math.floor(u), j = Math.floor(v); let m = 9; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const c = pc[((i + a + C) % C) + ((j + b + C) % C) * C], e = i + a + c[0] - u, f = j + b + c[1] - v; m = Math.min(m, e * e + f * f); } d[k] = R[y * N + x] * 255; d[k + 1] = R[((y + 17) % N) * N + (x + 37) % N] * 255; d[k + 2] = (F[y * N + x] - mi) / (ma - mi) * 255; d[k + 3] = Math.min(1, Math.sqrt(m)) * 255; } return tex(N, N, d, gl.REPEAT);
  }
  function tex(w, h, d, env, fil) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_WRAP_S, env || gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, env || gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, fil || gl.LINEAR], [gl.TEXTURE_MAG_FILTER, fil || gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, d || null); return t; }
  function blanco(n, w, h) { w = Math.max(1, w | 0); h = Math.max(1, h | 0); let b = blancos[n]; if (b && b.w === w && b.h === h) return b; if (b) { gl.deleteTexture(b.t); gl.deleteFramebuffer(b.f); } b = blancos[n] = { w, h, t: tex(w, h), f: gl.createFramebuffer() }; gl.bindFramebuffer(gl.FRAMEBUFFER, b.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, b.t, 0); return b; }
  function ini() {
    if (gl || falla) return !falla; try {
      cv = $('#luz'); gl = cv && cv.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance' }); if (!gl || gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT).precision < 20) throw new Error('sin webgl');
      quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);
      ruido = texR(); texE = tex(1, 1); texH = tex(128, 1, null, 0, gl.NEAREST); cv.addEventListener('webglcontextlost', e => { e.preventDefault(); falla = true; Luz.on = false; });
    } catch (e) { falla = true; if (window.__ver) console.warn('Luz', String(e)); } return !falla;
  }
  function pasa(pg, F, a, w, h, tx, ex) { // un pase completo sobre un blanco
    gl.bindFramebuffer(gl.FRAMEBUFFER, a ? a.f : null); gl.viewport(0, 0, w, h); gl.useProgram(pg.pr); let n = 0; const V = { ...F, ...ex, uPx: [F.uR[0] / w, F.uR[1] / h] };
    for (const k in pg.u) { const [l, t] = pg.u[k]; if (t === gl.SAMPLER_2D) { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, tx[k] || ruido); gl.uniform1i(l, n++); continue; } const v = V[k]; if (v == null) continue; if (t === gl.FLOAT) gl.uniform1f(l, v); else if (t === gl.FLOAT_VEC2) gl.uniform2fv(l, v); else if (t === gl.FLOAT_VEC3) gl.uniform3fv(l, v); else gl.uniform4fv(l, v); } gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  /* Cómo es el aire de cada mundo. par: hacia dónde van las motas, cuánto ondean y cuántas hay. */
  const AIRE = { tierra: { nub: .56, agua: 1 }, marte: { nub: .3, par: [46, 9, 12, .16], pc: '#ffc08a' }, titan: { nub: .62, agua: .8, par: [6, 34, 16, .14], pc: '#ffdf9a' }, luna: {}, ceres: { par: [3, 2, 9, .05], pc: '#dfe6c4' }, europa: { par: [-8, 20, 18, .13], pc: '#ffffff' }, triton: { par: [10, -16, 20, .14], pc: '#ffd6ea' }, proxima: { nub: .5, fija: .465, par: [18, -30, 16, .13], pc: '#ff9a5a' }, trappist: { nub: .5, agua: 1, fija: .44, par: [7, -10, 26, .1], pc: '#b8ffd9' }, umbral: { nub: .46, par: [0, -24, 22, .14], pc: '#ff9ad0' } };
  const aireDe = m => AIRE[m.id] || { nub: m.atm > .2 ? .3 + m.atm * .18 : 0, agua: m.t === 0 && m.atm > .2 ? 1 : 0, par: m.t === 3 ? [-8, 20, 18, .13] : m.t === 2 ? [40, 8, 12, .13] : null, pc: m.t === 3 ? '#ffffff' : '#ffd9a8' };
  let F = null, foc = [], ant = null, tCuadro = 0, vel = [0, 0], nv = null, ult = null;
  const Luz = {
    on: false, g: null, aviso: '', tope: 'alta',
    nivel() { const a = S.aj.luz || 'auto'; return a === 'auto' ? S.aj.luzT || 'alta' : a; },
    /** El equipo no alcanza: baja un escalón y lo recuerda. */
    baja() { if ((S.aj.luz || 'auto') !== 'auto' || this.nivel() === 'clasica') return false; S.aj.luzT = this.nivel() === 'alta' ? 'ligera' : 'clasica'; guarda(); return true; },
    abre(w, h, q) { nv = Q[this.nivel()]; if (!nv || !ini()) { this.on = false; return null; } if (!this.g) { this.c = lienzo(w, h); this.g = this.c.getContext('2d'); } if (this.c.width !== w || this.c.height !== h) { this.c.width = w; this.c.height = h; } this.g.setTransform(1, 0, 0, 1, 0, 0); this.g.clearRect(0, 0, w, h); this.on = true; foc = []; F = null; this.q = q; return this.g; },
    foco(g, x, y, r, col, f) { if (!this.on || g !== this.g || foc.length >= MAXF) return; const m = g.getTransform(), q = this.q; foc.push([(m.a * x + m.c * y + m.e) / q, (m.b * x + m.d * y + m.f) / q, r * Math.hypot(m.a, m.b) / q, f == null ? 1 : f, lin(col)]); },
    sol(g, x, y) { if (this.on && F) { const m = g.getTransform(), q = this.q; F.uSol = [(m.a * x + m.c * y + m.e) / q, (m.b * x + m.d * y + m.f) / q]; F.sinDisco = 1; } },
    /** Describe el fondo del cuadro. o: m mundo, modo 0 cielo o 1 suelo, dx/dy avance, hz horizonte, esp 0 a 1, terreno, cámara. */
    fondo(o) {
      const w = this.c.width / this.q, h = this.c.height / this.q, m = o.m || null, a = m ? aireDe(m) : {}, atm = m ? Math.min(1, m.atm) : 0, t = o.t || 0, dur = m && m.dia ? lim(46 + Math.sqrt(m.dia) * 6, 50, 170) : 90, hora = a.fija != null ? a.fija : o.hora != null ? o.hora : ((o.sem || 0) * .1371 + .06 + t / dur) % 1, el = Math.sin(hora * TAU), dia = m ? lim((el + .18) / .5, 0, 1) : 1, noche = el < -.18, fr = noche ? (hora - .53) / .44 : (hora + .03) / .56, tr = this.g.getTransform(), sx = tr.e / this.q, sy = tr.f / this.q, k = noche ? '#a9c4ff' : '#fff1d2', pue = atm * lim(1 - Math.abs(el) / .55, 0, 1);
      const sol = mz(mz(lin(k), lin(P.c), .12), lin(P.a), pue * .5), hz = o.hz == null ? h * .72 : o.hz, dx = o.dx || 0, dy = o.dy || 0, ah = o.reloj == null ? performance.now() / 1000 : o.reloj; let dt = Math.max(.001, ah - tCuadro); if (ant && dt < .2) { const v = lim(1 / 60 / dt, 0, 2); let vx = (dx - ant[0]) * v, vy = (dy - ant[1]) * v; if (Math.hypot(vx, vy) > 60) vx = vy = 0; vel = [mez(vel[0], vx, .25), mez(vel[1], vy, .25)]; } else vel = [0, 0]; ant = [dx, dy]; tCuadro = ah; const vb = S.aj.quieto || o.quieto ? [0, 0] : [vel[0] * 2.2, vel[1] * 2.2];
      const hor = lin(m && m.cielo || P.b), c = m ? m.c : [P.b, P.suelo, P.noche], par = a.par, hie = m && m.t === 3 ? 1 : 0, ang = hora * TAU, no = lin(P.noche);
      F = { modo: o.modo || 0, uR: [w, h], uT: S.aj.quieto ? 0 : t % 600, uDes: [dx, dy], uVel: vb, uDia: dia, uAtm: atm, uFue: S.aj.contraste ? .45 : 1, uNoc: no, uCA: lin(P.a), uCB: lin(P.b), uCS: sol.map(v => v * (noche ? .55 : 1)), uSol: o.modo === 1 ? [w * .5 - Math.cos(ang) * w * 2, h * .5 - w * 1.5] : m && !o.fijo ? [w * lim(fr, -.1, 1.1), mez(hz + h * .03, h * .12, noche ? .75 : Math.max(0, el))] : [w * .87, h * .13], uLuna: noche ? 1 : 0,
        uAnc: [(o.anc ? o.anc[0] : w / 2) + sx, (o.anc ? o.anc[1] : h / 2) + sy], uCam: o.cam || [0, 0], uZo: o.zo || 1, uHz: hz, uEsp: o.esp == null ? (m && atm > .2 ? 0 : 1) : o.esp, uPue: pue, uCen: mz(mz(lin(P.b), hor, m && m.id !== 'tierra' ? .35 : 0), no, .3), uHor: hor, uWar: mz(lin(P.a), lin(P.c), .35), uT0: lin(c[0]), uT1: lin(c[1]), uT2: lin(c[2]), uNub: [a.nub && !o.sinNubes ? .46 + a.nub * .16 : 0, o.nub ? o.nub[0] : -200, o.nub ? o.nub[1] : hz - h * .05], uAgua: o.mar ? 2 : o.seco ? 0 : a.agua || 0, uHie: hie, uPai: o.pai == null ? 0 : o.pai, uTer: o.ter ? 1 : 0, uHx: o.ter ? o.ter.x0 : 0, uHd: o.ter ? o.ter.paso : 1, uSem: ((o.sem || 1) * .0713) % 1, uRay: (o.esp == null ? !(m && atm > .2) : o.esp > .6) ? .07 : noche ? .12 : .34, uRad: o.rad || 0, uAlt: lim(Math.abs(el) + .22, .42, 1), uCra: o.seco ? .22 : atm > .3 ? .35 : 1,
        uPar: par && !S.aj.quieto && m ? par : [0, 0, 0, 0], uParC: lin(a.pc || '#ffffff'), uLuzC: mz([1.12, 1.1, 1.05], sol.map(v => v * 1.15), .4).map(v => v * mez(.8, 1, dia)), uSomC: mz([.5, .52, .56], mz(no, hor, .35).map(v => v * 1.6), .4).map(v => v * mez(.9, 1, dia)), uCel: lim(5 * Math.max(1, 1.4 / this.q), 4, 7), uTon: o.modo === 1 ? .74 : .92 }; F.ter = o.ter;
    },
    /** Compila los sombreadores antes de despegar, para que el primer cuadro no se trabe. */
    calienta(suelo) { const q = Q[this.nivel()]; if (!q || !ini()) return; try { const d = '#define PASOS ' + q.pasos + '\n#define RAYOS ' + q.rayos + '\n'; suelo ? compila('suelo', SUELO, d) : compila('cielo', CIELO, d); compila('revela', REVELA); compila('chico', CHICO); compila('borro', BORRO); } catch (e) { falla = true; if (window.__ver) console.warn('Luz', String(e)); } },
    /** Revela el cuadro en el lienzo de luz. */
    cierra() {
      if (!this.on || !F) { this.on = false; return false; } const w = this.c.width, h = this.c.height; try {
        if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, texE); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.c);
        if (F.ter && altos !== F.ter) { altos = F.ter; const d = new Uint8Array(512); for (let i = 0; i < 128; i++) { const v = lim((altos.h[Math.min(i, altos.h.length - 1)] + 640) / 3, 0, 254.99); d[i * 4] = Math.floor(v); d[i * 4 + 1] = (v % 1) * 255; } gl.bindTexture(gl.TEXTURE_2D, texH); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 128, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, d); }
        const uF = new Float32Array(MAXF * 4), uFc = new Float32Array(MAXF * 3); foc.forEach((f, i) => { uF.set(f.slice(0, 4), i * 4); uFc.set(f[4], i * 3); }); F.uF = uF; F.uFc = uFc; const kw = Math.ceil(F.uR[0] / 4), kh = Math.ceil(F.uR[1] / 4), a = blanco('a', kw, kh), b = blanco('b', kw, kh), c = blanco('c', kw, kh), bo = compila('borro', BORRO);
        pasa(compila('chico', CHICO), F, a, kw, kh, { uEsc: texE }); pasa(bo, F, c, kw, kh, { uEsc: a.t }, { uD: [1 / kw, 0] }); pasa(bo, F, a, kw, kh, { uEsc: c.t }, { uD: [0, 1 / kh] }); pasa(bo, F, c, kw, kh, { uEsc: a.t }, { uD: [2.6 / kw, 0] }); pasa(bo, F, b, kw, kh, { uEsc: c.t }, { uD: [0, 2.6 / kh] });
        const e = (ult ? .8 : nv.e), fw = Math.ceil(w * e), fh = Math.ceil(h * e), f = blanco('f', fw, fh), def = '#define PASOS ' + nv.pasos + '\n#define RAYOS ' + nv.rayos + '\n', T = { uEsc: texE, uS1: a.t, uS2: b.t, uFon: f.t, uH: texH };
        pasa(F.modo === 1 ? compila('suelo', SUELO, def) : compila('cielo', CIELO, def), F, f, fw, fh, T); pasa(compila('revela', REVELA), F, null, w, h, T); if (gl.isContextLost()) throw new Error('perdido');
      } catch (e) { falla = true; this.on = false; if (window.__ver) console.warn('Luz', String(e)); return false; } this.on = false; return true;
    },
    /** Una lámina quieta (viñetas, portada): dibuja con f sobre el fondo descrito y la copia en el lienzo pedido. */
    lamina(c, o, f) { if (Juego.f && pantalla === 'vuelo') return false; const q = Math.max(.5, Math.min(c.width, c.height) / 400), g = this.abre(c.width, c.height, q); if (!g) return false; ult = true; g.save(); this.fondo({ ...o, hz: o.hz == null ? null : o.hz / q, reloj: 0, quieto: 1 }); ant = null; f(g); g.restore(); const ok = this.cierra(); ult = null; if (ok) c.getContext('2d').drawImage(cv, 0, 0); return ok; },
    /** Mosaico de nebulosa sin costuras para los cielos de los menús. */
    nebulosa(g) { if (this.nivel() === 'clasica' || !ini()) return false; try { const w = 1024; if (cv.width !== w || cv.height !== w) { cv.width = cv.height = w; } pasa(compila('nebula', 'void main(){vec2 p=vec2(gl_FragCoord.x*uPx.x,uR.y-gl_FragCoord.y*uPx.y);vec3 c=pow(espacio(p)*1.15,vec3(.4545));vec2 fr=mat2(1.,-1.,1.,1.)*p/8.;float pt=length(fract(fr)-.5)*1.36,l=lum(c),k=floor(l*9.+(1.-pt)*.98)/9.;gl_FragColor=vec4(c*mix(1.,clamp((k+.02)/(l+.02),.6,1.4),.4),1.);}'), { uR: [w, w], uDes: [0, 0], uVel: [0, 0], uNoc: lin(P.noche), uCA: lin(P.a), uCB: lin(P.b) }, null, w, w, {}); g.drawImage(cv, 0, 0); return true; } catch (e) { falla = true; if (window.__ver) console.warn('Luz', String(e)); return false; } }
  }; return Luz;
})();
