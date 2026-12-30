"""python3 rubfilm.py <dir> <out.mp4>: twelve emoji big, below them their real size in the bot's messages, dark and light"""
import sys, subprocess
_v = sys.argv; from fxsheet import frame; sys.argv = _v
from rlottie_python import LottieAnimation
from PIL import Image, ImageDraw, ImageFont
D, OUT = sys.argv[1:3]; F = '/usr/share/fonts/truetype/google-fonts/ofl/roboto/Roboto[wdth,wght].ttf'
def font(z, w): f = ImageFont.truetype(F, z); f.set_variation_by_axes([w, 100] if f.get_variation_axes()[0]['name'] in (b'Weight', 'Weight') else [100, w]); return f
fr, fb = font(38, 400), font(38, 700); W, H = 1080, 1840; NM = ['fire', 'live', 'trophy', 'swords', 'win', 'rocket', 'gift', 'elo', 'coin', 'bell', 'ban', 'logo']; bg = Image.new('RGB', (W, H), (14, 22, 33)); d = ImageDraw.Draw(bg); put = []
for i, n in enumerate(NM): put.append((n, 27 + (i % 3) * 348, 16 + (i // 3) * 344, 330))
def bubble(y, rows, light):
    h = 62 * len(rows) + 32; d.rounded_rectangle((30, y, 1050, y + h), 34, fill=(255, 255, 255) if light else (24, 37, 51)); c = (0, 0, 0) if light else (255, 255, 255)
    for i, r in enumerate(rows):
        x = 62; yy = y + 18 + i * 62
        for p in r:
            if p[0] == ':': put.append((p[1:], x, yy - 1, 52)); x += 62
            else: b = p[0] == '*'; t = p[1:] if b else p; f = fb if b else fr; d.text((x, yy + 2), t, font=f, fill=c); x += d.textlength(t, font=f)
d.rectangle((0, 1646, W, H), fill=(190, 208, 222)); bubble(1406, [[':win', '*ПОБЕДА 13:9', '  ', ':elo', 'ELO 1188  ', '*+25'], [':live', 'Матч идёт', '  ', ':coin', '+41 Clutch Coins'], [':bell', '*Матч найден', '  ', ':swords', 'Ranked  ', ':fire', ':trophy']], False)
bubble(1668, [[':gift', '*Аирдроп', '  ', ':rocket', 'Новый уровень  ', ':logo'], [':ban', '*Бан', '  ', ':win', ':elo', ':coin', ':trophy', ':fire', ':swords', ':bell', ':live']], True)
c = {}
def fs(n, z):
    if (n, z) not in c: a = LottieAnimation.from_tgs(f'{D}/{n}.tgs'); c[n, z] = [frame(a, i, z) for i in range(180)]
    return c[n, z]
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', '60', '-i', '-', '-c:v', 'libx264', '-crf', '22', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', OUT], stdin=subprocess.PIPE); L = []
for n in range(180):
    im = bg.copy()
    for k, x, yy, z in put: q = fs(k, z)[n]; im.paste(q, (int(x), int(yy)), q)
    L.append(im.tobytes())
    if n in (34, 58, 112): im.save(f'/tmp/rf{n}.png')
for r in range(3):
    for b in L: p.stdin.write(b)
p.stdin.close(); p.wait(); print(p.returncode)
