// parachute: XPBD cloth + lines + air. gcc -O3 -march=native -ffast-math chute.c -o chute -lm
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define G 24
#define SEG 6
#define NA (G*SEG)
#define NR 34
#define LS 14
#define NC (NA*NR)
#define NL (G*LS)
#define NV (NC+NL)
typedef struct{float x,y,z;}V;
static V p[NV],q[NV],v[NV],f[NV]; static float w[NV]; typedef struct{int a,b;float l,c;}C; static C cs[400000]; static int nc;
static V sub(V a,V b){return (V){a.x-b.x,a.y-b.y,a.z-b.z};} static V add(V a,V b){return (V){a.x+b.x,a.y+b.y,a.z+b.z};} static V mul(V a,float k){return (V){a.x*k,a.y*k,a.z*k};} static float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;} static V cross(V a,V b){return (V){a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};} static float len(V a){return sqrtf(dot(a,a));}
static void con(int a,int b,float l,float c){cs[nc++]=(C){a,b,l,c};}
static float M[12]; // crate matrix now
static V tf(V a){return (V){M[0]*a.x+M[1]*a.y+M[2]*a.z+M[3],M[4]*a.x+M[5]*a.y+M[6]*a.z+M[7],M[8]*a.x+M[9]*a.y+M[10]*a.z+M[11]};}
static V itf(V a){a=sub(a,(V){M[3],M[7],M[11]});return (V){M[0]*a.x+M[4]*a.y+M[8]*a.z,M[1]*a.x+M[5]*a.y+M[9]*a.z,M[2]*a.x+M[6]*a.y+M[10]*a.z};}
static V dirv(V a){return (V){M[0]*a.x+M[1]*a.y+M[2]*a.z,M[4]*a.x+M[5]*a.y+M[6]*a.z,M[8]*a.x+M[9]*a.y+M[10]*a.z};}
int main(int n_,char**av){ // in: motion.bin (frames*sub matrices 12 floats), params: frames sub land_frame ; out: chute.bin
  int F=atoi(av[1]),SUB=atoi(av[2]);float fps=25,dt=1.f/fps/SUB;float gust=atof(av[3]);float windx=atof(av[4]),windy=atof(av[5]);float grav=atof(av[6]);int land=atoi(av[7]);
  FILE*mf=fopen("motion.bin","rb");float*mo=malloc((size_t)F*SUB*12*4);if(fread(mo,48,(size_t)F*SUB,mf)!=(size_t)F*SUB)return 1;fclose(mf);
  float R=2.38,Hc=1.72,vent=.17;V rest[NC];
  for(int r=0;r<NR;r++)for(int i=0;i<NA;i++){float t=(float)r/(NR-1),a=2*M_PI*i/NA; // profile: flattened dome, r=0 vent
    float th=.075+t*(1.50-.075);float rr=R*powf(sinf(th),.92f),zz=Hc*powf(fmaxf(cosf(th),0),.80f);float s=(float)(i%SEG)/SEG;float bul=sinf(M_PI*s);rr*=1+.035f*bul*t; zz+=-.10f*t*t*t*(1-bul)*0;
    if(r==0)rr=vent;rest[r*NA+i]=(V){rr*cosf(a),rr*sinf(a),zz+(.10f*bul*t*t*t*t)};}
  float Ll=3.75;V ring[4]={{-.985f,-.71f,1.60f},{.985f,-.71f,1.60f},{-.985f,.71f,1.60f},{.985f,.71f,1.60f}};
  memcpy(M,mo,48);V top=tf((V){0,0,1.55f+Ll*.93f});
  for(int i=0;i<NC;i++){p[i]=add(rest[i],top);w[i]=1.f;}
  float area=0,mv; // gore fullness on the circle direction
  #define ID(r,i) ((r)*NA+((i)+NA)%NA)
  for(int r=0;r<NR;r++)for(int i=0;i<NA;i++){int a=ID(r,i);float full=1.05f;int seam=i%SEG==0;
    int b=ID(r,i+1);float l=len(sub(rest[a],rest[b]))*(r==0?1:full);con(a,b,l,(r==0||r==NR-1)?0:2e-7f);
    if(r<NR-1){b=ID(r+1,i);con(a,b,len(sub(rest[a],rest[b])),seam?0:3e-7f);b=ID(r+1,i+1);con(a,b,len(sub(rest[a],rest[b]))*1.03f,2e-5f);con(ID(r,i+1),ID(r+1,i),len(sub(rest[ID(r,i+1)],rest[ID(r+1,i)]))*1.03f,2e-5f);}
    if(r<NR-2){b=ID(r+2,i);con(a,b,len(sub(rest[a],rest[b])),6e-4f);} b=ID(r,i+2);con(a,b,len(sub(rest[a],rest[b]))*full,6e-4f);}
  int ringof[G];
  for(int g=0;g<G;g++){int sk=ID(NR-1,g*SEG);float a=2*M_PI*(g+.0f)/G;ringof[g]=(cosf(a)>=0?1:0)+(sinf(a)>=0?2:0);V A=tf(ring[ringof[g]]),B=p[sk];
    for(int k=0;k<LS;k++){int id=NC+g*LS+k;float t=(float)k/LS;p[id]=add(mul(A,1-t),mul(B,t));w[id]=k==0?0:.35f;if(k)con(id-1,id,Ll/LS,0);}con(NC+g*LS+LS-1,sk,Ll/LS,0);}
  static int tri[NC*2][3];int nt=0;for(int r=0;r<NR-1;r++)for(int i=0;i<NA;i++){int a=ID(r,i),b=ID(r,i+1),c=ID(r+1,i+1),d=ID(r+1,i);tri[nt][0]=a;tri[nt][1]=c;tri[nt][2]=b;nt++;tri[nt][0]=a;tri[nt][1]=d;tri[nt][2]=c;nt++;}
  for(int t=0;t<nt;t++){V n=cross(sub(rest[tri[t][1]],rest[tri[t][0]]),sub(rest[tri[t][2]],rest[tri[t][0]]));area+=.5f*len(n);} float sigma=.105f;float m=area*sigma/NC;
  fprintf(stderr,"constraints %d area %.1f\n",nc,area);FILE*o=fopen("chute.bin","wb");int hd[6]={NA,NR,G,LS,F,SEG};fwrite(hd,4,6,o);
  for(int fr=0;fr<F;fr++){for(int s=0;s<SUB;s++){float T=(fr+(float)s/SUB)/fps;memcpy(M,mo+((size_t)fr*SUB+s)*12,48);
      V mean={0,0,0};for(int i=0;i<NC;i+=7)mean=add(mean,v[i]);mean=mul(mean,1.f/((NC+6)/7));
      V ctr={0,0,0},sk={0,0,0};for(int i=0;i<NA;i+=6){ctr=add(ctr,p[ID(2,i)]);sk=add(sk,p[ID(NR-1,i)]);}ctr=mul(ctr,1.f/G);sk=mul(sk,1.f/G);V ax=sub(ctr,sk);ax=mul(ax,1.f/fmaxf(len(ax),1e-3f));
      float after=fr>=land?fminf(1,(fr-land)/12.f):0;V wind={windx*after+gust*sinf(T*1.7f),windy*after+gust*.6f*sinf(T*1.3f+1),0};V rel=sub(wind,mean);float vax=dot(rel,ax);float pin=.5f*1.2f*3.4f*vax*fabsf(vax);if(pin<0)pin=0;
      memset(f,0,sizeof f);
      for(int t=0;t<nt;t++){int a=tri[t][0],b=tri[t][1],c=tri[t][2];V n=mul(cross(sub(p[b],p[a]),sub(p[c],p[a])),.5f);float A=len(n);if(A<1e-9f)continue;n=mul(n,1/A);V vm=mul(add(add(v[a],v[b]),v[c]),1/3.f);V vr=sub(wind,vm);float vn=dot(vr,n);
        V pc=p[a];float wob=1+.13f*sinf(pc.x*3.1f+T*11)*sinf(pc.y*2.7f-T*9+pc.z*2.f);V F_=mul(n,A*(pin*wob+.5f*1.2f*1.2f*vn*fabsf(vn)+ .10f*vn));F_=mul(F_,1/3.f);f[a]=add(f[a],F_);f[b]=add(f[b],F_);f[c]=add(f[c],F_);}
      for(int i=0;i<NV;i++){if(w[i]==0){V n=tf(ring[ringof[(i-NC)/LS]]);v[i]=mul(sub(n,p[i]),1/dt);q[i]=p[i];p[i]=n;continue;}V a={0,0,-grav};if(i<NC)a=add(a,mul(f[i],1/m));else a=add(a,mul(v[i],-.8f));float al=len(a);if(al>900)a=mul(a,900/al);v[i]=add(v[i],mul(a,dt));q[i]=p[i];p[i]=add(p[i],mul(v[i],dt));}
      for(int k=0;k<nc;k++){C*c=cs+k;V d=sub(p[c->b],p[c->a]);float l=len(d);if(l<1e-9f)continue;float e=l-c->l;if(c->a>=NC-0&&e<0)continue;if(c->b>=NC&&e<0)continue;float al=c->c/(m*0+1)/(dt*dt)*1.0f;float W=w[c->a]+w[c->b];if(W==0)continue;float k_=e/(l*(W+al*m));p[c->a]=add(p[c->a],mul(d,k_*w[c->a]));p[c->b]=sub(p[c->b],mul(d,k_*w[c->b]));}
      for(int i=0;i<NV;i++){if(w[i]==0)continue;if(p[i].z<.03f){p[i].z=.03f;float k_=.9f;p[i].x=p[i].x+(q[i].x-p[i].x)*k_;p[i].y=p[i].y+(q[i].y-p[i].y)*k_;}
        V l=itf(p[i]);float hx=1.10f,hy=.86f,hz=1.50f+.16f*(fabsf(l.x)<.5f&&fabsf(l.y)<.42f);if(fabsf(l.x)<hx&&fabsf(l.y)<hy&&l.z>0&&l.z<hz){float dx=hx-fabsf(l.x),dy=hy-fabsf(l.y),dz=hz-l.z;V d={0,0,0};if(dz<=dx&&dz<=dy)d.z=dz;else if(dx<dy)d.x=l.x>0?dx:-dx;else d.y=l.y>0?dy:-dy;p[i]=add(p[i],dirv(d));p[i]=add(p[i],mul(sub(q[i],p[i]),.35f));}}
      float damp=1-.35f*dt;for(int i=0;i<NV;i++){if(w[i]==0)continue;v[i]=mul(sub(p[i],q[i]),damp/dt);float l=len(v[i]);if(l>25)v[i]=mul(v[i],25/l);}}
    fwrite(p,12,NV,o);if(fr%25==0){V c={0,0,0};float zn=1e9,zx=-1e9,rx=0;for(int i=0;i<NC;i++){c=add(c,p[i]);if(p[i].z<zn)zn=p[i].z;if(p[i].z>zx)zx=p[i].z;}c=mul(c,1.f/NC);for(int i=0;i<NC;i++){float d=hypotf(p[i].x-c.x,p[i].y-c.y);if(d>rx)rx=d;}fprintf(stderr,"f%d c %.2f %.2f %.2f z %.2f..%.2f r %.2f crate z %.2f\n",fr,c.x,c.y,c.z,zn,zx,rx,M[11]);}}
  fclose(o);}
