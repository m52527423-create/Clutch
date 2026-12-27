// orange signal smoke and landing dust around the drop. gcc -O3 -march=native -ffast-math -fopenmp
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define NX 110
#define NY 100
#define NZ 146
#define N (NX*NY*NZ)
static const float DX=.07f,OX=-3.3f,OY=4.2f,OZ=0; typedef float F; 
static F *U,*Vv,*W,*U0,*V0,*W0,*S,*D,*T0,*T1,*P,*Dv,*cx,*cy,*cz,*cm; static unsigned char*sol;
#define I(x,y,z) ((x)+NX*((y)+NY*(z)))
static inline F cl(F a,F l,F h){return a<l?l:a>h?h:a;}
static inline F tri(const F*A,F x,F y,F z){x=cl(x,0,NX-1.001f);y=cl(y,0,NY-1.001f);z=cl(z,0,NZ-1.001f);int i=x,j=y,k=z;F a=x-i,b=y-j,c=z-k;const F*q=A+I(i,j,k);
 #define L(p) (((p)[0]*(1-a)+(p)[1]*a)*(1-b)+((p)[NX]*(1-a)+(p)[NX+1]*a)*b)
 return L(q)*(1-c)+L(q+NX*NY)*c;}
static void adv(F*out,const F*in,const F*u,const F*v,const F*w,F dt,int mac){F h=dt/DX;
 #pragma omp parallel for
 for(int k=0;k<NZ;k++)for(int j=0;j<NY;j++)for(int i=0;i<NX;i++){int q=I(i,j,k);T0[q]=tri(in,i-u[q]*h,j-v[q]*h,k-w[q]*h);}
 if(!mac){memcpy(out,T0,N*4);return;}
 #pragma omp parallel for
 for(int k=0;k<NZ;k++)for(int j=0;j<NY;j++)for(int i=0;i<NX;i++){int q=I(i,j,k);F back=tri(T0,i+u[q]*h,j+v[q]*h,k+w[q]*h);F r=T0[q]+.5f*(in[q]-back);F x=cl(i-u[q]*h,0,NX-1.001f),y=cl(j-v[q]*h,0,NY-1.001f),z=cl(k-w[q]*h,0,NZ-1.001f);const F*p=in+I((int)x,(int)y,(int)z);F lo=1e9,hi=-1e9;for(int c=0;c<8;c++){F e=p[(c&1)+((c>>1)&1)*NX+(c>>2)*NX*NY];if(e<lo)lo=e;if(e>hi)hi=e;}out[q]=cl(r,lo,hi);}}
static float hash(int a){a=(a<<13)^a;return 1.f-((a*(a*a*15731+789221)+1376312589)&0x7fffffff)/1073741824.f;}
int main(int c_,char**a_){int F0=-8,F1=atoi(a_[1]),PRE=50,SUBM=48,SS=2,LAND=atoi(a_[2]);
 FILE*f=fopen("motion.bin","rb");fseek(f,0,2);long mn=ftell(f)/48;rewind(f);F*mo=malloc(mn*48);if(!fread(mo,48,mn,f))return 1;fclose(f);
 f=fopen("chute.bin","rb");int hd[6];if(!fread(hd,4,6,f))return 1;int nc=hd[0]*hd[1],nv=nc+hd[2]*hd[3],NA=hd[0];F*ch=malloc((size_t)hd[4]*nv*12);if(!fread(ch,12,(size_t)hd[4]*nv,f))return 1;fclose(f);
 F**all[]={&U,&Vv,&W,&U0,&V0,&W0,&S,&D,&T0,&T1,&P,&Dv,&cx,&cy,&cz,&cm};for(int i=0;i<16;i++)*all[i]=calloc(N,4);sol=calloc(N,1);unsigned char*o8=malloc(N*2);float dt=1.f/25/SS;
 for(int fr=F0;fr<F1;fr++){for(int ss=0;ss<SS;ss++){float ft=fr+(float)ss/SS;long mi=(long)((ft+PRE)*SUBM);F*M=mo+12*mi,*Mp=mo+12*(mi>=8?mi-8:0);float mdt=8.f/(25*SUBM);float tl=(ft-LAND)/25;
   // forces
   float wx=.10f+(tl>0?.22f*fminf(1,tl):0),wy=.06f+(tl>0?.30f*fminf(1,tl):0);
   #pragma omp parallel for
   for(int q=0;q<N;q++){W[q]+=dt*(4.6f*fminf(S[q],1.2f)-.5f*D[q]);F k=dt*.55f;U[q]+=(wx-U[q])*k;Vv[q]+=(wy-Vv[q])*k;W[q]-=W[q]*k*.4f;}
   // vorticity confinement
   #pragma omp parallel for
   for(int k=1;k<NZ-1;k++)for(int j=1;j<NY-1;j++)for(int i=1;i<NX-1;i++){int q=I(i,j,k);F h=.5f/DX;cx[q]=((W[q+NX]-W[q-NX])-(Vv[q+NX*NY]-Vv[q-NX*NY]))*h;cy[q]=((U[q+NX*NY]-U[q-NX*NY])-(W[q+1]-W[q-1]))*h;cz[q]=((Vv[q+1]-Vv[q-1])-(U[q+NX]-U[q-NX]))*h;cm[q]=sqrtf(cx[q]*cx[q]+cy[q]*cy[q]+cz[q]*cz[q]);}
   #pragma omp parallel for
   for(int k=2;k<NZ-2;k++)for(int j=2;j<NY-2;j++)for(int i=2;i<NX-2;i++){int q=I(i,j,k);F d=S[q]+D[q];if(d<.004f)continue;F gx=cm[q+1]-cm[q-1],gy=cm[q+NX]-cm[q-NX],gz=cm[q+NX*NY]-cm[q-NX*NY],l=1/(sqrtf(gx*gx+gy*gy+gz*gz)+1e-4f);gx*=l;gy*=l;gz*=l;F e=.42f*DX*dt*4.f;U[q]+=e*(gy*cz[q]-gz*cy[q]);Vv[q]+=e*(gz*cx[q]-gx*cz[q]);W[q]+=e*(gx*cy[q]-gy*cx[q]);}
   // the smoke can
   F sx=-.06f,sy=0,sz=1.83f;F X=M[0]*sx+M[1]*sy+M[2]*sz+M[3],Y=M[4]*sx+M[5]*sy+M[6]*sz+M[7],Z=M[8]*sx+M[9]*sy+M[10]*sz+M[11];F cv[3];for(int k=0;k<3;k++)cv[k]=(M[k*4+3]-Mp[k*4+3])/mdt;
   F em=tl<.15f?1:fmaxf(0,1-(tl-.10f)/.55f);int seed=(fr+100)*7+ss;F jx=hash(seed)*.9f,jy=hash(seed+991)*.9f,pu=.85f+.25f*sinf(ft*1.9f)+.15f*hash(seed+5);
   for(int k=0;k<NZ;k++)for(int j=0;j<NY;j++)for(int i=0;i<NX;i++){F x=OX+i*DX-X,y=OY+j*DX-Y,z=OZ+k*DX-Z;F r=(x*x+y*y)/(.13f*.13f)+(z-.08f)*(z-.08f)/(.14f*.14f);if(r<1&&em>0){int q=I(i,j,k);F b=1-r;S[q]=fmaxf(S[q],(1.7f*pu*b+.6f)*em);U[q]=cv[0]+jx;Vv[q]=cv[1]+jy;W[q]=cv[2]*.55f+2.3f;}}
   // dust ring
   if(tl>=-.02f&&tl<.22f){F B=1-fmaxf(tl,0)/.22f;for(int k=0;k<5;k++)for(int j=0;j<NY;j++)for(int i=0;i<NX;i++){F x=OX+i*DX-M[3],y=OY+j*DX-M[7];F lx=M[0]*x+M[4]*y,ly=M[1]*x+M[5]*y;F dx=fabsf(lx)-1.08f,dy=fabsf(ly)-.84f;F d=fmaxf(dx,dy);if(d>0&&d<.30f){int q=I(i,j,k);F an=atan2f(ly,lx);F n=.72f+.20f*sinf(an*4+1.3f)+.16f*sinf(an*9+2.1f+tl*30)+.10f*sinf(an*17+4.f-tl*22);F l=1/sqrtf(x*x+y*y+.01f);D[q]=fmaxf(D[q],1.5f*B*n*(1-k*.16f));U[q]=x*l*3.6f*B*n;Vv[q]=y*l*3.6f*B*n;W[q]=1.7f*B*n;}}}
   // solids: crate, cloth drags the air
   memset(sol,0,N);
   #pragma omp parallel for
   for(int k=0;k<NZ;k++)for(int j=0;j<NY;j++)for(int i=0;i<NX;i++){F x=OX+i*DX-M[3],y=OY+j*DX-M[7],z=OZ+k*DX-M[11];if(fabsf(x)>1.6f||fabsf(y)>1.6f||z<-.4f||z>2.2f)continue;F a=M[0]*x+M[4]*y+M[8]*z,b=M[1]*x+M[5]*y+M[9]*z,c=M[2]*x+M[6]*y+M[10]*z;if(fabsf(a)<1.06f&&fabsf(b)<.82f&&c>-.03f&&c<1.5f){int q=I(i,j,k);sol[q]=1;U[q]=cv[0];Vv[q]=cv[1];W[q]=tl<0?cv[2]:0;S[q]=D[q]=0;}}
   {int a=fr+PRE,b=a+1<hd[4]?a+1:a;F t=(F)ss/SS;F*A=ch+(size_t)a*nv*3,*B=ch+(size_t)b*nv*3;for(int r=0;r<hd[1]-1;r++)for(int i=0;i<NA;i++)for(int e=0;e<4;e++){int v0=r*NA+i,v1=(r+1)*NA+(i+1)%NA;F g=e*.25f;F p[3],v[3];for(int k=0;k<3;k++){F a0=A[v0*3+k]*(1-g)+A[v1*3+k]*g,b0=B[v0*3+k]*(1-g)+B[v1*3+k]*g;p[k]=a0+(b0-a0)*t;v[k]=(b0-a0)*25;}int x=lroundf((p[0]-OX)/DX),y=lroundf((p[1]-OY)/DX),z=lroundf((p[2]-OZ)/DX);if(x<1||y<1||z<1||x>=NX-1||y>=NY-1||z>=NZ-1)continue;int q=I(x,y,z);U[q]+=(v[0]-U[q])*.6f;Vv[q]+=(v[1]-Vv[q])*.6f;W[q]+=(v[2]-W[q])*.6f;}}
   // floor
   for(int j=0;j<NY;j++)for(int i=0;i<NX;i++)W[I(i,j,0)]=0;
   // projection
   #pragma omp parallel for
   for(int k=1;k<NZ-1;k++)for(int j=1;j<NY-1;j++)for(int i=1;i<NX-1;i++){int q=I(i,j,k);Dv[q]=.5f*DX*(U[q+1]-U[q-1]+Vv[q+NX]-Vv[q-NX]+W[q+NX*NY]-W[q-NX*NY]);}
   for(int it=0;it<36;it++)for(int rb=0;rb<2;rb++){
     #pragma omp parallel for
     for(int k=0;k<NZ-1;k++)for(int j=1;j<NY-1;j++)for(int i=1+((j+k+rb)&1);i<NX-1;i+=2){int q=I(i,j,k);F dn=k?P[q-NX*NY]:P[q];F s=P[q-1]+P[q+1]+P[q-NX]+P[q+NX]+dn+P[q+NX*NY]-(k?Dv[q]:.5f*DX*(W[q+NX*NY]));P[q]+=1.72f*(s/6-P[q]);}}
   #pragma omp parallel for
   for(int k=0;k<NZ-1;k++)for(int j=1;j<NY-1;j++)for(int i=1;i<NX-1;i++){int q=I(i,j,k);if(sol[q])continue;F h=.5f/DX;U[q]-=(P[q+1]-P[q-1])*h;Vv[q]-=(P[q+NX]-P[q-NX])*h;W[q]-=(P[q+NX*NY]-(k?P[q-NX*NY]:P[q]))*h;}
   adv(U0,U,U,Vv,W,dt,1);adv(V0,Vv,U,Vv,W,dt,1);adv(W0,W,U,Vv,W,dt,1);adv(T1,S,U,Vv,W,dt,1);F*t=S;S=T1;T1=t;adv(T1,D,U,Vv,W,dt,1);t=D;D=T1;T1=t;
   t=U;U=U0;U0=t;t=Vv;Vv=V0;V0=t;t=W;W=W0;W0=t;
   F ks_=tl<.45f?.9905f:tl<1.1f?.972f:.945f;
   #pragma omp parallel for
   for(int q=0;q<N;q++){S[q]*=ks_;D[q]*=.984f;S[q]=fmaxf(0,S[q]-.0009f);D[q]=fmaxf(0,D[q]-.0012f);}
  }
  if(fr>=0){F mx=0;double sm=0,dm=0;for(int q=0;q<N;q++){o8[q]=cl(S[q]*150,0,255);o8[N+q]=cl(D[q]*200,0,255);if(W[q]>mx)mx=W[q];sm+=S[q];dm+=D[q];}char nm[64];sprintf(nm,"vol/%03d.bin",fr);FILE*o=fopen(nm,"wb");fwrite(o8,1,2*N,o);fclose(o);if(fr%15==0){fprintf(stderr,"%d smoke %.0f dust %.0f wmax %.2f\n",fr,sm,dm,mx);}}
 }}
