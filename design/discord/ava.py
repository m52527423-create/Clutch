import numpy as np, cv2, sys
from PIL import Image
N=1024
L=np.asarray(Image.open('/home/claude/clutch/design/assets/logo.png').convert('RGB')).astype(np.float32)
lum=L.max(2)
pts=np.argwhere(lum>70)[:,::-1].astype(np.float32)
hull=cv2.convexHull(pts); (cx,cy),r=cv2.minEnclosingCircle(hull)
print('circle',cx,cy,r,'bbox',pts.min(0),pts.max(0))
def place(fill):
    k=fill*N/2/r; M=np.float32([[k,0,N/2-cx*k],[0,k,N/2-cy*k]])
    return cv2.warpAffine(L,M,(N,N),flags=cv2.INTER_AREA if k<1 else cv2.INTER_CUBIC),k
yy,xx=np.mgrid[0:N,0:N].astype(np.float32); X=(xx-N/2)/(N/2); Y=(yy-N/2)/(N/2)
rng=np.random.default_rng(4)
def save(a,n):
    a=a+rng.uniform(-.8,.8,a.shape[:2])[...,None]; Image.fromarray(np.clip(a,0,255).round().astype(np.uint8)).save(n)
def sm(x,a,b): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def mask(img):
    g=img.max(2); return sm(g,14,64)
def sparks(n,seed,ymin):
    r=np.random.default_rng(seed); s=np.zeros((N,N,3),np.float32)
    for _ in range(n):
        a=r.uniform(0,2*np.pi); d=np.sqrt(r.uniform(.25,.97)); x,y=d*np.cos(a),d*np.sin(a)
        if y<ymin+r.uniform(-.2,.2): continue
        px,py=(x+1)*N/2,(y+1)*N/2; z=r.uniform(1.6,4.6); b=r.uniform(.45,1); ang=r.uniform(-.5,.5)-np.pi/2; ln=z*r.uniform(1,3.4)
        t=np.zeros((N,N),np.float32); cv2.line(t,(int((px-np.cos(ang)*ln)*16),int((py-np.sin(ang)*ln)*16)),(int((px+np.cos(ang)*ln)*16),int((py+np.sin(ang)*ln)*16)),1.0,max(1,int(z)),cv2.LINE_AA,4)
        s+=t[...,None]*b*np.float32([255,150,70]); 
    return s+cv2.GaussianBlur(s,(0,0),7)*1.5
# 1. dark: the app's own ground, embers from below, the silver logo with warm light on its lower edge
img,k=place(.89); m=mask(img)[...,None]
bg=np.zeros((N,N,3),np.float32)+np.float32([12,11,12])
g=np.exp(-((X/.95)**2+((Y-1.12)/.80)**2)*1.5); bg+=g[...,None]*np.float32([255,84,10])*.86
g2=np.exp(-((X/.55)**2+((Y-1.05)/.42)**2)*1.6); bg+=g2[...,None]*np.float32([70,40,12])
bg+=sparks(30,11,.12)
sh=cv2.GaussianBlur(m[...,0],(0,0),16); bg*=(1-.62*sh)[...,None]
warm=sm(Y,-.05,.62)[...,None]
metal=np.clip(img*1.12+10*m,0,255); metal=metal*(1-warm*np.float32([0,.26,.50]))
save(bg*(1-m)+metal*m,'ava1.png')
# 2. orange: flat brand colour, white logo
img,k=place(.89); g=img.max(2); m=sm(g,10,46); q=np.zeros((N,N),np.float32); cv2.fillPoly(q,[np.int32([[345,560],[345,380],[560,372],[600,430],[600,520],[470,540]])],1.0); q=q>0; hard=np.clip((g-8)/170,0,1); m=np.where(q,hard,m)[...,None]
bg=np.float32([255,90,20])*(1.03-.16*np.clip((X*.35+Y+1)/2,0,1))[...,None]
save(bg*(1-m)+255*m,'ava2.png')
# 3. dark ground, orange logo made of the same metal
img,k=place(.89); m=mask(img)[...,None]; t=(img.max(2)/255)[...,None]
col=np.where(t<.62,np.float32([120,28,0])+(np.float32([255,92,18])-np.float32([120,28,0]))*(t/.62),np.float32([255,92,18])+(np.float32([255,214,168])-np.float32([255,92,18]))*((t-.62)/.38))
save(np.float32([12,11,12])*(1-m)+col*m,'ava3.png')
# how Discord shows them
S=Image.new('RGB',(1500,760),(49,51,56)); 
from PIL import ImageDraw
for i in (1,2,3):
    a=Image.open(f'ava{i}.png')
    def circ(z):
        M=Image.new('L',(z*4,z*4),0); ImageDraw.Draw(M).ellipse((0,0,z*4-1,z*4-1),fill=255); return a.resize((z,z),Image.LANCZOS),M.resize((z,z),Image.LANCZOS)
    x=20+(i-1)*495
    im,M=circ(450); S.paste(im,(x,20),M); q=x
    for z in (160,80,40,32): im,M=circ(z); S.paste(im,(q,500),M); q+=z+20
S.save('show.png')
