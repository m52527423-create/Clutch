"""layers -> film. python3 final.py still 90 | film"""
import sys, os, subprocess, numpy as np, cv2, OpenEXR, PyOpenColorIO as ocio
from motion import TL, VD, pose
W, H = 1280, 720; OW, OH = 1280, 720; CFG = '/usr/local/lib/python3.13/dist-packages/bpy/5.3/datafiles/colormanagement/config.ocio'
def lay(ch, n): return next(v.pixels for k, v in ch.items() if k.endswith(n))
def chans(p):
    f = OpenEXR.File(p); return {k: np.array(v.pixels) for q in f.parts for k, v in q.channels.items()}
def lay(ch, n): return next(v for k, v in ch.items() if k.endswith(n))
SKY = np.load('p_sky.npz'); PIC = np.fromfile('p_pic.f32', np.float32).reshape(H, W, 3)
def lin(s): return np.where(s <= .04045, s / 12.92, ((s + .055) / 1.055) ** 2.4)
FILL = lin(SKY['fill'][..., ::-1].astype(np.float32) / 255).astype(np.float32); MASK = (SKY['mask'].astype(np.float32) / 255)[..., None]
def plate(fr):
    """clouds drift behind the houses"""
    t = fr / 25; sh = cv2.warpAffine(FILL, np.float32([[1, 0, 1.7 * t], [0, 1, -.25 * t]]), (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); return np.ascontiguousarray((PIC * (1 - MASK) + np.clip(sh, 0, 1) * MASK).astype(np.float32))
def drop(fr):
    x0, x1, y0, y1 = map(int, open(f'fr/d{fr:03d}.txt').read().split()); c = chans(f'fr/d{fr:03d}.exr'); im = np.array(lay(c, 'Combined'), np.float32); z = np.array(lay(c, 'Depth.Z'), np.float32); h, w = im.shape[:2]; o = np.zeros((H, W, 5), np.float32); o[..., 4] = 1e9; o[y0:y0 + h, x0:x0 + w, :4] = im; o[y0:y0 + h, x0:x0 + w, 4] = np.minimum(z, 1e9)
    t = fr / 25
    if t < TL:  # half a shutter of falling
        p = pose(t)[1]; q = pose(t + .5 / 25)[1]; k = 611 / 7.2; dx, dy = (q[0] - p[0]) * k, -(q[2] - p[2]) * k; a = np.zeros((H, W, 4), np.float32); n = 5
        for i in range(n): s = (i / (n - 1) - .5); a += cv2.warpAffine(o[..., :4], np.float32([[1, 0, dx * s], [0, 1, dy * s]]), (W, H), flags=cv2.INTER_LINEAR) / n
        o[..., :4] = a; o[..., 4] = cv2.erode(o[..., 4], np.ones((5, 3), np.uint8))
    return o
LUT = None
def show(o):
    """soft shoulder, then sRGB: the picture itself stays as it is in the game"""
    o = np.maximum(o, 0); k = .80; o = np.where(o > k, k + (1 - k) * (1 - np.exp(-(o - k) / (1 - k))), o); return np.where(o <= .0031308, o * 12.92, 1.055 * np.power(np.maximum(o, 1e-6), 1 / 2.4) - .055)
def grade(o, fr):
    t = fr / 25; dt = t - TL; b = cv2.resize(np.clip(o - .80, 0, 3), (W // 4, H // 4), interpolation=cv2.INTER_AREA); b = cv2.GaussianBlur(b, (0, 0), 5) * .5 + cv2.GaussianBlur(b, (0, 0), 16) * .5; o = o + cv2.resize(b, (W, H)) * .22
    # hand held breath, slow push in, kick on landing
    w2 = 2 * np.pi / 7.44; kick = np.exp(-dt * 6.5) if dt > 0 else 0; sx = 1.6 * np.sin(t * w2) + 7 * kick * np.sin(dt * 47); sy = 1.4 * np.sin(t * w2 * 2 + 1) + 10 * kick * np.cos(dt * 41); z = 1.03; s = (W - 40) / OW / z; cx, cy = W / 2 + sx, H / 2 + sy + 6
    M = np.float32([[s, 0, cx - s * OW / 2], [0, s, cy - s * OH / 2]]); o = cv2.warpAffine(o, M, (OW, OH), flags=cv2.INTER_AREA | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE)
    yy, xx = np.mgrid[0:OH, 0:OW]; v = 1 - .12 * np.clip((((xx / OW - .5) ** 2 + (yy / OH - .5) ** 2) * 2 - .25) / .75, 0, 1); o = (o * v[..., None].astype(np.float32) * 1.0).astype(np.float32); o = show(o); return (np.clip(o, 0, 1) * 255 + .5).astype(np.uint8)
def make(fr):
    drop(fr).tofile(f'fr/d{fr:03d}.f32'); plate(fr).tofile(f'fr/b{fr:03d}.f32'); subprocess.run(['./comp', str(fr), str(fr + 1)], check=True, stderr=subprocess.DEVNULL); o = np.fromfile(f'fr/o{fr:03d}.f32', np.float32).reshape(H, W, 3); os.remove(f'fr/o{fr:03d}.f32'); os.remove(f'fr/d{fr:03d}.f32'); os.remove(f'fr/b{fr:03d}.f32'); return grade(o, fr)
if __name__ == '__main__':
    for fr in map(int, sys.argv[1].split(',')): cv2.imwrite(f'out/f{fr:03d}.png', make(fr)[..., ::-1])
