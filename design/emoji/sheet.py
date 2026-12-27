"""python3 sheet.py <out.png> <frame,frame,..> [names..]: frames on Telegram's dark and light backgrounds (rlottie, the renderer Telegram uses)"""
import sys, glob, os
from rlottie_python import LottieAnimation
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__)); out, fr = sys.argv[1], [int(x) for x in sys.argv[2].split(',')]; names = sys.argv[3:]
fs = [f for f in sorted(glob.glob(H + '/tgs/*.tgs')) if not names or any(n in f for n in names)]
Z = 150 if len(fs) > 6 else 190; W = Image.new('RGB', (len(fr) * Z * 1 + 150, len(fs) * Z), (14, 22, 33))
for j, f in enumerate(fs):
    a = LottieAnimation.from_tgs(f); im0 = a.render_pillow_frame(frame_num=fr[0]).convert('RGBA')
    for i, n in enumerate(fr):
        im = a.render_pillow_frame(frame_num=n).convert('RGBA'); bg = (14, 22, 33) if j % 2 == 0 or True else (255, 255, 255)
        q = im.resize((Z - 10, Z - 10), Image.LANCZOS); W.paste(q, (i * Z + 5, j * Z + 5), q)
    X = len(fr) * Z; W.paste((255, 255, 255), (X, j * Z, X + 150, j * Z + Z)); W.paste((24, 37, 51), (X, j * Z, X + 75, j * Z + Z))
    for k, s in enumerate((56, 28, 20)):
        q = im0.resize((s, s), Image.LANCZOS); y = j * Z + [6, 68, 104][k]; W.paste(q, (X + 10, y), q); W.paste(q, (X + 85, y), q)
W.save(out); print(W.size)
