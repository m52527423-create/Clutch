"""python3 fxsheet.py <dir> <out.jpg> <frames> [names]: frames of every emoji on Telegram's dark ground"""
import sys, glob, os
from rlottie_python import LottieAnimation
from PIL import Image, ImageDraw
import numpy as np
def frame(a, n, z):
    """rlottie gives colours already multiplied by alpha: divide, or every glow looks like a dark spot"""
    x = np.asarray(a.render_pillow_frame(frame_num=n).convert('RGBA')).astype(np.float32); al = x[..., 3:]; x[..., :3] = np.where(al > 0, np.minimum(255, x[..., :3] * 255 / np.maximum(al, 1)), 0)
    m = Image.fromarray(x.astype('uint8'), 'RGBA'); return m if z == 512 else m.convert('RGBa').resize((z, z), Image.LANCZOS).convert('RGBA')
if __name__ != '__main__': _a, sys.argv = sys.argv, ['', '', '', '0']
d, out, fr = sys.argv[1], sys.argv[2], [int(x) for x in sys.argv[3].split(',')]; N = sys.argv[4:] or sorted(os.path.basename(f)[:-4] for f in glob.glob(d + '/*.tgs')); Z = 150
if __name__ != '__main__': N = []
W = Image.new('RGB', (len(fr) * Z, max(1, len(N)) * Z), (24, 37, 51)); g = ImageDraw.Draw(W)
for j, n in enumerate(N):
    a = LottieAnimation.from_tgs(f'{d}/{n}.tgs')
    for i, f in enumerate(fr): q = frame(a, f, Z - 4); W.paste(q, (i * Z + 2, j * Z + 2), q); g.rectangle((i * Z, j * Z, i * Z + Z - 1, j * Z + Z - 1), outline=(38, 54, 72)); g.text((i * Z + 5, j * Z + 4), str(f), fill=(150, 165, 185))
if __name__ == '__main__': W.save(out, quality=88); print(W.size)
if __name__ != '__main__': sys.argv = _a
