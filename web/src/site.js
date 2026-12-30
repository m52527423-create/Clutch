// The site in an ordinary browser: the login page, the payment window (Stars are paid in Telegram) and «Вход на сайт»
// (password, open sessions). Loaded only when needed; the mini app opens just the last one. Server: src/site.ts.
import { renderSVG } from 'uqr';

const CSS = `
@font-face{font-family:'Russo One';font-weight:400;font-display:swap;src:url(/card/fonts/russo-one-latin-400-normal.woff2) format('woff2');unicode-range:U+0000-02FF,U+2000-20CF}
@font-face{font-family:'Russo One';font-weight:400;font-display:swap;src:url(/card/fonts/russo-one-cyrillic-400-normal.woff2) format('woff2');unicode-range:U+0400-04FF,U+2116}
@font-face{font-family:'Exo 2';font-weight:500;font-display:swap;src:url(/card/fonts/exo-2-latin-500-normal.woff2) format('woff2');unicode-range:U+0000-02FF,U+2000-20CF}
@font-face{font-family:'Exo 2';font-weight:500;font-display:swap;src:url(/card/fonts/exo-2-cyrillic-500-normal.woff2) format('woff2');unicode-range:U+0400-04FF,U+2116}
@font-face{font-family:'Exo 2';font-weight:700;font-display:swap;src:url(/card/fonts/exo-2-latin-700-normal.woff2) format('woff2');unicode-range:U+0000-02FF,U+2000-20CF}
@font-face{font-family:'Exo 2';font-weight:700;font-display:swap;src:url(/card/fonts/exo-2-cyrillic-700-normal.woff2) format('woff2');unicode-range:U+0400-04FF,U+2116}
.cs{position:fixed;inset:0;z-index:150;overflow:auto;color:#F4F4F6;font:500 16px/1.45 'Exo 2',system-ui,sans-serif;box-sizing:border-box}
.cs *{box-sizing:border-box}
.cs button,.cs input{font:inherit;color:inherit}
.cs button{cursor:pointer}
.cs button:focus-visible,.cs a:focus-visible,.cs input:focus-visible{outline:2px solid #fff;outline-offset:2px}
.cs h1,.cs h2{margin:0;font-family:'Russo One','Exo 2',sans-serif;font-weight:400;line-height:1.12}
.cs-in{background:radial-gradient(48% 62% at 22% 46%,rgba(255,72,0,.34),rgba(255,72,0,0)),radial-gradient(40% 52% at 54% 98%,rgba(255,40,10,.22),rgba(255,40,10,0)),radial-gradient(34% 46% at 70% 8%,rgba(205,212,226,.11),rgba(205,212,226,0)),#0B0B0C}
.cs-wrap{min-height:100%;max-width:1320px;margin:0 auto;padding:40px clamp(16px,5vw,72px);display:flex;gap:clamp(32px,6vw,96px);align-items:center;justify-content:space-between;position:relative}
.cs-mark{position:absolute;left:-12%;top:50%;width:min(66vw,960px);transform:translateY(-50%);opacity:.12;pointer-events:none}
.cs-left{position:relative;flex:1 1 520px;max-width:640px}
.cs-logo{display:flex;align-items:center;gap:12px;font:400 22px/1 'Russo One',sans-serif;margin-bottom:clamp(28px,9vh,110px)}
.cs-logo img{width:46px;height:46px;object-fit:contain}
.cs-left h1{font-size:clamp(34px,4.6vw,64px)}
.cs-left p{margin:22px 0 0;max-width:470px;font-size:clamp(16px,1.35vw,19px);line-height:1.55;color:#C9C9D0}
.cs-box{position:relative;flex:0 1 456px;width:100%;padding:34px;border-radius:22px;border:1px solid rgba(255,255,255,.1);background:rgba(16,16,18,.78)}
.cs-box h2{font-size:30px}
.cs-qr{display:flex;gap:22px;align-items:center;margin-top:22px}
.cs-qr>div:first-child{position:relative;flex:none;width:164px;height:164px;padding:12px;border-radius:16px;background:#fff}
.cs-qr svg{display:block;width:140px;height:140px}
.cs-qr b{display:block;font-size:17px;line-height:1.3}
.cs-qr span{display:block;margin-top:6px;font-size:15px;color:#B4B4BD}
.cs-num{font:400 46px/1 'Russo One',sans-serif;margin-top:12px;letter-spacing:1px}
.cs-old{position:absolute;inset:0;border:0;border-radius:16px;background:rgba(255,255,255,.93);color:#0B0B0C!important;font-weight:700!important;padding:14px}
.cs-b{display:flex;align-items:center;justify-content:center;gap:11px;width:100%;height:54px;border-radius:14px;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.08);color:#fff;font-weight:700!important;font-size:17px!important;text-decoration:none}
.cs-b.main{border:0;background:#FF5500}
.cs-b[disabled]{opacity:.55;cursor:default}
.cs-or{display:flex;align-items:center;gap:14px;margin:22px 0 16px;color:#A6A6B0;font-size:15px}
.cs-or:before,.cs-or:after{content:'';flex:1;height:1px;background:rgba(255,255,255,.12)}
.cs label{display:block;font-size:14px;color:#C9C9D0;margin-bottom:12px}
.cs input{display:block;width:100%;height:50px;margin-top:6px;padding:0 16px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);font-size:17px!important;user-select:text;-webkit-user-select:text}
.cs-err{min-height:22px;margin:2px 0 10px;font-size:15px;color:#FF8A8F}
.cs-err.ok{color:#35D67A}
.cs-note{margin:18px 0 0;font-size:15px;color:#B4B4BD}
.cs-dim{background:rgba(5,5,6,.72);display:flex;align-items:center;justify-content:center;padding:16px;z-index:180}
.cs-win{position:relative;width:100%;max-width:440px;max-height:100%;overflow:auto;padding:28px;border-radius:22px;border:1px solid rgba(255,255,255,.12);background:#151517}
.cs-win h2{font-size:24px;padding-right:44px}
.cs-win p{margin:10px 0 0;color:#C4C4CC;font-size:15px}
.cs-x{position:absolute;right:18px;top:18px;width:44px;height:44px;border-radius:12px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);font-size:22px!important;line-height:1}
.cs-ses{display:flex;align-items:center;gap:12px;padding:12px 0;border-top:1px solid rgba(255,255,255,.09);font-size:15px}
.cs-ses div{flex:1;min-width:0}.cs-ses span{display:block;color:#A9A9B3;font-size:14px}.cs-ses em{font-style:normal;color:#35D67A;font-size:14px}
@media (max-width:900px){
.cs-wrap{flex-direction:column;align-items:stretch;justify-content:flex-start;gap:26px;padding:26px 16px 34px}
.cs-left{flex:none;max-width:none}.cs-logo{margin-bottom:22px}.cs-left h1{font-size:30px}.cs-left p{display:none}
.cs-box{flex:none;max-width:520px;margin:0 auto;padding:22px}.cs-mark{top:180px;left:-30%;width:120vw}
.cs-qr{gap:16px}.cs-qr>div:first-child{width:132px;height:132px;padding:10px}.cs-qr svg{width:112px;height:112px}}
.cs-ph{display:none!important}
@media (pointer:coarse) and (max-width:900px){.cs-ph{display:block!important}.cs-pc{display:none!important}.cs-in .cs-qr>div:first-child:not(:has(.cs-old)){display:none}.cs-in .cs-qr{margin-top:14px}.cs-in .cs-qr>div:last-child{display:grid;grid-template-columns:1fr auto;gap:0 16px;flex:1}.cs-in .cs-qr .cs-num{grid-column:2;grid-row:1/3;margin:0;font-size:58px;align-self:center}}
`;
let styled = false;
function css() { if (styled) return; styled = true; const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); }
function el(tag, props, ...kids) { const e = document.createElement(tag); for (const k in props || {}) { if (k === 'cls') e.className = props[k]; else if (k === 'html') e.innerHTML = props[k]; else if (k.startsWith('on')) e.addEventListener(k.slice(2), props[k]); else if (props[k] !== undefined && props[k] !== false) e.setAttribute(k, props[k] === true ? '' : props[k]); } kids.flat().forEach((x) => { if (x != null && x !== false) e.append(x); }); return e; }
const PLANE = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M21.5 4.2 2.9 11.4c-1 .4-1 1.6.1 1.9l4.600 1.400 1.800 5.500c.3.9 1.400 1.100 2 .4l2.600-2.700 4.700 3.500c.8.6 1.900.1 2.100-.8L23.600 5.800c.2-1.200-1-2-2.100-1.600z" fill="currentColor"></path></svg>';
const call = (path, body) => fetch('/api/' + path, { method: body ? 'POST' : 'GET', headers: { 'X-Site': '1', ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined })
  .then((r) => r.json().catch(() => ({ ok: false, error: r.status === 429 ? 'cool' : 'server' }))).catch(() => ({ ok: false, error: 'network' }));
const secs = (n) => (n >= 90 ? Math.ceil(n / 60) + ' мин' : Math.max(1, n || 10) + ' с');
const ERR = (r) => ({
  bad_login: 'Неверный WalkerX ID или пароль. Если пароля ещё нет, войди через Telegram и задай его в настройках.',
  locked: `Слишком много ошибок. Вход по паролю откроется через ${secs(r.wait)}, через Telegram можно войти сейчас.`,
  cool: `Слишком часто, подожди ${secs(r.wait)}.`, network: 'Нет связи с сервером, попробуй ещё раз.',
  pass_len: 'Пароль: от 8 до 64 символов.', pass_weak: 'Слишком простой пароль, придумай другой.', need_old: 'Введи нынешний пароль.', bad_old: 'Нынешний пароль не подошёл.',
  not_registered: 'Сначала пройди регистрацию.', banned: 'Аккаунт заблокирован.',
}[r.error] || 'Не получилось, попробуй ещё раз.');

/* ---------- the login page ---------- */
export function login(done) {
  css();
  let cur = null, timer = 0, dead = false, renew = 0;
  const qr = el('div', {}), num = el('div', { cls: 'cs-num', 'aria-live': 'polite' }, '··'), go = el('a', { cls: 'cs-b main', target: '_blank', rel: 'noopener', html: PLANE + 'Открыть Telegram' });
  const note = el('div', { cls: 'cs-err', role: 'status' }), err = el('div', { cls: 'cs-err', role: 'alert' });
  const gid = el('input', { type: 'text', autocomplete: 'username', autocapitalize: 'off', spellcheck: 'false', placeholder: 'Например, MAT000', maxlength: 20, name: 'gid' });
  const pas = el('input', { type: 'password', autocomplete: 'current-password', placeholder: 'От 8 символов', maxlength: 64, name: 'pass' });
  const sub = el('button', { type: 'submit', cls: 'cs-b' }, 'Войти');
  const page = el('div', { cls: 'cs cs-in' }, el('div', { cls: 'cs-wrap' },
    el('img', { cls: 'cs-mark', src: 'card/logo-w.png', alt: '' }),
    el('div', { cls: 'cs-left' }, el('div', { cls: 'cs-logo' }, el('img', { src: 'card/logo-w.png', alt: '' }), 'Clutch Faceit'),
      el('h1', {}, 'Честная игра — единственный путь к вершине'), el('p', {}, 'Тот же аккаунт, что в Telegram: ELO, монеты, рамки, клан и история матчей уже на месте.')),
    el('div', { cls: 'cs-box' }, el('h2', {}, 'Вход'),
      el('div', { cls: 'cs-qr' }, qr, el('div', {}, el('b', { cls: 'cs-pc' }, 'Наведи камеру телефона'), el('b', { cls: 'cs-ph' }, 'Твоё число'), el('span', { cls: 'cs-pc' }, 'Бот покажет три числа, нажми своё:'), el('span', { cls: 'cs-ph' }, 'Запомни его и нажми такое же у бота'), num)),
      el('div', { style: 'margin-top:20px' }, go), note,
      el('div', { cls: 'cs-or', style: 'margin-top:6px' }, 'или по WalkerX ID'),
      el('form', { onsubmit: (e) => { e.preventDefault(); byPass(); } }, el('label', {}, 'WalkerX ID', gid), el('label', {}, 'Пароль', pas), err, sub),
      el('p', { cls: 'cs-note' }, 'Нет аккаунта или забыл пароль? Войди через Telegram: там же регистрация и новый пароль.'))));
  const say = (t, ok) => { note.textContent = t || ''; note.classList.toggle('ok', !!ok); };
  const finish = () => { dead = true; clearTimeout(timer); page.remove(); done(); };
  function fresh(auto) {
    clearTimeout(timer); if (!auto) renew = 0;
    call('site/start', {}).then((r) => {
      if (dead) return;
      if (!r.ok) { say(ERR(r)); stale(); return; }
      cur = { id: r.id, key: r.key, till: Date.now() + r.left * 1000 };
      qr.innerHTML = renderSVG(r.link, { border: 0, blackColor: '#0B0B0C', whiteColor: '#FFFFFF' }); num.textContent = String(r.num); go.href = r.link;
      ask();
    });
  }
  function stale() { qr.append(el('button', { type: 'button', cls: 'cs-old', onclick: () => { say(''); fresh(); } }, 'Показать новый код')); num.textContent = '··'; }
  function ask() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (dead || !cur) return;
      if (Date.now() > cur.till) { if (++renew < 3 && !document.hidden) fresh(true); else { cur = null; stale(); } return; }
      if (document.hidden) { ask(); return; }
      call(`site/poll?id=${cur.id}&key=${cur.key}`).then((r) => {
        if (dead) return;
        if (r.st === 'ok') { finish(); return; }
        if (r.st === 'n') { cur = null; stale(); say('Вход отклонён в Telegram. Возьми новый код и нажми число с экрана.'); return; }
        if (r.st === 'gone') { fresh(true); return; }
        ask();
      });
    }, 2500);
  }
  document.addEventListener('visibilitychange', () => { if (!dead && !document.hidden && cur) { clearTimeout(timer); ask(); } });
  function byPass() {
    if (sub.disabled) return;
    if (!gid.value.trim() || !pas.value) { err.textContent = 'Введи WalkerX ID и пароль.'; return; }
    sub.disabled = true; err.textContent = '';
    call('site/pass', { gid: gid.value.trim(), pass: pas.value }).then((r) => { sub.disabled = false; if (r.ok) finish(); else { err.textContent = ERR(r); pas.select(); } });
  }
  document.body.append(page); fresh();
}

/* ---------- windows ---------- */
function win(title, onclose) {
  css();
  const body = el('div', {}), shut = () => { document.removeEventListener('keydown', esc, true); dim.remove(); if (onclose) onclose(); };
  const esc = (e) => { if (e.key === 'Escape') { e.stopPropagation(); shut(); } };
  const dim = el('div', { cls: 'cs cs-dim', onclick: (e) => { if (e.target === dim) shut(); } }, el('div', { cls: 'cs-win', role: 'dialog', 'aria-modal': 'true', 'aria-label': title }, el('button', { type: 'button', cls: 'cs-x', 'aria-label': 'Закрыть', onclick: shut }, '×'), el('h2', {}, title), body));
  document.addEventListener('keydown', esc, true); document.body.append(dim);
  return { body, shut };
}

/** Stars are paid in Telegram: a QR and a button; the page waits for the order itself. */
export function pay(link, order, api) {
  return new Promise((res) => {
    let end = false, t = 0; const fin = (x) => { if (end) return; end = true; clearInterval(t); if (x !== 'cancelled') w.shut(); res(x); };
    const w = win('Оплата звёздами', () => fin('cancelled'));
    w.body.append(el('p', {}, 'Звёзды списывает Telegram. Открой счёт на этом компьютере или наведи камеру телефона.'),
      el('div', { cls: 'cs-qr' }, el('div', { html: renderSVG(link, { border: 0, blackColor: '#0B0B0C', whiteColor: '#FFFFFF' }) }), el('div', {}, el('b', {}, 'Ждём оплату'), el('span', {}, 'Покупка появится здесь сама, страницу не закрывай.'))),
      el('div', { style: 'margin-top:20px' }, el('a', { cls: 'cs-b main', href: link, target: '_blank', rel: 'noopener', html: PLANE + 'Открыть счёт' })));
    t = setInterval(() => { if (document.hidden && Math.random() < 0.6) return; api('shop/order?id=' + order).then((r) => { if (r && r.ok && r.status && r.status !== 'new') fin(r.status === 'stale' ? 'stale' : 'paid'); }); }, 3000);
  });
}

/** «Вход на сайт»: the password and the open sessions. In the mini app the old password is not asked: Telegram has already said who it is. */
export function account(api, opt = {}) {
  const w = win('Вход на сайт'), D = (t) => new Date(t).toLocaleString('ru-RU', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  const draw = () => api('site/info').then((r) => {
    if (!r.ok) { w.body.replaceChildren(el('p', {}, ERR(r))); return; }
    const old = el('input', { type: 'password', autocomplete: 'current-password', maxlength: 64 }), one = el('input', { type: 'password', autocomplete: 'new-password', maxlength: 64, placeholder: 'От 8 символов' }), two = el('input', { type: 'password', autocomplete: 'new-password', maxlength: 64 });
    const err = el('div', { cls: 'cs-err', role: 'status' }), oldL = el('label', { style: r.pass && opt.site ? '' : 'display:none' }, 'Нынешний пароль', old), go = el('button', { type: 'submit', cls: 'cs-b main' }, r.pass ? 'Сменить пароль' : 'Сохранить пароль');
    const save = (e) => { e.preventDefault(); err.classList.remove('ok');
      if (one.value !== two.value) { err.textContent = 'Пароли не совпали.'; return; }
      go.disabled = true; api('site/setpass', { old: old.value, pass: one.value }).then((x) => { go.disabled = false; if (x.ok) { draw().then(() => { const n = w.body.querySelector('.cs-err'); n.textContent = 'Пароль сохранён.'; n.classList.add('ok'); }); } else { if (x.error === 'need_old') oldL.style.display = ''; err.textContent = ERR(x); } }); };
    w.body.replaceChildren(...[
      el('p', {}, opt.site ? 'С паролем можно войти по WalkerX ID, без телефона.' : 'Играть можно и с компьютера: открой ' + location.host + ' в браузере. Войти можно через Telegram или по WalkerX ID с паролем.'),
      el('form', { style: 'margin-top:18px', onsubmit: save }, oldL, el('label', {}, r.pass ? 'Новый пароль' : 'Пароль', one), el('label', {}, 'Ещё раз', two), err, go),
      el('h2', { style: 'font-size:19px;margin:26px 0 8px' }, 'Где открыт сайт'),
      ...(r.list.length ? r.list.map((x) => el('div', { cls: 'cs-ses' }, el('div', {}, x.ua, el('span', {}, [x.place, D(x.seen)].filter(Boolean).join(', '))), x.me ? el('em', {}, 'Здесь') : null)) : [el('p', {}, 'Сейчас нигде.')]),
      r.list.some((x) => !x.me) ? el('button', { type: 'button', cls: 'cs-b', style: 'margin-top:14px', onclick: (e) => { e.target.disabled = true; api('site/outall', {}).then(draw); } }, opt.site ? 'Выйти на других устройствах' : 'Выйти везде') : null,
      opt.site ? el('button', { type: 'button', cls: 'cs-b', style: 'margin-top:10px', onclick: () => call('site/out', {}).then(() => location.reload()) }, 'Выйти из аккаунта') : null].filter(Boolean));
  });
  return draw();
}
window.ClutchSite = { login, pay, account };
