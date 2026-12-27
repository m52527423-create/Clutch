"""the game picture as a plate: linear colour, how dark a shadow is there, where each pixel is in space"""
import numpy as np, cv2
W, H, F, PIT, EYE = 1280, 720, 611., np.radians(9.61), 1.6
a = cv2.imread('sand.png'); a = np.vstack([a, a[-1:]]); m = np.zeros((H, W), np.uint8); m[700:720, 1258:1280] = 255; a = cv2.inpaint(a, m, 5, cv2.INPAINT_TELEA); s = a[..., ::-1].astype(np.float32) / 255; l = np.where(s <= .04045, s / 12.92, ((s + .055) / 1.055) ** 2.4).astype(np.float32)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); u = (xx + .5 - W / 2) / F; v = -(yy + .5 - H / 2) / F; d = np.stack([u, np.cos(PIT) - v * np.sin(PIT), np.sin(PIT) + v * np.cos(PIT)], -1); eye = np.array([0, 0, EYE])
def ground(px, py): u_, v_ = (px - W / 2) / F, -(py - H / 2) / F; D_ = np.array([u_, np.cos(PIT) - v_ * np.sin(PIT), np.sin(PIT) + v_ * np.cos(PIT)]); return eye + D_ * (-EYE / D_[2])
def poly(p): z = np.zeros((H, W), np.uint8); cv2.fillPoly(z, [np.array(p, np.int32)], 1); return z > 0
def plane(p0, n): t = ((p0 - eye) @ n) / (d @ n); return eye + d * t[..., None]
pos = np.zeros((H, W, 3), np.float32); zone = np.zeros((H, W), np.uint8)
g = poly([(0, 540), (200, 523), (240, 530), (283, 547), (352, 551), (352, 579), (376, 586), (459, 595), (519, 572), (536, 552), (560, 536), (640, 521), (850, 520), (850, 540), (985, 548), (1178, 556), (1210, 592), (1280, 604), (1280, 720), (0, 720)]); pos[g] = plane(np.array([0, 0, 0.]), np.array([0, 0, 1.]))[g]; zone[g] = 1
A = ground(282.5, 548.7); B = ground(412, 553.3); t = (B - A)[:2]; n = np.array([t[1], -t[0], 0]); n /= np.linalg.norm(n); q = poly([(284, 410), (412, 407), (412, 553), (282, 549)]) & (zone == 0); pos[q] = plane(A, n)[q]; zone[q] = 2; print('fence', A.round(2), B.round(2))
an = np.radians(20.7); c = 1.6 / 1.223; Mx = np.array([-1.70 * c, 6.04 * c, 0]); print('crate', Mx, c)
q = poly([(380, 486), (464, 486), (459, 595), (375, 587)]); pos[q] = plane(Mx, np.array([np.sin(an), np.cos(an), 0]))[q]; zone[q] = 2; q = poly([(464, 486), (520, 485), (519, 573), (459, 595)]); pos[q] = plane(Mx, np.array([np.cos(an), -np.sin(an), 0]))[q]; zone[q] = 3
R = np.array([.33, .36, .52]); lum = cv2.GaussianBlur(l @ np.array([.3, .6, .1], np.float32), (0, 0), 3); lit = np.clip((lum - .17) / (.34 - .17), 0, 1); lit = lit * lit * (3 - 2 * lit); lit[zone == 2] = .55; lit[zone == 3] = 1; lit[zone == 0] = 0; lit = cv2.GaussianBlur(lit.astype(np.float32), (0, 0), 1.2)
ratio = 1 - lit[..., None] * (1 - R); l.tofile('p_pic.f32'); ratio.astype(np.float32).tofile('p_ratio.f32'); pos[zone == 0] = 0; pos.tofile('p_pos.f32')
# sky: mask and a sky with the houses filled in, so that clouds can drift behind them
hsv = cv2.cvtColor(a, cv2.COLOR_BGR2HSV).astype(np.int32); b, gr, r = [a[..., i].astype(np.int32) for i in range(3)]; sk = ((b > r + 14) & (yy < 372)).astype(np.uint8); sk = cv2.morphologyEx(sk, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); nn, lab, st, _ = cv2.connectedComponentsWithStats(sk); big = np.zeros_like(sk)
for i in range(1, nn):
    if st[i, 4] > 6000: big[lab == i] = 1
big[:, :120] = 0; gy = a.astype(np.float32).mean(2); thin = (cv2.morphologyEx(gy, cv2.MORPH_CLOSE, np.ones((9, 9))) - gy > 9); big[cv2.dilate(thin.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0] = 0
er = cv2.erode(cv2.morphologyEx(big, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8)) & big, np.ones((5, 5), np.uint8)); dist, lab = cv2.distanceTransformWithLabels(1 - er, cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); lut = np.zeros((lab.max() + 1, 3), np.uint8); lut[lab[er > 0]] = a[er > 0]; near = lut[lab]; soft = cv2.GaussianBlur(near, (0, 0), 3); fill = np.where(er[..., None] > 0, a, soft); np.savez_compressed('p_sky.npz', fill=fill, mask=cv2.GaussianBlur((big * 255).astype(np.uint8), (0, 0), .8)); vis = a.copy(); vis[zone == 1] = vis[zone == 1] // 2 + np.array([90, 0, 0], np.uint8); vis[zone == 2] = vis[zone == 2] // 2 + np.array([0, 90, 0], np.uint8); vis[zone == 3] = vis[zone == 3] // 2 + np.array([0, 0, 110], np.uint8); vis[big > 0] = vis[big > 0] // 2 + np.array([0, 100, 100], np.uint8); cv2.imwrite('out/zone.png', cv2.resize(np.hstack([vis, fill]), (1600, 450), interpolation=cv2.INTER_AREA))
