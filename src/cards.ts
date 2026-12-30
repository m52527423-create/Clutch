// Picture cards the bot posts to the public group (Ranked, История игр, Выигрыши).
// Each card is a small HTML page; Browser Run takes a screenshot of it (see hubposts.ts).
// Layout follows the owner's references; colours and fonts are Clutch's own.
// Every value that comes from players is escaped before it goes into the page.

import { ncGradient } from './nickcolor';

/** A banner's picture: 1000 and more = a player's own animated one (abanner.ts), its still picture. */
const bannerPic = (base: string, i: number) => (i >= 1000 ? `${base}api/bn/${i - 1000}s` : `${base}img/banner${i}.webp`);

export const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export const MAPS: Record<string, string> = { sandstone: 'Sandstone', rust: 'Rust', province: 'Province', zone7: 'Zone 7', dune: 'Dune', breeze: 'Breeze', sakura: 'Sakura' };
export const mapSlug = (name: string) => {
  const k = String(name || '').toLowerCase().replace(/\s+/g, '');
  return MAPS[k] ? k : '';
};

const LVL_FROM = [0, 501, 751, 901, 1051, 1201, 1351, 1531, 1751, 2001];
export const levelOf = (elo: number) => LVL_FROM.reduce((lv, from, i) => (elo >= from ? i + 1 : lv), 1);

export interface CardSize { width: number; height: number; scale: number }

export function fonts(base: string): string {
  const f = (fam: string, file: string, w: number, style: string) =>
    `@font-face{font-family:'${fam}';src:url(${base}card/fonts/${file}.woff2) format('woff2');font-weight:${w};font-style:${style};font-display:block}`;
  const exo = ['500-normal', '600-normal', '700-normal', '700-italic', '800-italic', '900-italic'].map((x) => {
    const [w, st] = x.split('-');
    return f('ExoL', `exo-2-latin-${x}`, Number(w), st) + f('ExoC', `exo-2-cyrillic-${x}`, Number(w), st);
  }).join('');
  return exo + f('Chakra', 'chakra-petch-latin-600-normal', 600, 'normal') + f('Chakra', 'chakra-petch-latin-700-normal', 700, 'normal') + f('Chakra', 'chakra-petch-latin-700-italic', 700, 'italic');
}

const ORANGE = '#FF7A33', ORANGE2 = '#FF5500', CT = '#6FA2FF', TT = '#FF9A4A';

function page(base: string, size: CardSize, css: string, body: string): string {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${fonts(base)}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${size.width}px;height:${size.height}px;overflow:hidden;background:#09090B}
body{font-family:'ExoL','ExoC',sans-serif;color:#fff;-webkit-font-smoothing:antialiased;position:relative}
.bg{position:absolute;inset:0;background:radial-gradient(ellipse 55% 70% at 100% 0%,rgba(255,85,0,.30),rgba(255,85,0,0) 70%),radial-gradient(ellipse 40% 50% at 0% 100%,rgba(255,85,0,.08),rgba(255,85,0,0) 70%),linear-gradient(160deg,#121216 0%,#0A0A0C 55%,#08080A 100%)}
.bg:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(135deg,rgba(255,255,255,.012) 0 2px,rgba(255,255,255,0) 2px 9px)}
.wrap{position:absolute;inset:0;display:flex;flex-direction:column}
.lab{font-family:'Chakra','ExoL','ExoC',sans-serif;font-weight:600;text-transform:uppercase;letter-spacing:.22em}
.nick{font-weight:800;font-style:italic;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.panel{background:linear-gradient(180deg,rgba(255,255,255,.045),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.08);border-radius:14px}
.brand{text-align:right;line-height:1}
.brand b{display:block;font-family:'Chakra',sans-serif;font-weight:700;font-style:italic;font-size:22px;letter-spacing:.04em}
.brand i{display:block;font-family:'Chakra',sans-serif;font-style:normal;font-weight:700;font-size:10px;letter-spacing:.42em;color:${ORANGE};margin-top:5px}
.foot{display:flex;justify-content:space-between;align-items:center;font-size:10.5px;color:rgba(255,255,255,.38);letter-spacing:.04em}
.foot b{font-family:'Chakra',sans-serif;font-weight:700;font-style:italic;color:rgba(255,255,255,.75);letter-spacing:.06em}
${css}</style></head><body><div class="bg"></div><div class="wrap">${body}</div></body></html>`;
}

const BRAND = `<div class="brand"><b>CLUTCH</b><i>FACEIT</i></div>`;
const FOOT_BRAND = `<b>PLAY FAIR / CLUTCH FACEIT</b>`;

/** The level badge; the Qual League has badges of its own. */
function lvlImg(base: string, elo: number, calib: boolean, size: number, league = 'Default'): string {
  const f = calib ? 'lvl-cal' : (league === 'Default' ? 'lvl' : 'qlvl') + levelOf(elo);
  return `<img src="${base}card/${f}.png" style="width:${size}px;height:${size}px;flex-shrink:0;margin:-${Math.round(size * 0.12)}px" alt="">`;
}

function avatar(base: string, url: string | null | undefined, size: number): string {
  const r = Math.round(size * 0.22);
  if (url) return `<img src="${esc(url)}" style="width:${size}px;height:${size}px;border-radius:${r}px;object-fit:cover;flex-shrink:0;border:1.5px solid rgba(255,122,51,.7)" alt="">`;
  return `<div style="position:relative;width:${size}px;height:${size}px;border-radius:${r}px;background:#0B0B0C;flex-shrink:0;display:flex;align-items:center;justify-content:center;overflow:hidden;border:1.5px solid rgba(255,122,51,.7)"><img src="${base}card/logo-w.png" style="position:absolute;width:84%;height:84%;opacity:.35" alt=""><span style="position:relative;font-family:'Chakra',sans-serif;font-weight:700;font-size:${Math.round(size * 0.5)}px;color:#8E8E95">?</span></div>`;
}

const ICON = {
  swords: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.8" stroke-linecap="round"><path d="M4 4l11 11M15 19l4-4M17 17l3 3M20 4L9 15M5 15l4 4M7 17l-3 3"/></svg>',
  clock: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
};

/** Nick text, painted with the player's paid gradient if they have one, after the clan tag (white or the clan's gradient). */
export function nickHtml(nick: string, nc?: string, tag?: string, tc?: string): string {
  let pre = '';
  if (tag) {
    const tg = tc ? ncGradient(tc) : null;
    pre = (tg ? `<span style="background-image:${tg};-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent;padding-right:.08em">[${esc(tag)}]</span>` : `<span style="color:#FFFFFF">[${esc(tag)}]</span>`) + ' ';
  }
  return pre + nickOnly(nick, nc);
}
function nickOnly(nick: string, nc?: string): string {
  const g = nc ? ncGradient(nc) : null;
  return g ? `<span style="background-image:${g};-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent;padding-right:.08em">${esc(nick)}</span>` : esc(nick);
}

/* ---------------- Ranked: the match has started ---------------- */

export interface CardPlayer {
  nick: string;
  elo: number;
  calib: boolean;
  played: number;
  kd: string;
  avg: string;
  banner?: string | null; // url of the player's banner, if any
  bpos?: number; // its horizontal focus, %
  cap?: boolean;
  nc?: string; // paid gradient nick
  tag?: string; // clan tag
  tc?: string; // its gradient id ('' = white)
}

export interface RankedData {
  id: number;
  league: string;
  map: string;
  ct: CardPlayer[];
  t: CardPlayer[];
  ctWr: number; // % of wins of the team's players
  tWr: number;
  host: { nick: string; avatar: string | null; nc?: string; tag?: string; tc?: string };
}

// The owner's choice (25.12): the first look (Exo italic, orange glow) with today's level badges. Everything is drawn ~10% smaller
// than on the first cards: the page is larger and the scale lower, so the picture itself stays about 2000 px wide.
export const RANKED_SIZE: CardSize = { width: 1110, height: 844, scale: 1.8 };

export function rankedCard(base: string, d: RankedData): string {
  const avg = (l: CardPlayer[]) => (l.length ? Math.round(l.reduce((n, p) => n + p.elo, 0) / l.length) : 0);
  const aCt = avg(d.ct), aT = avg(d.t);
  const slug = mapSlug(d.map);
  const team = (side: 'ct' | 't', list: CardPlayer[], wr: number, av: number) => {
    const col = side === 'ct' ? CT : TT;
    const rows = list.map((p) => `
      <div class="pc">
        ${p.banner ? `<div class="pban" style="background-image:url(${esc(p.banner)});background-position:${Math.round(p.bpos ?? 70)}% center"></div>` : ''}
        <div class="pt">${lvlImg(base, p.elo, p.calib, 54, d.league)}<div class="pnw"><div class="nick pn">${nickHtml(p.nick, p.nc, p.tag, p.tc)}</div>${p.cap ? `<span class="cap" style="color:${col};border-color:${col}66">КАПИТАН</span>` : ''}</div>
          <span class="pe"><small class="lab">ELO</small>${p.calib ? '<em class="cal">Калибровка</em>' : `<em>${p.elo}</em>`}</span></div>
        <div class="ps"><div><small class="lab">Матчи</small><b>${p.played}</b></div><div><small class="lab">K/D</small><b>${esc(p.kd)}</b></div><div><small class="lab">AVG</small><b>${esc(p.avg)}</b></div></div>
      </div>`).join('');
    return `<div class="team panel">
      <div class="th"><div><div class="tn"><span class="chip" style="color:${col};border-color:${col}66">${side.toUpperCase()}</span><span style="color:${col}">${side === 'ct' ? 'Counter-Terrorists' : 'Terrorists'}</span></div>
        <div class="tw">${wr}% побед в матчах</div></div>
        <div class="ta"><small class="lab">Средний ELO</small><em>${av}</em></div></div>
      ${rows}</div>`;
  };
  const sum = aCt + aT || 1;
  const css = `
.head{display:flex;justify-content:space-between;align-items:flex-start;padding:22px 24px 0}
.kick{font-size:12px;color:${ORANGE};letter-spacing:.3em}
.title{font-weight:900;font-style:italic;font-size:46px;line-height:1.05;margin-top:4px;letter-spacing:-.01em}
.title span{color:rgba(255,255,255,.35)}
.brand b{font-size:26px}.brand i{font-size:11px}
.grid{flex:1;display:grid;grid-template-columns:1fr 1.06fr 1fr;gap:12px;padding:14px 20px 0;min-height:0}
.team{padding:10px;display:flex;flex-direction:column;gap:7px;min-height:0}
.th{display:flex;justify-content:space-between;align-items:flex-start;padding:2px 4px 2px}
.tn{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:700}
.chip{font-family:'Chakra',sans-serif;font-weight:700;font-size:11px;border:1px solid;border-radius:6px;padding:2px 6px;letter-spacing:.06em}
.tw{font-size:11.5px;color:rgba(255,255,255,.5);margin-top:4px}
.ta{text-align:right}.ta small{display:block;font-size:9.5px;color:rgba(255,255,255,.55);letter-spacing:.1em}
.ta em{font-weight:900;font-style:italic;font-size:30px;line-height:1.05}
.pc{position:relative;flex:1;min-height:0;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);overflow:hidden;display:flex;flex-direction:column}
.pban{position:absolute;right:0;top:0;width:72%;height:56%;background-size:cover;background-position:center;opacity:.72;-webkit-mask-image:linear-gradient(90deg,transparent,#000 42%,#000 58%,rgba(0,0,0,.18) 82%);mask-image:linear-gradient(90deg,transparent,#000 42%,#000 58%,rgba(0,0,0,.18) 82%)}
.pt{position:relative;display:flex;align-items:center;gap:8px;padding:2px 12px 0 12px;flex:1.25;min-height:0}
.pnw{flex:1;min-width:0}
.pn{font-size:20px;line-height:1.1}
.cap{display:inline-block;font-family:'ExoL','ExoC',sans-serif;font-weight:700;font-size:9px;border:1px solid;border-radius:5px;padding:1px 5px;letter-spacing:.08em;margin-top:2px}
.pe{text-align:right;line-height:1}.pe small{display:block;font-size:9px;color:rgba(255,255,255,.5);letter-spacing:.1em;margin-bottom:3px}
.pe em{font-weight:900;font-style:italic;font-size:21px;color:${ORANGE}}.pe em.cal{font-size:12.5px}
.ps{position:relative;display:grid;grid-template-columns:1fr 1fr 1fr;flex:1;min-height:0;background:rgba(0,0,0,.3);border-top:1px solid rgba(255,255,255,.06)}
.ps div{display:flex;flex-direction:column;justify-content:center;gap:1px;padding:0 10px;border-left:1px solid rgba(255,255,255,.07);line-height:1.15}.ps div:first-child{border-left:0}
.ps small{display:block;font-size:9px;color:rgba(255,255,255,.45);letter-spacing:.1em}.ps b{font-weight:700;font-size:16px}
.mid{display:flex;flex-direction:column;gap:10px;min-height:0}
.chips{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.ch{display:flex;align-items:center;gap:10px;padding:10px 12px}
.ch small{display:block;font-size:10.5px;color:rgba(255,255,255,.5)}.ch b{font-weight:700;font-size:16px}
.ch svg{width:22px;height:22px}
.mthumb{width:28px;height:28px;border-radius:6px;object-fit:cover}
.host{display:flex;align-items:center;gap:12px;padding:10px 14px}
.host small{display:block;font-size:11px;color:rgba(255,255,255,.5)}.host .nick{font-size:22px}
.host .hn{flex:1;min-width:0}.host .hr{font-size:11px;color:rgba(255,255,255,.5);text-align:right;line-height:1.35}
.elo{padding:10px 14px 9px}
.er{display:flex;justify-content:space-between;align-items:baseline;font-size:18px;font-weight:800;font-style:italic}
.er span{font-size:13px;letter-spacing:.06em;color:rgba(255,255,255,.75)}
.eb{display:flex;height:8px;border-radius:4px;overflow:hidden;margin-top:8px;background:rgba(255,255,255,.06)}
.ec{font-size:10.5px;color:rgba(255,255,255,.45);text-align:center;margin-top:6px}
.map{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:12px;min-height:0;position:relative;overflow:hidden}
.map .lab{font-size:11px;color:rgba(255,255,255,.55);letter-spacing:.3em}
.mimg{width:88%;flex:1;min-height:0;margin:10px 0 8px;border-radius:12px;background-size:cover;background-position:center;border:1px solid rgba(255,255,255,.12);box-shadow:0 12px 30px rgba(0,0,0,.55)}
.mname{font-weight:900;font-style:italic;font-size:34px;line-height:1}
.msub{font-size:12.5px;color:rgba(255,255,255,.5);margin-top:6px}
.foot{padding:12px 24px 14px;font-size:11.5px}`;
  const body = `
<div class="head"><div><div class="lab kick">Ranked match</div><div class="title">${esc(d.league)} <span>#${d.id}</span></div></div>${BRAND}</div>
<div class="grid">
  ${team('ct', d.ct, d.ctWr, aCt)}
  <div class="mid">
    <div class="chips">
      <div class="ch panel">${ICON.swords}<div><small>Формат</small><b>5 × 5 · BO1</b></div></div>
      <div class="ch panel">${slug ? `<img class="mthumb" src="${base}maps/${slug}-s.webp" alt="">` : ''}<div><small>Карта</small><b>${esc(d.map || '—')}</b></div></div>
      <div class="ch panel"><img src="${base}card/league-${d.league === 'Default' ? 'default' : 'qual'}.png" style="width:30px;height:30px;margin:-4px" alt=""><div><small>Лига</small><b>${esc(d.league)}</b></div></div>
      <div class="ch panel">${ICON.clock}<div><small>На подключение</small><b>5 минут</b></div></div>
    </div>
    <div class="host panel">${avatar(base, d.host.avatar, 52)}<div class="hn"><small>Хост матча</small><div class="nick"${d.host.tag ? ' style="font-size:18px"' : ''}>${nickHtml(d.host.nick, d.host.nc, d.host.tag, d.host.tc)}</div></div><div class="hr">Хост создаёт<br>лобби в игре</div></div>
    <div class="elo panel"><div class="er"><b style="color:${CT}">${aCt}</b><span>TEAM ELO</span><b style="color:${TT}">${aT}</b></div>
      <div class="eb"><div style="width:${(aCt / sum) * 100}%;background:linear-gradient(90deg,#3F6FE0,${CT})"></div><div style="width:2px;background:#09090B"></div><div style="flex:1;background:linear-gradient(90deg,${TT},${ORANGE2})"></div></div>
      <div class="ec">Средний рейтинг команд</div></div>
    <div class="map panel"><div class="lab">Selected map</div>
      ${slug ? `<div class="mimg" style="background-image:url(${base}maps/${slug}.webp)"></div>` : '<div style="flex:1"></div>'}
      <div class="mname">${esc(d.map || '—')}</div><div class="msub">Игра до 13 раундов · BO1</div></div>
  </div>
  ${team('t', d.t, d.tWr, aT)}
</div>
<div class="foot"><span>Стартовые стороны · Подключайтесь к лобби хоста</span>${FOOT_BRAND}</div>`;
  return page(base, RANKED_SIZE, css, body);
}

/* ---------------- История игр: the registered result ---------------- */

export interface ResultPlayer {
  nick: string;
  side: 'ct' | 't'; // side the player STARTED on
  k: number; a: number; d: number;
  rating: number;
  elo: number; // after the match
  calib: boolean; // still calibrating: level and ELO hidden
  delta: number | null; // ELO change, null for demo players
  mvp: boolean;
  nc?: string;
  tag?: string;
  tc?: string;
  banner?: number; // equipped banner index
  bpos?: number; // its horizontal focus, %
}

export interface ResultData {
  id: number;
  league: string;
  map: string;
  winner: 'ct' | 't'; // side the winners STARTED on
  score: [number, number] | null; // winners, losers
  players: ResultPlayer[];
}

export const RESULT_SIZE: CardSize = { width: 1110, height: 844, scale: 1.8 };

/** Simple rating: kills, assists and survival per round; an average player is about 1.00. */
export function ratingOf(k: number, a: number, d: number, rounds: number): number {
  const r = Math.max(1, rounds);
  const v = (k / r / 0.68) * 0.6 + (a / r / 0.2) * 0.1 + (Math.max(0, r - d) / r / 0.32) * 0.3;
  return Math.round(v * 100) / 100;
}

/** The MVP of a match: the best rating of all ten, whoever won (30.12, owner); then the better K/D, then more kills. The key of his seat. */
export function mvpOf(seats: { key: string; k: number; a: number; d: number }[], rounds: number): string | null {
  const kd = (p: { k: number; d: number }) => p.k / Math.max(1, p.d), rt = new Map(seats.map((p) => [p.key, ratingOf(p.k, p.a, p.d, rounds)]));
  return seats.slice().sort((x, y) => rt.get(y.key)! - rt.get(x.key)! || kd(y) - kd(x) || y.k - x.k)[0]?.key ?? null;
}

export function resultCard(base: string, d: ResultData): string {
  // The table shows teams by their sides in the second half, as the in-game scoreboard does:
  // the team that started as T plays the second half as CT, and the other way round.
  const half2 = (p: ResultPlayer) => (p.side === 'ct' ? 't' : 'ct');
  const winH2 = d.winner === 'ct' ? 't' : 'ct';
  const sc = d.score;
  const ctScore = sc ? (winH2 === 'ct' ? sc[0] : sc[1]) : null;
  const tScore = sc ? (winH2 === 't' ? sc[0] : sc[1]) : null;
  const mvp = d.players.find((p) => p.mvp);
  const slug = mapSlug(d.map);
  // Demo players have no ELO change but do have a level; real players in calibration show the lock.
  const hidden = (p: ResultPlayer) => p.calib;
  const sub = (p: ResultPlayer) => (p.delta == null ? '<span class="dm">Демо-игрок</span>'
    : p.calib ? '<span class="dm">Калибровка</span>'
      : `<span style="color:${p.delta >= 0 ? '#3BD27A' : '#FF5A6A'}">${p.delta >= 0 ? '+' : '−'}${Math.abs(p.delta)} ELO</span>`);
  const table = (h2: 'ct' | 't') => {
    // Scoreboard order: the top fragger first, the lowest last (by rating, then kills).
    const list = d.players.filter((p) => half2(p) === h2).sort((x, y) => y.rating - x.rating || y.k - x.k || x.d - y.d);
    const tint = h2 === 'ct' ? 'rgba(111,162,255,.10)' : 'rgba(255,154,74,.09)';
    return `<div class="tb"><div class="tr hd"><div class="pl">Игрок</div><div>K</div><div>A</div><div>D</div><div>K/D</div><div>RTG</div></div>
      ${list.map((p) => `<div class="tr row${p.mvp ? ' mv' : ''}">${p.banner != null && p.banner >= 0 ? `<div class="rban" style="background-image:url(${bannerPic(base, p.banner)});background-position:${Math.round(p.bpos ?? 70)}% center"></div>` : ''}<div class="pl">${lvlImg(base, p.elo, hidden(p), 52, d.league)}<div class="pn"><div class="nick">${nickHtml(p.nick, p.nc, p.tag, p.tc)}${p.mvp ? ' <i class="st">★</i>' : ''}</div><div class="ps">${sub(p)}</div></div></div>
        <div class="nums" style="background:${tint}"><div style="color:#9DBBFF${p.k > 99 ? ';font-size:15px' : ''}">${p.k}</div><div>${p.a}</div><div style="color:#FF7F8E">${p.d}</div><div${p.k / Math.max(1, p.d) >= 10 ? ' style="font-size:15px"' : ''}>${(p.k / Math.max(1, p.d)).toFixed(2)}</div><div class="rt"${p.rating >= 10 ? ' style="font-size:15px"' : ''}>${p.rating.toFixed(2)}</div></div></div>`).join('')}</div>`;
  };
  const css = `
.head{display:flex;justify-content:space-between;align-items:flex-start;padding:22px 24px 0;gap:14px}
.kick{font-size:12px;color:${ORANGE};letter-spacing:.3em}
.title{font-weight:900;font-style:italic;font-size:46px;line-height:1.05;margin-top:4px;white-space:nowrap}
.title span{color:rgba(255,255,255,.35)}
.brand b{font-size:26px}.brand i{font-size:11px}
.chips{display:flex;gap:8px;margin-top:6px}
.ch{display:flex;align-items:center;gap:8px;padding:8px 12px 8px 10px}
.ch small{display:block;font-size:10px;color:rgba(255,255,255,.5)}.ch b{font-weight:700;font-size:15px;white-space:nowrap}
.ch svg{width:20px;height:20px}
.mthumb{width:26px;height:26px;border-radius:6px;object-fit:cover}
.score{margin:16px 20px 0;height:84px;border-radius:14px;display:grid;grid-template-columns:1fr 190px 1fr;overflow:hidden;border:1px solid rgba(255,255,255,.09);background:linear-gradient(90deg,rgba(111,162,255,.24),rgba(111,162,255,.05) 46%,rgba(255,154,74,.05) 54%,rgba(255,154,74,.24))}
.sc{display:flex;align-items:center;gap:12px;padding:0 18px}
.sc.r{justify-content:flex-end;text-align:right}
.chip{font-family:'Chakra',sans-serif;font-weight:700;font-size:13px;border:1px solid rgba(255,255,255,.25);border-radius:7px;padding:4px 8px;letter-spacing:.06em;background:rgba(0,0,0,.25)}
.tn{font-weight:900;font-style:italic;font-size:23px;letter-spacing:.01em;white-space:nowrap}
.ts{font-family:'ExoL','ExoC',sans-serif;font-weight:700;font-size:12px;letter-spacing:.12em;margin-top:4px;white-space:nowrap}
.mid{display:flex;flex-direction:column;align-items:center;justify-content:center}
.mid small{font-size:10px;color:rgba(255,255,255,.55);letter-spacing:.24em}
.mid b{font-weight:900;font-style:italic;font-size:50px;line-height:1;margin-top:3px}
.mid b i{font-style:italic;color:rgba(255,255,255,.4);margin:0 2px}
.tabs{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:12px 20px 0}
.tb{display:flex;flex-direction:column;gap:7px;min-height:0}
.tr{display:grid;grid-template-columns:1fr 225px;align-items:center}
.tr.hd{grid-template-columns:1fr repeat(5,45px);font-size:10.5px;font-weight:700;color:rgba(255,255,255,.55);padding:0 0 0 12px;text-transform:uppercase;letter-spacing:.06em}
.tr.hd>div:not(.pl){text-align:center}
.row{flex:1;min-height:0;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);overflow:hidden;position:relative}
.rban{position:absolute;left:0;top:0;bottom:0;width:calc(100% - 225px);background-size:cover;opacity:.6;-webkit-mask-image:linear-gradient(90deg,transparent 15%,#000 75%);mask-image:linear-gradient(90deg,transparent 15%,#000 75%)}
.row .pl,.row .nums{position:relative}
.row.mv{border-color:rgba(255,122,51,.6);box-shadow:inset 0 0 0 1px rgba(255,122,51,.18)}
.pl{display:flex;align-items:center;gap:9px;padding-left:12px;min-width:0}
.pn{min-width:0}.pn .nick{font-size:19px;line-height:1.1}.st{color:#FFC53D;font-style:normal;font-size:15px}
.ps{font-size:12px;margin-top:2px;font-weight:700}.dm{color:rgba(255,255,255,.5);font-weight:600}
.nums{display:grid;grid-template-columns:repeat(5,45px);height:100%;align-items:center;text-align:center;font-weight:700;font-size:18px}
.nums .rt{color:#FFD27A}
.bot{display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:12px 20px 0}
.bp{height:104px;display:flex;align-items:center;padding:0 16px;gap:14px;position:relative;overflow:hidden}
.bp .mi{width:120px;height:70px;border-radius:10px;background-size:cover;background-position:center;border:1px solid rgba(255,255,255,.12);flex-shrink:0}
.bp small{font-size:10.5px;color:rgba(255,255,255,.55);letter-spacing:.2em}
.bp .big{font-weight:900;font-style:italic;font-size:30px;line-height:1.05}
.bp .rt2{margin-left:auto;text-align:right;font-size:13px;color:rgba(255,255,255,.6);line-height:1.5}
.mvs{margin-left:auto;display:flex}
.mvs div{padding:0 10px;border-left:1px solid rgba(255,255,255,.09);text-align:center}.mvs div:first-child{border-left:0}
.mvs small{display:block;font-size:9.5px;letter-spacing:.12em}.mvs b{font-weight:900;font-style:italic;font-size:24px}
.foot{padding:12px 24px 14px;font-size:11.5px}`;
  const sideLine = (h2: 'ct' | 't') => {
    const won = winH2 === h2;
    const start = h2 === 'ct' ? 'T' : 'CT';
    return `<div class="ts" style="color:${h2 === 'ct' ? CT : TT}">${won ? 'ПОБЕДА' : 'ПОРАЖЕНИЕ'} · СТАРТ ${start}</div>`;
  };
  const body = `
<div class="head"><div><div class="lab kick">Match results</div><div class="title">${esc(d.league)} <span>#${d.id}</span></div></div>
  <div class="chips"><div class="ch panel">${ICON.swords}<div><small>Формат</small><b>5 × 5</b></div></div>
    <div class="ch panel">${slug ? `<img class="mthumb" src="${base}maps/${slug}-s.webp" alt="">` : ''}<div><small>Карта</small><b>${esc(d.map || '—')}</b></div></div>
    <div class="ch panel"><img src="${base}card/league-${d.league === 'Default' ? 'default' : 'qual'}.png" style="width:28px;height:28px;margin:-4px" alt=""><div><small>Лига</small><b>${esc(d.league)}</b></div></div></div>
  ${BRAND}</div>
<div class="score">
  <div class="sc l"><span class="chip">CT</span><div><div class="tn">COUNTER-TERRORISTS</div>${sideLine('ct')}</div></div>
  <div class="mid"><small>СЧЁТ · CT : T</small><b>${ctScore ?? '—'}<i>:</i>${tScore ?? '—'}</b></div>
  <div class="sc r"><div><div class="tn">TERRORISTS</div>${sideLine('t')}</div><span class="chip">T</span></div>
</div>
<div class="tabs">${table('ct')}${table('t')}</div>
<div class="bot">
  <div class="bp panel">${slug ? `<div class="mi" style="background-image:url(${base}maps/${slug}.webp)"></div>` : ''}<div><small class="lab">Карта</small><div class="big">${esc(d.map || '—')}</div></div><div class="rt2">${esc(d.league)}<br>5 × 5 · BO1</div></div>
  <div class="bp panel">${mvp ? `${lvlImg(base, mvp.elo, hidden(mvp), 74, d.league)}<div style="min-width:0"><small class="lab" style="color:#FFC53D">★ MVP матча${mvp.tag ? `<br>${nickHtml('', undefined, mvp.tag, mvp.tc).trim()}` : ''}</small><div class="big nick" style="max-width:215px;font-size:${mvp.nick.length > 14 ? 19 : mvp.nick.length > 10 ? 23 : 28}px">${nickOnly(mvp.nick, mvp.nc)}</div></div>
    <div class="mvs"><div><small class="lab">RTG</small><b>${mvp.rating.toFixed(2)}</b></div><div><small class="lab">K/D</small><b>${(mvp.k / Math.max(1, mvp.d)).toFixed(2)}</b></div><div><small class="lab">K/A/D</small><b>${mvp.k}/${mvp.a}/${mvp.d}</b></div></div>` : ''}</div>
</div>
<div class="foot"><span>Стороны второй половины · K / A / D · изменение ELO</span>${FOOT_BRAND}</div>`;
  return page(base, RESULT_SIZE, css, body);
}

/* ---------------- Выигрыши: a case drop ---------------- */

export interface WinData {
  rarity: 'common' | 'rare' | 'epic' | 'legend';
  title: string;
  sub: string;
  img: string; // url
  kind: 'coin' | 'frame' | 'banner' | 'skin';
  pos?: number; // banner: horizontal focus, %
}

export const WIN_SIZE: CardSize = { width: 900, height: 750, scale: 4 / 3 };

export const RARITY: Record<WinData['rarity'], [string, string]> = {
  common: ['ОБЫЧНАЯ', '#A8B0C0'], rare: ['РЕДКАЯ', '#4A8CFF'], epic: ['ЭПИЧЕСКАЯ', '#A35CFF'], legend: ['ЛЕГЕНДАРНАЯ', '#FFB020'],
};

export function winCard(base: string, d: WinData): string {
  const [rn, rc] = RARITY[d.rarity] || RARITY.common;
  const imgCss = d.kind === 'banner' ? `width:400px;height:150px;border-radius:14px;object-fit:cover;object-position:${Math.round(d.pos ?? 70)}% center;border:1px solid rgba(255,255,255,.14);box-shadow:0 16px 40px rgba(0,0,0,.6)`
    : d.kind === 'frame' ? 'width:170px;height:170px;object-fit:contain'
      : d.kind === 'skin' ? 'width:330px;height:170px;object-fit:contain;filter:drop-shadow(0 14px 26px rgba(0,0,0,.6))'
        : 'width:236px;height:196px;object-fit:contain';
  const css = `
.head{display:flex;justify-content:space-between;align-items:flex-start;padding:40px 42px 0}
.kick{font-size:11px;color:${ORANGE};letter-spacing:.32em;opacity:.85}
.title{font-weight:900;font-style:italic;font-size:46px;line-height:1.05;margin-top:10px}
.line{height:1px;background:rgba(255,255,255,.07);margin:22px 42px 0}
.card{margin:22px 42px 0;height:400px;border-radius:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;overflow:hidden;
  background:radial-gradient(ellipse 60% 55% at 50% 38%,${rc}26,rgba(0,0,0,0) 70%),linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.015));border:1px solid rgba(255,255,255,.16)}
.card:before{content:'';position:absolute;left:0;right:0;top:0;height:3px;background:linear-gradient(90deg,transparent,${rc},transparent);opacity:.9}
.rar{font-size:11px;letter-spacing:.34em;color:${rc};font-family:'Chakra','ExoL','ExoC',sans-serif;font-weight:700}
.im{height:200px;display:flex;align-items:center;justify-content:center;margin:14px 0 10px}
.nm{font-weight:800;font-style:italic;font-size:32px;text-align:center;padding:0 30px}
.sb{font-size:14px;color:rgba(255,255,255,.55);margin-top:14px}
.fw{padding:0 42px 34px;margin-top:auto}.fw .foot{font-size:12px}
.fw .hr{height:1px;background:rgba(255,255,255,.07);margin-bottom:16px}`;
  const body = `
<div class="head"><div><div class="lab kick">Play · Earn · Collect</div><div class="title">ТВОЯ НАГРАДА</div></div>${BRAND}</div>
<div class="line"></div>
<div class="card"><div class="rar">${rn}</div><div class="im"><img src="${esc(d.img)}" style="${imgCss}" alt=""></div><div class="nm">${esc(d.title)}</div><div class="sb">${esc(d.sub)}</div></div>
<div class="fw"><div class="hr"></div><div class="foot"><span>Награды активируются через инвентарь</span>${FOOT_BRAND}</div></div>`;
  return page(base, WIN_SIZE, css, body);
}
