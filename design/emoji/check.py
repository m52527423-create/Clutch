"""limits and loop seam (frame 0 against the last one) for every emoji; edge = something touches the edge of the canvas (effects may, the object itself must not)"""
import glob, gzip, json, os, sys
import numpy as np
from rlottie_python import LottieAnimation
H = os.path.dirname(os.path.abspath(__file__)); bad = 0
for f in sorted(glob.glob((sys.argv[1] if len(sys.argv) > 1 else H + '/tgs') + '/*.tgs')):
    d = json.loads(gzip.open(f).read()); a = LottieAnimation.from_tgs(f); n = a.lottie_animation_get_totalframe(); e = []
    A = [np.asarray(a.render_pillow_frame(frame_num=i).convert('RGBA')).astype(int) for i in range(0, 180, 3)] + [np.asarray(a.render_pillow_frame(frame_num=179).convert('RGBA')).astype(int)]
    seam = np.abs(A[0] - A[-1]).mean(); step = max(np.abs(A[i] - A[i + 1]).mean() for i in range(len(A) - 2)) / 3
    edge = max(max(x[0, :, 3].max(), x[-1, :, 3].max(), x[:, 0, 3].max(), x[:, -1, 3].max()) for x in A)
    box = np.argwhere(A[0][..., 3] > 20); fill = ((box.max(0) - box.min(0)) / 512).round(2)
    s = json.dumps(d); no = [k for k in ('"gs"', '"mm"', '"rp"', '"sr", ', 'masksProperties', '"tt"') if '"ty": ' + k in s or k in s and k in ('masksProperties', '"tt"')]
    ok = os.path.getsize(f) <= 65536 and d['fr'] == 60 and d['op'] - d['ip'] <= 180 and d['w'] == d['h'] == 512 and not no and seam < max(1.2, step * 1.5)
    bad += not ok; print(os.path.basename(f), f'{os.path.getsize(f)/1024:.1f}KB', 'seam %.2f' % seam, 'step %.2f' % step, 'edge', edge, 'fill', fill, no, 'ok' if ok else '<<<')
print('bad', bad)
