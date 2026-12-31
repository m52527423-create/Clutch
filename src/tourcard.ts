// The pictures of a tournament for the group: the poster of the announcement, the bracket at the start, the champion. Browser Run draws them
// (tourbot.ts, postTour), the look follows the page of the site («1 · Классика», the owner's pick of 31.12): the map on top, Russo One, orange lines.
import type { CardSize } from './cards';
import { esc, MAPS } from './cards';
import * as T from './tour';
import type { TMatch } from './tour';
import type { Tour } from './tourhub';

export interface CardTour { teams: { id: number; name: string; av: string | null; who: { nick: string; av: string | null }[] }[]; top: number[] }
export const TOUR_SIZE: CardSize = { width: 1600, height: 1000, scale: 1 };
const slug = (i: number) => Object.keys(MAPS).find((k) => MAPS[k] === T.TOUR_MAPS[i]) ?? 'sandstone';
const MON = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
const day = (ts: number) => { const d = new Date(ts + 3 * 3600_000); return `${d.getUTCDate()} ${MON[d.getUTCMonth()]}`; }, hour = (ts: number) => new Date(ts + 3 * 3600_000).toISOString().slice(11, 16);
const word = (n: number, a: string, b: string, c: string) => { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 12 || h > 14) ? b : c; };

function page(base: string, map: number, body: string, shade: string): string {
  const f = (fam: string, file: string, w: number) => ['latin', 'cyrillic'].map((k) => `@font-face{font-family:'${fam}';src:url(${base}card/fonts/${file}-${k}-${w}-normal.woff2) format('woff2');font-weight:${w};font-display:block;unicode-range:${k === 'latin' ? 'U+0000-02FF,U+2000-20CF,U+2100-22FF' : 'U+0400-04FF,U+2116'}}`).join('');
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${f('Russo One', 'russo-one', 400)}${f('Exo 2', 'exo-2', 500)}${f('Exo 2', 'exo-2', 700)}${f('Exo 2', 'exo-2', 800)}
*{box-sizing:border-box;margin:0;padding:0}html,body{width:1600px;height:1000px;overflow:hidden;background:#0B0B0C}body{position:relative;font:500 26px/1.3 'Exo 2',sans-serif;color:#F4F4F6;-webkit-font-smoothing:antialiased}
.a{position:absolute}.r{font-family:'Russo One',sans-serif;font-weight:400}.pill{display:inline-flex;align-items:center;height:62px;padding:0 26px;border-radius:16px;background:rgba(255,255,255,.12);font-weight:700;font-size:30px;white-space:nowrap}
.av{display:block;object-fit:cover;background:#1A1A1D;flex:none}</style></head><body>
<div class="a" style="inset:0;background:url(${base}maps/${slug(map)}.webp) center/cover"></div><div class="a" style="inset:0;background:${shade}"></div>
<div class="a" style="left:64px;top:44px;display:flex;align-items:center;gap:14px"><img src="${base}card/logo-w.png" style="width:62px;height:62px;object-fit:contain" alt=""><span class="r" style="font-size:30px">Clutch Faceit</span></div>${body}</body></html>`;
}
const face = (base: string, av: string | null, s: number, r = Math.round(s * 0.16)) => (av ? `<img class="av" src="${esc(av)}" style="width:${s}px;height:${s}px;border-radius:${r}px" alt="">` : `<span class="av" style="width:${s}px;height:${s}px;border-radius:${r}px;display:flex;align-items:center;justify-content:center"><img src="${base}card/logo-w.png" style="width:64%;opacity:.5" alt=""></span>`);
const fit = (s: string, w: number, max: number) => Math.min(max, Math.floor(w / ([...s].length * 0.66)));

export function openCard(base: string, t: Tour): string {
  const c = t.cfg, S = fit(c.title, 1440, 132);
  return page(base, c.map, `<img class="a" src="${base}img/cupf_l.webp" style="right:40px;top:120px;width:620px;height:620px;object-fit:contain;filter:drop-shadow(0 30px 60px rgba(0,0,0,.7))" alt="">
<div class="a" style="left:64px;top:190px;width:900px"><span class="pill r" style="background:#FF5500;font-size:32px">Открыта запись</span><div style="display:flex;gap:14px;margin-top:22px"><span class="pill">${c.size}×${c.size}</span><span class="pill">${c.slots} ${word(c.slots, 'команда', 'команды', 'команд')}</span></div><div style="margin-top:14px"><span class="pill">${T.FMT_NAME[c.fmt]}</span></div>${c.prize ? `<div style="margin-top:14px"><span class="pill" style="background:rgba(255,197,61,.2);color:#FFD977;height:auto;min-height:62px;padding:12px 26px;white-space:normal">Приз: ${esc(c.prize)}</span></div>` : ''}</div>
<div class="a r" style="left:64px;right:64px;bottom:170px;font-size:${S}px;line-height:1.06">${esc(c.title)}</div>
<div class="a" style="left:64px;right:64px;bottom:62px;display:flex;align-items:baseline;gap:26px;font-size:38px;font-weight:700"><span class="r" style="font-size:52px;color:#FF7A33">${day(c.start)}, ${hour(c.start)}</span><span>по Москве, заявки в боте Clutch</span></div>`,
  'linear-gradient(90deg,rgba(8,8,10,.9),rgba(8,8,10,.45) 60%,rgba(8,8,10,.7)),linear-gradient(180deg,rgba(8,8,10,.35),rgba(8,8,10,.1) 40%,rgba(8,8,10,.95) 88%)');
}

const HEAD = (t: Tour, right: string) => `<div class="a" style="right:64px;top:44px;height:62px;display:flex;align-items:center;font-size:30px;font-weight:700;color:#E2E2E7">${esc(right)}</div><div class="a r" style="left:64px;right:64px;top:128px;font-size:${fit(t.cfg.title, 1472, 58)}px;line-height:1.1;white-space:nowrap">${esc(t.cfg.title)}</div>`;
export function gridCard(base: string, t: Tour, d: CardTour): string {
  const S = t.S!, by = new Map(d.teams.map((x) => [x.id, x])), X = (id: number) => by.get(id), n = d.teams.length, shade = 'linear-gradient(180deg,rgba(8,8,10,.62),rgba(8,8,10,.9) 32%,rgba(8,8,10,.95))';
  const row = (id: number, h: number, fs: number, ph = 'Ждём соперника') => `<div style="height:${h}px;display:flex;align-items:center;gap:${Math.round(h * 0.26)}px;padding:0 ${Math.round(h * 0.28)}px;${id ? '' : 'color:#A9A9B3;'}white-space:nowrap;overflow:hidden">${face(base, X(id)?.av ?? null, Math.round(h * 0.72))}<span style="font-size:${fs}px;font-weight:700">${esc(X(id)?.name ?? ph)}</span></div>`;
  if (S.fmt === 'gr' || S.fmt === 'rr') { // the groups, or simply everybody
    const G = S.groups ?? [d.teams.map((x) => x.id)], one = G.length === 1, cols = one ? 2 : G.length > 4 ? 4 : 2, w = Math.floor((1472 - (cols - 1) * 24) / cols), rows = Math.ceil(G.length / cols), H = Math.floor((740 - (rows - 1) * 24) / rows), big = Math.max(...G.map((g) => g.length)), rh = one ? Math.min(104, Math.floor(740 / Math.ceil(big / 2)) - 12) : Math.min(76, Math.floor((H - 70) / big));
    return page(base, t.cfg.map, HEAD(t, `${n} ${word(n, 'команда', 'команды', 'команд')}, ${T.FMT_NAME[S.fmt].toLowerCase()}`) + `<div class="a" style="left:64px;top:216px;width:1472px;display:flex;flex-wrap:wrap;gap:${one ? 12 : 24}px">${one ? G[0].map((id) => `<div style="width:${w}px;border-radius:18px;background:rgba(26,26,29,.92)">${row(id, rh, Math.min(34, rh * 0.42))}</div>`).join('') : G.map((g, i) => `<div style="width:${w}px;height:${H}px;border-radius:20px;background:rgba(26,26,29,.92);padding:14px 10px"><div class="r" style="font-size:30px;padding:0 16px 8px;color:#FF7A33">Группа ${T.letter(i)}</div>${g.map((id) => row(id, rh, Math.min(cols > 2 ? 25 : 34, rh * 0.46))).join('')}</div>`).join('')}</div>`, shade);
  }
  const M = S.ms.filter((m) => m.b === 'w' || (m.b === 'f' && S.fmt !== 'de')), R = Math.max(...M.map((m) => m.r)), n1 = M.filter((m) => m.r === 1).length, top = 254, H = 700, gap = 46, W = Math.min(440, Math.floor((1472 - gap * (R - 1)) / R)), rh = Math.max(20, Math.min(58, Math.floor(H / n1 / 2 - 4))), fs = Math.min(28, Math.round(rh * 0.62));
  if (n1 > 8) { // too many for one picture: only the pairs of the first round, big enough for a phone
    const F = M.filter((m) => m.r === 1 && !T.ghost(m)), h = Math.min(84, Math.floor(724 / Math.ceil(F.length / 2)) - 8), side = (id: number, r: boolean) => `<span style="flex:1;min-width:0;display:flex;${r ? 'flex-direction:row-reverse;' : ''}align-items:center;gap:14px;overflow:hidden;white-space:nowrap">${face(base, X(id)?.av ?? null, Math.round(h * 0.68))}<span style="font-size:${Math.min(28, Math.round(h * 0.36))}px;font-weight:700">${esc(X(id)?.name ?? '')}</span></span>`;
    return page(base, t.cfg.map, HEAD(t, `${n} ${word(n, 'команда', 'команды', 'команд')}, ${T.FMT_NAME[S.fmt].toLowerCase()}`) + `<div class="a r" style="left:64px;top:206px;font-size:30px;color:#FF7A33">Первый раунд</div><div class="a" style="left:64px;top:262px;width:1472px;display:flex;flex-wrap:wrap;gap:8px 20px">${F.map((m) => `<div style="width:726px;height:${h}px;border-radius:16px;background:rgba(26,26,29,.94);display:flex;align-items:center;gap:14px;padding:0 16px">${side(m.t[0], false)}<span class="r" style="font-size:22px;color:#A9A9B3">VS</span>${side(m.t[1], true)}</div>`).join('')}</div>`, shade);
  }
  const y = (m: TMatch) => top + H / (n1 / 2 ** (m.r - 1)) * (m.p + 0.5), x = (r: number) => 64 + (r - 1) * (W + gap); let L = '';
  for (const m of M) { const to = m.to ? M.find((z) => z.n === m.to![0]) : null; if (to && !T.ghost(m)) L += `M${x(m.r) + W} ${y(m).toFixed(1)}H${x(m.r) + W + gap / 2}V${y(to).toFixed(1)}H${x(to.r)}`; }
  const cell = (m: TMatch) => (T.ghost(m) ? '' : `<div class="a" style="left:${x(m.r)}px;top:${(y(m) - rh).toFixed(1)}px;width:${W}px;height:${2 * rh}px;border-radius:${Math.round(rh * 0.3)}px;overflow:hidden;background:${m.b === 'f' ? '#2A2110' : '#1A1A1D'};box-shadow:inset 0 0 0 2px ${m.b === 'f' ? '#C99A2E' : 'rgba(255,255,255,.14)'}">${m.t.map((id, i) => row(id, rh, fs, m.b === 'f' ? 'Финалист' : 'Победитель пары')).join('')}</div>`);
  return page(base, t.cfg.map, HEAD(t, `${n} ${word(n, 'команда', 'команды', 'команд')}${S.fmt === 'de' ? ', верхняя сетка' : ', на вылет'}`) + `<div class="a" style="left:0;top:204px;width:1600px;height:40px">${Array.from({ length: R }, (_, i) => { const m = M.find((z) => z.r === i + 1)!; return `<span class="a r" style="left:${x(i + 1)}px;top:0;font-size:26px;color:${m.b === 'f' ? '#FFC53D' : '#fff'}">${S.fmt === 'de' ? (i + 1 === R ? 'Финал верхней' : `Раунд ${i + 1}`) : T.roundName(S, m)}</span>`; }).join('')}</div><svg class="a" style="left:0;top:0" width="1600" height="1000" fill="none"><path d="${L}" stroke="rgba(255,255,255,.34)" stroke-width="2.5"/></svg>${M.map(cell).join('')}`, shade);
}

export function winCard(base: string, t: Tour, d: CardTour): string {
  const X = (i: number) => d.teams.find((x) => x.id === d.top[i]), c = X(0), s = c && c.who.length > 3 ? 118 : 168, name = c?.name ?? '—';
  return page(base, t.cfg.map, `<img class="a" src="${base}img/cupf_l.webp" style="left:60px;top:150px;width:640px;height:640px;object-fit:contain;filter:drop-shadow(0 30px 60px rgba(0,0,0,.7))" alt="">
<div class="a" style="left:730px;right:64px;top:190px"><div style="font-size:36px;font-weight:700;color:#E2E2E7">${esc(t.cfg.title)}</div><div class="r" style="font-size:52px;margin-top:22px;color:#FFC53D">Чемпион</div><div class="r" style="font-size:${fit(name, 800, 104)}px;line-height:1.1;margin-top:6px;white-space:nowrap">${esc(name)}</div>
<div style="display:flex;flex-wrap:wrap;gap:18px;margin-top:34px">${(c?.who ?? []).map((w) => `<div style="width:${s}px">${face(base, w.av, s)}<div style="margin-top:10px;font-size:23px;font-weight:700;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(w.nick)}</div></div>`).join('')}</div></div>
<div class="a" style="left:64px;right:64px;bottom:56px;display:flex;gap:18px">${[1, 2].map((i) => (X(i) ? `<div style="flex:1 1 0;min-width:0;overflow:hidden;height:112px;border-radius:20px;background:rgba(26,26,29,.9);display:flex;align-items:center;gap:20px;padding:0 24px"><span class="r" style="font-size:44px;color:${i === 1 ? '#D5DBE5' : '#E0A070'}">${i + 1}</span>${face(base, X(i)!.av, 68)}<span style="font-size:32px;font-weight:700;white-space:nowrap">${esc(X(i)!.name)}</span></div>` : '')).join('')}${t.cfg.prize ? `<div style="flex:1 1 0;min-width:0;height:112px;border-radius:20px;background:rgba(255,197,61,.16);display:flex;flex-direction:column;justify-content:center;padding:0 24px"><span style="font-size:24px;color:#FFD977">Приз</span><span style="font-size:30px;font-weight:700;overflow:hidden;white-space:nowrap;text-overflow:ellipsis">${esc(t.cfg.prize)}</span></div>` : ''}</div>`,
  'linear-gradient(90deg,rgba(8,8,10,.55),rgba(8,8,10,.86) 46%,rgba(8,8,10,.92)),linear-gradient(180deg,rgba(8,8,10,.3),rgba(8,8,10,.2) 40%,rgba(8,8,10,.92) 92%)');
}
