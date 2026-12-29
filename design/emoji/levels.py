"""The owner's level badges as video emoji (30.12): the pictures stay exactly as they are, a light runs round the rim, the number
glimmers, the high levels breathe and throw sparks. Telegram: WEBM VP9 with alpha, 100x100, up to 3 s, 30 fps, no sound; kept under 60 KB.
python3 levels.py -> lv/*.webm"""
import os, subprocess, sys
import numpy as np, cv2
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__)); A = H + '/../assets/'; N, Z, F = 256, 100, 87; TAU = 2 * np.pi
yy, xx = np.mgrid[0:N, 0:N].astype(np.float32); X, Y = xx - 127.5, yy - 127.5; R, TH = np.hypot(X, Y), np.arctan2(Y, X)
def ang(a): return np.abs((TH - a + np.pi) % TAU - np.pi)
def sparks(n, seed, col):
    r = np.random.default_rng(seed); P = [(r.uniform(-86, 86), r.uniform(20, 100), r.uniform(60, 150), r.uniform(0, 1), r.uniform(2.6, 5), int(r.integers(1, 3)), r.uniform(-14, 14)) for _ in range(n)]
    def at(t):
        a = np.zeros((N, N), np.float32)
        for x, y, h, p, z, k, d in P:
            u = (t * k + p) % 1; cv2.circle(a, (int((127.5 + x + d * np.sin(u * 5)) * 8), int((127.5 + y - h * u) * 8)), int(z * (1 - u * .5) * 8), float(np.sin(np.pi * u)), -1, cv2.LINE_AA, 3)
        return np.clip(a + cv2.GaussianBlur(a, (0, 0), 5) * .9, 0, 1)[..., None], np.float32(col)
    return at
def make(name, out, tier, col):
    im = np.asarray(Image.open(A + name).convert('RGBA').resize((N, N), Image.LANCZOS)).astype(np.float32); rgb, al = im[..., :3], im[..., 3:] / 255; lum = rgb.max(2) / 255
    rim = np.clip((R - 66) / 10, 0, 1) * np.clip(lum * 1.7 - .22, 0, 1); num = np.clip((62 - R) / 8, 0, 1) * np.clip(lum * 2 - .3, 0, 1); sp = sparks(9, 5, (255, 176, 96)) if tier == 3 else None; fr = []
    for i in range(F):
        t = i / F; a = TAU * t - np.pi / 2; g = np.exp(-(ang(a) / .42) ** 2) + (.62 * np.exp(-(ang(a + np.pi) / .34) ** 2) if tier >= 2 else 0)
        band = np.exp(-(((X + Y * .45) - (-150 + 300 * np.clip((t - .30) / .34, 0, 1))) / 17) ** 2) if .30 < t < .64 else 0
        add = (rim * g * 175 + num * (band * 150 + 16 * (1 + np.sin(TAU * t * 2)) / 2))[..., None]; c = np.clip(rgb + add * np.float32([1, .97, .9]), 0, 255)
        if sp: s, k = sp(t); q = al + s * (1 - al); c = np.where(q > 0, (c * al * (1 - s) + k * s) / np.maximum(q, 1e-4), 0); b = q
        else: b = al
        p = np.dstack([c * b, b * 255]); k = (.955 if tier >= 2 else .975) * (1 + (.022 if tier >= 2 else .010) * np.sin(TAU * t * (2 if tier == 3 else 1)))
        M = np.float32([[k, 0, 127.5 * (1 - k)], [0, k, 127.5 * (1 - k)]]); p = cv2.warpAffine(p.astype(np.float32), M, (N, N), flags=cv2.INTER_CUBIC); p = np.clip(cv2.resize(p, (Z, Z), interpolation=cv2.INTER_AREA), 0, 255)
        w = np.maximum(p[..., 3:] / 255, 1e-3); fr.append(np.dstack([np.clip(p[..., :3] / w, 0, 255), p[..., 3:]]).round().astype(np.uint8))
    raw = np.stack(fr).tobytes(); f = f'{H}/lv/{out}.webm'
    for q in range(24, 48, 3): # sharp first, then coarser until the file is small enough
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', f'{Z}x{Z}', '-r', '30', '-i', '-', '-an', '-c:v', 'libvpx-vp9', '-pix_fmt', 'yuva420p', '-b:v', '0', '-crf', str(q), '-deadline', 'good', '-cpu-used', '1', '-row-mt', '0', '-auto-alt-ref', '0', f], input=raw, check=True)
        if os.path.getsize(f) <= 60 * 1024: break
    seam = np.abs(fr[0].astype(int) - fr[-1].astype(int)).mean(); step = max(np.abs(fr[i].astype(int) - fr[i + 1].astype(int)).mean() for i in range(F - 1)); print(out, 'crf', q, f'{os.path.getsize(f) / 1024:.0f} KB', 'seam %.2f step %.2f' % (seam, step)); return fr
if __name__ == '__main__':
    J = [('lvcal.webp', 'lv00', 1)] + [(f'lv{i}.webp', f'lv{i:02d}', 1 if i < 8 else 2 if i < 10 else 3) for i in range(1, 11)] + [(f'qlv{i}.webp', f'ql{i:02d}', 1 if i < 7 else 2 if i < 10 else 3) for i in range(1, 11)]
    show = []
    for a, b, t in J:
        fr = make(a, b, t, None); show.append([fr[i] for i in (0, 14, 28, 42, 56, 74)])
    S = Image.new('RGB', (2 * (6 * 104 + 20), 11 * 104), (14, 22, 33))
    for n, L in enumerate(show):
        q, r = (0, n) if n < 11 else (1, n - 10)
        for i, f in enumerate(L): m = Image.fromarray(f, 'RGBA'); S.paste(m, (q * 644 + i * 104 + 2, r * 104 + 2), m)
    S.save('/tmp/levels.png')
