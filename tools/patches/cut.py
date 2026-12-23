from PIL import Image, ImageDraw, ImageFilter
import numpy as np, cv2
SRC=[('l','6a022ca2',87,0,0,0),('w','4c93f1c2',112,0,.5,0),('k','44f96955',97,1,0,0),('t','37dd5293',110,0,-.6,-.3),('h','f438fe54',114,1,1.2,.9)]
SH=[(30,12.5),(94,12.5),(104,17),(110,26),(112,40),(112,74),(109,89),(101,102),(88,111.5),(72,116.8),(62,117.4),(52,116.8),(36,111.5),(23,102),(15,89),(12.3,74),(12.3,40),(14,26),(20,17)]
ST=[(62,1.5),(66,3),(74,12),(88,12),(92,8.3),(109,7.8),(112,10),(112.6,16),(111.6,33),(105,42),(110,44),(119.6,58),(108,72),(106,74),(112,82),(113.6,102),(110,108),(92,108.3),(84,105),(76,105),(66,114),(62,115.6),(58,114),(49,103),(40,107.3),(16,108.6),(12.5,105),(12.3,86),(16,78),(22,73),(17,70),(4.6,57),(19,43),(14,35),(11.6,14),(15,8),(34,7.6),(42,12),(51,12),(58,3)]
K=8
def smooth(P,it=2):
    P=np.array(P,float)
    for _ in range(it): Q=np.roll(P,-1,0); P=np.stack([.75*P+.25*Q,.25*P+.75*Q],1).reshape(-1,2)
    return P
for n,f,cx,red,dx,dy in SRC:
    m=Image.open(f'/mnt/user-data/uploads/{f}-image.jpg').convert('RGB'); c=m.crop((cx-62,0,cx+63,125))
    a=Image.new('L',(125*K,125*K)); d=ImageDraw.Draw(a); pts=smooth(ST if red else SH,1 if red else 2)
    d.polygon([((x+dx)*K,(y+dy)*K) for x,y in pts],fill=255)
    if not red: d.ellipse([(62+dx-12.2)*K,(14+dy-12)*K,(62+dx+12.2)*K,(14+dy+12.2)*K],fill=255)
    a=a.filter(ImageFilter.GaussianBlur(4)).resize((250,250),Image.LANCZOS)
    o=c.resize((250,250),Image.LANCZOS); o.putalpha(a); o=o.crop((4,0,246,242)).resize((200,200),Image.LANCZOS)
    o.save(f'patch_{n}.webp',quality=92,method=6); o.save(f'patch_{n}.png')
W=Image.new('RGBA',(5*210,330),(20,20,22,255))
for i,n in enumerate('khtlw'):
    o=Image.open(f'patch_{n}.png'); W.alpha_composite(o,(i*210,5)); 
    for z,x in ((64,0),(84,80)): W.alpha_composite(o.resize((z,z),Image.LANCZOS),(i*210+x+10,225))
W.save('cut.png')
