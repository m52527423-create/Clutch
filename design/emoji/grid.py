"""python3 grid.py <out.png> <first> <last> <frames>: one row per emoji on Telegram's dark ground, big enough to judge"""
import sys, glob, os
from rlottie_python import LottieAnimation
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__)); out, a, b = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); fr = [int(x) for x in sys.argv[4].split(',')]; Z = 132
fs = [f for f in sorted(glob.glob(H + '/tgs/*.tgs')) if a <= int(os.path.basename(f)[:2]) <= b]; cols = 2; R = (len(fs) + cols - 1) // cols; w = len(fr) * Z + 90
W = Image.new('RGB', (w * cols, R * Z), (14, 22, 33))
for j, f in enumerate(fs):
    L = LottieAnimation.from_tgs(f); x0, y0 = (j % cols) * w, (j // cols) * Z
    for i, n in enumerate(fr): q = L.render_pillow_frame(frame_num=n).convert('RGBA').resize((Z - 10, Z - 10), Image.LANCZOS); W.paste(q, (x0 + i * Z + 5, y0 + 5), q)
    m = L.render_pillow_frame(frame_num=0).convert('RGBA')
    for k, s in enumerate((44, 22)): q = m.resize((s, s), Image.LANCZOS); W.paste(q, (x0 + len(fr) * Z + 10, y0 + (10, 70)[k]), q)
W.save(out); print(W.size)
