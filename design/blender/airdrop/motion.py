"""the crate's way down: pre-roll 50 frames, frame 0 of the film = PRE"""
import numpy as np, math
FPS, PRE, N, SUB, TL, VD = 25, 50, 186, 48, 3.24, 2.18   # film frames, landing time (s of the film), speed
P0 = np.array([.38, 7.3]); YAW = 22
W, Dp = 1.12, .87
def rot(ax, ay, az):
    c, s = math.cos, math.sin; X = np.array([[1, 0, 0], [0, c(ax), -s(ax)], [0, s(ax), c(ax)]]); Y = np.array([[c(ay), 0, s(ay)], [0, 1, 0], [-s(ay), 0, c(ay)]]); Z = np.array([[c(az), -s(az), 0], [s(az), c(az), 0], [0, 0, 1]]); return Z @ Y @ X
def pose(t):
    sw = 1.0; dt = t - TL; ph = 2 * math.pi / 3.3
    def sway(u): return math.radians(4.6) * math.sin(ph * u + .4), math.radians(3.0) * math.sin(ph * .83 * u + 2.0)
    yaw = math.radians(YAW + 26 * (1 - min(1, max(0, (t + 2) / (TL + 2))) ** .8) if t < TL else YAW)
    if t < TL:
        a, b = sway(t); k = min(1, max(0, (TL - t) / .8)); k = .45 + .55 * k; a *= k; b *= k; z = -dt * VD; x = P0[0] - math.sin(a) * 4.6 + (-dt) * -.10; y = P0[1] + math.sin(b) * 4.0
    else:
        a0, b0 = [q * .45 for q in sway(TL)]; e = math.exp(-dt * 9); a = a0 * e * math.cos(dt * 21); b = b0 * e * math.cos(dt * 24); x = P0[0] - math.sin(a0) * 4.6; y = P0[1] + math.sin(b0) * 4.0; z = 0
        h1 = .20; z = .085 * 4 * (dt / h1) * (1 - dt / h1) if dt < h1 else (.018 * 4 * ((dt - h1) / .1) * (1 - (dt - h1) / .1) if dt < h1 + .1 else 0)
    M = rot(b, a, yaw); low = min((M @ np.array([sx * W, sy * Dp, 0]))[2] for sx in (-1, 1) for sy in (-1, 1))
    z = z - low if t >= TL else max(z - low * 0, -low); return M, np.array([x, y, z + .03])
def mats(n=PRE + N, sub=SUB):
    out = np.zeros((n * sub, 12), np.float32)
    for i in range(n * sub): M, p = pose((i / sub - PRE) / FPS); out[i] = np.concatenate([np.c_[M, p]]).ravel()
    return out
if __name__ == '__main__': m = mats(); m.tofile('motion.bin'); print(m.shape, m[::SUB * 25, 3::4])
