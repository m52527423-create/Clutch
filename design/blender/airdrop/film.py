"""all frames -> silent mp4 (Telegram shows it as a GIF); the end melts into the beginning"""
import subprocess, numpy as np, cv2, sys
from final import make, OW, OH
from motion import N
f = 'out/clutch-airdrop.mp4'; p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{OW}x{OH}', '-r', '25', '-i', '-', '-an', '-c:v', 'libx264', '-preset', 'veryslow', '-crf', '20', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-vf', 'scale=out_color_matrix=bt709', '-movflags', '+faststart', f], stdin=subprocess.PIPE); first = None; X = 7
for fr in range(N):
    im = make(fr); first = im if first is None else first
    if fr >= N - X: k = (fr - (N - X) + 1) / (X + 1); im = cv2.addWeighted(im, 1 - k, first, k, 0)
    if fr % 6 == 0: cv2.imwrite(f'out/s{fr:03d}.jpg', cv2.resize(im, (640, 360), interpolation=cv2.INTER_AREA)[..., ::-1])
    p.stdin.write(im.tobytes())
p.stdin.close(); p.wait(); print('ok')
