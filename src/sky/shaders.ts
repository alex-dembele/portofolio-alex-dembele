/* GLSL for the sky. Distances are kilometres, +Y is altitude, the camera looks towards -Z. */

export const quad = `#version 300 es
in vec2 p; out vec2 uv;
void main(){ uv=p*.5+.5; gl_Position=vec4(p,0.,1.); }`;

const head = `#version 300 es
precision highp float; precision highp sampler3D;
in vec2 uv; out vec4 o;
`;

const hash = `
uvec3 pcg(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return v; }
vec3 h3(ivec3 p){ return vec3(pcg(uvec3(p+32768)))/4294967295.; }
float remap(float v,float a,float b,float c,float d){ return c+(v-a)/(b-a)*(d-c); }
`;

/** One slice of a tiling 3D noise volume. R: billowy shape, G/B: fine erosion, A: broad weather. */
export const volume = head + hash + `
uniform float z;
ivec3 wrap(ivec3 p,int n){ return ((p%n)+n)%n; }
float perlin(vec3 x,int n){
  x*=float(n); ivec3 i=ivec3(floor(x)); vec3 f=fract(x); vec3 u=f*f*f*(f*(f*6.-15.)+10.); float r=0.;
  for(int a=0;a<8;a++){ ivec3 c=ivec3(a&1,(a>>1)&1,(a>>2)&1); vec3 g=normalize(h3(wrap(i+c,n))*2.-1.+1e-4); vec3 w=mix(1.-u,u,vec3(c)); r+=dot(g,f-vec3(c))*w.x*w.y*w.z; }
  return r;
}
float worley(vec3 x,int n){
  x*=float(n); ivec3 i=ivec3(floor(x)); vec3 f=fract(x); float d=1.;
  for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++)for(int c=-1;c<=1;c++){ ivec3 q=ivec3(a,b,c); vec3 r=vec3(q)+h3(wrap(i+q,n)+77)-f; d=min(d,dot(r,r)); }
  return 1.-sqrt(d);
}
float wf(vec3 p,int n){ return worley(p,n)*.625+worley(p,n*2)*.25+worley(p,n*4)*.125; }
float pf(vec3 p,int n){ float a=.5,r=0.; for(int k=0;k<5;k++){ r+=a*perlin(p,n); n*=2; a*=.5; } return r; }
void main(){
  vec3 p=vec3(uv,z);
  float pe=clamp(pf(p,4)*1.1+.5,0.,1.);
  float w=wf(p,5);
  float shape=clamp(remap(pe,0.,1.,w*.72,1.),0.,1.);
  o=vec4(shape,wf(p,9),wf(p,18),clamp(pf(p+.37,3)*1.3+.5,0.,1.));
}`;

/** Height map of Mount Cameroon: one broad, ridged volcanic hump. */
export const terrain = head + hash + `
float n2(vec2 x){ ivec2 i=ivec2(floor(x)); vec2 f=fract(x); f=f*f*f*(f*(f*6.-15.)+10.);
  float a=h3(ivec3(i,1)).x,b=h3(ivec3(i+ivec2(1,0),1)).x,c=h3(ivec3(i+ivec2(0,1),1)).x,d=h3(ivec3(i+1,1)).x;
  return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
void main(){
  vec2 p=(uv-.5)*2.; vec2 q=p;
  q+= .07*vec2(n2(p*3.+9.),n2(p*3.+31.))-.035;
  mat2 R=mat2(.92,.39,-.39,.92); q=R*q; q.y*=1.45;
  float r=length(q);
  float cone=pow(max(0.,1.-sqrt(r*r+.0035)),1.95)*1.09;
  float a=.5,s=0.; vec2 k=p*4.5+3.; float w=1.;
  for(int i=0;i<8;i++){ float v=1.-abs(n2(k)*2.-1.); v*=v; s+=v*a*w; w=clamp(v*1.6,0.,1.); a*=.5; k=mat2(1.6,1.2,-1.2,1.6)*k; }
  float gully=s-.55;
  float h=cone*(1.+gully*.5*smoothstep(0.,.35,r))+gully*.055*smoothstep(1.,.5,r);
  h-=.025*smoothstep(.045,.0,r);
  o=vec4(max(0.,h)*4.25,0.,0.,1.);
}`;

const common = `
uniform vec2 uRes; uniform float uTime,uAspect;
uniform vec3 uCam; uniform vec2 uLook;
uniform vec3 uZenith,uMid,uHorizon,uSunCol,uShade; uniform vec3 uSun;
uniform float uHaze,uGlow,uNight;
vec3 ray(vec2 v){ vec2 s=(v*2.-1.)*vec2(uAspect,1.)*.4663; float cp=cos(uLook.y),sp=sin(uLook.y),cy=cos(uLook.x),sy=sin(uLook.x);
  vec3 d=normalize(vec3(s,-1.)); d=vec3(d.x,d.y*cp-d.z*sp,d.y*sp+d.z*cp); return vec3(d.x*cy-d.z*sy,d.y,d.x*sy+d.z*cy); }
vec3 skyBase(vec3 d){ float h=max(d.y,0.); vec3 c=mix(uHorizon,uMid,smoothstep(0.,.2,h)); return mix(c,uZenith,smoothstep(.1,.62,h)); }
vec3 sky(vec3 d){ float m=max(dot(d,uSun),0.); return skyBase(d)+uSunCol*uGlow*(pow(m,6.)*.12+pow(m,40.)*.22+pow(m,300.)*.4); }
`;

/** The mountain at full resolution. Alpha is the distance, so clouds know when to stop. */
export const mountain = head + common + `
uniform sampler2D uLand; const vec2 C=vec2(5.2,-15.); const float S=10.5;
float H(vec2 p){ vec2 q=(p-C)/S*.5+.5; if(any(lessThan(q,vec2(0.)))||any(greaterThan(q,vec2(1.))))return 0.; return texture(uLand,q).r; }
void main(){
  vec3 d=ray(uv); o=vec4(0.,0.,0.,900.);
  vec2 a=(C-S-uCam.xz)/d.xz,b=(C+S-uCam.xz)/d.xz; vec2 lo=min(a,b),hi=max(a,b);
  float t=max(max(lo.x,lo.y),0.),e=min(hi.x,hi.y);
  if(d.y>0.) e=min(e,(4.5-uCam.y)/d.y); else e=min(e,-uCam.y/d.y);
  if(e<=t) return;
  float pt=t; bool hit=false;
  for(int i=0;i<72;i++){ vec3 p=uCam+d*t; float h=H(p.xz); if(p.y<h&&h>.02){ hit=true; break; } pt=t; t+=max(.05,(p.y-h)*.62); if(t>e) break; }
  if(!hit) return;
  for(int i=0;i<5;i++){ float m=(pt+t)*.5; vec3 p=uCam+d*m; if(p.y<H(p.xz)) t=m; else pt=m; }
  vec3 p=uCam+d*t; float k=.035;
  vec3 n=normalize(vec3(H(p.xz-vec2(k,0.))-H(p.xz+vec2(k,0.)),2.*k,H(p.xz-vec2(0.,k))-H(p.xz+vec2(0.,k))));
  float sh=1.; for(int i=1;i<10;i++){ vec3 q=p+uSun*float(i)*.3; sh=min(sh,.5+(q.y-H(q.xz))*7.); } sh=clamp(sh,0.,1.);
  vec3 rock=mix(vec3(.045,.07,.045),vec3(.13,.10,.085),smoothstep(1.4,3.1,p.y+n.y*.5));
  vec3 c=rock*(uSunCol*max(dot(n,uSun),0.)*sh*2.6+mix(uShade,uZenith,.5)*(.45+.55*n.y)*1.5);
  o=vec4(mix(c,sky(normalize(vec3(d.x,max(d.y,.01),d.z))),1.-exp(-t*uHaze*.9)),t);
}`;

export const clouds = head + common + `
uniform sampler3D uNoise; uniform sampler2D uLandPass,uPrev;
uniform float uBase,uTop,uCover,uDensity,uStretch,uTower,uKeep; uniform int uFrame; uniform vec2 uWind;
uniform vec4 uFlash;
float lod=0.;
float dens(vec3 p,bool fine){
  if(p.y<=uBase||p.y>=uTop) return 0.;
  vec3 q=p; q.xz+=uWind; q.x*=uStretch;
  float w=textureLod(uNoise,vec3(q.x*.031,.21,q.z*.031),0.).a;
  float lift=textureLod(uNoise,vec3(q.x*.11,.7,q.z*.11),lod).a*(uTop-uBase)*.22;
  float h=(p.y-uBase-lift)/(uTop-uBase-lift); if(h<=0.) return 0.;
  q.x+=h*.35;
  float cap=mix(1.,smoothstep(.36,.66,w),uTower);
  float hh=h/max(cap,.12);
  float prof=smoothstep(0.,.14,hh)*smoothstep(1.02,.28,hh);
  float c=clamp(uCover+(w-.5)*.95,0.,1.);
  float d=textureLod(uNoise,q*vec3(.15,.19,.15),lod).r*prof-(1.-c)-.035;
  if(d<=0.) return 0.;
  if(fine){ vec2 e=textureLod(uNoise,q*vec3(.47,.55,.47)+vec3(0.,uTime*.0025,0.),lod+.8).gb; float f=textureLod(uNoise,q*1.7,lod+1.6).b; d-=(1.-(e.x*.5+e.y*.3+f*.2))*.52*(1.-smoothstep(.0,.6,d)); }
  return max(d,0.)*uDensity;
}
float hg(float m,float g){ float k=1.+g*g-2.*g*m; return (1.-g*g)/(k*sqrt(k))*.0796; }
void main(){
  vec3 d=ray(uv); float land=textureLod(uLandPass,uv,0.).a;
  float t0,t1;
  if(abs(d.y)<1e-4) d.y=1e-4;
  float a=(uBase-uCam.y)/d.y,b=(uTop-uCam.y)/d.y; t0=max(min(a,b),0.02); t1=min(max(a,b),46.);
  if(d.y<0.) t1=min(t1,-uCam.y/d.y);
  t1=min(t1,land);
  vec3 S=vec3(0.); float T=1.;
  if(t1>t0){
    float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+float(uFrame%64)*.61803);
    float mu=dot(d,uSun); float ph=mix(hg(mu,.72),hg(mu,-.18),.45)*4.6+.18;
    vec3 far=sky(normalize(vec3(d.x,max(d.y,.015),d.z)));
    float t=t0,st=0.; t+=j*max(.035,t*.034);
    for(int i=0;i<96;i++){
      if(t>t1||T<.012) break;
      vec3 p=uCam+d*t; st=max(.035,t*.034); lod=clamp(log2(st*9.),0.,3.);
      float s=dens(p,t<22.);
      if(s>.001){
        float l=0.,ls=.07; vec3 q=p; for(int k=0;k<5;k++){ q+=uSun*ls; l+=dens(q,k<2)*ls; ls*=1.75; }
        float h=clamp((p.y-uBase)/(uTop-uBase),0.,1.);
        float beer=max(exp(-l*3.2),exp(-l*.7)*.32);
        float powder=mix(1.,1.-exp(-s*1.6-l*2.),.45);
        vec3 light=uSunCol*beer*ph*powder*2.7+mix(uShade,uMid,h*.5)*(.26+.62*h);
        vec3 fd=p-uFlash.xyz; light+=vec3(.72,.82,1.)*uFlash.w*(3.2/(.35+dot(fd,fd)));
        light=mix(far,light,exp(-t*uHaze));
        float tr=exp(-s*st*5.5); S+=T*(1.-tr)*light; T*=tr;
      }
      t+=st*(s>.001?1.:1.35);
    }
    float fade=smoothstep(46.,24.,t0); S*=fade; T=mix(1.,T,fade);
  }
  vec4 c=vec4(S,T);
  o=mix(c,texture(uPrev,uv),uKeep);
}`;

export const composite = head + common + `
uniform sampler2D uRand; // 256x256 white noise: far cheaper than hashing per pixel
vec3 h3(ivec3 i){ return texelFetch(uRand,ivec2(i.x+i.z*57,i.y+i.z*131)&255,0).rgb; }
uniform sampler2D uLandPass,uClouds; uniform float uStars,uCity,uBow,uDisc,uFade; uniform vec4 uBolt; uniform vec3 uTint; uniform vec2 uDim;
float n1(float x){ float i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return textureLod(uRand,vec2((i+f+.5)/256.,.5/256.),0.).r; }
vec3 stars(vec3 d){
  vec3 c=vec3(0.);
  for(int l=0;l<2;l++){ float sc=l==0?90.:190.; vec3 q=d*sc; ivec3 i=ivec3(floor(q)); vec3 r=h3(i+l*91);
    if(r.x>(l==0?.965:.95)){ vec3 e=fract(q)-(.3+.4*h3(i+5)); float tw=.75+.25*sin(uTime*(1.+r.y*2.)+r.z*40.); c+=mix(vec3(1.,.86,.7),vec3(.75,.86,1.),r.y)*smoothstep(.17,.0,length(e))*tw*(l==0?1.:.45)*(.35+r.z); } }
  float band=exp(-pow(dot(d,normalize(vec3(.62,.42,.66)))*3.4,2.)); 
  return c+vec3(.10,.13,.2)*band*(.5+.5*n1(d.x*9.+d.y*13.))*.55;
}
vec3 city(vec3 d,float ref){
  float az=atan(d.x,-d.z),y=abs(d.y); vec3 c=vec3(0.); if(y>.3) return c;
  float town=smoothstep(.75,.1,abs(az-.12)*1.3)*(.35+.65*n1(az*9.+4.));
  for(int k=0;k<3;k++){ if(ref<.5&&y>.03) break; float n=k==0?150.:k==1?260.:420.; float id=floor(az*n); vec3 r=h3(ivec3(int(id),k,11));
    if(r.x>town+.05) continue;
    float hy=.0012+r.y*r.y*(k==0?.014:.007); float dx=(fract(az*n)-.5)/n; 
    float dy=y-hy; float str=ref>.5?.10+.14*sin(y*900.+uTime*1.6+r.z*30.)*.35:1.; 
    float g=ref>.5?exp(-dx*dx*7e5)*exp(-max(dy,0.)*13.)*step(0.,dy+.002)*max(str,0.)*2.:exp(-(dx*dx+dy*dy)*(k==0?1.1e6:2.4e6));
    c+=mix(vec3(1.,.62,.26),vec3(1.,.88,.68),r.z)*g*(.7+.3*sin(uTime*r.y*3.+r.x*50.)); }
  c+=vec3(.62,.30,.11)*town*exp(-y*(ref>.5?20.:26.))*(ref>.5?.16:.34);
  return c;
}
float bolt(vec2 p,float seed){
  float x=uBolt.x,g=0.,top=uBolt.y,y=clamp((top-p.y)/(top-uBolt.z),0.,1.);
  if(p.y>top||p.y<uBolt.z) return 0.;
  float s=seed*17.; float w=(n1(y*5.+s)-.5)*.34*y+(n1(y*17.+s)-.5)*.075+(n1(y*60.+s)-.5)*.018;
  float e=abs(p.x*uAspect-(x*uAspect+w)); g+=.0011/(e+.0009)+.012/(e+.03);
  if(y>.3){ float v=y-.3; float w2=(n1(1.5+s)-.5)*.1+(n1(y*23.+s+9.)-.5)*.07+v*.42*(fract(s*.37)>.5?1.:-1.); float e2=abs(p.x*uAspect-(x*uAspect+w2)); g+=.0005/(e2+.0009)*smoothstep(.55,.0,v); }
  return g*smoothstep(0.,.05,p.y-uBolt.z);
}
void main(){
  vec3 d=ray(uv); vec3 c;
  if(d.y>=0.){ c=sky(d); c+=uSunCol*uDisc*smoothstep(.99972,.99982,dot(d,uSun))*6.;
    if(uStars>.01) c+=stars(d)*uStars*smoothstep(.0,.25,d.y);
    if(uCity>.01) c+=city(d,0.)*uCity; }
  else { float t=-uCam.y/d.y; vec2 w=(uCam+d*t).xz; float k=smoothstep(30.,.0,t);
    vec2 q=w*vec2(16.,30.)*2.; float r1=n1(q.y*.8+n1(q.x*.35)*5.+uTime*.7)-.5,r2=n1(q.y*2.3-uTime*.9+q.x*.7)-.5;
    vec3 n=normalize(vec3(r2*.05,1.,(r1*.09+r2*.05)*(.25+k))); vec3 rd=reflect(d,n); rd.y=abs(rd.y);
    float f=.04+.96*pow(1.-max(dot(-d,n),0.),5.); vec3 deep=mix(uShade*.22,uZenith*.25,.5);
    c=mix(deep,sky(rd),clamp(f*.95+.05,0.,1.));
    if(uCity>.01) c+=city(vec3(d.x+r2*.004,d.y,d.z),1.)*uCity;
    c=mix(c,sky(normalize(vec3(d.x,.012,d.z))),1.-exp(-t*uHaze*1.1)); }
  if(uBow>.01){ float an=degrees(acos(clamp(dot(d,-uSun),-1.,1.))); float x=(an-40.2)/2.6; 
    vec3 b=clamp(vec3(1.-abs(x-.85)*2.4,1.-abs(x-.5)*2.4,1.-abs(x-.12)*2.6),0.,1.); 
    float y2=(an-51.)/3.6; vec3 b2=clamp(vec3(1.-abs(y2-.1)*2.4,1.-abs(y2-.5)*2.4,1.-abs(y2-.9)*2.4),0.,1.)*.28;
    c+=((b+b2)*.42+smoothstep(41.,20.,an)*.05)*uBow*smoothstep(-.12,.03,d.y); }
  vec4 m=texture(uLandPass,uv); if(m.a<800.) c=m.rgb;
  vec4 cl=texture(uClouds,uv);
  if(uBolt.w>.01) c+=vec3(.72,.82,1.)*bolt(uv,uTint.z)*uBolt.w;
  c=c*cl.a+cl.rgb;
  float tall=step(uAspect,1.); float low=smoothstep(mix(.42,.5,tall),mix(0.,.16,tall),uv.y)*max(tall,smoothstep(1.15,.25,uv.x)),high=smoothstep(.86,1.,uv.y);
  vec3 dim=mix(vec3(1.),vec3(.30,.36,.46),clamp(max(low,high*.55)*uDim.x,0.,1.)); c*=dim*(1.-uDim.y);
  c*=uFade;
  vec3 hi=.62+.38*(1.-exp(-(c-.62)/.38)); c=mix(c,hi,step(.62,c));
  c=pow(max(c,0.),vec3(1./2.2));
  float g=h3(ivec3(ivec2(gl_FragCoord.xy),int(uTime*24.))).x-.5; c+=g*.018;
  o=vec4(c,1.);
}`;
