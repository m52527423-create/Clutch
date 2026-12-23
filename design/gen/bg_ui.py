# One background everywhere (owner, 23.12): every page looks like the profile — flat #0B0B0C, a soft glow at the very bottom and the flying sparks.
# BG_PATCH is the very last pass of build_app.py. The sparks have one engine (startEmbers) and one canvas drawn at a time:
# each page carries its own <canvas class="emb">, the engine draws on the one in the topmost open page, else on the profile's (this.cv).
import re as _bre
_BG = "radial-gradient(70% 180px at 50% 100%, rgba(255,85,0,0.18), rgba(11,11,12,0) 70%), #0B0B0C"
_EMB = '<div aria-hidden="true" style="position: sticky; top: 0; height: 844px; margin-bottom: -844px; overflow: hidden; pointer-events: none"><canvas class="emb" style="position: absolute; left: 0; top: 0; width: 100%; height: 100%"></canvas></div>'

def BG_PATCH(s):
    x0, x1 = s.index('<x-dc>'), s.index('</x-dc>'); h = s[x0:x1]
    # the coloured light at the top of the pages goes
    h, n = _bre.subn(r'<div aria-hidden="true" style="position: absolute; (?:left: -\d+px; top: -?\d+px; width: [456]\d0px; height: [456]\d0px;|left: 50%; top: -160px; width: 620px; height: 620px; margin-left: -310px;) border-radius: 50%; background: radial-gradient\(circle, rgba\(255,(?:85|197),(?:0|61),0\.\d+\), rgba\(255,(?:85|197),(?:0|61),0\) 62%\)"></div>', '', h)
    assert n == 37, n
    # captains, draft and map bans had their own moving light and sparks
    a = '<div aria-hidden="true" style="position: sticky; top: 0; height: 844px; margin-bottom: -844px; overflow: hidden; pointer-events: none"><div class="fxa"'; k = 0
    while a in h:
        i = h.index(a); d = 0
        for t in _bre.finditer(r'<(/?)div\b[^>]*>', h[i:]):
            d += -1 if t[1] else 1
            if d == 0: break
        h = h[:i] + h[i + t.end():]; k += 1
    assert k == 3 and 'class="fxe' not in h, k
    # the pages
    r = _bre.compile(r'(<div class="scr"[^>]*style="[^"]*overflow-y: auto; overflow-x: hidden; background: )#070708(;[^"]*">)'); n = len(r.findall(h))
    h = r.sub(lambda m: m[1] + _BG + m[2] + _EMB, h); assert n == 35, n
    b = 'min-height: 100%; position: relative; overflow: hidden; background: #070708;'; assert h.count(b) == 2; h = h.replace(b, b.replace(' background: #070708;', ''))
    s = s[:x0] + h + s[x1:]
    def one(a, b):
        nonlocal s
        assert s.count(a) == 1, (a[:80], s.count(a)); s = s.replace(a, b, 1)
    one("  cv.width = W * dpr; cv.height = H * dpr;\n  const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr);\n", """  let ctx = null, now = null;
  const size = (c) => { c.width = W * dpr; c.height = H * dpr; const x = c.getContext('2d'); x.scale(dpr, dpr); return x; };
  const pages = Array.from(cv.parentElement.querySelectorAll('canvas.emb')).map(c => [c, c.closest('.scr')]).filter(p => p[1]);
  // the topmost open page: moved to 0 (or shown, for the match stages); the page left behind keeps its last frame while it slides away
  const pick = () => { let best = cv, z = -1;
    for (const [c, e] of pages) { const st = e.style, m = /translateX\\(\\s*(-?[\\d.]+)/.exec(st.transform); if (m ? Number(m[1]) !== 0 : Number(st.opacity || 1) < 0.5) continue; if (st.visibility === 'hidden') continue; const q = Number(st.zIndex) || 0; if (q >= z) { z = q; best = c; } }
    if (best === now) return; const old = now; now = best; ctx = size(best); if (old) setTimeout(() => { if (now !== old) old.width = old.height = 0; }, 1200); };
  pick();
""")
    one("  const step = (t) => {\n    this.raf = requestAnimationFrame(step);\n", "  const step = (t) => {\n    this.raf = requestAnimationFrame(step); const was = now; pick(); if (was !== now) draw(t);\n")
    # the first frame counted as 16.7 ms and was skipped for ever, so nothing flew until the first slide
    one("const dt = last ? Math.min(t - last, 100) : 16.7;", "const dt = last ? Math.min(t - last, 100) : 33;")
    return s
