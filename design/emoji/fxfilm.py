"""python3 fxfilm.py <dir with tgs> <out.mp4> [small.png]: the whole pack moving, two pages; small.png = the pack at the size of a text on dark and light"""
import sys, subprocess, glob
from rlottie_python import LottieAnimation
from PIL import Image, ImageDraw
_v = sys.argv; from fxsheet import frame; sys.argv = _v
D, OUT = sys.argv[1:3]; fs = sorted(glob.glob(D + '/*.tgs')); W, C, Z = 1080, 5, 200; R = 7; H = R * 216 + 24
L = [LottieAnimation.from_tgs(f) for f in fs]
if len(sys.argv) > 3:
    fr = (0, 30, 46, 56, 80); im = Image.new('RGB', (32 * 34 + 10, len(fr) * 4 * 36), (24, 37, 51)); d = ImageDraw.Draw(im)
    for k, bg in enumerate(((24, 37, 51), (255, 255, 255))):
        d.rectangle((0, k * len(fr) * 72, im.width, (k + 1) * len(fr) * 72), fill=bg)
        for j, n in enumerate(fr):
            for i, a in enumerate(L): q = frame(a, n, 28); im.paste(q, (8 + i % 32 * 34, k * len(fr) * 72 + j * 72 + i // 32 * 34 + 2), q)
    im.save(sys.argv[3])
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', '60', '-i', '-', '-c:v', 'libx264', '-crf', '22', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', OUT], stdin=subprocess.PIPE)
for pg in range(2):
    B = []; part = L[pg * C * R:(pg + 1) * C * R]
    for n in range(180):
        im = Image.new('RGB', (W, H), (14, 22, 33))
        for i, a in enumerate(part): q = frame(a, n, Z); im.paste(q, (8 + i % C * 216, 20 + i // C * 216), q)
        B.append(im.tobytes())
    for _ in range(2):
        for b in B: p.stdin.write(b)
p.stdin.close(); p.wait(); print(p.returncode)
