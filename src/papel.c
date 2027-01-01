// Rasterizador do diorama. Espaço de mundo em metros de maquete.
// Entradas em Float32, coluna principal como nas Matrix4 do Three.js.
// Dois passes com recorte no plano próximo e um mapa de sombra ortográfico.
typedef unsigned int U;
typedef struct {float x,y,z;} V;
typedef struct {V a,b,c; float color,kind,g;} Face;
typedef struct {V a,b,c; float r,g,bv; int kind;} Lit;
typedef struct {float x,y,d; V l;} P;
#define MAXFACE 68000
#define MAXPIX (2000*1500)
#define SM 768
static Face model[MAXFACE];
static Lit faces[MAXFACE];
static float trans[16*768],cam[24];
static U pixels[MAXPIX]; static float depths[MAXPIX], shadows[SM*SM];
static int W,H,nearN;
static float f,cx,cy,day,light,air,spX,spY;
static V eye,key,Uaxis,Vaxis;
static const float clip=.063f;
static inline float mn(float a,float b){return a<b?a:b;}
static inline float mx(float a,float b){return a>b?a:b;}
static inline float sat(float a){return mn(1,mx(0,a));}
static inline float absf(float a){return __builtin_fabsf(a);}
static inline V add(V a,V b){return(V){a.x+b.x,a.y+b.y,a.z+b.z};}
static inline V sub(V a,V b){return(V){a.x-b.x,a.y-b.y,a.z-b.z};}
static inline V mul(V a,float s){return(V){a.x*s,a.y*s,a.z*s};}
static inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline V unit(V a){return mul(a,1/__builtin_sqrtf(mx(1e-15f,dot(a,a))));}
static inline V cross(V a,V b){return (V){a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
static inline V mix(V a,V b,float t){return add(a,mul(sub(b,a),t));}
static inline V apply(float *m,V p){return(V){
 m[0]*p.x+m[4]*p.y+m[8]*p.z+m[12], m[1]*p.x+m[5]*p.y+m[9]*p.z+m[13], m[2]*p.x+m[6]*p.y+m[10]*p.z+m[14]};}
static inline V sunlight(V p){p.y-=1.2f;return (V){dot(p,Uaxis)+384,dot(p,Vaxis)+384,dot(p,key)};}
static inline P ortho(V a){V l=sunlight(a);return(P){l.x,l.y,l.z,l};}
static inline P proj(V a,float d){V v=apply(cam,a);float z=1/d;return (P){cx+v.x*z*f,cy-v.y*z*f,z,mul(sunlight(a),z)};}
static inline U rgb(float r,float g,float b){return (U)mn(255,mx(0,r))|((U)mn(255,mx(0,g))<<8)|((U)mn(255,mx(0,b))<<16)|0xff000000U;}
static inline float cast(V p){
 if(p.x<1 || p.y<1 || p.x>SM-2 || p.y>SM-2)return 0;
 int x=(int)p.x,y=(int)p.y,i=x+y*SM;float v=p.z+.053f,u=p.x-x,w=p.y-y;
 return (1-w)*((1-u)*(shadows[i]>v)+u*(shadows[i+1]>v))+w*((1-u)*(shadows[i+SM]>v)+u*(shadows[i+SM+1]>v));
}
// Scanline spans. Interpolate 1/z and light coordinates divided by z.
static inline __attribute__((always_inline)) void span(P p,P q,P r,Lit *col,int shadow){
 P t;
 if(p.y>q.y){t=p;p=q;q=t;} if(p.y>r.y){t=p;p=r;r=t;} if(q.y>r.y){t=q;q=r;r=t;}
 int w=shadow?SM:W,h=shadow?SM:H;
 float area=(q.x-p.x)*(r.y-p.y)-(q.y-p.y)*(r.x-p.x);
 if(absf(area)<.001f||p.y>=h||r.y<=0)return;
 int y1=(int)mx(0,__builtin_ceilf(p.y)),y2=(int)mn(h,__builtin_ceilf(r.y));
 float a=(r.y-p.y)/area,b=-(q.y-p.y)/area;
 float dx=a*(q.d-p.d)+b*(r.d-p.d);
 V dl=add(mul(sub(q.l,p.l),a),mul(sub(r.l,p.l),b));
 for(int y=y1;y<y2;y++){
  float s=(y-p.y)/(r.y-p.y);
  float left=p.x+s*(r.x-p.x);
  float rt=y<q.y?p.x+(q.x-p.x)*((y-p.y)/(q.y-p.y)):q.x+(r.x-q.x)*((y-q.y)/(r.y-q.y));
  int x1=(int)mx(0,__builtin_ceilf(mn(left,rt))),x2=(int)mn(w,__builtin_ceilf(mx(left,rt)));
  if(x1>=x2)continue;
  float d=p.d+s*(r.d-p.d)+(x1-left)*dx;
  int i=y*w+x1,stop=y*w+x2;
  if(shadow){for(;i<stop;i++,d+=dx)if(d>shadows[i])shadows[i]=d;continue;}
  V l=add(mix(p.l,r.l,s),mul(dl,x1-left));
  for(;i<stop;i++,d+=dx,l=add(l,dl)){
   if(d<=depths[i])continue;
   depths[i]=d;
   float sh=col->kind==2||col->kind==3||col->kind==5?0:cast(mul(l,1/d));
   float e=sh*(.32f+day*.044f);
   pixels[i]=rgb(col->r*(1-e),col->g*(1-e*.92f),col->bv*(1-e*.69f)+sh*4);
  }
 }
}
static inline float depth(V p){return -(cam[2]*p.x+cam[6]*p.y+cam[10]*p.z+cam[14]);}
static inline void clipped(Lit *l){
 V in[3]={l->a,l->b,l->c};float d[3]={depth(in[0]),depth(in[1]),depth(in[2])};
 if(mx(mx(d[0],d[1]),d[2])<=clip)return;
 P out[5];int n=0;
 for(int i=0;i<3;i++){
  int j=(i+1)%3;
  if(d[i]>clip)out[n++]=proj(in[i],d[i]);
  if((d[i]>clip)!=(d[j]>clip))out[n++]=proj(mix(in[i],in[j],(clip-d[i])/(d[j]-d[i])),clip);
 }
 if(n>=3)span(out[0],out[1],out[2],l,0);
 if(n==4)span(out[0],out[2],out[3],l,0);
}
static inline float ao(int j,float d){
 float q=(depths[j]-d)/(d*d+.00001f);
 return sat(q*35)*sat(1-q*1.7f);
}
static inline void finish(){
 int step=(int)mx(2,W/220.f);
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){
  int i=y*W+x;U px=pixels[i]; if(!px)continue;
  float d=depths[i],o=0;
  if(y>step&&x>step&&y<H-step&&x<W-step){
   o=ao(i-step,d)+ao(i+step,d)+ao(i-W*step,d)+ao(i+W*step,d);
   o+=ao(i+W+1,d)+ao(i-W+1,d)+ao(i-W-1,d)+ao(i+W-1,d);
  }
  U h=(x*2153+y*53189u)*23417u;h^=h>>15;h*=13298239u;
  float grain=(int)(h&15)*.65f-4.8f;
  float power=1-o*.048f;
  float dx=(x-spX)/f,dy=(y-spY)/f;
  float haze=air/(1+(dx*dx+dy*dy)*20);
  pixels[i]=rgb((px&255)*power+grain+53*haze,((px>>8)&255)*power+grain+32*haze,((px>>16)&255)*power+grain+16*haze);
 }
}
unsigned mesh(){return (unsigned)model;}
unsigned mats(){return (unsigned)trans;}
unsigned view(){return (unsigned)cam;}
unsigned paint(int n,int w,int h,float focal,float ox,float oy,float dawn,float lit,float mist,float sx,float sy){
 if(n>MAXFACE||w*h>MAXPIX||w<1||h<1)return 0;
 W=w;H=h;f=focal;cx=ox;cy=oy;day=dawn;light=lit;air=mist;spX=sx;spY=sy;
 eye=(V){cam[16],cam[17],cam[18]};
 key=unit((V){-.8f,1-day*.41f,.58f-day*1.05f});
 Uaxis=unit(cross((V){0,1,0},key));Vaxis=mul(cross(key,Uaxis),50);
 Uaxis=mul(Uaxis,50);
 for(int i=0;i<w*h;i++){pixels[i]=0;depths[i]=0;}
 static int wasStill=0;
 int still=(dawn>=1&&lit>=1),need=!(still&&wasStill);
 wasStill=still;
 if(need)for(int i=0;i<SM*SM;i++)shadows[i]=-100;
 nearN=0;
 for(int i=0;i<n;i++){
  Face *m=&model[i]; float *mat=trans+16*(int)m->g;
  if(mat[15]==0)continue;
  V a=apply(mat,m->a),b=apply(mat,m->b),c=apply(mat,m->c);
  int k=(int)m->kind;
  if(need&&k!=2&&k!=3&&k!=4)span(ortho(a),ortho(b),ortho(c),0,1);
  if(mx(depth(a),mx(depth(b),depth(c)))<=clip)continue;
  V normal=unit(cross(sub(b,a),sub(c,a)));
  V center=mul(add(add(a,b),c),.3333333f),look=unit(sub(eye,center));
  if(dot(normal,look)<0)normal=mul(normal,-1);
  float N=mx(0,dot(normal,key)),up=.5f+.5f*normal.y;
  int color=(int)m->color;
  V base=(V){color>>16,(color>>8)&255,color&255};
  float ao=sat(center.y*4);
  float fill=.54f+.18f*up+.12f*ao;
  V q;
  if(k==2||k==3){
   float intensity=k==3?1:sat((lit-((color&15)/16.f)*.44f)*3.2f);
   q=mix((V){70,73,83},(V){255,171+((color>>4)&31),74+((color>>4)&63)},intensity);
  }else{
   q=(V){base.x*(fill*(.63f+.39f*day)+N*.46f),base.y*(fill*(.71f+.255f*day)+N*.387f),base.z*(fill*(.945f-.045f*day)+N*.28f)};
   if(k==1){
    float spec=absf(dot(normal,unit(add(look,key))));
    float str=sat((spec-.53f)*2.5f)+sat((.49f+normal.x*.23f+normal.z*.09f+center.x*.10f+center.y*.26f)-1);
    q=add(q,mul((V){80,68,40},str+.28f));
   }
   if(k==4)q=base;
   if(k==5){
    float x=center.x,y=center.y;
    float shine=sat(1-absf(x*.35f+.5f*y-1.6f)*2);
    q=add(mul(base,.70f+.14f*N),mul((V){62,64,66},shine*shine));
   }
  }
  float fade=sat((depth(center)-1.3f)*.095f)*air*.39f;
  q=mix(q,mix((V){93,125,162},(V){255,170,89},day),fade);
  faces[nearN++]=(Lit){a,b,c,q.x,q.y,q.z,k};
 }
 for(int i=0;i<nearN;i++)clipped(&faces[i]);
 finish();return (unsigned)pixels;
}
