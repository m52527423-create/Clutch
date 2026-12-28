#!/usr/bin/env python3
"""Writes deploy/manifest.json: every file in public/ with the hash and size Cloudflare's
asset upload expects, plus the bundled Worker (dist/worker.js, from `wrangler deploy --dry-run --outdir dist`).
The deploy itself runs through the Cloudflare API (see CLAUDE.md)."""
import base64, hashlib, json, mimetypes, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(ROOT, 'public')
TYPES = {'.webp': 'image/webp', '.js': 'application/javascript', '.css': 'text/css', '.html': 'text/html',
         '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.woff2': 'font/woff2', '.wasm': 'application/wasm', '': 'text/plain'}
files = []
for dp, _, fs in os.walk(PUB):
    for f in sorted(fs):
        full = os.path.join(dp, f)
        rel = os.path.relpath(full, PUB).replace(os.sep, '/')
        if rel == '_headers':
            continue  # not served: its rules go in the deploy metadata (assets.config._headers)
        data = open(full, 'rb').read()
        ext = os.path.splitext(f)[1]
        h = hashlib.sha256((base64.b64encode(data).decode() + ext.lstrip('.')).encode()).hexdigest()[:32]
        files.append({'path': '/' + rel, 'src': 'public/' + rel, 'hash': h, 'size': len(data),
                      'type': TYPES.get(ext, mimetypes.guess_type(f)[0] or 'application/octet-stream'),
                      'binary': ext in ('.webp', '.png', '.jpg', '.woff2')})
w = open(os.path.join(ROOT, 'dist', 'worker.js'), 'rb').read()
os.makedirs(os.path.join(ROOT, 'deploy'), exist_ok=True)
json.dump({'worker': 'dist/worker.js', 'worker_sha': hashlib.sha256(w).hexdigest()[:16], 'headers': 'public/_headers', 'files': files},
          open(os.path.join(ROOT, 'deploy', 'manifest.json'), 'w'), indent=1)
print(len(files), 'files')
