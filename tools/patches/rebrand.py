# The owner's photo of the patches (24.12): nothing is redrawn, only the small round emblem on every patch and the logo change to Clutch.
# In: the photo and design/assets/patch_<l>.webp as cut by cut.py. Out: patch_<l>.webp with our emblem, patchtop.webp (the table for the page «Нашивки»).
import sys, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFilter
A = '/home/claude/clutch/design/assets/'; photo = sys.argv[1]; src = sys.argv[2]  # src: folder with the cut patches
logo = Image.open(A + 'card/logo-w.png').convert('RGBA'); logo = logo.crop(logo.getchannel('A').point(lambda a: 255 if a > 30 else 0).getbbox())
def emblem(im, cx, cy, r, tint=(235, 238, 245), a=1.0, rot=0, k=6):
    """Fills the inside of the round badge and puts the C mark in it."""
    n = int(2 * (r + 4)) * k; L = Image.new('RGBA', (n, n)); m = Image.new('L', (n, n)); c = n / 2
    ImageDraw.Draw(m).ellipse([c - r * k, c - r * k, c + r * k, c + r * k], fill=255); m = m.filter(ImageFilter.GaussianBlur(k * .7))
    L.paste(Image.new('RGBA', (n, n), (17, 18, 22, 255)), (0, 0), m)
    w = int(r * 1.72 * k); g = logo.resize((w, int(w * logo.height / logo.width)), Image.LANCZOS)
    s = Image.new('RGBA', g.size, tint + (255,)); s.putalpha(g.getchannel('A').point(lambda v: int(v * a))); s = s.rotate(rot, Image.BICUBIC, expand=True)
    L.alpha_composite(s, (int(c - s.width / 2), int(c - s.height / 2)))
    x0, y0 = int(cx - r - 4), int(cy - r - 4); fx, fy = cx - r - 4 - x0, cy - r - 4 - y0
    big = Image.new('RGBA', ((n // k + 2) * k, (n // k + 2) * k)); big.alpha_composite(L, (int(fx * k), int(fy * k))); big = big.convert('RGBa').resize((n // k + 2, n // k + 2), Image.LANCZOS).convert('RGBA')
    im.alpha_composite(big, (max(0, x0), max(0, y0)), (max(0, -x0), max(0, -y0)))
for l, cx, cy, r in (('k', 99.5, 35, 10.5), ('h', 102.6, 35.3, 10.5), ('t', 98.3, 25, 11.5), ('l', 99.6, 25, 11.5), ('w', 99.6, 25, 11.5)):
    im = Image.open(src + f'/patch_{l}.webp').convert('RGBA'); emblem(im, cx, cy, r); im.save(A + f'patch_{l}.webp', quality=94, method=6)
P = cv2.imread(photo); H, W = P.shape[:2]; m = np.zeros((H, W), np.uint8)
m[280:334, 1164:1256] = 255; m[262:352, 0:552] = 255  # their logo and the name plate (ours are drawn live on top)
P = cv2.inpaint(P, m, 5, cv2.INPAINT_TELEA)
rng = np.random.default_rng(3); noise = cv2.GaussianBlur(rng.normal(0, 7, (H, W)).astype(np.float32), (0, 0), sigmaX=9, sigmaY=.7) * 6  # the wood grain runs along the table
k = cv2.GaussianBlur(m, (0, 0), 3).astype(np.float32) / 255; P = np.clip(P + (noise * k)[..., None] * .5, 0, 255).astype(np.uint8)
im = Image.fromarray(P[:, :, ::-1]).convert('RGBA'); S = 2
im = im.resize((W * S, H * S), Image.LANCZOS)
emblem(im, 594 * S, 109 * S, 11 * S, (150, 160, 178), .85, 18); emblem(im, 919.2 * S, 37.2 * S, 11 * S, (240, 240, 244), 1, -14); emblem(im, 1117.4 * S, 79.5 * S, 11.4 * S, (170, 178, 172), .9, 4)
x0, x1, y1 = 532, 1262, 372
im = im.crop((x0 * S, 0, x1 * S, y1 * S)).convert('RGB').resize((1170, round(1170 * y1 / (x1 - x0))), Image.LANCZOS); print(im.size)
im.save(A + 'patchtop.webp', quality=86, method=6); im.save('/tmp/ptop.png')
