// «Игрок недели» and «Пати недели»: two posters of the week for the public group's chat (weekly.ts).
// The owner's choice of 28.12: the best map of the week behind, one huge number, the week by days. 1080 × 1920, so the winner can put it into his stories.
import { esc, fonts, levelOf, nickHtml } from './cards';

export interface WeekFace { nick: string; nc?: string; tag?: string; tc?: string; avatar: string | null; elo: number; cal?: boolean }
export interface WeekPlayer { dates: string; soon: string; till?: number; /* the last day that has come (an example in the middle of the week) */ p: WeekFace; d: number; days: (number | null)[]; map: string; n: number; w: number; kd: string; avg: string; next: { p: WeekFace; d: number }[] }
export interface WeekParty { dates: string; soon: string; m: { p: WeekFace; kd: string; avg: string; d: number }[]; w: number; l: number; each: number; map: string; next: { p: WeekFace[]; w: number; l: number; each: number }[] }
export const WEEK_SIZE = { width: 1080, height: 1920, scale: 1 }; // tall: for the winners' private chats, ready for stories
export const WEEK_WIDE = { width: 1600, height: 1200, scale: 1 }; // lying: for the group's chat, the shape of our match cards

const GR = '#3BE07E', RD = '#FF6B72', OR = '#FF7A33';
/** Which part of the map's picture stands in the tall poster. */
const POS: Record<string, string> = { zone7: '46.5%', sakura: '46%', dune: '66%', province: '66%', breeze: '78%', rust: '42%', sandstone: '30%' };
const DAYS = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС'];
export const signed = (n: number) => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n);

function face(base: string, f: WeekFace, size: number, border = 5): string {
  const r = Math.round(size * 0.18), st = `width:${size}px;height:${size}px;border-radius:${r}px;border:${border}px solid #fff;box-shadow:0 ${size / 12}px ${size / 5}px rgba(0,0,0,.6);flex-shrink:0;`;
  if (f.avatar) return `<img src="${esc(f.avatar)}" style="${st}object-fit:cover;display:block" alt="">`;
  return `<div style="${st}position:relative;background:#0B0B0C;display:flex;align-items:center;justify-content:center;overflow:hidden"><img src="${base}card/logo-w.png" style="position:absolute;width:84%;height:84%;opacity:.35" alt=""><span class="c" style="position:relative;font-size:${Math.round(size * 0.5)}px;color:#8E8E95">?</span></div>`;
}
const lvl = (base: string, f: WeekFace, s: number) => `<img src="${base}card/${f.cal ? 'lvl-cal' : 'lvl' + levelOf(f.elo)}.png" style="width:${s}px;height:${s}px;margin:${-Math.round(s * 0.12)}px;flex-shrink:0" alt="">`;
/** The width of a nick in Exo 900 italic is about .58 of its size per sign: the size that fits `max` pixels. */
const fit = (f: WeekFace, max: number, size: number, tag = true) => Math.min(size, Math.floor(max / (0.6 * (f.nick.length + (tag && f.tag ? f.tag.length + 2.4 : 0)))));
const name = (f: WeekFace, max: number, size: number, tag = true) => `<div class="i" style="font-size:${fit(f, max, size, tag)}px;line-height:1.12;letter-spacing:-.015em;white-space:nowrap">${nickHtml(f.nick, f.nc, tag ? f.tag : '', f.tc)}</div>`;

const WIDE_SHADE = 'linear-gradient(180deg,rgba(9,9,11,.86) 0,rgba(9,9,11,.30) 210px,rgba(9,9,11,.34) 480px,rgba(9,9,11,.86) 830px,#09090B 1010px),linear-gradient(90deg,rgba(9,9,11,.62),rgba(9,9,11,.10) 48%,rgba(9,9,11,.55))';
function page(base: string, map: string, title: string, dates: string, body: string, wide = false): string {
  const [W, H, pad, top] = wide ? [1600, 1200, 64, 54] : [1080, 1920, 70, 112];
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${fonts(base)}
*{box-sizing:border-box;margin:0;padding:0}html,body{width:${W}px;height:${H}px;overflow:hidden;background:#09090B}body{font-family:'ExoL','ExoC',sans-serif;color:#fff;position:relative;-webkit-font-smoothing:antialiased}
.a{position:absolute}.c{font-family:'Chakra','ExoL','ExoC',sans-serif;font-weight:700}.i{font-weight:900;font-style:italic}
.num{white-space:nowrap;line-height:.8;padding:30px 60px 40px 20px;background:linear-gradient(180deg,#fff 8%,#FFD9C2 42%,#FF7A33 66%,#FF4A00 92%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 18px 40px rgba(0,0,0,.75))}
.tag{background:#FF5500;padding:6px 26px 8px;transform:skewX(-10deg);letter-spacing:.04em}.l{font-size:25px;letter-spacing:.1em;color:rgba(255,255,255,.62)}</style></head><body>
<div class="a" style="left:0;right:0;top:0;height:${wide ? 1010 : 1240}px;${map ? `background:url(${base}maps/${map}.webp) ${wide ? '50% 40%/cover' : (POS[map] ?? '50%') + ' 50%/auto 1240px'};` : ''}filter:contrast(1.08)"></div>
<div class="a" style="inset:0;background:${wide ? WIDE_SHADE : 'linear-gradient(180deg,rgba(9,9,11,.90) 0,rgba(9,9,11,.62) 170px,rgba(9,9,11,.20) 380px,rgba(9,9,11,.30) 620px,rgba(9,9,11,.80) 960px,#09090B 1220px)'}"></div>
<div class="a" style="inset:0;background:radial-gradient(ellipse ${wide ? '60% 46% at 30% 62%' : '90% 30% at 50% 53%'},rgba(255,85,0,.30),transparent 70%)"></div><div class="a" style="inset:0;background:repeating-linear-gradient(115deg,rgba(255,255,255,.018) 0 3px,transparent 3px 16px)"></div>
<div class="a" style="left:${pad}px;right:${pad}px;top:${top}px;display:flex;justify-content:space-between;align-items:center"><div style="display:flex;align-items:center;gap:16px"><img src="${base}card/logo-w.png" style="width:74px" alt=""><div><div class="c" style="font-style:italic;font-size:38px;line-height:1;letter-spacing:.04em">CLUTCH</div><div class="c" style="font-size:17px;line-height:1;letter-spacing:.42em;color:#FF8A4A;margin-top:8px;text-shadow:0 1px 8px rgba(0,0,0,.8)">FACEIT</div></div></div><div style="text-align:right"><div class="i" style="font-size:52px;line-height:1">${title}</div><div class="c" style="font-size:27px;color:rgba(255,255,255,.8);margin-top:10px;letter-spacing:.04em">${esc(dates)}</div></div></div>
${body}</body></html>`;
}

/** The week's ELO as a line, a point a day. */
function chart(days: (number | null)[], y0: number, h: number, x0 = 70, step = 129.5, till = 6): string {
  let e = 0;
  const end = till + 1, P = [0, ...days.slice(0, end).map((x) => (e += x ?? 0))], mn = Math.min(...P), mx = Math.max(...P), X = (i: number) => x0 + i * step, Y = (v: number) => y0 + h - ((v - mn) / (mx - mn || 1)) * h;
  const L = P.map((v, i) => `${i ? 'L' : 'M'}${X(i)} ${Y(v).toFixed(1)}`).join('');
  return `<svg class="a" style="left:0;top:0" width="1600" height="1920"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF5500" stop-opacity=".40"/><stop offset="1" stop-color="#FF5500" stop-opacity="0"/></linearGradient></defs><path d="${L}L${X(end)} ${y0 + h + 50}L${X(0)} ${y0 + h + 50}Z" fill="url(#g)"/><path d="${L}" fill="none" stroke="${OR}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>${P.map((v, i) => (i ? `<circle cx="${X(i)}" cy="${Y(v).toFixed(1)}" r="${i === end ? 15 : 9}" fill="${i === end ? '#fff' : '#09090B'}" stroke="${OR}" stroke-width="6"/>` : '')).join('')}</svg>` +
    days.map((x, i) => `<div class="a c" style="left:${X(i + 1) - 60}px;width:120px;top:${y0 + h + 62}px;text-align:center;font-size:25px;color:rgba(255,255,255,.6)">${DAYS[i]}<div style="font-size:27px;margin-top:4px;color:${x == null ? 'rgba(255,255,255,.3)' : x > 0 ? GR : x < 0 ? RD : '#fff'}">${x == null ? '—' : signed(x)}</div></div>`).join('');
}

/** Nobody else to name: when the next ones come out. */
const soon = (t: string, y: number) => `<div class="a" style="left:70px;right:70px;top:${y}px;border-top:2px solid rgba(255,255,255,.14);padding-top:26px"><div class="c l">СЛЕДУЮЩИЕ ИТОГИ</div><div class="i" style="font-size:52px;margin-top:14px">${esc(t)}</div></div>`;

/* The big number: neighbours stand .022 em apart by their real outlines (measured on Exo 2 900 italic, thousandths of an em), so no two digits run into each other. */
const GL = '+−–0123456789';
const ADV = [520, 569, 532, 656, 469, 590, 571, 653, 559, 604, 548, 634, 605];
const KERN = [[-18, -38, -38, -28, -100, -33, -100, -3, -50, -28, -100, -26, -38],
  [-39, -59, -59, -52, -100, -49, -44, -24, -49, -49, -100, -47, -62],
  [-38, -58, -60, -55, -100, -48, -43, -23, -48, -53, -100, -45, -70],
  [-24, -44, -44, -39, -47, -37, -32, -9, -37, -37, -54, -32, -47],
  [-64, -84, -87, -72, -39, -69, -67, -49, -72, -74, -57, -72, -67],
  [-38, -58, -56, -50, -36, -28, -28, -21, -28, -53, -48, -38, -46],
  [-34, -54, -51, -54, -39, -29, -26, -16, -34, -49, -51, -34, -49],
  [-13, -33, -31, -33, -73, -16, -13, 4, -18, -28, -83, -18, -41],
  [-25, -45, -42, -45, -17, -25, -20, -7, -27, -40, -35, -25, -47],
  [-22, -42, -39, -39, -52, -27, -22, -4, -29, -37, -70, -27, -49],
  [-59, -84, -100, -24, 21, -19, -26, -96, -34, -36, 6, -26, -9],
  [-47, -67, -65, -57, -45, -37, -37, -29, -39, -62, -57, -47, -55],
  [-28, -48, -48, -38, -43, -43, -38, -13, -43, -38, -48, -38, -40]];
/** The number at the largest size that fits `width`, its feet on the line `foot` (the digits fill .10 … .80 of the box's font size). */
function big(t: string, left: number, foot: number, width: number, max: number): { html: string; size: number; right: number } {
  const ch = [...t], at = ch.map((c) => GL.indexOf(c)), k = at.map((x, i) => (i ? KERN[at[i - 1]][x] / 1000 : 0));
  const w = at.reduce((n, x, i) => n + ADV[x] / 1000 + k[i], 0), size = Math.min(max, Math.floor(width / w));
  return { size, right: left + 20 + Math.round(w * size), html: `<div class="a i num" style="left:${left}px;top:${Math.round(foot - 30 - 0.8 * size)}px;font-size:${size}px">${ch.map((c, i) => `<span style="margin-left:${k[i].toFixed(3)}em">${c}</span>`).join('')}</div>` };
}
const word = (n: number, a: string, b: string, c: string) => (n % 10 === 1 && n % 100 !== 11 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? b : c);


export function weekPlayerCard(base: string, d: WeekPlayer): string {
  const N = big(signed(d.d), 34, 1042, 930, 510), st = (v: string, l: string) => `<div><div class="i" style="font-size:92px;line-height:1;letter-spacing:-.03em">${v}</div><div class="c l" style="margin-top:10px">${l}</div></div>`;
  return page(base, d.map, 'ИГРОК НЕДЕЛИ', d.dates, `
<div class="a" style="left:70px;right:60px;top:276px;display:flex;align-items:center;gap:36px">${face(base, d.p, 270, 6)}<div style="min-width:0;filter:drop-shadow(0 4px 14px rgba(0,0,0,.7))">${name(d.p, 610, 92)}<div style="display:flex;align-items:center;gap:22px;margin-top:18px">${lvl(base, d.p, 128)}<div><div class="i" style="font-size:60px;line-height:1">${d.p.elo}</div><div class="c l" style="color:rgba(255,255,255,.8);margin-top:6px">ELO СЕЙЧАС</div></div></div></div></div>
${N.html}<div class="a c tag" style="right:70px;top:${Math.min(594, Math.round(1042 - 0.7 * N.size - 82))}px;font-size:58px">ELO</div>
${chart(d.days, 1096, 116, 70, 129.5, d.till)}
<div class="a" style="left:70px;right:70px;top:1372px;display:flex;justify-content:space-between;gap:18px;border-top:2px solid rgba(255,255,255,.14);padding-top:32px">${st(String(d.n), word(d.n, 'МАТЧ', 'МАТЧА', 'МАТЧЕЙ'))}${st(Math.round((d.w / Math.max(1, d.n)) * 100) + '%', 'ПОБЕД')}${st(d.kd, 'K/D')}${st(d.avg, 'AVG')}</div>
${d.next.length ? `<div class="a" style="left:70px;right:70px;top:1590px;border-top:2px solid rgba(255,255,255,.14);padding-top:26px"><div class="c l">СЛЕДОМ ЗА НИМ</div><div style="display:flex;gap:28px;margin-top:20px">${d.next.slice(0, 2).map((x, i) => `<div style="flex:1;min-width:0;display:flex;align-items:center;gap:20px"><div class="i" style="font-size:64px;line-height:1;color:rgba(255,255,255,.4)">${i + 2}</div>${face(base, x.p, 104, 3)}<div style="min-width:0">${name(x.p, 236, 42, false)}<div class="c" style="font-size:32px;line-height:1.1;color:${GR}">${signed(x.d)}</div></div></div>`).join('')}</div></div>` : soon(d.soon, 1600)}`);
}

export function weekPartyCard(base: string, d: WeekParty): string {
  const n = d.m.length, t = `${d.w}–${d.l}`, N = big(t, 44, 1052, 930, 490), w = n > 2 ? 300 : 400, s = n > 2 ? 250 : 280;
  const cell = (v: string, l: string, c = '#fff') => `<div style="flex:1 1 auto;border-left:5px solid #FF5500;padding:2px 0 2px 22px"><div class="i" style="font-size:72px;line-height:1;letter-spacing:-.02em;white-space:nowrap;color:${c}">${v}</div><div class="c l" style="font-size:24px;letter-spacing:.07em;margin-top:10px">${l}</div></div>`;
  return page(base, d.map, 'ПАТИ НЕДЕЛИ', d.dates, `
<div class="a" style="left:40px;right:40px;top:270px;display:flex;justify-content:center;gap:${n > 2 ? 24 : 50}px">${d.m.map((x) => `<div style="width:${w}px;display:flex;flex-direction:column;align-items:center;text-align:center;filter:drop-shadow(0 4px 14px rgba(0,0,0,.6))">${face(base, x.p, s, 6)}<div style="margin-top:20px">${name(x.p, w - 6, n > 2 ? 50 : 62, false)}</div></div>`).join('')}</div>
${N.html}<div class="a c tag" style="right:70px;top:640px;font-size:54px">ВМЕСТЕ</div>
<div class="a" style="left:70px;right:70px;top:1122px;display:flex;gap:26px">${cell(signed(d.each), 'ELO НА КАЖДОГО', GR)}${cell(Math.round((d.w / Math.max(1, d.w + d.l)) * 100) + '%', 'ПОБЕД')}${cell(String(d.w + d.l), word(d.w + d.l, 'МАТЧ', 'МАТЧА', 'МАТЧЕЙ'))}</div>
<div class="a" style="left:70px;right:70px;top:1290px;border-top:2px solid rgba(255,255,255,.14);padding-top:22px"><div class="c l" style="display:grid;grid-template-columns:1fr 150px 150px 170px;text-align:right"><span style="text-align:left">СОСТАВ</span><span>K/D</span><span>AVG</span><span>ELO</span></div>${d.m.map((x) => `<div style="display:grid;grid-template-columns:1fr 150px 150px 170px;align-items:center;text-align:right;height:${n > 2 ? 78 : 104}px;font-weight:700;font-size:42px"><div style="display:flex;align-items:center;gap:18px;text-align:left;min-width:0">${lvl(base, x.p, n > 2 ? 82 : 100)}${name(x.p, 360, 46)}</div><span>${x.kd}</span><span>${x.avg}</span><span style="color:${x.d >= 0 ? GR : RD}">${signed(x.d)}</span></div>`).join('')}</div>
${d.next.length ? `<div class="a" style="left:70px;right:70px;top:1622px;border-top:2px solid rgba(255,255,255,.14);padding-top:24px"><div class="c l">ВТОРЫЕ</div><div style="display:flex;align-items:center;gap:24px;margin-top:18px"><div style="display:flex">${d.next[0].p.map((x, i) => `<div style="margin-left:${i ? -22 : 0}px">${face(base, x, 96, 3)}</div>`).join('')}</div><div style="flex:1;min-width:0"><div class="i" style="font-size:${Math.min(42, Math.floor(480 / (0.58 * d.next[0].p.map((x) => x.nick).join(' + ').length)))}px;white-space:nowrap">${d.next[0].p.map((x) => nickHtml(x.nick, x.nc)).join(' + ')}</div></div><div class="i" style="font-size:52px">${d.next[0].w}–${d.next[0].l}</div><div class="c" style="font-size:36px;color:${GR}">${signed(d.next[0].each)}</div></div></div>` : soon(d.soon, 1640)}`);
}

/* ---------- the same two, lying ---------- */

const stat = (v: string, l: string, size = 84, c = '#fff') => `<div style="flex:1"><div class="i" style="font-size:${size}px;line-height:1;letter-spacing:-.03em;white-space:nowrap;color:${c}">${v}</div><div class="c l" style="font-size:24px;margin-top:8px">${l}</div></div>`;
const line = (y: number, body: string) => `<div class="a" style="left:64px;right:64px;top:${y}px;border-top:2px solid rgba(255,255,255,.14);padding-top:26px;display:flex;align-items:center;gap:26px">${body}</div>`;
const soonW = (t: string) => line(1040, `<span class="c l">СЛЕДУЮЩИЕ ИТОГИ</span><span class="i" style="font-size:46px;line-height:96px">${esc(t)}</span>`);

export function weekPlayerWide(base: string, d: WeekPlayer): string {
  const N = big(signed(d.d), 40, 846, 850, 440);
  return page(base, d.map, 'ИГРОК НЕДЕЛИ', d.dates, `
<div class="a" style="left:64px;top:190px;display:flex;align-items:center;gap:34px">${face(base, d.p, 236, 6)}<div style="filter:drop-shadow(0 4px 14px rgba(0,0,0,.7))">${name(d.p, 1000, 104)}<div style="display:flex;align-items:center;gap:20px;margin-top:14px">${lvl(base, d.p, 116)}<div><div class="i" style="font-size:54px;line-height:1">${d.p.elo}</div><div class="c l" style="font-size:22px;color:rgba(255,255,255,.8);margin-top:6px">ELO СЕЙЧАС</div></div></div></div></div>
${N.html}<div class="a c tag" style="left:${N.right - 130}px;top:${Math.round(846 - 0.7 * N.size - 88)}px;font-size:50px">ELO</div>
${chart(d.days, 560, 150, 930, 82, d.till)}
<div class="a" style="left:64px;right:64px;top:868px;display:flex;gap:18px;border-top:2px solid rgba(255,255,255,.14);padding-top:26px">${stat(String(d.n), word(d.n, 'МАТЧ', 'МАТЧА', 'МАТЧЕЙ'))}${stat(Math.round((d.w / Math.max(1, d.n)) * 100) + '%', 'ПОБЕД')}${stat(d.kd, 'K/D')}${stat(d.avg, 'AVG')}</div>
${d.next.length ? line(1040, `<span class="c l" style="width:200px">СЛЕДОМ<br>ЗА НИМ</span>` + d.next.slice(0, 2).map((x, i) => `<div style="flex:1;min-width:0;display:flex;align-items:center;gap:20px"><div class="i" style="font-size:60px;line-height:1;color:rgba(255,255,255,.4)">${i + 2}</div>${face(base, x.p, 96, 3)}<div style="min-width:0;flex:1">${name(x.p, 330, 46, false)}</div><div class="i" style="font-size:46px;color:${GR};margin-right:24px">${signed(x.d)}</div></div>`).join('')) : soonW(d.soon)}`, true);
}

export function weekPartyWide(base: string, d: WeekParty): string {
  const n = d.m.length, t = `${d.w}–${d.l}`, N = big(t, 40, 846, 765, 440), s = n > 2 ? 210 : 230, rowH = n > 2 ? 92 : 112;
  return page(base, d.map, 'ПАТИ НЕДЕЛИ', d.dates, `
<div class="a" style="left:64px;right:64px;top:184px;display:flex;gap:${n > 2 ? 34 : 60}px">${d.m.map((x) => `<div style="flex:1;min-width:0;display:flex;align-items:center;gap:${n > 2 ? 20 : 28}px;filter:drop-shadow(0 4px 14px rgba(0,0,0,.6))">${face(base, x.p, s, 6)}<div style="min-width:0">${name(x.p, n > 2 ? 230 : 440, n > 2 ? 50 : 74, false)}<div style="display:flex;align-items:center;gap:12px;margin-top:10px">${lvl(base, x.p, 84)}<span class="i" style="font-size:42px">${x.p.elo}</span></div></div></div>`).join('')}</div>
${N.html}<div class="a c tag" style="left:${N.right - 232}px;top:${Math.round(846 - 0.7 * N.size - 82)}px;font-size:46px">ВМЕСТЕ</div>
<div class="a" style="left:880px;right:64px;top:${n > 2 ? 500 : 530}px"><div class="c l" style="display:grid;grid-template-columns:1fr 104px 104px 124px;text-align:right;font-size:22px;padding-bottom:10px;border-bottom:2px solid rgba(255,255,255,.16)"><span style="text-align:left">СОСТАВ</span><span>K/D</span><span>AVG</span><span>ELO</span></div>${d.m.map((x) => `<div style="display:grid;grid-template-columns:1fr 104px 104px 124px;align-items:center;text-align:right;height:${rowH}px;font-weight:700;font-size:38px;border-bottom:2px solid rgba(255,255,255,.08)"><div style="text-align:left;min-width:0">${name(x.p, 310, 40)}</div><span>${x.kd}</span><span>${x.avg}</span><span style="color:${x.d >= 0 ? GR : RD}">${signed(x.d)}</span></div>`).join('')}</div>
<div class="a" style="left:64px;right:64px;top:868px;display:flex;gap:18px;border-top:2px solid rgba(255,255,255,.14);padding-top:26px">${stat(signed(d.each), 'ELO НА КАЖДОГО', 84, GR)}${stat(Math.round((d.w / Math.max(1, d.w + d.l)) * 100) + '%', 'ПОБЕД')}${stat(String(d.w + d.l), word(d.w + d.l, 'МАТЧ', 'МАТЧА', 'МАТЧЕЙ') + ' ВМЕСТЕ')}</div>
${d.next.length ? line(1040, `<span class="c l" style="width:160px">ВТОРЫЕ</span><div style="display:flex">${d.next[0].p.map((x, i) => `<div style="margin-left:${i ? -22 : 0}px">${face(base, x, 96, 3)}</div>`).join('')}</div><div class="i" style="flex:1;font-size:${Math.min(48, Math.floor(760 / (0.58 * d.next[0].p.map((x) => x.nick).join(' + ').length)))}px;white-space:nowrap">${d.next[0].p.map((x) => nickHtml(x.nick, x.nc)).join(' + ')}</div><div class="i" style="font-size:52px">${d.next[0].w}–${d.next[0].l}</div><div class="i" style="font-size:46px;color:${GR}">${signed(d.next[0].each)}</div>`) : soonW(d.soon)}`, true);
}
