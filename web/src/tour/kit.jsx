// Tournaments, the page (31.12, «1 · Классика»): one for the mini app, the site on a computer and the open link. This file: the state that
// everybody shares, the server, small parts. bracket.jsx draws the brackets, pages.jsx the rest, main.jsx puts it on the screen.
import { useEffect, useRef, useState } from 'preact/hooks';
import NC from '../../../src/nickcolors.json';
import * as T from '../../../src/tour.ts';

/** env = who hosts the page (main.jsx); id 0 = the list; n = the open match; d = the tournament, m = what is mine in it; pop = a window. */
export const X = { env: null, wide: false, id: 0, n: 0, tab: '', list: null, mine: null, d: null, m: null, pop: null, toast: '', toastOn: false, err: '', rd: -1, seen: 0, pic: null, news: [], newsOf: 0, fly: null, vs: null, rev: null, draw: () => {} };
export const set = (o) => { Object.assign(X, o); X.draw(); };

export const cx = (...a) => a.filter(Boolean).join(' ');
export const pl = (n, a, b, c) => { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 12 || h > 14) ? b : c; };
export const teamsN = (n) => `${n} ${pl(n, 'команда', 'команды', 'команд')}`;
const MON = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
export const hm = (t) => new Date(t).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
export function when(t) {
  const d = new Date(t), n = new Date(), day = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime(), k = Math.round((day(d) - day(n)) / 864e5);
  return (k === 0 ? 'сегодня' : k === 1 ? 'завтра' : k === -1 ? 'вчера' : `${d.getDate()} ${MON[d.getMonth()]}`) + ', ' + hm(t);
}
export const mmss = (s) => { s = Math.max(0, Math.ceil(s)); const h = Math.floor(s / 3600); return h ? `${h}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}` : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
/** «2 дня 4 часа», «35 минут»: how long is left. */
export function left(ms) { const m = Math.max(0, Math.round(ms / 6e4)), d = Math.floor(m / 1440), h = Math.floor(m / 60) % 24; return d ? `${d} ${pl(d, 'день', 'дня', 'дней')}${h ? ` ${h} ч` : ''}` : h ? `${h} ч${m % 60 ? ` ${m % 60} мин` : ''}` : `${Math.max(1, m)} ${pl(Math.max(1, m), 'минута', 'минуты', 'минут')}`; }

export const MAPS = T.TOUR_MAPS, FMT = T.FMT_NAME, mapPic = (i) => `/maps/${MAPS[i] ? MAPS[i].toLowerCase().replace(/\s/g, '') : 'sandstone'}.webp`;
export const ST = { draft: 'Черновик', reg: 'Открыта запись', check: 'Чек-ин', live: 'Идёт', done: 'Завершён', cancel: 'Отменён' };
export const boText = (c) => (c.fmt === 'rr' ? `Все матчи BO${c.bo}` : c.boS === c.bo && c.boF === c.bo ? `Все матчи BO${c.bo}` : c.boS === c.bo ? `BO${c.bo}, финал BO${c.boF}` : `BO${c.bo}, полуфиналы BO${c.boS}, финал BO${c.boF}`);

/* ---------- the server ---------- */
const open = (path) => fetch('/api/' + path).then((r) => r.json()).catch(() => ({ ok: false, error: 'network' }));
let asked = 0;
/** Reads what the screen shows. v = the version the Hub has just named (its answer is never an old copy). */
export async function load(v) {
  const id = X.id, q = ++asked, env = X.env;
  if (!id) {
    const [L, M] = await Promise.all([open('t'), env.guest ? null : env.api('tour/me')]); if (q !== asked) return;
    set({ list: L.ok ? L.list : X.list || [], mine: M && M.ok ? M : X.mine, err: L.ok ? '' : 'net' }); return;
  }
  const [D, M] = await Promise.all([open('t/' + id + (v ? '?v=' + v : '')), env.guest ? null : env.api('tour/me?id=' + id)]); if (q !== asked) return;
  const d = D.ok ? D : M && M.t ? M.t : null; if (d) { d.got = Date.now(); if (X.onData) X.onData(d, X.d); }
  set(d ? { d, m: M && M.ok ? M : null, err: '' } : { d: D.error === 'network' ? X.d : null, err: D.error === 'network' ? 'net' : 'gone' });
}
const TX = {
  network: 'Нет связи с сервером', cool: '', not_registered: 'Сначала пройди регистрацию', forbidden: 'Нет прав', not_found: 'Этого турнира больше нет', banned: 'Аккаунт заблокирован',
  reg_closed: 'Приём заявок закончился', in_team: 'Ты уже в команде этого турнира', apps_full: 'Заявок слишком много, приём закрыт', bad_name: 'Название команды: от 2 до 20 символов, без скобок', name_rude: 'Такое название не подойдёт', name_reserved: 'Такое название занято для администрации', name_taken: 'Команда с таким названием уже есть',
  need_mates: 'Добавь всех игроков основы', twice: 'Один игрок указан дважды', no_player: 'Игрок не найден', no_team: 'Ты не в команде этого турнира', not_cap: 'Это может только капитан', started: 'Турнир уже начался', early: 'Чек-ин ещё не открыт', not_ok: 'Заявку ещё не приняли', not_full: 'В основе не хватает игроков, поставь замену',
  no_match: 'Этот матч уже недоступен', ban_over: 'Карты уже выбраны', not_turn: 'Сейчас ходит соперник', map_gone: 'Эта карта уже занята', bad_image: 'Картинка не подошла', img_many: 'Больше пяти скринов на матч не нужно',
  bad_title: 'Название турнира: от 3 до 40 символов', bad_fmt: 'Выбери формат', bad_slots: 'Выбери число команд', bad_start: 'Начало: не раньше чем через 10 минут', far_start: 'Начало: не позже чем через 90 дней', has_teams: 'Заявки уже есть, размер команды не поменять', bad_state: 'Сейчас так нельзя', cancelled: 'Турнир отменён',
  has_results: 'Результаты уже есть', bad_score: 'Проверь счёт: ничьей быть не может', extra_map: 'Матч решился раньше, лишняя карта', same_map: 'Одна карта указана дважды', next_done: 'Следующий матч уже сыгран. Сначала сними его результат', not_open: 'Соперники ещё не известны', not_wait: 'Матч уже идёт', bad_time: 'Это время уже прошло', not_done: 'Матч ещё не сыгран',
  bad_text: 'Напиши хотя бы пару слов', nobody: 'Пока некому писать: команд нет', say_soon: 'Подожди полминуты перед следующим сообщением',
};
export function why(r) {
  if (r.error === 'mate_in_team') return `${r.nick || 'Игрок'} уже в другой команде этого турнира`; if (r.error === 'mate_banned') return `${r.nick || 'Игрок'} заблокирован`;
  if (r.error === 'cool' && !r.wait) return ''; if (r.error === 'few_teams') return `Нужно хотя бы ${teamsN(r.need)}, отметилось ${r.have}`; if (r.error === 'cool') return `Не так быстро, подожди ${r.wait || 5} с`;
  return TX[r.error] || 'Не получилось, попробуй ещё раз';
}
let toastT = 0;
export const say = (t) => { if (!t) return; clearTimeout(toastT); set({ toast: t, toastOn: true }); toastT = setTimeout(() => set({ toastOn: false }), 3200); };
/** A change: the answer, a word about it, everything read again. */
export async function send(path, body, ok) {
  const r = await X.env.api(path, body);
  if (r.ok) { if (ok) say(typeof ok === 'function' ? ok(r) : ok); await load(Date.now() % 1e9); } else { say(why(r)); if (r.error !== 'network' && r.error !== 'cool') load(); }
  return r;
}
export const adm = (act, body, ok) => send('admin/tour/' + act, { id: X.id, ...body }, ok);

/* ---------- going round ---------- */
export function go(id, n = 0, tab = '') { const same = id === X.id; set({ id, n, tab: same && !tab ? X.tab : tab, pop: null, ...(same ? {} : { d: null, m: null, rd: -1, sub: '', fly: null }), vs: null, rev: null }); if (!same || !id) load(); X.env.at(id, n); }
export const team = (id) => (X.d && X.d.teams.find((t) => t.id === id)) || null;
export const myTeam = () => (X.m && X.m.team) || null;
export const myMatch = () => { const t = myTeam(); return t && X.d.ms ? X.d.ms.find((m) => m.t.includes(t.id) && (m.st === 'ban' || m.st === 'play')) || null : null; };
export const isStaff = () => !!((X.id ? X.m : X.mine) && (X.id ? X.m : X.mine).staff);
export const rname = (m) => T.roundName(X.d, m);
/** What is left of a captain's time (ms), as the server counted it. */
export const tillOf = (m) => (m.left || 0) - (Date.now() - X.d.got);

/* ---------- parts ---------- */
const P = {
  x: <path d="M6 6l12 12M18 6L6 18" />, back: <path d="M15 5l-7 7 7 7" />, right: <path d="M9 5l7 7-7 7" />, check: <path d="M5 12.500l4.500 4.500L19 7" />, plus: <path d="M12 5v14M5 12h14" />, pen: <path d="M4 20l1-4.500L16.500 4 20 7.500 8.500 19z" />, link: <path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.700-5.700l-1.500 1.500M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.700 5.700l1.500-1.500" />,
  dots: <path d="M6 12h.01M12 12h.01M18 12h.01" stroke-width="3.6" />, gear: <><path d="M4 7h9M17 7h3M4 17h3M11 17h9" /><circle cx="15" cy="7" r="2.2" /><circle cx="9" cy="17" r="2.2" /></>, send: <path d="M20 4L3.8 10.6l6.4 2.9L20 4zm0 0l-5.800 15.600-4-6.100" stroke-linejoin="round" />, again: <path d="M4 12a8 8 0 0 1 13.700-5.600L20 8.600M20 4v4.600h-4.600M20 12a8 8 0 0 1-13.700 5.600L4 15.400M4 20v-4.600h4.600" />, mix: <path d="M4 7h3.500l8 10H20M4 17h3.500l2.300-2.900M13.300 9.700L15.500 7H20M17.500 4.500L20 7l-2.500 2.500M17.500 14.500L20 17l-2.500 2.500" />, flag: <path d="M6 20V4.500h11.500l-2.500 4 2.500 4H6" stroke-linejoin="round" />, down: <path d="M6 9.500l6 6 6-6" />, net: <path d="M3 4.500h4.500a1.500 1.500 0 0 1 1.500 1.500v3a1.500 1.500 0 0 1-1.500 1.500H3M3 13.500h4.500a1.500 1.500 0 0 1 1.500 1.500v3a1.500 1.500 0 0 1-1.500 1.500H3M9 7.500h4a1.500 1.500 0 0 1 1.500 1.500v6a1.500 1.500 0 0 1-1.500 1.500H9M14.500 12H21" />,
  play: <path d="M8 5.5v13l10.500-6.500z" stroke-linejoin="round" />, crown: <path d="M4 18h16M4.500 15L3 6.500l5 3.500 4-6 4 6 5-3.500L19.500 15z" stroke-linejoin="round" />, img: <><rect x="4" y="5" width="16" height="14" rx="2" /><path d="M4 16l4.500-4.500 4 4 2.500-2.500 5 5" /></>, clock: <><circle cx="12" cy="12" r="8.500" /><path d="M12 7v5.200l3.400 2" /></>, trash: <path d="M5 7h14M10 7V4.500h4V7M7 7l1 13h8l1-13" />, search: <><circle cx="11" cy="11" r="6.500" /><path d="M16 16l4.500 4.500" /></>, copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></>,
};
export const Ic = ({ k, s = 1.25 }) => <svg viewBox="0 0 24 24" width={s + 'rem'} height={s + 'rem'} fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{P[k]}</svg>;
/** A button that waits for its answer and cannot be pressed twice. */
export function Btn({ kind = '', big, onClick, children, disabled, ...r }) {
  const [busy, setBusy] = useState(false), live = useRef(true); useEffect(() => () => { live.current = false; }, []);
  return <button type="button" {...r} disabled={disabled || busy} class={cx('b', kind, big && 'big', r.class)} onClick={async (e) => { const p = onClick && onClick(e); if (p && p.then) { setBusy(true); try { await p; } finally { if (live.current) setBusy(false); } } }}>{children}</button>;
}
export const LOGO = '/card/logo-w.png';
export const Av = ({ m, s = 1.75 }) => { const st = { width: s + 'rem', height: s + 'rem' }; return m && m.av ? <img class="av" src={'/api/av/p' + m.id} alt="" loading="lazy" style={st} onError={(e) => { e.target.src = LOGO; e.target.classList.add('av0'); }} /> : <img class="av av0" src={LOGO} alt="" style={st} />; };
/** A team is shown by its captain's picture. */
export const TAv = ({ t, s }) => <Av m={t && (t.m.find((x) => x.cap) || t.m[0])} s={s} />;
/** The things a player wears lie in the app's own component: frames (FR, how each one sits: FRFIT) and banners (BN, where to cut: BFOC). */
const C = () => (window.__clutch && window.__clutch.comp) || null;
/** A picture in its frame, as everywhere in the app. */
export function FAv({ m, s = 3 }) {
  const c = C(), i = m.f, f = c && i >= 0 && c.FRFIT && c.FRFIT[i], src = f && !c.FRG.includes(i) ? c.FR[i][0] : '', W = f ? 360 / f[0] : 0;
  return <span class="fav" style={{ width: s + 'rem', height: s + 'rem' }}><Av m={m} s={s} />{src && <img class="avf" src={src} alt="" style={{ left: (0.5 - f[1] / 360 * W) * 100 + '%', top: (0.5 - f[2] / 360 * W) * 100 + '%', width: W * 100 + '%', height: W * 100 + '%' }} />}</span>;
}
/** His banner as a ground; without one the dark plate with our sign. */
export function Plate({ m }) {
  const c = C(), i = m.b, on = c && i >= 0 && c.bnIs_ && c.bnIs_(i); return <span class={cx('pln', !on && 'pl0')}><img src={on ? c.BN[i][0] : LOGO} alt="" style={on ? { objectPosition: (c.BFOC[i] == null ? 50 : c.BFOC[i]) + '% 50%' } : undefined} onError={(e) => { e.target.style.visibility = 'hidden'; }} /></span>;
}
const G = Object.fromEntries(NC.map((g) => [g.id, `linear-gradient(90deg,${g.c.join(',')})`]));
export const grad = (id) => (id && G[id] ? { backgroundImage: G[id], WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' } : undefined);
export const Lvl = ({ n, s = 1.75 }) => <img class="lvl" src={`/img/lv${n || 'cal'}.webp`} alt={n ? 'Уровень ' + n : 'Калибровка'} style={{ width: s + 'rem', height: s + 'rem' }} />;
export const Nick = ({ m }) => <span class="nk">{m.tag && <i style={grad(m.tc)}>[{m.tag}]</i>}<b style={grad(m.c)}>{m.n}</b></span>;
/** A player's row: opens his page when somebody is logged in. */
export function Man({ m, note, right }) {
  const key = X.m && X.m.keys && X.m.keys[m.id], gid = X.m && X.m.gids && X.m.gids[m.id], In = <><Av m={m} s={2.25} /><span class="man-n"><Nick m={m} />{(note || m.sub || m.cap || gid) && <small>{[note || (m.cap ? 'Капитан' : m.sub ? 'Запасной' : ''), gid ? 'ID ' + gid : ''].filter(Boolean).join(', ')}</small>}</span><Lvl n={m.lv} s={1.9} />{right}</>;
  return key && !X.env.guest ? <button type="button" class="man" onClick={() => X.env.player(key)}>{In}</button> : <div class="man">{In}</div>;
}
export const Seg = ({ v, set: f, list, wrap }) => <div class={cx('seg', wrap && 'wrap')} role="group">{list.map(([k, n]) => <button type="button" key={k} aria-pressed={v === k} class={v === k ? 'on' : ''} onClick={() => f(k)}>{n}</button>)}</div>;
/** Ticks once a second while it stands on the screen. */
export function useTick() { const [, f] = useState(0); useEffect(() => { const t = setInterval(() => f((x) => x + 1), 1000); return () => clearInterval(t); }, []); }
export const Clock = ({ to, end }) => { useTick(); const s = (to - Date.now()) / 1000; return <span class="num">{s > 0 ? mmss(s) : end || '0:00'}</span>; };

/* ---------- windows ---------- */
export const shut = () => set({ pop: null });
export function Win({ title, sub, children, foot, big, close = shut }) {
  const ref = useRef();
  useEffect(() => { const was = document.activeElement; if (ref.current) ref.current.focus({ preventScroll: true }); return () => { if (was && was.focus && document.contains(was)) was.focus({ preventScroll: true }); }; }, []);
  return <div class="dim" onClick={(e) => { if (e.target === e.currentTarget) close(); }}><section class={cx('win', big && 'wbig')} role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} ref={ref}><header><div><h2>{title}</h2>{sub && <p>{sub}</p>}</div><button type="button" class="ib" aria-label="Закрыть" onClick={close}><Ic k="x" /></button></header><div class="win-b">{children}</div>{foot && <footer>{foot}</footer>}</section></div>;
}
/** A choice out of a few: big rows with a word of explanation; answers the key or null. */
export const pick = (o) => new Promise((res) => set({ pop: { k: 'pick', ...o, under: X.pop && X.pop.k !== 'pick' ? X.pop : null, res } }));
export function Pick1({ p }) {
  const end = (x) => { set({ pop: p.under }); p.res(x); };
  return <Win title={p.title} sub={p.sub} close={() => end(null)}><div class="menu">{p.list.filter(Boolean).map(([k, ic, t, s, bad]) => <button type="button" key={k} class={bad ? 'bad' : ''} onClick={() => end(k)}><Ic k={ic} s={1.4} /><span><strong>{t}</strong>{s && <small>{s}</small>}</span></button>)}</div></Win>;
}
/** The screenshots of a match over everything, one after another. */
export const show = (list, i = 0) => set({ pic: { list, i } });
export function Pic() {
  const { list, i } = X.pic, s = list[i]; return <div class="pic" role="dialog" aria-modal="true" aria-label="Скрин матча" onClick={() => set({ pic: null })}><img src={'/api/cimg/' + s.id} alt={'Скрин от ' + s.by} /><p>{s.by}, {hm(s.at)}{list.length > 1 ? `. Скрин ${i + 1} из ${list.length}` : ''}</p><div class="acts">{list.length > 1 && <Btn kind="ghost" onClick={(e) => { e.stopPropagation(); show(list, (i + 1) % list.length); }}>Следующий</Btn>}<Btn>Закрыть</Btn></div></div>;
}
/** The places of a tournament (or its matches) as a row of cells. on = how many are full, hot = how many of them go on now. */
export const Cells = ({ n, on, hot = 0, ok = 0 }) => <span class="cells" style={{ '--n': n > 20 ? 16 : n }} aria-hidden="true">{Array.from({ length: n }, (_, i) => <i key={i} class={i < ok ? 'ok' : i < on ? 'on' : i < on + hot ? 'hot' : ''} />)}</span>;
/** The lines of a bracket, the drawing of the tournaments: they come together at the right edge. */
export const Tree = ({ c = '' }) => <svg class={'tree ' + c} viewBox="0 0 300 240" fill="none" aria-hidden="true"><path d="M0 15H60V45H0M0 75H60V105H0M0 135H60V165H0M0 195H60V225H0M60 30H130V90H60M60 150H130V210H60M130 60H200V180H130M200 120H300" /></svg>;
/** The moving light of the whole app (glow_ui.py), the same five spots, on a tiny canvas. */
const LT = [[120, 190, 120, 120, 23, 31, 0.4, 270, 235, 0.34, 9, 0], [285, 400, 115, 150, 29, 21, 2.1, 235, 250, 0.3, 11, 1], [200, 330, 185, 130, 26, 37, 4, 175, 165, 0.13, 7.5, 2], [90, 610, 110, 130, 33, 25, 1.2, 220, 205, 0.27, 10, 1], [290, 760, 130, 110, 21, 28, 5.2, 255, 210, 0.3, 8.2, 0]];
export function Light({ c }) {
  const ref = useRef();
  useEffect(() => {
    const cv = ref.current, g = cv.getContext('2d'), main = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), top = main.indexOf(Math.max(...main)), lo = Math.min(...main), red = (k, b) => main.map((v, j) => Math.round(j === top ? v : lo + (v - lo) * k + b)).join(',');
    const S = [red(0.8, 0), red(0.42, 10), '205,212,226'].map((w) => { const e = document.createElement('canvas'); e.width = e.height = 128; const q = e.getContext('2d'), r = q.createRadialGradient(64, 64, 0, 64, 64, 64); for (let i = 0; i <= 16; i++) r.addColorStop(i / 16, `rgba(${w},${(Math.cos((i / 16) * Math.PI / 2) ** 2.2).toFixed(4)})`); q.fillStyle = r; q.fillRect(0, 0, 128, 128); return e; });
    cv.width = 78; cv.height = 169; g.scale(0.2, 0.2); const calm = matchMedia('(prefers-reduced-motion: reduce)').matches; let raf = 0, was = 0;
    const draw = (t) => { if (!calm) raf = requestAnimationFrame(draw); if (t - was < 40 && was) return; was = t; const s = t / 1000 + 40, W = 6.2832; g.clearRect(0, 0, 390, 845); for (const [x, y, ax, ay, tx, ty, p, rx, ry, a, b, k] of LT) { g.globalAlpha = a * (0.72 + 0.28 * Math.sin((s / b) * W + p)); g.drawImage(S[k], x + ax * Math.sin((s / tx) * W + p) - rx, y + ay * Math.cos((s / ty) * W + p * 1.7) - ry, rx * 2, ry * 2); } };
    raf = requestAnimationFrame(draw); return () => cancelAnimationFrame(raf);
  }, [c]);
  return <canvas class="light" ref={ref} aria-hidden="true" />;
}
/** A question before something that cannot be taken back; input = a line of text to add, chips = ready words for it. Answers null (no) or the text. */
export const ask = (o) => new Promise((res) => set({ pop: { k: 'ask', ...o, under: X.pop && X.pop.k !== 'ask' ? X.pop : null, res } }));
export function Ask({ p }) {
  const [v, setV] = useState(''), end = (x) => { set({ pop: p.under }); p.res(x); };
  return <Win title={p.title} close={() => end(null)} foot={<><Btn kind="ghost" onClick={() => end(null)}>{p.no || 'Нет'}</Btn><Btn kind={p.bad ? 'bad' : ''} onClick={() => end(v.trim())}>{p.yes}</Btn></>}>{p.text && <p class="t">{p.text}</p>}{p.input && <label class="f"><span>{p.input}</span><input value={v} maxLength={120} onInput={(e) => setV(e.target.value)} placeholder={p.ph} /></label>}{p.chips && <div class="chips">{p.chips.map((t) => <button type="button" key={t} class={v === t ? 'on' : ''} aria-pressed={v === t} onClick={() => setV(v === t ? '' : t)}>{t}</button>)}</div>}</Win>;
}
export async function copy(t, done) {
  let ok = false; try { await navigator.clipboard.writeText(t); ok = true; } catch { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.append(a); a.select(); try { ok = document.execCommand('copy'); } catch { ok = false; } a.remove(); }
  say(ok ? done : 'Скопируй сам: ' + t);
}
/** A photo of the phone → a JPEG small enough for the server. */
export function picture(file) {
  return new Promise((res, rej) => {
    const im = new Image(), u = URL.createObjectURL(file); im.onerror = () => { URL.revokeObjectURL(u); rej(new Error('bad')); };
    im.onload = () => { let k = Math.min(1, 1600 / Math.max(im.width, im.height)), q = 0.85, s = ''; const c = document.createElement('canvas'); do { c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); s = c.toDataURL('image/jpeg', q); k *= 0.85; q -= 0.06; } while (s.length > 650_000 && q > 0.3); URL.revokeObjectURL(u); res(s); };
    im.src = u;
  });
}
export { T };
