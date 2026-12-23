// The picture the bot sends when a player finishes an achievement (1200×675). Look «b» was chosen (22.12.2026):
// the banner as a band on top like the profile card, the trophy on its edge. Rendered by render.mjs into design/assets/card/ach.
import fs from 'fs';
const A = new URL('../../design/assets/', import.meta.url).pathname;
const J = JSON.parse(fs.readFileSync(new URL('../../src/achievements.json', import.meta.url), 'utf8'));
const data = (p, t) => `data:${t};base64,` + fs.readFileSync(p).toString('base64');
const F = (n) => data(A + 'card/fonts/' + n + '.woff2', 'font/woff2');
export const TIER = { c: ['ОБЫЧНОЕ', '#A8B0C0'], r: ['РЕДКОЕ', '#4A8CFF'], e: ['ЭПИЧЕСКОЕ', '#A35CFF'], l: ['ЛЕГЕНДАРНОЕ', '#FFB020'] };
const fonts = `@font-face{font-family:Unb;src:url(${F('unbounded-cyrillic-800-normal')});font-weight:800;unicode-range:U+0400-045F}@font-face{font-family:Unb;src:url(${F('unbounded-latin-800-normal')});font-weight:800;unicode-range:U+0000-00FF,U+2000-206F}
@font-face{font-family:Unb;src:url(${F('unbounded-cyrillic-700-normal')});font-weight:700;unicode-range:U+0400-045F}@font-face{font-family:Unb;src:url(${F('unbounded-latin-700-normal')});font-weight:700;unicode-range:U+0000-00FF,U+2000-206F}
${[500, 600, 700].map((w) => `@font-face{font-family:On;src:url(${F('onest-cyrillic-' + w + '-normal')});font-weight:${w};unicode-range:U+0400-045F}@font-face{font-family:On;src:url(${F('onest-latin-' + w + '-normal')});font-weight:${w};unicode-range:U+0000-00FF,U+2000-206F}`).join('')}`;
const grain = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;
const rays = (col) => `<svg viewBox="0 0 170 170" style="position:absolute;inset:-40px;width:calc(100% + 80px);height:calc(100% + 80px);opacity:.55">${Array.from({ length: 16 }, (_, i) => { const a1 = (i * 22.5 - 3) * Math.PI / 180, a2 = (i * 22.5 + 3) * Math.PI / 180; return `<path d="M85 85 L${85 + 90 * Math.cos(a1)} ${85 + 90 * Math.sin(a1)} L${85 + 90 * Math.cos(a2)} ${85 + 90 * Math.sin(a2)}Z" fill="${col}" opacity=".22"/>`; }).join('')}</svg>`;
const coin = `<svg width="34" height="34" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#E8341C"/><circle cx="12" cy="12" r="8.6" fill="none" stroke="#FFFFFF" stroke-opacity=".35" stroke-width="1"/><path d="M15.4 9.2a4.2 4.2 0 1 0 0 5.6" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/></svg>`;
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

export function cardHtml(id, look = 'b', level = 4) {
  const d = J.list.find((x) => x.id === id), [tn, tc] = TIER[d.tier], coins = J.tiers[d.tier].coins;
  const bi = d.bn != null ? d.bn : d.rw === 'lvl10' ? J.levelSets.at(-1)[9] : d.rw === 'lvl' ? J.levelSets.at(-1)[level - 1] : -1;
  const ban = bi >= 0 ? data(A + `banner${bi}.webp`, 'image/webp') : '', foc = bi >= 0 ? J.banners[bi - J.first][2] : 75;
  const cup = data(A + (d.pt ? `patch_${d.pt}.webp` : `cupf_${d.tier}.webp`), 'image/webp'), logo = data(A + 'card/logo-w.png', 'image/png');
  const rw = d.pt ? 'и нашивка в профиль' : d.bn != null ? `и баннер «${d.t}»` : d.rw === 'lvl10' ? 'и баннер 10 уровня навсегда' : d.rw === 'lvl' ? 'и баннер твоего уровня' : '';
  const css = `${fonts}*{margin:0;padding:0;box-sizing:border-box}html,body{width:1200px;height:675px;background:#0D0D0F;color:#fff;font-family:On,sans-serif;overflow:hidden}
.brand{position:absolute;left:56px;top:44px;display:flex;align-items:center;gap:12px;font:800 20px Unb;letter-spacing:.04em}.brand img{height:30px}.brand i{font:600 13px On;font-style:normal;letter-spacing:.3em;color:rgba(255,255,255,.45);margin-left:4px}
.kick{font:700 18px On;letter-spacing:.32em;color:${tc}}.title{font:800 58px/1.06 Unb;letter-spacing:-.02em;text-transform:uppercase;margin-top:14px}.cond{font:500 24px On;color:rgba(255,255,255,.62);margin-top:14px}
.tier{display:inline-flex;align-items:center;gap:8px;height:34px;padding:0 14px;border-radius:9px;border:1.5px solid ${tc}88;font:700 14px On;letter-spacing:.18em;color:${tc}}
.rw{display:flex;align-items:center;gap:12px;margin-top:30px;font:700 34px On}.rw small{font:600 22px On;color:rgba(255,255,255,.55);margin-left:4px}
.cupw{position:relative;width:330px;height:330px;display:flex;align-items:center;justify-content:center}.cupw img{position:relative;width:300px;height:300px;filter:drop-shadow(0 0 28px ${tc}99)}
.foot{position:absolute;left:56px;bottom:40px;font:600 17px On;color:rgba(255,255,255,.5)}.foot b{color:#fff}`;
  if (look === 'a') {
    // «Графит» like the group cards: flat graphite, grain, orange rule, trophy on the left, banner strip below
    return `<html><head><style>${css}
.bg{position:absolute;inset:0;background:radial-gradient(ellipse 50% 70% at 22% 46%, ${tc}2A, rgba(0,0,0,0) 70%),#0E0E11}.bg:after{content:'';position:absolute;inset:0;background:${grain};opacity:.06}.bg:before{content:'';position:absolute;left:56px;right:56px;top:0;height:4px;background:#FF5500}
.l{position:absolute;left:40px;top:122px}.r{position:absolute;left:420px;right:56px;top:136px}
.ban{position:relative;height:110px;margin-top:34px;border-radius:18px;overflow:hidden;border:1.5px solid ${tc}66;background:#16161A}.ban img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${foc}% center}.ban:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(14,14,17,.92) 8%,rgba(14,14,17,0) 58%)}
.ban span{position:absolute;z-index:1;left:22px;top:50%;transform:translateY(-50%);font:600 15px On;color:rgba(255,255,255,.7)}.ban span b{display:block;font:700 22px Unb;color:#fff;margin-top:4px}</style></head><body>
<div class="bg"></div><div class="brand"><img src="${logo}">CLUTCH<i>FACEIT</i></div>
<div class="l"><div class="cupw">${rays(tc)}<img src="${cup}"></div></div>
<div class="r"><div style="display:flex;align-items:center;gap:14px"><span class="kick">ДОСТИЖЕНИЕ ВЫПОЛНЕНО</span><span class="tier">${tn}</span></div><div class="title">${d.t}</div><div class="cond">${d.c}</div>
<div class="rw">${coin}+${fmt(coins)} <small>Clutch Coins ${rw ? '· ' + rw.replace(/^и /, '') : ''}</small></div>
${ban ? `<div class="ban"><img src="${ban}"><span>Новый баннер<b>${bi >= J.first + 38 ? 'Уровень ' + (bi - J.first - 37) : d.t}</b></span></div>` : ''}</div>
<div class="foot">Забери награду: <b>Профиль → Достижения</b></div></body></html>`;
  }
  // «Баннер» like the profile card: the banner as a band on top, the trophy sits on its edge like the avatar
  const lvp = !ban && /^lv\d/.test(id) ? data(A + `lv${id.slice(2)}.webp`, 'image/webp') : '';
  return `<html><head><style>${css}
.bg{position:absolute;inset:0;background:radial-gradient(ellipse 45% 60% at 16% 62%, ${tc}26, rgba(0,0,0,0) 70%),#0E0E11}.bg:after{content:'';position:absolute;inset:0;background:${grain};opacity:.06}
.band{position:absolute;left:0;right:0;top:0;height:250px;overflow:hidden;background:radial-gradient(ellipse 60% 120% at 80% 30%, ${tc}55, rgba(0,0,0,0) 70%),#15151A}.band img.b{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${foc}% center}
.band:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,14,17,.35) 0%,rgba(14,14,17,0) 30%,rgba(14,14,17,.15) 62%,#0E0E11 100%),linear-gradient(90deg,rgba(14,14,17,.55),rgba(14,14,17,0) 45%)}
.band img.lv{position:absolute;right:90px;top:10px;height:230px;opacity:.5}
.line{position:absolute;left:0;right:0;top:0;height:5px;background:linear-gradient(90deg,${tc},${tc}00 75%);z-index:2}
.cupw{position:absolute;left:44px;top:156px;width:270px;height:270px}.cupw img{width:250px;height:250px}
.c{position:absolute;left:336px;right:56px;top:266px}.title{font-size:52px;margin-top:10px}.rw{margin-top:24px;white-space:nowrap}
.brand{z-index:2;text-shadow:0 2px 12px rgba(0,0,0,.6)}</style></head><body>
<div class="bg"></div><div class="band">${ban ? `<img class="b" src="${ban}">` : ''}${lvp ? `<img class="lv" src="${lvp}">` : ''}</div><div class="line"></div><div class="brand"><img src="${logo}">CLUTCH<i>FACEIT</i></div>
<div class="cupw">${rays(tc)}<img src="${cup}"></div>
<div class="c"><div style="display:flex;align-items:center;gap:14px"><span class="kick">ДОСТИЖЕНИЕ ВЫПОЛНЕНО</span><span class="tier">${tn}</span></div><div class="title">${d.t}</div><div class="cond">${d.c}</div>
<div class="rw">${coin}+${fmt(coins)} <small>Clutch Coins${rw ? ' ' + rw : ''}</small></div></div>
<div class="foot">Забери награду: <b>Профиль → Достижения</b></div></body></html>`;
}
