/*
 * Animated banners: turns the player's GIF or video into an animated WebP on the phone itself (nothing but the result is sent).
 * Loaded only when a file is picked. open(stage, file) shows the file on the stage with the banner's window in the middle
 * (drag, pinch, setZoom, setStart), make() cuts the window out of every picture and packs them, 4:1, at most 6 seconds.
 * A clan's banner may also be a still picture (opt.still): the same window, one picture.
 * WebP comes from the browser itself where it can write it (Android); iPhones can't, they load libwebp (web/vendor/webp).
 */
import webpFactory from '../vendor/webp/webp_enc.js';

window.__webpUrl = document.baseURI; // where libwebp's loader thinks it lives (its file itself comes from opt.wasm)
const MAX_S = 6, W_OUT = 800, W_PIC = 1000, W_LOW = 480, W_MINI = 400, MINI = 300000, BUDGET = 950000, HARD = 1350000, N_MAX = 96, FPS = [15, 12]; // up to 4 s, longer
const RATIO = 4;
const err = (code) => Object.assign(new Error(code), { code });
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

/* ================= GIF ================= */

/** Reads the file's structure: size, frames with their delays. The pictures are unpacked later, one by one. */
function gifOpen(b) {
  const u16 = (i) => b[i] | (b[i + 1] << 8), sub = (i) => { while (i < b.length && b[i]) i += b[i] + 1; return i + 1; };
  const w = u16(6), h = u16(8); let i = 13, gct = null;
  if (b[10] & 128) { const n = 3 << ((b[10] & 7) + 1); gct = b.subarray(i, i + n); i += n; }
  const frames = []; let g = { ms: 100, disp: 0, tr: -1 };
  while (i < b.length) {
    const t = b[i++];
    if (t === 0x21) {
      if (b[i] === 0xf9) { const f = b[i + 2], d = u16(i + 3) * 10; g = { ms: d < 20 ? 100 : d, disp: (f >> 2) & 7, tr: f & 1 ? b[i + 5] : -1 }; }
      i = sub(i + 1);
    } else if (t === 0x2c) {
      const f = { x: u16(i), y: u16(i + 2), w: u16(i + 4), h: u16(i + 6), il: !!(b[i + 8] & 64), ct: gct, ...g };
      const p = b[i + 8]; i += 9;
      if (p & 128) { const n = 3 << ((p & 7) + 1); f.ct = b.subarray(i, i + n); i += n; }
      f.at = i; i = sub(i + 1); // the code size, then the blocks
      if (f.ct && f.w && f.h) frames.push(f);
      g = { ms: 100, disp: 0, tr: -1 };
    } else break; // 0x3b = the end; anything else = a cut file, what was read stays
  }
  return { b, w, h, frames };
}

/** LZW: the colour numbers of one frame. */
function gifPixels(b, f) {
  let i = f.at; const min = b[i++], n = f.w * f.h, out = new Uint8Array(n), clear = 1 << min, eoi = clear + 1;
  const pre = new Uint16Array(4096), suf = new Uint8Array(4096), st = new Uint8Array(4097);
  for (let k = 0; k < clear; k++) suf[k] = k;
  let size = min + 1, next = eoi + 1, old = -1, first = 0, bits = 0, nb = 0, left = 0, o = 0;
  while (o < n) {
    while (nb < size) {
      if (!left) { left = b[i++]; if (!left || i >= b.length) return out; }
      bits |= b[i++] << nb; nb += 8; left--;
    }
    let c = bits & ((1 << size) - 1); bits >>>= size; nb -= size;
    if (c === clear) { size = min + 1; next = eoi + 1; old = -1; continue; }
    if (c === eoi) break;
    if (old < 0) { if (c >= clear) break; out[o++] = first = c; old = c; continue; }
    const was = c; let s = 0;
    if (c >= next) { if (c > next) break; st[s++] = first; c = old; }
    while (c >= clear) { st[s++] = suf[c]; c = pre[c]; }
    st[s++] = first = c;
    if (next < 4096) { pre[next] = old; suf[next] = first; next++; if (next === 1 << size && size < 12) size++; }
    old = was;
    while (s && o < n) out[o++] = st[--s];
  }
  return out;
}

/** Plays a GIF from its start: next() draws the next frame on the canvas over the ones before it. */
function gifPlayer(G) {
  const c = document.createElement('canvas'); c.width = G.w; c.height = G.h;
  const ctx = c.getContext('2d', { willReadFrequently: true }), im = ctx.createImageData(G.w, G.h), px = new Uint32Array(im.data.buffer);
  let k = 0, prev = null, keep = null;
  return { canvas: c, next() {
    if (prev) { // how the last frame leaves
      if (prev.disp === 2) for (let y = prev.y; y < Math.min(G.h, prev.y + prev.h); y++) px.fill(0, y * G.w + prev.x, y * G.w + Math.min(G.w, prev.x + prev.w));
      else if (prev.disp === 3 && keep) px.set(keep);
    }
    const f = G.frames[k++]; keep = f.disp === 3 ? px.slice() : null;
    const pal = new Uint32Array(256); for (let q = 0; q * 3 + 2 < f.ct.length; q++) pal[q] = (255 << 24) | (f.ct[q * 3 + 2] << 16) | (f.ct[q * 3 + 1] << 8) | f.ct[q * 3];
    const P = gifPixels(G.b, f), rows = [];
    if (f.il) { for (const [a, s] of [[0, 8], [4, 8], [2, 4], [1, 2]]) for (let y = a; y < f.h; y += s) rows.push(y); }
    for (let r = 0; r < f.h; r++) { const y = f.y + (f.il ? rows[r] : r); if (y >= G.h) continue;
      for (let x = 0, s = r * f.w, d = y * G.w + f.x, m = Math.min(f.w, G.w - f.x); x < m; x++) { const v = P[s + x]; if (v !== f.tr) px[d + x] = pal[v]; } }
    ctx.putImageData(im, 0, 0); prev = f;
  } };
}

/* ================= WebP ================= */

let coder = null;
/** One picture → a WebP file. The browser's own writer if it has one, else libwebp. */
async function getCoder(wasmUrl, forceWasm) {
  if (coder && !(forceWasm && coder.own)) return coder;
  if (!forceWasm) {
    const c = document.createElement('canvas'); c.width = 16; c.height = 8; c.getContext('2d', { alpha: false }).fillRect(0, 0, 16, 8);
    const t = await new Promise((r) => { try { c.toBlob(r, 'image/webp', 0.5); } catch (e) { r(null); } });
    if (t && t.type === 'image/webp' && vp8Of(new Uint8Array(await t.arrayBuffer()))) {
      let cv = null, ctx = null;
      return coder = { own: true, async enc(im, q) {
        if (!cv || cv.width !== im.width || cv.height !== im.height) { cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height; ctx = cv.getContext('2d', { alpha: false }); }
        ctx.putImageData(im, 0, 0); const b = await new Promise((r) => cv.toBlob(r, 'image/webp', q / 100)); if (!b) throw err('encode'); return new Uint8Array(await b.arrayBuffer());
      } };
    }
  }
  const r = await fetch(wasmUrl); if (!r.ok) throw err('network');
  const mod = await WebAssembly.compile(await r.arrayBuffer());
  const m = await webpFactory({ noInitialRun: true, instantiateWasm(imports, done) { WebAssembly.instantiate(mod, imports).then((i) => done(i)); return {}; } });
  const O = { quality: 60, target_size: 0, target_PSNR: 0, method: 3, sns_strength: 50, filter_strength: 60, filter_sharpness: 0, filter_type: 1, partitions: 0, segments: 4, pass: 1, show_compressed: 0, preprocessing: 0, autofilter: 0, partition_limit: 0, alpha_compression: 1, alpha_filtering: 1, alpha_quality: 100, lossless: 0, exact: 0, image_hint: 0, emulate_jpeg_size: 0, thread_level: 0, low_memory: 0, near_lossless: 100, use_delta_palette: 0, use_sharp_yuv: 0 };
  return coder = { own: false, async enc(im, q) { await pause(0); const o = m.encode(im.data, im.width, im.height, { ...O, quality: q }); if (!o) throw err('encode'); return new Uint8Array(o); } };
}

/** The picture inside a still WebP (null: it has transparency or is lossless, we never make those). */
function vp8Of(b) {
  const v = new DataView(b.buffer, b.byteOffset, b.byteLength);
  for (let i = 12; i + 8 <= b.length;) { const t = String.fromCharCode(b[i], b[i + 1], b[i + 2], b[i + 3]), n = v.getUint32(i + 4, true); if (t === 'VP8 ') return b.slice(i + 8, i + 8 + n); if (t === 'ALPH' || t === 'VP8L') return null; i += 8 + n + (n & 1); }
  return null;
}

/** Stitches the pictures into one animated WebP that loops for ever. */
function mux(w, h, list) {
  const size = 4 + 18 + 14 + list.reduce((a, f) => a + 32 + f.d.length + (f.d.length & 1), 0), o = new Uint8Array(size + 8), v = new DataView(o.buffer); let i = 0;
  const s = (t) => { for (const c of t) o[i++] = c.charCodeAt(0); }, u32 = (n) => { v.setUint32(i, n, true); i += 4; }, u24 = (n) => { o[i++] = n & 255; o[i++] = (n >> 8) & 255; o[i++] = (n >> 16) & 255; };
  s('RIFF'); u32(size); s('WEBP'); s('VP8X'); u32(10); o[i] = 2; i += 4; u24(w - 1); u24(h - 1); s('ANIM'); u32(6); i += 6;
  for (const f of list) { const p = f.d.length & 1; s('ANMF'); u32(24 + f.d.length + p); u24(0); u24(0); u24(w - 1); u24(h - 1); u24(f.ms); o[i++] = 2; s('VP8 '); u32(f.d.length); o.set(f.d, i); i += f.d.length + p; }
  return o;
}

/* ================= the stage ================= */

function readFile(file) { return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(new Uint8Array(r.result)); r.onerror = () => rej(err('broken')); r.readAsArrayBuffer(file); }); }
const once = (el, ok, ms) => new Promise((res, rej) => { const t = setTimeout(() => end(rej, err('video')), ms), a = () => end(res), b = () => end(rej, err('video')), end = (f, x) => { clearTimeout(t); el.removeEventListener(ok, a); el.removeEventListener('error', b); f(x); }; el.addEventListener(ok, a); el.addEventListener('error', b); });

async function open(stage, file, opt = {}) {
  const head = await readFile(file.slice(0, 16)), sig = String.fromCharCode(...head.slice(0, 4)); let gif = sig === 'GIF8', pic = false;
  if (!gif && (/^image\//.test(file.type) || sig === 'RIFF' && head[8] === 0x57 || head[0] === 0xff && head[1] === 0xd8 || head[0] === 0x89 && head[1] === 0x50)) { if (!opt.still) throw err('still'); pic = true; }
  if (file.size > (gif || pic ? 40e6 : 300e6)) throw err('heavy');
  const url = URL.createObjectURL(file); let el, G = null, mw, mh, dur, dead = false;
  const drop = () => { if (dead) return; dead = true; if (el) { if (el.pause) { el.pause(); el.removeAttribute('src'); el.load(); } el.remove(); } URL.revokeObjectURL(url); stage.removeEventListener('pointerdown', down); stage.removeEventListener('pointermove', move); ['pointerup', 'pointercancel', 'pointerleave'].forEach((t) => stage.removeEventListener(t, up)); };
  const fingers = new Map(); let gap = 0;
  const st = { z: 1, x: 0.5, y: 0.5, start: 0, busy: false }; // x, y: which part of the picture stands in the window, 0…1
  const place = () => {
    const W = stage.offsetWidth, H = stage.offsetHeight, wh = W / RATIO, k = Math.max(W / mw, wh / mh) * st.z, w = mw * k, h = mh * k;
    st.x = Math.max(W / 2 / w, Math.min(1 - W / 2 / w, st.x)); st.y = Math.max(wh / 2 / h, Math.min(1 - wh / 2 / h, st.y));
    el.style.width = w + 'px'; el.style.height = h + 'px'; el.style.left = W / 2 - st.x * w + 'px'; el.style.top = H / 2 - st.y * h + 'px';
    return { w, h, W, wh };
  };
  const dist = () => { const [a, b] = [...fingers.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  function down(e) { if (st.busy) return; fingers.set(e.pointerId, { x: e.clientX, y: e.clientY }); try { stage.setPointerCapture(e.pointerId); } catch (x) { /* gone already */ } if (fingers.size === 2) gap = dist(); }
  function move(e) {
    const f = fingers.get(e.pointerId); if (!f || st.busy) return;
    const scale = stage.getBoundingClientRect().width / stage.offsetWidth || 1, dx = (e.clientX - f.x) / scale / fingers.size, dy = (e.clientY - f.y) / scale / fingers.size; f.x = e.clientX; f.y = e.clientY;
    const r = place(); st.x -= dx / r.w; st.y -= dy / r.h;
    if (fingers.size === 2) { const d = dist(); if (gap > 0) { api.setZoom(st.z * d / gap); if (opt.onZoom) opt.onZoom(st.z); } gap = d; }
    place();
  }
  function up(e) { fingers.delete(e.pointerId); gap = 0; }
  const api = {
    setZoom(z) { st.z = Math.max(1, Math.min(4, z)); place(); },
    setStart(t) { st.start = Math.max(0, Math.min(Math.max(0, dur - 1), t)); if (!gif && !pic && !st.busy) { try { el.currentTime = st.start; } catch (e) { /* not ready */ } } },
    close: drop,
    async make(onStep) {
      if (st.busy || dead) throw err('busy');
      st.busy = true;
      try { return await make(onStep || (() => {})); } finally { st.busy = false; if (!gif && !pic && !dead) el.play().catch(() => {}); }
    },
  };
  try {
    if (gif) {
      G = gifOpen(await readFile(file)); if (G.frames.length === 1 && opt.still) { gif = false; pic = true; }
      else if (G.frames.length < 2) throw err(G.frames.length ? 'still' : 'broken');
    }
    if (pic) {
      el = document.createElement('img'); el.alt = ''; const ok = once(el, 'load', 20000); el.src = url; await ok.catch(() => { throw err('broken'); });
      mw = el.naturalWidth; mh = el.naturalHeight; dur = 0; if (!mw || !mh) throw err('broken');
    } else if (gif) {
      if (G.w * G.h > 4e6) throw err('heavy');
      mw = G.w; mh = G.h; dur = G.frames.reduce((a, f) => a + f.ms, 0) / 1000;
      el = document.createElement('img'); el.alt = ''; const ok = once(el, 'load', 15000); el.src = url; await ok.catch(() => { throw err('broken'); });
    } else {
      el = document.createElement('video'); el.muted = true; el.playsInline = true; el.setAttribute('playsinline', ''); el.setAttribute('muted', ''); el.preload = 'auto'; el.disablePictureInPicture = true;
      el.style.cssText = 'position:absolute;left:0;top:0;width:100%;opacity:0.01;pointer-events:none'; stage.insertBefore(el, stage.firstChild);
      const ok = once(el, 'loadeddata', 20000); el.src = url; el.load(); el.play().catch(() => {}); await ok;
      mw = el.videoWidth; mh = el.videoHeight; dur = el.duration; if (!mw || !mh) throw err('video');
      if (!isFinite(dur)) { const d = once(el, 'durationchange', 4000); el.currentTime = 1e7; await d.catch(() => {}); dur = isFinite(el.duration) ? el.duration : 0; el.currentTime = 0; }
      if (dur < 0.3) throw err('short');
      el.addEventListener('timeupdate', () => { if (!st.busy && !dead && (el.currentTime > st.start + MAX_S || el.currentTime < st.start - 0.3)) el.currentTime = st.start; });
      el.addEventListener('ended', () => { if (!st.busy && !dead) { el.currentTime = st.start; el.play().catch(() => {}); } });
    }
    if (Math.min(mw, mh) < 40) throw err('small');
  } catch (e) { drop(); throw e; }
  if (opt.gone && opt.gone()) { drop(); throw err('busy'); }
  el.draggable = false; el.style.cssText = 'position:absolute;max-width:none;pointer-events:none;display:block'; if (el.parentNode !== stage) stage.insertBefore(el, stage.firstChild); place(); if (!gif && !pic) el.play().catch(() => {});
  stage.style.touchAction = 'none'; stage.addEventListener('pointerdown', down); stage.addEventListener('pointermove', move); ['pointerup', 'pointercancel', 'pointerleave'].forEach((t) => stage.addEventListener(t, up));
  api.info = { gif, pic, w: mw, h: mh, dur, max: MAX_S };
  return api;

  async function make(step) {
    const C = await getCoder(opt.wasm, opt.forceWasm);
    const r = place(), k = r.w / mw, sw = r.W / k, sh = r.wh / k, sx = st.x * mw - sw / 2, sy = st.y * mh - sh / 2; // the window in the file's own pixels
    const w = Math.max(W_LOW, Math.min(pic ? W_PIC : W_OUT, Math.round(sw / 8) * 8)), h = w / RATIO, len = Math.min(MAX_S, dur - st.start), gapS = 1 / FPS[len <= 4 ? 0 : 1];
    const c = document.createElement('canvas'); c.width = w; c.height = h; const ctx = c.getContext('2d', { alpha: false, willReadFrequently: true }); ctx.imageSmoothingQuality = 'high';
    const shot = (src) => { ctx.fillStyle = '#0B0B0C'; ctx.fillRect(0, 0, w, h); ctx.drawImage(src, sx, sy, sw, sh, 0, 0, w, h); return ctx.getImageData(0, 0, w, h); };
    const F = pic ? [{ im: shot(el), ms: 1000 }] : gif ? await gifFrames(shot, len, gapS, step) : await videoFrames(shot, len, gapS, step);
    if (dead) throw err('busy');
    if (F.length < 2 && !pic) throw err('video');
    // The quality that fits: tried on four pictures, then every picture goes with it.
    const probe = [0.1, 0.37, 0.63, 0.9].map((x) => F[Math.min(F.length - 1, Math.floor(x * F.length))]); let q = pic ? 90 : 72, out = null;
    for (; q > 24 && !pic; q -= 12) { let sum = 0; for (const f of probe) sum += (await C.enc(f.im, q)).length; if (sum / probe.length * F.length <= BUDGET) break; }
    for (;;) {
      const L = []; let size = 0;
      for (let i = 0; i < F.length && size < HARD; i++) { const d = vp8Of(await C.enc(F[i].im, q)); if (!d) throw err('encode'); L.push({ d, ms: F[i].ms }); size += d.length + 34; step(55 + 45 * (i + 1) / F.length); if (dead) throw err('busy'); }
      if (size < HARD) { out = mux(w, h, L); break; }
      if (q <= 8) throw err('heavy'); q = Math.max(8, q - 16);
    }
    // A light copy for lists (the rating): a quarter of the pixels, every second picture of a fast one.
    const mc = document.createElement('canvas'); mc.width = W_MINI; mc.height = W_MINI / RATIO; const mx = mc.getContext('2d', { alpha: false, willReadFrequently: true }); mx.imageSmoothingQuality = 'high';
    const M = []; for (const f of F) { const l = M[M.length - 1]; if (l && l.ms < 95) { l.ms += f.ms; continue; } ctx.putImageData(f.im, 0, 0); mx.drawImage(c, 0, 0, mc.width, mc.height); M.push({ im: mx.getImageData(0, 0, mc.width, mc.height), ms: f.ms }); }
    let mini = null;
    for (let mq = pic ? 80 : 62; M.length > 1 || pic; mq -= 14) { const L = []; let size = 0; for (const f of M) { const d = vp8Of(await C.enc(f.im, mq)); if (!d) throw err('encode'); L.push({ d, ms: f.ms }); size += d.length + 34; if (dead) throw err('busy'); } if (size < MINI) { mini = mux(mc.width, mc.height, L); break; } if (mq <= 10) break; }
    const both = mini ? new Uint8Array(out.length + mini.length) : out; if (mini) { both.set(out); both.set(mini, out.length); }
    return { bytes: both, big: out.length, mini: mini ? mini.length : 0, w, h, n: F.length, ms: F.reduce((a, f) => a + f.ms, 0), q, own: C.own };
  }

  async function gifFrames(shot, len, gapS, step) {
    const P = gifPlayer(G), F = []; let t = 0, last = -1; const a = st.start * 1000, z = a + len * 1000;
    for (let i = 0; i < G.frames.length && t < z - 5; i++) {
      P.next(); const e = t + G.frames[i].ms;
      if (e > a) { // on the screen inside the chosen part; frames that come faster than ours give way
        const from = Math.max(a, t), ms = Math.min(z, e) - from;
        if (F.length && (from - last < gapS * 1000 * 0.75 || F.length >= N_MAX)) F[F.length - 1].ms += ms; else { F.push({ im: shot(P.canvas), ms }); last = from; }
      }
      t = e; if (!(i % 3)) { step(55 * Math.min(1, t / z)); await pause(0); if (dead) throw err('busy'); }
    }
    return tidy(F);
  }

  function videoFrames(shot, len, gapS, step) {
    return new Promise((res, rej) => {
      const F = []; let last = -1, over = false, seen = performance.now(); const rv = typeof el.requestVideoFrameCallback === 'function', a = st.start, z = a + len;
      const end = (e) => { if (over) return; over = true; clearInterval(dog); el.removeEventListener('ended', fin); el.pause(); if (e) { rej(e); return; }
        for (let i = 0; i < F.length; i++) F[i].ms = Math.round(((i + 1 < F.length ? F[i + 1].t : Math.min(z, F[i].t + gapS)) - F[i].t) * 1000);
        res(tidy(F)); };
      const fin = () => end(), next = () => { if (over) return; if (rv) el.requestVideoFrameCallback((now, m) => tick(m.mediaTime)); else requestAnimationFrame(() => tick(el.currentTime)); };
      const tick = (t) => {
        if (over) return; if (dead) { end(err('busy')); return; } seen = performance.now();
        if (t >= z - 0.01) { end(); return; }
        if (t >= a - 0.05 && t - last >= gapS * 0.8 && F.length < N_MAX) { try { F.push({ im: shot(el), t }); } catch (e) { end(err('video')); return; } last = t; step(55 * Math.min(1, (t - a) / len)); }
        next();
      };
      // The player may stall (a call, a hidden app): with a good part of the pictures we go on, else we give up.
      const dog = setInterval(() => { if (dead) end(err('busy')); else if (performance.now() - seen > 5000) end(F.length > 8 ? null : err('video')); }, 500);
      (async () => { el.pause(); if (Math.abs(el.currentTime - a) > 0.02) { const s = once(el, 'seeked', 8000); el.currentTime = a; await s; } el.addEventListener('ended', fin); seen = performance.now(); next(); if (!rv || a === 0) { try { F.push({ im: shot(el), t: a }); last = a; } catch (e) { /* the first tick brings it */ } } try { await el.play(); } catch (e) { await steps(); } })().catch(() => { over = false; end(err('video')); });
      async function steps() { // no playing (power saving): the player is moved from picture to picture
        over = true; clearInterval(dog); el.removeEventListener('ended', fin); F.length = 0;
        const n = Math.max(2, Math.min(N_MAX, Math.floor(len / gapS)));
        for (let i = 0; i < n; i++) { if (dead) { rej(err('busy')); return; } const t = a + i * gapS; if (Math.abs(el.currentTime - t) > 0.001) { const s = once(el, 'seeked', 6000); el.currentTime = t; await s; } F.push({ im: shot(el), t, ms: Math.round(gapS * 1000) }); step(55 * (i + 1) / n); }
        res(tidy(F));
      }
    });
  }
}

/** Delays the server takes: 20 ms to 3 s each. */
function tidy(F) { const L = []; for (const f of F) { if (f.ms < 20 && L.length) L[L.length - 1].ms += Math.max(0, f.ms); else L.push(f); } for (const f of L) f.ms = Math.max(20, Math.min(3000, Math.round(f.ms))); return L; }

window.__clutchAnim = { open, _t: { gifOpen, gifPlayer, mux, vp8Of, getCoder } };
