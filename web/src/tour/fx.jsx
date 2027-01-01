// The moving things of the tournaments (01.01.2027, the owner's pick of ten ideas: «1, 2, 3»): a winner rides along the line of the bracket,
// a banned map breaks and falls, the map of the match opens over the screen, both teams meet before the bans. Everything is CSS or WAAPI on
// transform / opacity / clip-path, nothing runs when nobody looks; «reduce motion» of the phone switches all of it off.
import { useEffect, useLayoutEffect, useRef } from 'preact/hooks';
import { X, set, cx, team, MAPS, mapPic, TAv, FAv, Plate, Lvl, Nick, LOGO, T } from './kit.jsx';

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const read = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* a closed storage: nothing is remembered */ } };
/** The phone answers with a short push (the mini app only). */
export const buzz = (k) => { try { window.Telegram.WebApp.HapticFeedback.impactOccurred(k); } catch { /* not in Telegram */ } };

/* ---------- the bracket: who has won since the last look ---------- */
const SEEN = 'clutch_tr_seen', over = (d) => d.ms.filter((m) => m.st === 'done').map((m) => m.n);
const keep = (d) => { const S = read(SEEN), L = Object.keys(S); if (L.length > 14) for (const k of L.slice(0, L.length - 12)) delete S[k]; S[d.id] = over(d); write(SEEN, S); };
/** New results: against what stood here a moment ago, or against the last visit. They wait until the bracket is on the screen. */
export function news(d, old) {
  if (!d.ms) return; const now = over(d), was = old && old.id === d.id && old.ms ? over(old) : read(SEEN)[d.id];
  X.news = [...new Set([...(X.newsOf === d.id ? X.news : []), ...(was ? now.filter((n) => !was.includes(n)) : [])])].filter((n) => now.includes(n)); X.newsOf = d.id; if (!was) keep(d);
}
/** One round of results takes STEP; a plate starts at GO, comes to its new place at LAND. */
const STEP = 2100, GO = 420, LAND = 1270;
let timers = [];
/** Called while the bracket is drawn, so its first picture already stands at the round where something flies. */
export function takeOff() {
  const d = X.d; if (!d || X.fly || !X.news.length || X.newsOf !== d.id || X.n || X.pop || document.hidden) return;
  const L = X.news.map((n) => d.ms.find((m) => m.n === n)).filter((m) => m && m.st === 'done' && m.b !== 'g'); X.news = []; keep(d); if (!L.length || L.length > 16 || calm()) return;
  const D = T.depths(d), R = [...new Set(L.map((m) => D.get(m.n)))].sort((a, b) => a - b).slice(-3), list = new Map(), land = new Map();
  for (const m of L) { const k = R.indexOf(D.get(m.n)); if (k < 0) continue; const at = k * STEP + [...list.values()].filter((x) => x.k === k).length * 130; list.set(m.n, { k, at }); if (m.to) land.set(m.to.join(), at + LAND); if (m.lo) land.set(m.lo.join(), at + LAND); }
  timers.forEach(clearTimeout); timers = R.slice(1).map((_, i) => setTimeout(() => X.fly && set({ fly: { ...X.fly, k: i + 1 } }), (i + 1) * STEP)); timers.push(setTimeout(() => set({ fly: null }), R.length * STEP + 260));
  X.fly = { id: d.id, k: 0, list, land }; X.rd = -1;
}
/** What moves at a match: cls for the box, its delay, when a side gets its team. */
export const flyOf = (m) => { const f = X.fly && X.fly.id === X.d.id ? X.fly : null; return f ? { on: f.list.get(m.n), land: [0, 1].map((i) => f.land.get(m.n + ',' + i)) } : { land: [] }; };
/** The plate on its way, from place a to place b (rem). */
export const Plane = ({ t, a, b, w, h, at, s }) => <div class="fl" style={{ '--x0': a[0] + 'rem', '--x1': b[0] + 'rem', '--y0': a[1] + 'rem', '--y1': b[1] + 'rem', '--d': at + GO + 'ms' }} aria-hidden="true"><div style={{ width: w + 'rem', height: h + 'rem' }}><TAv t={t} s={s} /><span>{t.n}</span></div></div>;

/** Rows of a table slide to their new places. */
export function useSlide(ref, key) {
  const was = useRef(new Map());
  useLayoutEffect(() => {
    const now = new Map(); if (!ref.current) return;
    for (const e of ref.current.querySelectorAll('[data-row]')) { const y = e.offsetTop, k = e.dataset.row, o = was.current.get(k); now.set(k, y); if (o !== undefined && o !== y && !calm()) e.animate([{ transform: `translateY(${o - y}px)` }, { transform: 'none' }], { duration: 620, easing: 'cubic-bezier(.3,.9,.25,1)' }); }
    was.current = now;
  }, [key]);
}

/* ---------- a banned map ---------- */
/** The picture of a tile breaks where it was hit and falls out of the screen. el = the tile. */
export function crack(el, map) {
  const layer = el.closest('.tr').querySelector('.fxl'); buzz('heavy'); if (!layer || calm() || !el.animate) return;
  const R = el.getBoundingClientRect(), O = layer.getBoundingClientRect(), w = R.width, h = R.height, rnd = (a, b) => a + Math.random() * (b - a), c = [w * rnd(0.35, 0.65), h * rnd(0.35, 0.6)], N = 9, A = Array.from({ length: N }, (_, i) => (i + rnd(-0.28, 0.28)) * 2 * Math.PI / N);
  const ring = (r) => A.map((a) => { const q = r * rnd(0.72, 1.28); return [c[0] + Math.cos(a) * q, c[1] + Math.sin(a) * q]; }), r1 = ring(h * 0.3), r2 = ring(h * 0.78), far = A.map((a) => [c[0] + Math.cos(a) * (w + h), c[1] + Math.sin(a) * (w + h)]), P = [];
  for (let i = 0; i < N; i++) { const j = (i + 1) % N; P.push([c, r1[i], r1[j]], [r1[i], r2[i], r2[j], r1[j]], [r2[i], far[i], far[j], r2[j]]); }
  const g = document.createElement('div'); g.className = 'shards'; g.style.cssText = `left:${R.left - O.left}px;top:${R.top - O.top}px;width:${w}px;height:${h}px`;
  const px = (q) => `${q[0].toFixed(1)}px ${q[1].toFixed(1)}px`, HOLD = 190, in_ = (q) => [Math.max(0, Math.min(w, q[0])), Math.max(0, Math.min(h, q[1]))];
  for (const p of P) {
    const s = document.createElement('div'), m = p.map(in_).reduce((a, q) => [a[0] + q[0] / p.length, a[1] + q[1] / p.length], [0, 0]), dx = (m[0] - c[0]) / w, dy = (m[1] - c[1]) / h, vx = dx * rnd(260, 430) + rnd(-30, 30), vy = dy * 190 - rnd(40, 170), ax = [rnd(-1, 1), rnd(-1, 1), rnd(-0.6, 0.6)].map((v) => v.toFixed(2)).join(), turn = rnd(160, 420) * (Math.random() < 0.5 ? -1 : 1), K = [], long = rnd(0.85, 1.15);
    s.style.cssText = `background-image:url(${mapPic(map)});clip-path:polygon(${p.map(px).join()});transform-origin:${px(m)}`;
    for (let i = 0; i <= 8; i++) { const t = (i / 8) * long; K.push({ transform: `translate(${(vx * t).toFixed(1)}px,${(vy * t + 760 * t * t).toFixed(1)}px) rotate3d(${ax},${(turn * t).toFixed(0)}deg)`, opacity: i < 6 ? 1 : (8 - i) / 3 }); }
    g.append(s); s.animate(K, { duration: long * 1000, delay: HOLD + Math.hypot(dx, dy) * 90, fill: 'both', easing: 'linear' });
  }
  const line = (L) => 'M' + L.map((q) => in_(q).map((v) => v.toFixed(1)).join(' ')).join('L'), sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); sv.setAttribute('viewBox', `0 0 ${w} ${h}`);
  sv.innerHTML = `<path d="${A.map((_, i) => line([c, r1[i], r2[i], far[i]])).join('')}${line([...r1, r1[0]])}${line([...r2, r2[0]])}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><circle cx="${c[0]}" cy="${c[1]}" r="${h * 0.16}" fill="#fff"/>`;
  g.append(sv); sv.animate([{ opacity: 1 }, { opacity: 0.9, offset: 0.75 }, { opacity: 0 }], { duration: HOLD + 90, fill: 'both' }); sv.lastChild.animate([{ opacity: 1, transform: 'scale(1.4)' }, { opacity: 0, transform: 'scale(.2)' }], { duration: 150, fill: 'both' }); sv.lastChild.style.transformOrigin = px(c);
  g.animate([0, -5, 5, -3, 2, 0].map((v, i) => ({ transform: `translate(${v}px,${i % 2 ? 2 : 0}px)` })), { duration: HOLD }); layer.append(g); setTimeout(() => g.remove(), 1700);
}

/* ---------- the map of the match ---------- */
const REV = 3600;
/** from = the rectangle of its tile: the picture grows out of it. Several maps come one under another (side by side on a computer). */
export function Reveal() {
  const { m, from } = X.rev, one = m.maps.length === 1, shut = () => set({ rev: null }); useEffect(() => { buzz('medium'); const t = setTimeout(shut, one ? REV : REV + 900); return () => clearTimeout(t); }, []);
  if (one) { const q = m.maps[0], n = MAPS[q.m]; return <div class="rev" role="dialog" aria-label={`Играем ${n}`} onClick={shut} style={{ '--t': from ? from[0] + 'px' : '45%', '--r': from ? from[1] + 'px' : '20%', '--b': from ? from[2] + 'px' : '45%', '--l': from ? from[3] + 'px' : '20%' }}>
    <div class="rev-i"><img src={mapPic(q.m)} alt="" /></div><div class="rev-t"><span class="rev-k">Играем</span><strong style={{ '--n': n.length }} aria-hidden="true">{[...n].map((c, i) => <i key={i} style={{ '--i': i }}><u>{c === ' ' ? '\u00a0' : c}</u></i>)}</strong><p><TAv t={team(m.t[q.ct])} s={2.25} /><span>За CT начинает {team(m.t[q.ct]).n}</span></p></div></div>; }
  return <div class="rev many" role="dialog" aria-label={`Карты матча: ${m.maps.map((x) => MAPS[x.m]).join(', ')}`} onClick={shut}>{m.maps.map((x, i) => <div key={x.m} class="rev-b" style={{ '--i': i }}><img src={mapPic(x.m)} alt="" /><div><b>{i + 1}</b><span><strong>{MAPS[x.m]}</strong><small>{x.by >= 0 ? `Выбор ${team(m.t[x.by]).n}` : 'Решающая'}</small></span></div></div>)}</div>;
}

/* ---------- two teams meet ---------- */
const VS = 'clutch_tr_vs';
export const meet = (m, style = window.__vsk || 'wall') => set({ vs: { m, style } });
/** Once for everybody who plays in the match or watches it; the staff starts it by hand. */
export function first(m) { const k = X.id + ':' + m.n, L = read(VS).l || []; if (L.includes(k)) return false; write(VS, { l: [...L, k].slice(-60) }); return !calm(); }
const five = (t) => t.m.filter((x) => !x.sub);
export function Meet() {
  const { m, style } = X.vs, A = team(m.t[0]), B = team(m.t[1]), P = [five(A), five(B)], n = Math.max(P[0].length, P[1].length), cut = n > 2 ? 440 : 760, total = style === 'pairs' ? 300 + n * cut + 1900 : 3700, shut = () => set({ vs: null });
  useEffect(() => { const a = setTimeout(() => buzz('heavy'), style === 'pairs' ? 300 + n * cut : 430), t = setTimeout(shut, total); return () => { clearTimeout(a); clearTimeout(t); }; }, []);
  const end = { '--end': total - 420 + 'ms', '--cut': cut + 'ms', '--all': 300 + n * cut + 'ms' }, fit = (s, k) => ({ '--n': Math.max(k, s.length) }), score = m.s[0] + m.s[1] > 0 ? `${m.s[0]}:${m.s[1]}` : 'VS';
  const half = (t, i) => <div class={cx('wh', i ? 'wb' : 'wa', n > 2 && 'many')}><div><strong style={fit(t.n, 6)}>{t.n}</strong><div class="wp">{P[i].map((x, k) => <div key={x.id} class="wl" style={{ '--i': k }}><Plate m={x} /><FAv m={x} s={n > 2 ? 2.1 : 3.9} /><Nick m={x} /><Lvl n={x.lv} s={n > 2 ? 1.8 : 2.9} /></div>)}</div></div></div>;
  return <div class={cx('vs', style)} role="dialog" aria-label={`${A.n} против ${B.n}`} style={end} onClick={shut}>
    {style === 'wall' && <>{half(A, 0)}{half(B, 1)}<i class="slash" /><b class="bigvs">{score}</b></>}
    {style === 'pairs' && <>{Array.from({ length: n }, (_, i) => <div key={i} class="cut" style={{ '--i': i }}>{[0, 1].map((k) => { const x = P[k][i]; return <div key={k} class={k ? 'cb' : 'ca'}>{x && <><img src={x.av ? '/api/av/p' + x.id : LOGO} class={x.av ? '' : 'no'} alt="" /><span><Lvl n={x.lv} s={2.6} /><strong style={fit(x.n, 7)}>{x.n}</strong></span></>}</div>; })}</div>)}<div class="sum"><div>{<strong style={fit(A.n, 8)}>{A.n}</strong>}<span>{P[0].map((x) => <FAv key={x.id} m={x} s={n > 2 ? 3.1 : 5.6} />)}</span></div><b>{score}</b><div><strong style={fit(B.n, 8)}>{B.n}</strong><span>{P[1].map((x) => <FAv key={x.id} m={x} s={n > 2 ? 3.1 : 5.6} />)}</span></div></div></>}
    {style === 'type' && <>{[A, B].map((t, k) => <div key={k} class={cx('ty', k ? 'tb' : 'ta')}>{[0, 1, 2].map((r) => <div key={r} class="tyr" style={{ '--i': r, '--s': (r + k) % 2 ? 1 : -1 }}>{[0, 1, 2, 3, 4, 5].map((i) => <span key={i}>{t.n}</span>)}</div>)}<strong style={fit(t.n, 5)}>{t.n}</strong></div>)}<div class="tyb">{[0, 1].map((k) => <span key={k}>{P[k].map((x, i) => <span key={x.id} style={{ '--i': i }}><FAv m={x} s={X.wide ? (n > 2 ? 4.2 : 5.5) : n > 2 ? 2.1 : 2.9} /></span>)}</span>)}<b>{score}</b></div></>}
  </div>;
}
