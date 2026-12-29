"""python3 preview.py <out.mp4>: how the emoji stand in the bot's messages, and the whole pack, 9:16, moving"""
import sys, glob, os, subprocess
import numpy as np
from rlottie_python import LottieAnimation
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__)); W, HH, F = 1080, 1860, 174; FR, FB = [next(p for p in L if os.path.exists(p)) for L in (sys.argv[2:3] + ['/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'], sys.argv[3:4] + ['/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'])]
fr, fb = ImageFont.truetype(FR, 36), ImageFont.truetype(FB, 36); fh = ImageFont.truetype(FB, 44); cache = {}
T = {os.path.basename(f)[3:-4]: f for f in glob.glob(H + '/tgs/*.tgs')}
def frames(k, s):
    if (k, s) not in cache:
        if k in T: a = LottieAnimation.from_tgs(T[k]); cache[k, s] = [a.render_pillow_frame(frame_num=i * 2).convert('RGBA').resize((s, s), Image.LANCZOS) for i in range(90)]
        else:
            r = subprocess.run(['ffmpeg', '-v', 'error', '-c:v', 'libvpx-vp9', '-i', f'{H}/lv/{k}.webm', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-'], capture_output=True, check=True).stdout
            cache[k, s] = [Image.fromarray(x, 'RGBA').resize((s, s), Image.LANCZOS) for x in np.frombuffer(r, np.uint8).reshape(-1, 100, 100, 4)]
    return cache[k, s]
bg = Image.new('RGB', (W, HH), (14, 22, 33)); d = ImageDraw.Draw(bg); put = []
def line(x, y, parts, s=46):
    for p in parts:
        if p[0] == ':': put.append((p[1:], x, y - 1, s)); x += s + 10
        else: b = p[0] == '*'; t = p[1:] if b else p; f = fb if b else fr; d.text((x, y), t, font=f, fill=(255, 255, 255)); x += d.textlength(t, font=f)
def bubble(y, rows, quote=True):
    h = 58 * len(rows) + 40; d.rounded_rectangle((36, y, 1000, y + h), 34, fill=(24, 37, 51))
    for i, r in enumerate(rows):
        yy = y + 20 + i * 58
        if i == 0 and quote: d.rounded_rectangle((60, yy - 4, 976, yy + 52), 10, fill=(34, 53, 72)); d.rectangle((60, yy - 4, 66, yy + 52), fill=(255, 98, 0))
        line(82 if i == 0 and quote else 64, yy, r)
    return y + h + 18
y = 40
y = bubble(y, [[':win', '*ПОБЕДА', ' · ', '*13:9'], [':target', 'K/A/D: ', '*21/4/13'], [':coin', '+', '*41', ' Clutch Coins'], [':elo', 'ELO: 1188 → ', '*1213', ' (+25)'], [':lv06', '*Новый уровень: 6']])
y = bubble(y, [[':lose', '*ПОРАЖЕНИЕ', ' · ', '*9:13'], [':target', 'K/A/D: ', '*12/6/17'], [':fall', 'ELO: 1759 → ', '*1738', ' (−21)'], [':lv08', 'Уровень ', '*8', ' (был 9)']])
y = bubble(y, [[':invite', '*ПРИГЛАШЕНИЕ В ПАТИ'], ['*Player', ' зовёт тебя в пати ', ':down']])
y = bubble(y, [[':bell', '*МАТЧ НАЙДЕН'], [':timer', 'У тебя ', '*15 секунд', ', чтобы принять матч']])
y += 4; Z = 82
for r in (['lv00'] + [f'lv{i:02d}' for i in range(1, 11)], [f'ql{i:02d}' for i in range(1, 11)]):
    for i, k in enumerate(r): put.append((k, 40 + i * 92 + (46 if len(r) == 10 else 0), y, Z))
    y += 96
names = [os.path.basename(f)[3:-4] for f in sorted(glob.glob(H + '/tgs/*.tgs'))]; y += 10
for i, k in enumerate(names): put.append((k, 40 + (i % 11) * 92, y + (i // 11) * 100, Z))
print('bottom', y + 600)
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{HH}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-crf', '17', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', sys.argv[1]], stdin=subprocess.PIPE)
for n in range(F):
    im = bg.copy()
    for k, x, yy, s in put: q = frames(k, s); q = q[n % len(q)]; im.paste(q, (int(x), int(yy)), q)
    if n == 48: im.save('/tmp/prev.png')
    p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
