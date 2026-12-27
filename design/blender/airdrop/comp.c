// light + smoke + layers -> linear RGB float. gcc -O3 -march=native -ffast-math -fopenmp
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define W 1280
#define H 720
#define NX 110
#define NY 100
#define NZ 146
#define N (NX*NY*NZ)
#define LX 55
#define LY 50
#define LZ 73
#define SM 1100
typedef float F; static const F DX=.07f,OX=-3.3f,OY=4.2f; static const F f_=611,PIT=9.61*M_PI/180; 
static inline F cl(F a,F l,F h){return a<l?l:a>h?h:a;} static inline F ss(F a,F b,F x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);}
static F*full,*sky,*pos,*bg,*out,*lv; static F sund[3],su[3],sv[3]; static F*sm; static F cx0,cy0; static const F SW=9.5f;
static F Sg[N],Dg[N];
static inline F tri(const F*A,int nx,int ny,int nz,F x,F y,F z){if(x<0||y<0||z<0||x>nx-1.001f||y>ny-1.001f||z>nz-1.001f)return 0;int i=x,j=y,k=z;F a=x-i,b=y-j,c=z-k;const F*q=A+i+nx*(j+ny*k);
 #define L(p) (((p)[0]*(1-a)+(p)[1]*a)*(1-b)+((p)[nx]*(1-a)+(p)[nx+1]*a)*b)
 return L(q)*(1-c)+L(q+nx*ny)*c;}
static void ras(const F*a,const F*b,const F*c){F P[3][3];const F*q[3]={a,b,c};for(int i=0;i<3;i++){P[i][0]=((q[i][0]*su[0]+q[i][1]*su[1]+q[i][2]*su[2])-cx0+SW/2)*SM/SW;P[i][1]=((q[i][0]*sv[0]+q[i][1]*sv[1]+q[i][2]*sv[2])-cy0+SW/2)*SM/SW;P[i][2]=q[i][0]*sund[0]+q[i][1]*sund[1]+q[i][2]*sund[2];}
 F x0=fminf(P[0][0],fminf(P[1][0],P[2][0])),x1=fmaxf(P[0][0],fmaxf(P[1][0],P[2][0])),y0=fminf(P[0][1],fminf(P[1][1],P[2][1])),y1=fmaxf(P[0][1],fmaxf(P[1][1],P[2][1]));int X0=cl(floorf(x0),0,SM-1),X1=cl(ceilf(x1),0,SM-1),Y0=cl(floorf(y0),0,SM-1),Y1=cl(ceilf(y1),0,SM-1);F ar=(P[1][0]-P[0][0])*(P[2][1]-P[0][1])-(P[2][0]-P[0][0])*(P[1][1]-P[0][1]);if(fabsf(ar)<1e-9f)return;F z=fmaxf(P[0][2],fmaxf(P[1][2],P[2][2]));
 for(int y=Y0;y<=Y1;y++)for(int x=X0;x<=X1;x++){F e0=((P[1][0]-x)*(P[2][1]-y)-(P[2][0]-x)*(P[1][1]-y))/ar,e1=((P[2][0]-x)*(P[0][1]-y)-(P[0][0]-x)*(P[2][1]-y))/ar,e2=1-e0-e1;if(e0<-.02f||e1<-.02f||e2<-.02f)continue;F*s=sm+y*SM+x;if(z>*s)*s=z;}}
static F shade(const F*p,F soft){ // 1 = lit
 F X=((p[0]*su[0]+p[1]*su[1]+p[2]*su[2])-cx0+SW/2)*SM/SW,Y=((p[0]*sv[0]+p[1]*sv[1]+p[2]*sv[2])-cy0+SW/2)*SM/SW,Z=p[0]*sund[0]+p[1]*sund[1]+p[2]*sund[2];if(X<8||Y<8||X>SM-9||Y>SM-9)return 1;F r=soft;F s=0;int n=0;for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){if(i*i+j*j>5)continue;F z=sm[(int)(Y+j*r+.5f)*SM+(int)(X+i*r+.5f)];s+=!(z>Z+.03f);n++;}return s/n;}
static void rd(const char*n,void*p,size_t b){FILE*f=fopen(n,"rb");if(!f||fread(p,1,b,f)!=b){fprintf(stderr,"read %s\n",n);exit(1);}fclose(f);}
static F hs(int x,int y,int f){unsigned a=x*374761393u+y*668265263u+f*2147483647u*7u;a=(a^(a>>13))*1274126177u;return ((a^(a>>16))&0xffff)/65536.f;}
int main(int c,char**a){int A=atoi(a[1]),B=atoi(a[2]);F el=.8727f,az=1.0123f;sund[0]=sinf(az)*cosf(el);sund[1]=-cosf(az)*cosf(el);sund[2]=sinf(el);F l=hypotf(sund[0],sund[1]);su[0]=-sund[1]/l;su[1]=sund[0]/l;su[2]=0;sv[0]=sund[1]*su[2]-sund[2]*su[1];sv[1]=sund[2]*su[0]-sund[0]*su[2];sv[2]=sund[0]*su[1]-sund[1]*su[0];
 size_t P3=(size_t)W*H*12;full=malloc(P3);sky=malloc(P3);pos=malloc(P3);bg=malloc(P3);out=malloc(P3);sm=malloc(SM*SM*4);lv=malloc(LX*LY*LZ*4);rd("p_ratio.f32",sky,P3);rd("p_pos.f32",pos,P3);
 FILE*f=fopen("motion.bin","rb");fseek(f,0,2);long mn=ftell(f)/48;rewind(f);F*mo=malloc(mn*48);if(!fread(mo,48,mn,f))return 1;fclose(f);f=fopen("chute.bin","rb");int hd[6];if(!fread(hd,4,6,f))return 1;int nc=hd[0]*hd[1],nv=nc+hd[2]*hd[3];F*ch=malloc((size_t)hd[4]*nv*12);if(!fread(ch,12,(size_t)hd[4]*nv,f))return 1;fclose(f);f=fopen("crate_tri.bin","rb");fseek(f,0,2);long tn=ftell(f)/36;rewind(f);F*ct=malloc(tn*36);if(!fread(ct,36,tn,f))return 1;fclose(f);
 unsigned char*v8=malloc(2*N);F*dr=malloc((size_t)W*H*20);F cp=cosf(PIT),sp=sinf(PIT);
 for(int fr=A;fr<B;fr++){char nm[64];sprintf(nm,"vol/%03d.bin",fr);rd(nm,v8,2*N);for(int i=0;i<N;i++){F s_=v8[i]*(1/150.f);Sg[i]=s_*ss(.02f,.22f,s_);Dg[i]=v8[N+i]*(1/200.f);}sprintf(nm,"fr/d%03d.f32",fr);rd(nm,dr,(size_t)W*H*20); // rgba z
  sprintf(nm,"fr/b%03d.f32",fr);rd(nm,full,P3);F*M=mo+12*(long)((fr+50)*48);F*cv=ch+(size_t)(fr+50)*nv*3;
  F ce[3]={M[3],M[7],M[11]+3.4f};cx0=ce[0]*su[0]+ce[1]*su[1];cy0=ce[0]*sv[0]+ce[1]*sv[1]+ce[2]*sv[2];for(int i=0;i<SM*SM;i++)sm[i]=-1e9;
  for(long t=0;t<tn;t++){F q[3][3];for(int k=0;k<3;k++){F*p=ct+t*9+k*3;for(int m=0;m<3;m++)q[k][m]=M[m*4]*p[0]+M[m*4+1]*p[1]+M[m*4+2]*p[2]+M[m*4+3];}ras(q[0],q[1],q[2]);}
  int NA=hd[0];for(int r=0;r<hd[1]-1;r++)for(int i=0;i<NA;i++){F*p0=cv+3*(r*NA+i),*p1=cv+3*(r*NA+(i+1)%NA),*p2=cv+3*((r+1)*NA+(i+1)%NA),*p3=cv+3*((r+1)*NA+i);ras(p0,p1,p2);ras(p0,p2,p3);}
  for(int g=0;g<hd[2];g++)for(int k=0;k<hd[3];k++){F*p0=cv+3*(nc+g*hd[3]+k),*p1=k+1<hd[3]?p0+3:cv+3*((hd[1]-1)*NA+g*hd[5]);F p2[3],p3[3];for(int m=0;m<3;m++){p2[m]=p0[m]+su[m]*.012f;p3[m]=p1[m]+su[m]*.012f;}ras(p0,p1,p3);ras(p0,p3,p2);}
  // light inside the smoke
  const F KS=17.f,KD=3.4f;
  #pragma omp parallel for schedule(dynamic)
  for(int k=0;k<LZ;k++)for(int j=0;j<LY;j++)for(int i=0;i<LX;i++){F x=i*2,y=j*2,z=k*2;F tau=0,st=1.6f;F p[3]={OX+x*DX,OY+y*DX,z*DX};for(int s=1;s<46;s++){F X=x+sund[0]*st*s,Y=y+sund[1]*st*s,Z=z+sund[2]*st*s;if(X<0||Y<0||Z<0||X>NX-2||Y>NY-2||Z>NZ-2)break;tau+=(tri(Sg,NX,NY,NZ,X,Y,Z)*KS+tri(Dg,NX,NY,NZ,X,Y,Z)*KD)*st*DX;}
    F e=.66f*expf(-tau*.55f)+.34f*expf(-tau*.12f);lv[i+LX*(j+LY*k)]=e*(.22f+.78f*shade(p,5));}
  // the yard: shadows of the drop and of the smoke, contact shade
  #pragma omp parallel for schedule(dynamic,8)
  for(int y=0;y<H;y++)for(int x=0;x<W;x++){size_t q=(size_t)y*W+x;F*p=pos+q*3;F*o=bg+q*3;if(fabsf(p[0])+fabsf(p[1])+fabsf(p[2])<1e-4f){o[0]=full[q*3];o[1]=full[q*3+1];o[2]=full[q*3+2];continue;}
    F s=shade(p,1.6f);if(s<1)s=s+(1-s)*.05f;F tau=0;{F X=(p[0]-OX)/DX,Y=(p[1]-OY)/DX,Z=p[2]/DX;F st=3.2f;int in=0;F t0=0; // jump to the volume
      {F L_[3]={0,0,0},H_[3]={NX-2,NY-2,NZ-2},Q[3]={X,Y,Z};for(int m=0;m<2;m++){F i=1/(fabsf(sund[m])<1e-5f?1e-5f:sund[m]);t0=fmaxf(t0,fminf((L_[m]-Q[m])*i,(H_[m]-Q[m])*i));}}for(int k=0;k<60;k++){F t=t0+st*(k+hs(x,y,fr));F Xx=X+sund[0]*t,Yy=Y+sund[1]*t,Zz=Z+sund[2]*t;if(Zz>NZ-2)break;if(Xx<0||Yy<0||Xx>NX-2||Yy>NY-2){if(in)break;continue;}in=1;tau+=(tri(Sg,NX,NY,NZ,Xx,Yy,Zz)*KS+tri(Dg,NX,NY,NZ,Xx,Yy,Zz)*KD)*st*DX;}}
    F T=expf(-tau*.75f);F tr=s*T,tg=s*T,tb=s*T; if(tau>.01f){tr=s*(T+(1-T)*.24f);tg=s*(T+(1-T)*.07f);}
    F ao=1;{F dx=p[0]-M[3],dy=p[1]-M[7];F lx=M[0]*dx+M[4]*dy,ly=M[1]*dx+M[5]*dy;F gap=M[11]-.03f;if(p[2]<.5f&&gap<1.6f){F ex=fmaxf(fabsf(lx)-1.06f,0),ey=fmaxf(fabsf(ly)-.82f,0);F d=sqrtf(ex*ex+ey*ey+gap*gap);ao=.18f+.82f*ss(-.12f,1.15f,d);}}
    for(int k=0;k<3;k++){F r=sky[q*3+k],t=k==0?tr:k==1?tg:tb;o[k]=full[q*3+k]*(r+(1-r)*t)*(ao*.85f+.15f);}}
  // camera rays through the smoke
  #pragma omp parallel for schedule(dynamic,4)
  for(int y=0;y<H;y++)for(int x=0;x<W;x++){size_t q=(size_t)y*W+x;F u=(x+.5f-W/2)/f_,v=-(y+.5f-H/2)/f_;F d[3]={u,cp-v*sp,sp+v*cp};F il=1/sqrtf(d[0]*d[0]+d[1]*d[1]+d[2]*d[2]);F cosz=il; // depth pass is along the axis
    F*p=pos+q*3;F zb=1e9;if(fabsf(p[0])+fabsf(p[1])+fabsf(p[2])>1e-4f)zb=(p[1])*cp+(p[2]-1.6f)*sp;F*D_=dr+q*5;F al=cl(D_[3],0,1),zd=al>.003f?D_[4]:1e9;
    F t0=0,t1=1e9;F o_[3]={0,0,1.6f},lo[3]={OX,OY,0},hi[3]={OX+(NX-1)*DX,OY+(NY-1)*DX,(NZ-1)*DX};for(int k=0;k<3;k++){F i=1/(fabsf(d[k])<1e-6f?1e-6f:d[k]);F A0=(lo[k]-o_[k])*i,A1=(hi[k]-o_[k])*i;t0=fmaxf(t0,fminf(A0,A1));t1=fminf(t1,fmaxf(A0,A1));} // t is in axis depth
    F C[3]={0,0,0},T=1,Cf[3]={0,0,0},Tf=1;int fd=0;t1=fminf(t1,zb);if(t1>t0){F st=.055f*il;F wl=1/il;for(F t=t0+st*hs(x,y,fr);t<t1;t+=st){if(!fd&&t>zd){fd=1;Tf=T;memcpy(Cf,C,12);}
      F X=(d[0]*t-OX)/DX,Y=(d[1]*t-OY)/DX,Z=(1.6f+d[2]*t)/DX;F s=tri(Sg,NX,NY,NZ,X,Y,Z),du=tri(Dg,NX,NY,NZ,X,Y,Z);if(s+du<.004f)continue;F ks=s*KS,kd=du*KD,k_=ks+kd;F e=1-expf(-k_*st*wl);F li=tri(lv,LX,LY,LZ,X*.5f,Y*.5f,Z*.5f);
      F sr=1.22f*li,am=.34f;F Ls[3]={(sr*.86f+am*.40f)*1.16f,(sr*.69f+am*.38f)*.235f,(sr*.47f+am*.55f)*.018f},Ld[3]={(sr*.86f+am*.40f)*.92f,(sr*.69f+am*.38f)*.60f,(sr*.47f+am*.55f)*.44f};F w=ks/k_;for(int k=0;k<3;k++)C[k]+=T*e*(Ls[k]*w+Ld[k]*(1-w));T*=1-e;if(T<.004f){T=0;break;}}}
    if(!fd){Tf=T;memcpy(Cf,C,12);}
    for(int k=0;k<3;k++)out[q*3+k]=(1-al)*(bg[q*3+k]*T+C[k])+D_[k]*Tf+al*Cf[k];}
  sprintf(nm,"fr/o%03d.f32",fr);f=fopen(nm,"wb");fwrite(out,1,P3,f);fclose(f);fprintf(stderr,"%d ",fr);}
 return 0;}
