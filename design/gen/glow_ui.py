# The background is moving light (30.12, the owner's reference: his video of a rival's app): five big soft spots wander over the near-black page and breathe, four in the theme's colour, one cold white.
# GLOW_PATCH runs right after BG_PATCH and swaps the engine's drawing: same canvases (the topmost open page only), but tiny ones (78×169) stretched by the browser, so a frame costs next to nothing and a page keeps no video memory.
# GLOW_SPARKS = True: our old sparks fly over the light (then the canvas is a full one, the light is drawn small and stretched into it).
import os as _gos
GLOW_SPARKS = _gos.environ.get('SPARKS') == '1'
_GL = r"""
  /* the light: x, y = the middle of its way, ax, ay = how far it goes, tx, ty = seconds for a lap, r = half-width, half-height, a = strength, b = seconds of a breath, c = colour (0 theme, 1 theme turned to red, 2 white) */
  const LT = [
    { x: 120, y: 190, ax: 120, ay: 120, tx: 23, ty: 31, p: 0.4, r: [270, 235], a: 0.34, b: 9.0, c: 0 },
    { x: 285, y: 400, ax: 115, ay: 150, tx: 29, ty: 21, p: 2.1, r: [235, 250], a: 0.30, b: 11.0, c: 1 },
    { x: 200, y: 330, ax: 185, ay: 130, tx: 26, ty: 37, p: 4.0, r: [175, 165], a: 0.13, b: 7.5, c: 2 },
    { x: 90, y: 610, ax: 110, ay: 130, tx: 33, ty: 25, p: 1.2, r: [220, 205], a: 0.27, b: 10.0, c: 1 },
    { x: 290, y: 760, ax: 130, ay: 110, tx: 21, ty: 28, p: 5.2, r: [255, 210], a: 0.30, b: 8.2, c: 0 }];
  const hard = (c) => window.__clutchTcHard ? window.__clutchTcHard(c) : c, main = (hard('rgba(255,85,0,1)').match(/[\d.]+/g) || [255, 85, 0]).slice(0, 3).map(Number);
  const red = (k, b) => { const i = main.indexOf(Math.max(...main)), lo = Math.min(...main); return main.map((v, j) => j === i ? v : lo + (v - lo) * k + b); }, cols = [red(0.8, 0), red(0.42, 10), [205, 212, 226]].map(c => c.map(Math.round).join(','));
  /* one soft spot per colour; it fades to nothing long before its edge, so no rim shows */
  const spots = cols.map(c => { const e = document.createElement('canvas'); e.width = e.height = 128; const g = e.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64); for (let i = 0; i <= 16; i++) { const u = i / 16; q.addColorStop(u, `rgba(${c},${(Math.pow(Math.cos(u * Math.PI / 2), 2.2)).toFixed(4)})`); } g.fillStyle = q; g.fillRect(0, 0, 128, 128); return e; });
  const light = (g, t) => { const s = t / 1000 + 40, T = 6.2832; for (const l of LT) { const x = l.x + l.ax * Math.sin(s / l.tx * T + l.p), y = l.y + l.ay * Math.cos(s / l.ty * T + l.p * 1.7), k = 0.72 + 0.28 * Math.sin(s / l.b * T + l.p); g.globalAlpha = l.a * k; g.drawImage(spots[l.c], x - l.r[0], y - l.r[1], l.r[0] * 2, l.r[1] * 2); } g.globalAlpha = 1; };
"""
def GLOW_PATCH(s):
    def one(a, b, n=1):
        nonlocal s
        assert s.count(a) == n, (a[:90], s.count(a)); s = s.replace(a, b)
    one("radial-gradient(70% 180px at 50% 100%, rgba(255,85,0,0.18), rgba(11,11,12,0) 70%), #0B0B0C", '#0B0B0C', 42)
    one('<div style="position: absolute; left: 0; right: 0; bottom: 0; height: 300px; background: radial-gradient(ellipse 70% 60% at 50% 100%, rgba(255,85,0,0.18), rgba(11,11,12,0) 70%)"></div>\n<canvas ref="{{setCv}}"', '<canvas class="emb0" ref="{{setCv}}"')
    one("const W = 390, H = 844, dpr = Math.min(window.devicePixelRatio || 1, 1.5);", "const W = 390, H = 844, dpr = " + ("Math.min(window.devicePixelRatio || 1, 1.5);" if GLOW_SPARKS else "0.2;") + _GL)
    if GLOW_SPARKS:
        one("  const draw = (t) => {\n    ctx.clearRect(0, 0, W, H);\n", "  const sm = document.createElement('canvas'); sm.width = 78; sm.height = 169; const sg = sm.getContext('2d'); sg.scale(0.2, 169 / 844);\n  const draw = (t) => {\n    sg.clearRect(0, 0, W, H); light(sg, t); ctx.clearRect(0, 0, W, H); ctx.drawImage(sm, 0, 0, W, H);\n")
    else:
        one("""    for (const p of this.ps) {
      ctx.globalAlpha = p.a * (0.7 + 0.3 * Math.sin(t / 300 + p.d));
      const z = p.r * 9; ctx.drawImage(spr, p.x - z / 2, p.y - z / 2, z, z);
    }
    ctx.globalAlpha = 1;
""", "    light(ctx, t);\n")
        one("""    last = t; const k = dt / 16.7;
    for (const p of this.ps) {
      p.y -= p.v * k; p.x += Math.sin(t / 1400 + p.d) * 0.25 * k;
      if (p.y < -10) Object.assign(p, mk(H + 10));
    }
""", "    last = t;\n")
        i = s.index("  const mk = (y) => ({ x: Math.random() * W"); j = s.index("  const draw = (t) => {", i); s = s[:i] + s[j:]
    return s
