// The pages of the tournaments: the list, a tournament (bracket, teams, schedule, rules, the staff's tab), a match, the forms.
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { X, set, cx, go, load, send, say, team, teamsN, myTeam, myMatch, isStaff, rname, mapPic, MAPS, FMT, ST, boText, when, hm, left, pl, tillOf, Ic, Btn, Av, TAv, Nick, Lvl, Man, Clock, useTick, Win, ask, shut, copy, picture, Cells, Tree } from './kit.jsx';
import { Bracket, Row, points } from './bracket.jsx';
import { Desk, StaffMatch, todoText } from './desk.jsx';
import { crack, meet, first, buzz, calm } from './fx.jsx';

const word = (k) => ({ reg: 'reg', live: 'live', check: 'check' })[k] || '';
const Chip = ({ st }) => <span class={cx('chip', word(st))}>{ST[st]}</span>;
const sizeOf = (c) => `${c.size}×${c.size}`;

/* ---------- the list ---------- */
export function List() {
  const L = X.list, my = (X.mine && X.mine.my) || {}, staff = isStaff(), dr = (X.mine && X.mine.drafts) || []; if (!L) return <Wait />;
  const on = L.filter((t) => t.st !== 'done'), old = L.filter((t) => t.st === 'done'), [a, ...rest] = on, todo = staff && X.mine.todo ? on.filter((t) => todoText(X.mine.todo[t.id])) : [];
  return <div class="page list">
    <div class="hd"><h1>Турниры</h1>{staff && <Btn onClick={() => set({ pop: { k: 'edit' } })}><Ic k="plus" />Создать</Btn>}</div>
    {todo.length > 0 && <div class="todo">{todo.map((t) => <button type="button" key={t.id} onClick={() => go(t.id, 0, 'adm')}><Ic k="flag" s={1.4} /><span><strong>{todoText(X.mine.todo[t.id])}</strong><small>{t.title}</small></span><Ic k="right" /></button>)}</div>}
    {a ? <Big t={a} my={my[a.id]} /> : <div class="none"><Tree /><h2>Сейчас турниров нет</h2><p>{staff ? 'Создай первый: шаблон уже заполнен, поменяй название и время.' : 'Как откроем запись, бот напишет в группе Clutch Hub, тема «Турниры».'}</p></div>}
    {rest.length > 0 && <div class="cards">{rest.map((t) => <Card key={t.id} t={t} my={my[t.id]} />)}</div>}
    {dr.length > 0 && <><h2>Черновики</h2><div class="cards">{dr.map((t) => <Card key={t.id} t={t} />)}</div></>}
    {old.length > 0 && <><h2>Прошедшие</h2><div class="cards">{old.map((t) => <Card key={t.id} t={t} />)}</div></>}
  </div>;
}
const Places = ({ n, of }) => <span class="places"><b>{Math.min(n, of)}</b> из {of} {pl(of, 'места', 'мест', 'мест')}</span>;
/** The tournament that matters most now: no photo, only what one wants to know, the prize first. */
function Big({ t, my }) {
  return <button type="button" class="big-t" onClick={() => go(t.id)}>
    <span class="bt-h"><Chip st={t.st} /><b>{sizeOf(t)}</b></span>
    <strong>{t.title}</strong>
    {t.prize && <span class="prize">{t.prize}</span>}
    <span class="facts">{t.st === 'live' ? 'Начался ' + when(t.start) : t.st === 'check' ? 'Начало ' + when(t.start) : `Начало ${when(t.start)}`}<br />{FMT[t.fmt]}, {teamsN(t.slots)}</span>
    <span class="bt-p">{t.av && <span class="faces">{t.av.map((id) => <img key={id} src={'/api/av/p' + id} alt="" onError={(e) => e.target.remove()} />)}</span>}<Places n={t.teams} of={t.slots} /></span>
    <Cells n={t.slots} on={Math.min(t.teams, t.slots)} />
    <span class="b go big">{my ? 'Моя команда' : t.st === 'reg' ? 'Подать заявку' : 'Смотреть сетку'}</span></button>;
}
const Card = ({ t, my }) => <button type="button" class="tc" onClick={() => go(t.id)}><span class={cx('sz', word(t.st))}>{sizeOf(t)}</span><span><strong>{t.title}</strong><small>{t.st === 'done' ? (t.win ? `Чемпион: ${t.win}` : 'Завершён') : `${when(t.start)}${t.prize ? `, приз ${t.prize}` : ''}`}</small>{t.st !== 'done' && <span class="tc-r"><Chip st={t.st} />{my && <em>Ты участвуешь</em>}</span>}</span></button>;
export const Wait = () => <div class="wait" role="status">{X.err === 'net' ? <><p>Нет связи с сервером.</p><Btn onClick={() => load()}>Повторить</Btn></> : X.err === 'gone' ? <><p>Этого турнира больше нет.</p><Btn onClick={() => go(0)}>Все турниры</Btn></> : <img src="/card/logo-w.png" alt="Загрузка" />}</div>;

/* ---------- one tournament ---------- */
const tabsOf = (d, staff) => [...(staff ? [['adm', 'Управление']] : []), ...(d.ms ? [['net', d.fmt === 'rr' ? 'Таблица' : 'Сетка']] : []), ['teams', 'Команды'], ...(d.ms ? [['plan', 'Матчи']] : []), ['info', 'Правила']];
export function Tour() {
  const d = X.d; if (!d) return <Wait />;
  const c = d.cfg, staff = isStaff(), L = tabsOf(d, staff), tab = L.some((x) => x[0] === X.tab) ? X.tab : (staff && !myTeam() && d.st !== 'done' ? L[0] : L.find((x) => x[0] !== 'adm'))[0], ok = d.teams.filter((t) => t.st === 'ok' || t.st === 'out').length, apps = staff ? (d.st === 'reg' || d.st === 'check' ? X.m.apps.filter((a) => a.st === 'new').length : d.st === 'live' ? d.ms.filter((m) => m.st === 'play' && X.m.shots.some((s) => s.n === m.n)).length : 0) : 0;
  const live = d.ms && d.st === 'live' ? d.ms.filter((m) => m.st === 'ban' || m.st === 'play') : [], stage = !live.length || d.fmt === 'de' || d.fmt === 'rr' ? '' : live[0].b === 'g' ? 'групповой этап' : live[0].b === 'w' ? rname(live[0]).replace(/^1\/\d+$/, '$& финала') : 'финал';
  const t = myTeam(), mm = myMatch(), hot = !!t && ((d.st === 'check' && t.cap && !t.ci && t.st !== 'new') || !!mm);
  return <div class="page">
    <div class="hd"><div class="hd-t"><h1>{c.title}</h1><p><span class={cx('chip', word(d.st))}>{d.st === 'live' && stage ? 'Идёт ' + stage : ST[d.st]}</span><span>{sizeOf(c)}, {FMT[c.fmt].toLowerCase()}, {teamsN(d.ms ? ok : c.slots)}</span>{X.wide && <span>{boText(c)}</span>}</p>{c.prize && <p class="prize">{c.prize}</p>}</div>
      <nav class="tabs" aria-label="Разделы турнира">{L.map(([k, n]) => <button type="button" key={k} class={tab === k ? 'on' : ''} aria-current={tab === k ? 'page' : undefined} onClick={() => set({ tab: k })}>{n}{k === 'teams' && ok > 0 && <i>{ok}</i>}{k === 'adm' && apps > 0 && <i class="hot">{apps}</i>}</button>)}</nav></div>
    {(tab !== 'adm' || hot) && <Now />}
    {tab === 'net' ? <Bracket /> : tab === 'teams' ? <Teams /> : tab === 'plan' ? <Plan /> : tab === 'info' ? <Info /> : <Desk />}
  </div>;
}

/** What concerns me now: the application, the check-in, my match, the champion. */
function Now() {
  useTick(); const d = X.d; if (!d) return null; const c = d.cfg, t = myTeam(), g = X.env.guest, ok = d.teams.filter((x) => x.st === 'ok').length, now = Date.now(), m = myMatch();
  const link = () => copy(`${location.origin}/t/${d.id}`, 'Ссылка скопирована'), Copy = <Btn kind="ghost" onClick={link}><Ic k="link" />Ссылка</Btn>;
  if (d.st === 'draft') return <div class="now"><div><strong>Черновик</strong><span>Игроки его не видят. Открой запись во вкладке «Управление».</span></div></div>;
  if (d.st === 'cancel') return <div class="now bad"><div><strong>Турнир отменён</strong></div></div>;
  if (d.st === 'done') { const w = team(d.top[0]); return w ? <div class="now gold-b"><img class="cup" src="/img/cupf_l.webp" alt="" /><div><strong>Чемпион: {w.n}</strong><span>{w.m.map((x) => x.n).join(', ')}{d.top[1] ? `. Второе место: ${team(d.top[1]).n}` : ''}{d.top[2] ? `, третье: ${team(d.top[2]).n}` : ''}</span></div>{Copy}</div> : null; }
  if (t && t.st === 'no') return <div class="now bad"><div><strong>Заявку «{t.n}» отклонили</strong><span>{t.why || 'Причину не указали.'}</span></div>{d.st === 'reg' && t.cap && <Btn onClick={() => set({ pop: { k: 'apply' } })}>Подать новую</Btn>}</div>;
  if (d.st === 'live') {
    if (m) { const op = team(m.t[m.t[0] === t.id ? 1 : 0]), turn = m.st === 'ban' && m.t[m.turn] === t.id; return <div class="now hot"><div><strong>{m.st === 'ban' ? (turn && t.cap ? 'Твой ход: карты' : 'Капитаны банят карты') : 'Твой матч идёт'}</strong><span>{rname(m)}, против {op.n}{m.st === 'play' && m.maps.length ? `, ${m.maps.map((x) => MAPS[x.m]).join(', ')}` : ''}</span></div>{m.st === 'ban' && <Clock to={now + tillOf(m)} />}<Btn kind="dark" onClick={() => go(d.id, m.n)}>Открыть</Btn></div>; }
    if (t && t.st === 'ok') { const nx = d.ms.find((x) => x.st === 'wait' && x.t.includes(t.id)); return nx ? <div class="now"><div><strong>Следующий матч: {rname(nx)}</strong><span>{nx.t[nx.t[0] === t.id ? 1 : 0] > 0 ? `Против ${team(nx.t[nx.t[0] === t.id ? 1 : 0]).n}` : 'Ждём соперника'}{nx.at ? `, ${when(nx.at)}` : '. Бот напишет, когда играть.'}</span></div>{Copy}</div> : null; }
    return null;
  }
  const inn = t && (t.st === 'ok' || t.st === 'res');
  if (d.st === 'check') {
    if (inn && t.cap && !t.ci) return <div class="now hot"><div><strong>Нажми «Мы здесь»</strong><span>{t.st === 'res' ? 'Вы в запасе: сыграете, если кто-то не отметится.' : 'Кто не отметится до начала, уступит место запасу.'}</span></div><Clock to={c.start} end="Время" /><Btn kind="dark" onClick={() => send('tour/checkin', { id: d.id }, 'Отметил, вы в деле')}>Мы здесь</Btn></div>;
    return <div class="now"><div><strong>{inn ? (t.ci ? 'Вы отметились' : 'Капитан ещё не отметился') : 'Идёт чек-ин'}</strong><span>{now < c.start ? `Начало через ${left(c.start - now)}` : 'Сейчас начнём, администрация собирает сетку'}. Отметились {d.teams.filter((x) => x.ci && x.st === 'ok').length} из {ok}.</span></div>{t && t.cap && <Btn kind="ghost" onClick={() => set({ pop: { k: 'apply' } })}>Состав</Btn>}{!t && Copy}</div>;
  }
  if (t) return <div class="now"><div><strong>{t.st === 'new' ? 'Заявка на проверке' : t.st === 'ok' ? 'Команда принята' : 'Команда в запасе'}: {t.n}</strong><span>{t.st === 'new' ? 'Администрация ответит, бот пришлёт сообщение.' : t.st === 'ok' ? `Чек-ин откроется ${when(d.regTill)}. Капитан жмёт «Мы здесь».` : 'Мест пока нет. Отметься на чек-ине: если кто-то не придёт, сыграете вы.'}</span></div>{t.cap ? <Btn kind="ghost" onClick={() => set({ pop: { k: 'apply' } })}><Ic k="pen" />Состав</Btn> : <Btn kind="ghost" onClick={leave}>Выйти</Btn>}</div>;
  return <div class="now reg"><div><strong>Заявки ещё {left(d.regTill - now)}</strong><span>Начало {when(c.start)}. Нужна команда {sizeOf(c)}, один запасной по желанию.</span></div><div class="now-p"><Places n={ok} of={c.slots} /><Cells n={c.slots} on={ok} /></div>{g ? <Btn onClick={X.env.login}>Войти и подать заявку</Btn> : <Btn onClick={() => set({ pop: { k: 'apply' } })}>Подать заявку</Btn>}</div>;
}
async function leave() { const t = myTeam(), live = X.d.st === 'live'; if ((await ask({ title: t.cap ? 'Снять команду?' : 'Выйти из команды?', text: t.cap ? (live ? 'Все оставшиеся матчи станут техническими поражениями.' : 'Заявка пропадёт, тиммейты получат сообщение.') : 'Капитан получит сообщение и поставит замену.', yes: t.cap ? 'Снять' : 'Выйти', bad: true })) === null) return; return send('tour/leave', { id: X.d.id }, t.cap ? 'Команда снята' : 'Ты вышел из команды'); }

function Teams() {
  const d = X.d, L = d.teams.filter((t) => t.st !== 'res'), R = d.teams.filter((t) => t.st === 'res'), my = myTeam(), G = ({ l }) => <div class="tms">{l.map((t) => <section key={t.id} class={cx('tm', my && my.id === t.id && 'my', t.st === 'out' && 'out')}><header><TAv t={t} s={2.5} /><h3>{t.n}</h3>{t.st === 'out' ? <span class="chip">Снята</span> : d.st === 'check' && t.ci ? <span class="chip ok">Здесь</span> : t.s ? <span class="chip" title="Посев">#{t.s}</span> : null}</header>{t.m.map((m) => <Man key={m.id} m={m} />)}{my && my.id === t.id && t.st !== 'out' && (d.st === 'live' ? my.cap : !my.cap) && <Btn kind="ghost" onClick={leave}>{my.cap ? 'Снять команду с турнира' : 'Выйти из команды'}</Btn>}</section>)}</div>;
  return <>{L.length ? <G l={L.sort((a, b) => (a.s || 99) - (b.s || 99))} /> : <p class="t">Принятых команд пока нет.{d.wait > 0 ? ` На проверке: ${d.wait}.` : ''}</p>}{R.length > 0 && <><h2>Запас</h2><p class="t">Играют вместо тех, кто не отметится на чек-ине.</p><G l={R} /></>}</>;
}
function Plan() {
  const M = X.d.ms, on = M.filter((m) => m.st === 'ban' || m.st === 'play'), next = M.filter((m) => m.st === 'wait').sort((a, b) => (a.at || Infinity) - (b.at || Infinity) || a.n - b.n), old = M.filter((m) => m.st === 'done').sort((a, b) => b.end - a.end), S = ({ t, l }) => l.length > 0 && <><h2>{t}</h2><div class="rows">{l.map((m) => <Row key={m.n} m={m} />)}</div></>;
  return <><S t="Сейчас" l={on} /><S t="Дальше" l={next} /><S t="Сыграно" l={old} /></>;
}
function Info() {
  const d = X.d, c = d.cfg, F = [['Формат', `${sizeOf(c)}, ${FMT[c.fmt].toLowerCase()}`], ['Матчи', boText(c) + (c.third ? ', есть матч за 3 место' : '')], ['Начало', when(c.start)], ['Заявки до', when(d.regTill)], ['Матчи идут', c.mode === 'row' ? 'подряд, один за другим' : 'по расписанию'], ['Приз', c.prize || 'не указан']];
  return <div class="info"><dl>{F.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
    {c.rules && <section><h2>Правила турнира</h2><p class="pre">{c.rules}</p></section>}
    <section><h2>Как это проходит</h2><ul><li>Капитан подаёт заявку: название команды и ники тиммейтов. Все должны быть зарегистрированы на Clutch.</li><li>Перед началом чек-ин: капитан жмёт «Мы здесь». Кто не отметился, уступает место команде из запаса.</li><li>Карты банят капитаны по очереди. На первый ход 5 минут, дальше по минуте, потом карту выбирает система.</li><li>После игры пришлите скрин результата на странице матча. Счёт вносит администрация.</li><li>Турнир не меняет ELO и статистику.</li></ul></section></div>;
}

/* ---------- a match ---------- */
export function Match({ m }) {
  useTick(); const d = X.d, t = myTeam(), i = t ? m.t.indexOf(t.id) : -1, A = team(m.t[0]), B = team(m.t[1]), staff = isStaff(), pic = useRef(), was = useRef(m.st), held = useRef(false), [, again] = useState(0);
  // the last ban is still breaking when the match is already on: the tiles stay a moment longer, then the map of the match opens
  const hold = was.current === 'ban' && m.st === 'play' && m.maps.length > 0 && !held.current && !calm(), ban = m.st === 'ban' || hold;
  useEffect(() => { if (!hold) { was.current = m.st; return; } const a = setTimeout(() => { const e = m.maps.length === 1 && document.querySelector(`.tr .vm[data-m="${m.maps[0].m}"]`), q = e && e.getBoundingClientRect(), o = q && document.querySelector('.tr .fxl').getBoundingClientRect(); set({ rev: { m, from: q && [q.top - o.top, o.right - q.right, o.bottom - q.bottom, q.left - o.left].map((v) => Math.round(v)) } }); setTimeout(() => { held.current = true; was.current = 'play'; again((x) => x + 1); }, 560); }, 1150); return () => clearTimeout(a); }, [hold, m.st]);
  useEffect(() => { if (m.st === 'ban' && A && B && (!staff || i >= 0) && first(m)) meet(m); }, [m.st]);
  const Head = ({ x, k }) => <div class={cx('mt', m.st === 'done' && m.w !== k && 'lost')}><TAv t={x} s={4.5} /><strong>{x ? x.n : 'Ждём соперника'}</strong></div>, close = () => go(d.id, 0), host = A && A.m.find((x) => x.cap), gid = host && X.m && X.m.gids && X.m.gids[host.id];
  const shot = async (e) => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; let img; try { img = await picture(f); } catch { say('Картинка не открылась'); return; } await send('tour/shot', { id: d.id, n: m.n, img }, 'Скрин отправлен администрации'); };
  return <Win title={rname(m)} sub={`BO${m.bo}${m.st === 'wait' ? (m.at ? `, ${when(m.at)}` : '') : m.st === 'done' ? `, сыгран ${when(m.end)}` : ''}`} close={close} big>
    <div class="mt-h"><Head x={A} k={0} /><div class="mt-s"><b>{m.st === 'done' || points(m, 0) !== '' ? `${points(m, 0)} : ${points(m, 1)}` : 'VS'}</b><small class={ban ? 'wait' : m.st === 'play' ? 'on' : ''}>{ban ? 'Бан карт' : m.st === 'play' ? 'Идёт' : m.st === 'done' ? (m.tech ? 'Техническое поражение' : 'Сыграно') : 'Ещё не начался'}</small></div><Head x={B} k={1} /></div>
    {A && B && m.st !== 'wait' && !calm() && <button type="button" class="again" onClick={() => meet(m)}><Ic k="play" s={1.1} />Заставка матча</button>}
    {ban && <Veto m={m} side={i} />}
    {staff && d.st !== 'draft' && !hold && <StaffMatch m={m} />}
    {!hold && (m.st === 'play' || m.st === 'done') && m.maps.length > 0 && <div class="mps">{m.maps.map((x) => <div key={x.m} class={cx('mp', x.a < 0 && m.st === 'done' && 'off')}><img src={mapPic(x.m)} alt="" /><strong>{MAPS[x.m]}</strong><span>{x.a >= 0 ? <b>{x.a} : {x.b}</b> : m.st === 'done' ? 'не понадобилась' : `За CT начинает ${team(m.t[x.ct]).n}`}</span><small>{x.by >= 0 ? 'Выбор ' + team(m.t[x.by]).n : m.veto.length ? (m.bo > 1 ? 'Решающая' : 'Осталась после банов') : ''}</small></div>)}</div>}
    {i >= 0 && m.st === 'play' && !hold && <div class="play-b"><p class="t">{i === 0 && host ? <>Лобби в игре создаёт <b>{host.n}</b>{t.cap ? ' (это ты)' : ''}, соперники добавляются по его ID.</> : host ? <>Лобби в игре создаёт <b>{host.n}</b>. Добавься к нему по ID.</> : null}</p>{gid && <Btn kind="ghost" onClick={() => copy(gid, 'ID скопирован')}><Ic k="copy" />ID {gid}</Btn>}<input ref={pic} type="file" accept="image/*" hidden onChange={shot} /><Btn onClick={() => pic.current.click()}><Ic k="img" />Отправить скрин</Btn></div>}
    {(A || B) && <div class="ros">{[A, B].map((x, k) => <div key={k}>{x ? x.m.map((y) => <Man key={y.id} m={y} />) : <p class="t">Соперник станет известен после предыдущего матча.</p>}</div>)}</div>}
    {m.veto.length > 0 && !ban && <p class="t log">{m.veto.filter((v) => v.act !== 'left').map((v) => `${team(m.t[v.s]).n}: ${v.act === 'ban' ? 'бан' : 'выбор'} ${MAPS[v.m]}${v.auto ? ' (время вышло)' : ''}`).join('. ')}.</p>}
  </Win>;
}
/** The captains ban in turn: tap a map, then the button, so a slip of the finger bans nothing. */
function Veto({ m, side }) {
  const [p, setP] = useState(-1), d = X.d, t = myTeam(), my = side >= 0 && t.cap && m.turn === side, who = team(m.t[m.turn]), at = (k) => m.veto.find((v) => v.m === k), box = useRef(), had = useRef(m.veto.length), end = m.st !== 'ban'; useEffect(() => setP(-1), [m.veto.length]);
  useLayoutEffect(() => { for (const v of m.veto.slice(had.current)) { const e = box.current.querySelector(`[data-m="${v.m}"]`); if (e && v.act === 'ban') crack(e, v.m); else if (e && v.act === 'pick') { buzz('medium'); e.classList.add('now'); } } had.current = m.veto.length; }, [m.veto.length]);
  return <div class="veto" ref={box}><div class={cx('vt-h', my && 'my')}><strong>{end ? 'Карты выбраны' : my ? (m.act === 'pick' ? 'Выбери карту, на которой хочешь играть' : 'Твой ход: убери карту') : `${who.n} ${m.act === 'pick' ? 'выбирает карту' : 'банит карту'}`}</strong>{!end && <Clock to={Date.now() + tillOf(m)} end="…" />}</div>
    <div class="vts">{d.pool.map((k) => { const v = at(k); return <button type="button" key={k} data-m={k} disabled={!my || !!v} class={cx('vm', v && v.act, p === k && 'sel')} aria-pressed={p === k} onClick={() => setP(k)}><img src={mapPic(k)} alt="" /><strong>{MAPS[k]}</strong><small>{v && v.act !== 'left' ? `${v.act === 'ban' ? 'Бан' : 'Выбор'}: ${team(m.t[v.s]).n}` : ''}</small></button>; })}</div>
    {my && <Btn big disabled={p < 0} onClick={() => send('tour/ban', { id: d.id, n: m.n, map: p })}>{p < 0 ? 'Нажми на карту' : `${m.act === 'pick' ? 'Выбрать' : 'Забанить'} ${MAPS[p]}`}</Btn>}</div>;
}

/* ---------- the application ---------- */
export function Apply() {
  const d = X.d, t = myTeam() && myTeam().st !== 'no' ? myTeam() : null, n = d.cfg.size - 1, from = (m) => ({ key: m.key, nick: m.n, lv: m.lv, gid: m.gid, id: m.id, av: m.av }), main = t ? t.m.filter((m) => !m.sub && m.key !== meKey(t)).map(from) : [], [name, setName] = useState(t ? t.n : ''), [L, setL] = useState(Array.from({ length: n }, (_, i) => main[i] || null)), [sub, setSub] = useState(t && t.m.find((m) => m.sub) ? from(t.m.find((m) => m.sub)) : null);
  const used = [...L, sub].filter(Boolean).map((x) => x.key), go_ = async () => { const r = await send(t ? 'tour/edit' : 'tour/apply', { id: d.id, name: name.trim(), mates: L.filter(Boolean).map((x) => x.key), sub: sub ? sub.key : null }, t ? 'Состав сохранён' : 'Заявка отправлена'); if (r.ok) shut(); };
  return <Win title={t ? 'Состав команды' : 'Заявка на турнир'} sub={`${d.cfg.title}, ${sizeOf(d.cfg)}`} foot={<>{t && <Btn kind="ghost" onClick={leave}>Снять команду</Btn>}<Btn big disabled={name.trim().length < 2 || L.some((x) => !x)} onClick={go_}>{t ? 'Сохранить' : 'Подать заявку'}</Btn></>}>
    <label class="f"><span>Название команды</span><input value={name} maxLength={20} onInput={(e) => setName(e.target.value)} placeholder="Например, Ночная смена" /></label>
    <p class="t">{n === 1 ? 'Впиши ник тиммейта, остальное подтянется само.' : 'Впиши ники тиммейтов, остальное подтянется само.'} Ты капитан и уже в составе.</p>
    {L.map((x, i) => <Pick key={i} label={n === 1 ? 'Тиммейт' : `Игрок ${i + 2}`} v={x} used={used} set={(p) => setL(L.map((q, k) => (k === i ? p : q)))} />)}
    <Pick label="Запасной (по желанию)" v={sub} used={used} set={setSub} />
    {!t && <p class="t">Тиммейтам придёт сообщение от бота. Соглашаться не нужно, но выйти из команды они смогут.</p>}</Win>;
}
const meKey = (t) => { const c = t.m.find((m) => m.cap); return c ? c.key : ''; };
function Pick({ label, v, set: put, used }) {
  const [q, setQ] = useState(''), [L, setL] = useState(null), k = useRef(0);
  useEffect(() => { const s = q.trim(), n = ++k.current; if (s.length < 2) { setL(null); return; } const t = setTimeout(() => X.env.api('search?q=' + encodeURIComponent(s)).then((r) => { if (n === k.current) setL(r.ok ? r.players : []); }), 280); return () => clearTimeout(t); }, [q]);
  const lv = (p) => (p.lv != null ? p.lv : p.played < 10 ? 0 : X.env.level(p.elo)), pic = (p, s) => (p.id ? <Av m={p} s={s} /> : <img class={cx('av', !p.av && 'av0')} src={p.av ? '/api/av/' + p.key : '/card/logo-w.png'} alt="" style={{ width: s + 'rem', height: s + 'rem' }} />);
  if (v) return <div class="f"><span>{label}</span><div class="man picked">{pic(v, 2.25)}<span class="man-n"><b>{v.nick}</b><small>ID {v.gid}</small></span><Lvl n={lv(v)} s={1.9} /><button type="button" class="ib" aria-label={'Убрать ' + v.nick} onClick={() => { put(null); setQ(''); }}><Ic k="x" s={1.1} /></button></div></div>;
  return <div class="f"><label><span>{label}</span><span class="inp"><Ic k="search" /><input value={q} onInput={(e) => setQ(e.target.value)} placeholder="Ник или WalkerX ID" autocomplete="off" autocapitalize="off" spellcheck={false} /></span></label>
    {L && <div class="sug" role="listbox">{L.length ? L.slice(0, 5).map((p) => { const busy = used.includes(p.key); return <button type="button" role="option" key={p.key} class="man" disabled={busy || p.bn === true} onClick={() => put({ key: p.key, nick: p.nick, gid: p.gid, lv: lv(p), av: p.av })}>{pic(p, 2.25)}<span class="man-n"><b>{p.nick}</b><small>{p.bn === true ? 'Заблокирован' : busy ? 'Уже в составе' : 'ID ' + p.gid}</small></span><Lvl n={lv(p)} s={1.9} /></button>; }) : <p class="t">Такого игрока нет. Он должен пройти регистрацию на Clutch.</p>}</div>}</div>;
}

export { Nick, pl };
