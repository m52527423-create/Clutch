// The desktop part of the site (31.12, the owner's pick of three: «2 · Как в игре»). It draws over the same running app: X.c is the
// component of the mini app (its state, its methods, its live snapshot LS), so the server, the matches and the shop are one for both.
import { useEffect, useRef } from 'preact/hooks';

/** What main.jsx fills in: c = the component, s = its state, LS = the live snapshot, go = another page, env = app.js. */
export const X = { c: null, s: {}, LS: null, env: null, go: () => {}, ui: {} };

export const fmt = (n) => String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+$)/g, ' ');
export const pl = (n, a, b, c) => { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 12 || h > 14) ? b : c; };
export const cx = (...a) => a.filter(Boolean).join(' ');
export const mmss = (n) => { n = Math.max(0, Math.floor(n || 0)); return Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0'); };
const MON = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
export function when(t) {
  const d = new Date(t), n = new Date(), hm = d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }), day = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime(), k = Math.round((day(n) - day(d)) / 864e5);
  return k === 0 ? 'сегодня, ' + hm : k === 1 ? 'вчера, ' + hm : d.getDate() + ' ' + MON[d.getMonth()];
}

const P = {
  play: <path d="M7 4.5v15l12.5-7.5z" fill="currentColor" stroke-linejoin="round" />, plus: <path d="M12 5v14M5 12h14" />, x: <path d="M6 6l12 12M18 6L6 18" />, left: <path d="M15 5l-7 7 7 7" />, right: <path d="M9 5l7 7-7 7" />, check: <path d="M5 12.5l4.500 4.500L19 7" />,
  bell: <><path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15z" /><path d="M10 21h4" /></>, pen: <path d="M4 20l1-4.500L16.500 4 20 7.500 8.500 19z" />, search: <><circle cx="11" cy="11" r="6.500" /><path d="M16 16l4.500 4.500" /></>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></>, out: <><path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4" /><path d="M14 8l4 4-4 4M18 12H9" /></>, img: <><rect x="4" y="5" width="16" height="14" rx="2" /><path d="M4 16l4.500-4.500 4 4 2.500-2.500 5 5" /><circle cx="15.500" cy="9.500" r="1.300" /></>,
  send: <path d="M4 12l16-8-6 17-3-7z" stroke-linejoin="round" />, flag: <path d="M6 21V4M6 5h11l-2 4 2 4H6" />, lock: <><rect x="5" y="10.500" width="14" height="10" rx="2" /><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500" /></>, users: <><circle cx="9" cy="8.500" r="3.500" /><path d="M2.500 20a6.500 6.500 0 0 1 13 0M16 5.500a3.500 3.500 0 0 1 0 6.500M18 14.500a6.500 6.500 0 0 1 3.500 5.500" /></>,
  clock: <><circle cx="12" cy="12" r="8.500" /><path d="M12 7v5.200l3.400 2" /></>, bot: <><rect x="5" y="8" width="14" height="11" rx="2.500" /><path d="M12 8V4.500M9.500 13v1M14.500 13v1" /></>, voice: <><path d="M5 10v4M9 7v10M13 4.500v15M17 8v8M21 10.500v3" /></>,
  phone: <><rect x="7" y="3" width="10" height="18" rx="2" /><path d="M11 18h2" /></>, gear: <><circle cx="12" cy="12" r="3.200" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M18.400 5.600l-2.100 2.100M7.700 16.300l-2.100 2.100" /></>, help: <><circle cx="12" cy="12" r="8.500" /><path d="M9.700 9.500a2.400 2.400 0 1 1 3.300 2.300c-.7.300-1 .8-1 1.700M12 16.400v.1" /></>,
  book: <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11" />, link: <path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.700-5.700l-1.500 1.500M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.700 5.700l1.500-1.500" />, gift: <><rect x="4" y="10" width="16" height="10" rx="1.500" /><path d="M3 7h18v3H3zM12 7v13M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0" /></>, shield: <path d="M12 3l7.500 2.800v5.400c0 4.600-3 7.900-7.500 9.800-4.500-1.900-7.500-5.200-7.500-9.800V5.800z" />, palette: <><path d="M12 3.500a8.500 8.500 0 1 0 0 17c1.500 0 2-1 1.500-2.200-.6-1.500.3-2.800 2-2.800h2a3 3 0 0 0 3-3c0-5-3.800-9-8.500-9z" /><path d="M8 11v.1M11 7.500v.1M15.500 8.500v.1" /></>, monitor: <><rect x="3" y="4.500" width="18" height="12" rx="2" /><path d="M9 20.500h6M12 16.500v4" /></>, trash: <path d="M5 7h14M10 7V4.500h4V7M7 7l1 13h8l1-13" />,
};
export const Ic = ({ k, s = 1.35 }) => <svg viewBox="0 0 24 24" width={s + 'rem'} height={s + 'rem'} fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{P[k]}</svg>;

/* ---------- people: one shape for everybody ---------- */
/** Any player the app knows → {k, nick, tag, cc, nc, elo, played, av, fr, bn, kd, avg, wr, vs, bot, on}. */
export function who(p) {
  if (!p) return null;
  const k = p.k && p.k.length > 1 ? p.k : p.key || p.r || '';
  return { k, nick: p.nick || '—', tag: p.ct || p.tag || '', cc: p.cc || p.tc || '', nc: p.nc || '', elo: p.elo || 1000, played: p.played != null ? p.played : p.mt != null ? p.mt : 99, av: p.av ? (typeof p.av === 'string' ? p.av : '/api/av/' + k) : '', fr: p.fEq != null ? p.fEq : p.fr != null ? p.fr : -1, bn: p.bEq != null ? p.bEq : p.bn != null && p.bn !== true && p.bn !== false ? p.bn : -1, kd: p.kd || '—', avg: p.avg || '—', wr: p.wr || 0, vs: p.vs || '', bot: !!p.bot, on: p.on || p.online || p.st === 'online' };
}
/** Somebody of the live snapshot, in the league of the screen. */
export function lp(k, lg) {
  const p = X.LS && X.LS.people && X.LS.people[k];
  if (!p) return who({ k, nick: '—' });
  const w = who(lg && p.q ? { ...p, ...p.q } : p);
  if (X.LS && k === X.LS.me) { const s = X.s; w.av = s.avUrl || w.av; w.fr = s.fEq; w.bn = s.bEq; w.nc = s.myNc || w.nc; }
  return w;
}
export function me() {
  const s = X.s, R = s.meR || {};
  return who({ k: 'u' + (X.LS ? X.LS.me.slice(1) : ''), nick: s.nick, ct: s.myClan ? s.myClan.tag : '', cc: s.myClan ? s.myClan.color : '', nc: s.myNc, elo: R.elo, played: R.played, av: s.avUrl || '', fEq: s.fEq, bEq: s.bEq, kd: R.deaths || R.kills ? (R.kills / Math.max(1, R.deaths)).toFixed(2) : '—', avg: R.sp ? (R.kills / R.sp).toFixed(1) : '—', wr: R.sp ? Math.round(R.wins / R.sp * 100) : 0, vs: R.st ? R.st.vs || '' : '' });
}
export const cal = (p) => p.played < 10;
export const level = (elo) => X.c.lvOf_(elo);

export function Av({ p, s = 3, cls }) {
  const f = p.fr >= 0 && X.c.FRFIT[p.fr], src = f && !X.c.FRG.includes(p.fr) ? X.c.FR[p.fr][0] : '', W = f ? 360 / f[0] : 0;
  return <span class={cx('av', cls)} style={{ width: s + 'rem', height: s + 'rem' }}>
    {p.av ? <img src={p.av} alt="" loading="lazy" onError={(e) => { e.target.src = 'card/logo-w.png'; e.target.className = 'av0'; }} /> : <img class="av0" src="card/logo-w.png" alt="" />}
    {src && <img class="avf" src={src} alt="" style={{ left: ((0.5 - f[1] / 360 * W) * 100) + '%', top: ((0.5 - f[2] / 360 * W) * 100) + '%', width: W * 100 + '%', height: W * 100 + '%' }} />}
  </span>;
}
export const Lv = ({ elo, played = 99, lg = '', s = 2.5 }) => <img class="lv" src={played < 10 ? X.c.LVCAL : (lg ? X.c.QLVURL : X.c.LVURL)[level(elo) - 1]} alt={played < 10 ? 'Калибровка' : 'Уровень ' + level(elo)} style={{ width: s + 'rem', height: s + 'rem' }} />;
const BD = [['p', 'bd_prem', 'Premium'], ['s', 'bd_staff', 'Администрация'], ['v', 'bd_verif', 'Верифицирован'], ['y', 'bd_yt', 'YouTube'], ['t', 'bd_tt', 'TikTok'], ['w', 'bd_week_player', 'Игрок недели'], ['u', 'bd_week_party', 'Пати недели']];
/** The biggest size (rem) at which [TAG] nick with its badges fits into w rem. */
const fit = (p, w, max) => Math.max(0.9, Math.min(max, w / (((p.tag && !p.bot ? p.tag.length + 2.4 : 0) + p.nick.length) * 0.66 + Math.min(3, BD.filter((b) => p.vs.includes(b[0])).length) * 1.7)));
export const Nick = ({ p, big, bd = true, w, max = 1.25 }) => <span class={cx('nick', big && 'big')} style={w ? { fontSize: fit(p, w, max) + 'rem' } : undefined}>{p.tag && !p.bot && <i class={p.cc ? 'nc nc-' + p.cc : ''}>[{p.tag}]</i>}<b class={p.nc ? 'nc nc-' + p.nc : ''}>{p.nick}</b>{bd && BD.filter((b) => p.vs.includes(b[0])).slice(0, 3).map((b) => <img key={b[0]} class="bd" src={'img/' + b[1] + '.webp'} alt={b[2]} title={b[2]} />)}</span>;

/** A banner as a background; without one the common dark plate with the logo. */
export function Bn({ i, move, cls }) {
  if (!(i >= 0) || !X.c.bnIs_(i)) return <span class={cx('bn bn0', cls)}><img src="card/logo-w.png" alt="" /></span>;
  const src = move ? X.c.bnA_(i) : X.c.BN[i][0], f = X.c.BFOC[i];
  return <span class={cx('bn', cls)}><img src={src} alt="" onError={(e) => { e.target.style.visibility = 'hidden'; }} onLoad={(e) => { e.target.style.visibility = ''; }} style={{ objectPosition: (f == null ? 50 : f) + '% 50%' }} /></span>;
}
const slug = (m) => String(m || '').toLowerCase().replace(/[^a-z0-9]/g, '');
export const mapName = (m) => { const x = X.c.PLM.find((q) => slug(q[0]) === slug(m)); return x ? x[0] : m || 'Карта не указана'; };
export const mapImg = (m, small) => { const i = typeof m === 'number' ? m : X.c.PLM.findIndex((q) => slug(q[0]) === slug(m)); return i < 0 ? '' : X.c.PLMI[i][small ? 1 : 0]; };

export const Btn = ({ kind = '', big, children, ...r }) => <button type="button" {...r} class={cx('btn', kind, big && 'big', r.class)}>{children}</button>;
export const Bar = ({ w, c }) => <span class="bar"><i style={{ width: Math.max(0, Math.min(100, w)) + '%', background: c }} /></span>;
export const Seg = ({ v, set, list }) => <div class="seg" role="tablist">{list.map(([k, n]) => <button type="button" key={k} role="tab" aria-selected={v === k} class={v === k ? 'on' : ''} onClick={() => set(k)}>{n}</button>)}</div>;
export const Empty = ({ children }) => <p class="empty">{children}</p>;
export const act = (o, ok) => X.c.lvDo_(o, ok);

/** The moving light of the phone version (glow_ui.py), for a lying screen. */
export function Glow({ dim }) {
  const ref = useRef();
  useEffect(() => {
    const cv = ref.current, W = 128, H = 80, g = cv.getContext('2d'); cv.width = W; cv.height = H;
    const LT = [[30, 24, 30, 18, 23, 31, 0.4, 40, 32, 0.32, 9, 0], [96, 52, 28, 22, 29, 21, 2.1, 38, 34, 0.28, 11, 1], [64, 30, 48, 20, 26, 37, 4, 27, 24, 0.12, 7.5, 2], [18, 66, 26, 16, 33, 25, 1.2, 34, 28, 0.25, 10, 1], [104, 74, 30, 14, 21, 28, 5.2, 40, 28, 0.28, 8.2, 0]];
    let main = [], spots = [], raf = 0, last = 0, key = '';
    const paint = () => {
      const m = X.env.main(); if (m === key) return; key = m;
      main = [1, 3, 5].map((i) => parseInt(m.slice(i, i + 2), 16)); const top = main.indexOf(Math.max(...main)), lo = Math.min(...main), red = (k, b) => main.map((v, j) => (j === top ? v : lo + (v - lo) * k + b));
      spots = [red(0.8, 0), red(0.42, 10), [205, 212, 226]].map((c) => { const e = document.createElement('canvas'); e.width = e.height = 128; const q = e.getContext('2d'), r = q.createRadialGradient(64, 64, 0, 64, 64, 64); for (let i = 0; i <= 16; i++) r.addColorStop(i / 16, `rgba(${c.map(Math.round)},${Math.pow(Math.cos(i / 16 * Math.PI / 2), 2.2).toFixed(4)})`); q.fillStyle = r; q.fillRect(0, 0, 128, 128); return e; });
    };
    const draw = (t) => { paint(); g.globalAlpha = 1; g.clearRect(0, 0, W, H); const s = t / 1000 + 40, T = 6.2832; for (const [x, y, ax, ay, tx, ty, p, rw, rh, a, b, c] of LT) { g.globalAlpha = a * (0.72 + 0.28 * Math.sin(s / b * T + p)); g.drawImage(spots[c], x + ax * Math.sin(s / tx * T + p) - rw, y + ay * Math.cos(s / ty * T + p * 1.7) - rh, rw * 2, rh * 2); } };
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const step = (t) => { raf = requestAnimationFrame(step); if (document.hidden || t - last < 32) return; last = t; draw(t); };
    draw(performance.now()); if (!calm) raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} class="glow" style={{ opacity: dim || 1 }} aria-hidden="true" />;
}

/** A line of ELO: [[time, elo], …]. */
export function Chart({ pts, h = 200 }) {
  const w = 560; if (!pts || pts.length < 2) return <Empty>График появится после нескольких матчей.</Empty>;
  const v = pts.map((p) => p[1]), lo = Math.min(...v), hi = Math.max(...v), pad = Math.max(12, (hi - lo) * 0.12), a = lo - pad, b = hi + pad, t0 = pts[0][0], t1 = pts[pts.length - 1][0];
  const xy = pts.map((p) => [((t1 - t0 ? (p[0] - t0) / (t1 - t0) : 1) * w).toFixed(1), ((b - p[1]) / (b - a) * h).toFixed(1)]), L = xy.map((p) => p.join(',')).join(' '), mx = xy[v.indexOf(hi)];
  return <div class="chart"><svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" role="img" aria-label={`ELO: от ${lo} до ${hi}`}>
    <defs><linearGradient id="pcg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--ac)" stop-opacity=".42" /><stop offset="1" stop-color="var(--ac)" stop-opacity="0" /></linearGradient></defs>
    {[0.18, 0.5, 0.82].map((k) => <path key={k} d={`M0 ${h * k}H${w}`} stroke="rgba(255,255,255,.09)" stroke-dasharray="3 6" fill="none" vector-effect="non-scaling-stroke" />)}
    <path d={`M${L.replace(/ /g, ' L')} L${w},${h} L0,${h}Z`} fill="url(#pcg)" /><polyline points={L} fill="none" stroke="var(--ac)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke" />
  </svg><i style={{ left: mx[0] / w * 100 + '%', top: mx[1] / h * 100 + '%' }} title={'Пик: ' + fmt(hi)} /></div>;
}
