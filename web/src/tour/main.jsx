// Puts the tournaments on the screen. Three hosts: the mini app and the site on a phone (a layer over the app), the site on a computer
// (a page of web/src/pc), the open link for somebody who is not logged in (the whole page). env, given by the host:
//   api(path, body) – the server with the player's login; guest; login() – to the login page; player(key) – somebody's page;
//   leave() – «назад» from the first page; at(id, n) – the address; main() – the accent; level(elo).
import { render } from 'preact';
import { useEffect } from 'preact/hooks';
import { X, set, cx, go, load, shut, Ask, Pick1, Pic, Light, Ic } from './kit.jsx';
import { List, Tour, Match, Apply } from './pages.jsx';
import { Edit, Say, Start, Times } from './desk.jsx';
import { Meet, Reveal, news } from './fx.jsx';

function App() {
  const n = X.n, m = n && X.d && X.d.ms ? X.d.ms.find((x) => x.n === n) : null, p = X.pop, c = X.env.main(), [r, g, b] = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  useEffect(() => { const key = (e) => { if (e.key === 'Escape' && (X.vs || X.rev || X.pic || X.pop || X.n)) { e.preventDefault(); e.stopPropagation(); back(); } }; window.addEventListener('keydown', key, true); return () => window.removeEventListener('keydown', key, true); }, []);
  return <div class={cx('tr', X.wide ? 'w' : 'n', X.env.host)} style={{ '--ac': c, '--aci': r * 0.299 + g * 0.587 + b * 0.114 > 165 ? '#0B0B0C' : '#fff' }}>
    {X.env.host !== 'pc' && <Light c={c} />}{X.env.host !== 'pc' && <div class="bar"><button type="button" class="ib" aria-label="Назад" onClick={back} hidden={X.env.guest && !X.id}><Ic k="back" /></button>{X.env.guest ? <button type="button" class="lg" onClick={() => go(0)}><img src="/card/logo-w.png" alt="" />Clutch Faceit</button> : <strong>{X.id ? 'Турнир' : ''}</strong>}{X.env.guest && <button type="button" class="b ghost" onClick={X.env.login}>Войти</button>}</div>}
    <div class="scr-t" id="tr-main">{X.id ? <Tour /> : <List />}</div>
    {m && <Match m={m} key={n} />}{p && (p.k === 'ask' ? <Ask p={p} /> : p.k === 'pick' ? <Pick1 p={p} key={p.title} /> : p.k === 'apply' ? <Apply /> : p.k === 'say' ? <Say /> : p.k === 'start' ? <Start /> : p.k === 'times' ? <Times /> : <Edit from={p.from} />)}{X.pic && <Pic />}{X.rev && <Reveal />}{X.vs && <Meet key={X.vs.style + X.vs.m.n} />}<div class="fxl" aria-hidden="true" />
    <div class={cx('tst', X.toastOn && 'on')} role="status">{X.toast}</div></div>;
}
/** One step back; false = there is nowhere to go here. */
function back() {
  if (X.vs || X.rev) { set({ vs: null, rev: null }); return true; }
  if (X.pic) { set({ pic: null }); return true; }
  if (X.pop) { if (X.pop.res) { const p = X.pop; set({ pop: p.under }); p.res(null); } else shut(); return true; }
  if (X.n) { go(X.id, 0); return true; }
  if (X.id) { go(0); return true; }
  if (X.env.leave) X.env.leave(); return false;
}
let root = null, raf = 0, timer = 0; X.onData = news;
X.draw = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; if (root) render(<App />, root); }); };
const fit = () => { const w = innerWidth >= 1000 && innerHeight >= 560; if (w !== X.wide) { X.wide = w; X.draw(); } if (X.env && X.env.host !== 'pc') document.documentElement.classList.toggle('trw', w), document.documentElement.classList.toggle('trn', !w); };
/** Somebody who is logged in hears of every change from the Hub (poke); a stranger looks by himself. */
function clock() {
  clearInterval(timer); let n = 0;
  timer = setInterval(() => { n++; if (document.hidden || !root) return; const live = X.d && X.id && ['live', 'check'].includes(X.d.st), each = X.env.guest ? (live ? 2 : 6) : 6; if (n % each === 0) load(); }, 10_000);
}
window.ClutchTour = {
  mount(el, env, at) {
    if (root && root !== el) { render(null, root); }
    root = el; X.env = env; X.wide = innerWidth >= 1000 && innerHeight >= 560; addEventListener('resize', fit); fit();
    const [id, n] = at || [0, 0]; if (id !== X.id || !X.list) set({ d: id === X.id ? X.d : null, m: id === X.id ? X.m : null, rd: -1, sub: '', tab: '' });
    set({ id, n, pop: null, toastOn: false }); load(); clock();
    return this;
  },
  unmount() { clearInterval(timer); removeEventListener('resize', fit); if (root) render(null, root); root = null; document.documentElement.classList.remove('trw', 'trn'); },
  show(id, n) { if (id !== X.id || n !== X.n) go(id, n || 0); },
  /** The Hub: tournament id has a new version. v = 0: it is gone. */
  poke(id, v) { if (!root) return; if (!X.id || id === X.id) { if (X.d && id === X.id && v && X.d.v >= v) return; clearTimeout(X.pk); X.pk = setTimeout(() => load(v), 60 + Math.random() * 500); } },
  back, where: () => [X.id, X.n], open: () => !!root, redraw: () => X.draw(), can: () => !!(X.vs || X.rev || X.pic || X.pop || X.n || X.id),
};
