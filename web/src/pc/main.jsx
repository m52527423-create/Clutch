// The site on a computer: the frame around the pages (menu on top, the moving light, toasts, invitations, «Матч найден»), the addresses
// (#play, #rating, #u/u123 …) and the window: everything this part does not draw itself is the phone's page in a window over it.
import { Component, render } from 'preact';
import { useEffect } from 'preact/hooks';
import { X, Av, Btn, Glow, Ic, cx, fmt, me } from './kit.jsx';
import { Clan, More, Play, Profile, Shop, Top } from './pages.jsx';
import { Accept, Match } from './live.jsx';

const TABS = [['play', 'Играть'], ['tour', 'Турниры'], ['prof', 'Профиль'], ['top', 'Рейтинг'], ['shop', 'Магазин'], ['clan', 'Клан'], ['more', 'Ещё']];
const PATH = { play: 'play', tour: 'tour', prof: 'profile', top: 'rating', shop: 'shop', clan: 'clan', more: 'more' }, BACK = Object.fromEntries(Object.entries(PATH).map(([a, b]) => [b, a]));
const POS = { prof: { tab: 0 }, top: { tab: 1 }, play: { pl: true }, shop: { tab: 2 }, clan: { tab: 0 }, tour: { tab: 0 }, more: { more: true, mv: '' } };
const ui = X.ui = { tab: 'play', arg: '' };

/* ---------- the window ---------- */
// the order of topX_ (what lies above what); a sheet has no page of its own, so the desktop stays visible around it
const SHEETS = ['ivw', 'rv', 'pa', 'inv', 'achU', 'clA', 'achS', 'ptF', 'bgCf', 'rpK', 'prO', 'qlO', 'cn', 'rs', 'ns'], PAGES = ['abO', 'mp', 'mz', 'mh', 'pb', 'pts', 'thm', 'ap', 'nt', 'pf', 'fr', 'co', 'cli', 'cle', 'clc', 'bag', 'nk', 'sv', 'cln', 'ach', 'clf', 'cs', 'fs', 'bs', 'pe', 'free'];
/** '' — no window; 'reg' — registration; 'lock' — cannot be closed (ban, subscription, check); 'page' | 'sheet'. */
function winOf(c, s) {
  if (s.phase !== 5) return 'reg';
  if (s.sb || s.ban || c.ckOn_(s)) return 'lock';
  const sheet = SHEETS.some((k) => s[k]), pf = PAGES.indexOf('pf');
  if (PAGES.some((k, i) => s[k] && k !== 'pf' && (!s.pf || i < pf)) || (s.more && s.mv && !s.pf)) return 'page';
  return sheet ? 'sheet' : '';
}
const wide = (s) => (s.ap || s.mv === 'adm' || (s.more && s.mv === 'ad') ? 760 : 0);

/* ---------- going between pages ---------- */
const hashOf = () => (X.s.pf ? 'u/' + X.s.pf : PATH[ui.tab] + (ui.arg ? '/' + ui.arg : ''));
let fromHash = false, lastPos = -1, lastSt = '';
X.go = (tab, arg = '') => {
  const c = X.c, s = c.state;
  if (tab === 'player') { if (s.pf !== arg) c.plPfOpen(arg); return; }
  c.click();
  if (tab === ui.tab && String(arg) === String(ui.arg) && !s.pf && !winOf(c, s)) { document.getElementById('pc-main').scrollTo({ top: 0 }); return; }
  if (s.pe && s.thmPrev >= 0) c.thmRevert_();
  ui.tab = tab; ui.arg = arg; c.setState(Object.assign(c.closeAll(), { more: false, mv: '' }, POS[tab])); lastPos = c.pos_();
  const m = document.getElementById('pc-main'); if (m) m.scrollTop = 0; draw();
};
function readHash() { const [a, b, e] = decodeURIComponent(location.hash.slice(1)).split('/'); if (a === 'tour') return ['tour', b ? b + (e ? '/' + e : '') : '']; const t = /^\/t\/(\d+)/.exec(location.pathname); if (t && !a) return ['tour', t[1] + ((/[?&]m=(\d+)/.exec(location.search) || [])[1] ? '/' + /[?&]m=(\d+)/.exec(location.search)[1] : '')]; return a === 'u' && b ? ['player', b] : BACK[a] ? [BACK[a], b || ''] : null; }
window.addEventListener('popstate', () => { const h = readHash(); if (!h || !X.c || X.c.state.phase !== 5) return; fromHash = true; if (h[0] !== 'player' && X.s.pf) X.c.setState({ pf: '' }); X.go(h[0], h[1]); });

/* ---------- the frame ---------- */
function BarTop({ L }) {
  const s = X.s, cur = s.pf ? '' : ui.tab, m = me(), LT = L && ({ wait: `Лобби ${L.pl.length}/10`, room: `Матч #${L.match}` }[L.st] || 'Матч');
  return <header class="top-bar"><button type="button" class="logo" onClick={() => X.go('play')}><img src="card/logo-w.png" alt="" /><span>Clutch Faceit</span></button>
    <nav aria-label="Разделы">{TABS.map(([k, n]) => <button type="button" key={k} class={cur === k ? 'on' : ''} aria-current={cur === k ? 'page' : undefined} onClick={() => X.go(k)}>{k === 'play' && L ? <><i class="pulse" />{LT}</> : n}{k === 'clan' && s.myClReq > 0 && <i class="dot">{s.myClReq}</i>}{k === 'tour' && s.tour && (['ci', 'ban', 'play'].includes(s.tour.act) ? <i class="pulse aft" /> : s.tour.todo && s.tour.todo.apps + s.tour.todo.score + s.tour.todo.go > 0 && <i class="dot">{s.tour.todo.apps + s.tour.todo.score + s.tour.todo.go}</i>)}{k === 'more' && (s.rin || []).length > 0 && <i class="dot">{s.rin.length}</i>}</button>)}</nav>
    <div class="top-r">
      <button type="button" class="coin" onClick={() => X.go('shop', 'cc')} title="Монеты"><img src="img/w_cc.webp" alt="" />{fmt(s.bal)}</button>
      <button type="button" class="bell" aria-label={'Уведомления' + (s.unread ? ', новых: ' + s.unread : '')} onClick={X.c.ntOpen}><Ic k="bell" s={1.6} />{s.unread > 0 && <i />}</button>
      <button type="button" class="ava" aria-label="Мой профиль" onClick={() => X.go('prof')}><Av p={m} s={2.7} /></button></div></header>;
}
function Invite() {
  const s = X.s, i = (s.lvIn || [])[0]; if (!i) return null;
  return <div class="inv" role="alertdialog" aria-label="Приглашение в пати"><Ic k="users" s={1.7} /><span class="grow"><b>{i.nick}</b> зовёт тебя в пати</span><Btn onClick={X.c.lvInOk}>Принять</Btn><Btn kind="ghost" onClick={X.c.lvInNo}>Отказаться</Btn></div>;
}
function App() {
  const s = X.s, L = X.LS && X.LS.lobby, P = s.pf ? <Profile k={s.pf} key={s.pf} /> : ui.tab === 'play' ? (L ? <Match L={L} /> : <Play />) : ui.tab === 'prof' ? <Profile key="me" /> : ui.tab === 'top' ? <Top /> : ui.tab === 'shop' ? <Shop sub={ui.arg} /> : ui.tab === 'clan' ? <Clan id={Number(ui.arg) || 0} /> : ui.tab === 'tour' ? null : <More />;
  useEffect(() => {
    const key = (e) => { if (e.key !== 'Escape') return; const c = X.c, w = winOf(c, c.state); if (w === 'page' || w === 'sheet') { e.preventDefault(); shut(); } else if (c.state.pf) c.plPfClose(); };
    window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key);
  }, []);
  return <><Glow dim={0.9} /><BarTop L={L} /><main id="pc-main" key={(s.pf || ui.tab) + (ui.tab === 'clan' ? ui.arg : '')}><Safe>{P}</Safe></main><Invite />{L && L.st === 'acc' && <Accept L={L} />}</>;
}
/** A mistake on one page must not take the whole site away: it is reported, and the menu goes on working. */
class Safe extends Component {
  componentDidCatch(e) { this.setState({ bad: true }); try { X.env.api('log', { msg: 'pc: ' + String((e && e.stack) || e).slice(0, 900), build: 'pc', ua: navigator.userAgent }); } catch { /* nothing to add */ } }
  render() { return this.state.bad ? <div class="oops"><h1>Страница не открылась</h1><p>Мы уже получили отчёт об ошибке. Обнови страницу или открой другой раздел.</p><Btn big onClick={() => location.reload()}>Обновить</Btn></div> : this.props.children; }
}
/* ---------- tournaments: their own bundle (web/src/tour) in a layer under the menu ---------- */
let trBox = null, trOn = false, trWait = false;
const trArg = () => ui.arg.toString().split('/').map((x) => Number(x) || 0).concat(0).slice(0, 2);
function tours(show, inv) {
  if (trBox) trBox.classList.toggle('low', !!inv); // an invitation into a party stands under the menu
  if (!show) { if (trBox) trBox.hidden = true; return; }
  if (trOn) { if (trBox.hidden) { trBox.hidden = false; window.ClutchTour.redraw(); } window.ClutchTour.show(...trArg()); return; }
  if (trWait) return; trWait = true;
  X.env.tour().then((S) => {
    trBox = document.createElement('div'); trBox.id = 'tour'; trBox.className = 'pcside'; root.after(trBox); trOn = true;
    S.mount(trBox, { host: 'pc', guest: false, api: X.env.api, level: (e) => X.c.lvOf_(e), main: X.env.main, login() {}, player: (k) => X.go('player', k), leave() {}, at: (id, n) => { if (ui.tab !== 'tour') return; ui.arg = id ? id + (n ? '/' + n : '') : ''; draw(); } }, trArg()); draw();
  }, () => { trWait = false; setTimeout(() => X.env && draw(), 4000); });
}
const shut = () => { const f = X.c.topX_(); if (f) f(); };
/** Over the phone's window: the dim behind it, its cross, the toast. */
function Over({ w }) {
  const s = X.s;
  return <>{w === 'page' && <button type="button" class="win-x" aria-label="Закрыть" onClick={shut}><Ic k="x" s={1.5} /></button>}<div role="status" class={cx('toast', s.toast && 'on')}>{s.toastText}</div></>;
}

/* ---------- drawing: after every render of the app, at most once a frame ---------- */
let root, over, dim, raf = 0, n = 0;
function draw() {
  raf = 0; if (!X.env) return;
  const c = X.c = X.env.comp(), s = X.s = c.state; X.LS = c.LS || null;
  const H = document.documentElement, w = winOf(c, s), st = X.LS && X.LS.lobby ? X.LS.lobby.st + X.LS.lobby.id : '';
  H.classList.toggle('pcw', !!w); H.classList.toggle('pcs', w === 'sheet'); H.classList.toggle('pcreg', w === 'reg'); dim.hidden = !w; dim.className = w === 'sheet' && (s.rv || s.achU || s.ivw) ? 'deep' : '';
  X.env.width(w === 'reg' ? 480 : w === 'sheet' ? 520 : wide(s));
  const ac = X.env.main(); H.style.setProperty('--ac', ac); const [r, g, b] = [1, 3, 5].map((i) => parseInt(ac.slice(i, i + 2), 16)); H.style.setProperty('--aci', r * 0.299 + g * 0.587 + b * 0.114 > 165 ? '#0B0B0C' : '#fff');
  if (s.phase !== 5) { tours(false); render(null, root); render(<Over w={w} key="o" n={++n} />, over); return; }
  // the match calls: whatever is open, go to it when a new stage begins
  if (st && st !== lastSt && !/^wait|^acc/.test(st) && (ui.tab !== 'play' || s.pf)) { ui.tab = 'play'; ui.arg = ''; if (s.pf) c.setState({ pf: '' }); }
  if (st && !lastSt && ui.tab !== 'play') { ui.tab = 'play'; ui.arg = ''; }
  lastSt = st;
  // buttons inside the phone's pages may lead to another section («в магазин», «играть»)
  const pos = c.pos_(); if (lastPos < 0) lastPos = pos; if (pos !== lastPos) { lastPos = pos; const to = { 0: 'prof', 1: 'top', 2: 'play', 3: 'shop' }[pos]; if (to && !(to === 'prof' && (ui.tab === 'clan' || ui.tab === 'tour'))) { ui.tab = to; ui.arg = ''; } }
  const ti = /^acc/.test(st) ? 'Матч найден! Clutch Faceit' : /^room/.test(st) ? `Матч #${X.LS.lobby.match}, Clutch Faceit` : 'Clutch Faceit'; if (document.title !== ti) document.title = ti;
  const h = '#' + hashOf(); if (decodeURIComponent(location.hash) !== h) { try { history[fromHash || !location.hash ? 'replaceState' : 'pushState'](null, '', h); } catch (e) { /* the address is a convenience */ } } fromHash = false;
  render(<App n={++n} />, root); render(<Over w={w} key="o" n={n} />, over); tours(ui.tab === 'tour' && !s.pf && !/^acc/.test(st), (s.lvIn || []).length > 0);
}
window.ClutchPC = {
  start(env) {
    X.env = env; X.c = env.comp(); X.s = X.c.state;
    dim = document.createElement('div'); dim.id = 'pc-dim'; dim.hidden = true; dim.addEventListener('click', () => { const w = winOf(X.c, X.c.state); if (w === 'page' || w === 'sheet') shut(); });
    root = document.createElement('div'); root.id = 'pc'; over = document.createElement('div'); over.id = 'pc-over'; document.body.append(root, dim, over);
    const h = readHash(); if (location.pathname !== '/') { try { history.replaceState(null, '', '/' + (h && h[0] === 'tour' ? '#tour/' + h[1] : '')); } catch (e) { /* the address is a convenience */ } }
    if (h && h[0] !== 'player') { ui.tab = h[0]; ui.arg = h[1]; }
    const pos = POS[ui.tab]; const first = () => { if (X.c.state.phase !== 5) return setTimeout(first, 200); X.c.setState(Object.assign(X.c.closeAll(), pos)); lastPos = X.c.pos_(); if (X.c.shLoad_) X.c.shLoad_(); if (X.c.loadFriends_) X.c.loadFriends_(); if (h && h[0] === 'player') X.c.plPfOpen(h[1]); }; first();
    draw();
    return { tour(id, n) { X.go('tour', id ? id + (n ? '/' + n : '') : ''); }, render() { if (!raf) raf = requestAnimationFrame(draw); } };
  },
};
