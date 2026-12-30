"""render -> 360x360 webp: a white hairline of light round the silhouette, so black steel stands off the dark page. post.py in.png out.webp"""
import sys, numpy as np; from PIL import Image, ImageFilter
im = Image.open(sys.argv[1]).convert('RGBA'); S = im.width; a = np.asarray(im).astype(float) / 255; A = a[..., 3]
rgb = a[..., :3]; g = (rgb * [.3, .59, .11]).sum(-1, keepdims=True); rgb = g * .8 + rgb * .2; rgb = np.clip((rgb - .015) * 1.3, 0, 1) ** .86
P = Image.fromarray((A * 255).astype('uint8')); k = S / 360
edge = np.asarray(P.filter(ImageFilter.GaussianBlur(1.1 * k))).astype(float) / 255; soft = np.asarray(P.filter(ImageFilter.GaussianBlur(5 * k))).astype(float) / 255
glow = np.clip(edge * .85 + soft * .55, 0, 1) * (1 - A)
al = A + glow * .75; out = np.dstack([(rgb * A[..., None] + np.ones(3) * np.array([.92, .94, 1.]) * (glow * .75)[..., None]) / np.maximum(al, 1e-4)[..., None], al])
o = Image.fromarray((np.clip(out, 0, 1) * 255).astype('uint8'), 'RGBA'); o = o.resize((360, 360), Image.LANCZOS); o.save(sys.argv[2], quality=90, method=6); print(sys.argv[2], o.size)
