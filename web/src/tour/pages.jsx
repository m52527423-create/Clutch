// The pages of the tournaments: the list, a tournament (bracket, teams, schedule, rules, the staff's tab), a match, the forms.
import { useEffect, useRef, useState } from 'preact/hooks';
import { X, set, cx, go, load, send, adm, say, why, team, teamsN, myTeam, myMatch, isStaff, rname, mapPic, MAPS, FMT, ST, boText, when, hm, left, pl, tillOf, Ic, Btn, Av, TAv, Nick, Lvl, Man, Seg, Clock, useTick, Win, ask, shut, copy, picture, T } from './kit.jsx';
import { Bracket, Row, points } from './bracket.jsx';

const word = (k) => ({ reg: 'reg', live: 'live', check: 'check' })[k] || '';
const Chip = ({ st }) => <span class={cx('chip', word(st))}>{ST[st]}</span>;
const sizeOf = (c) => `${c.size}×${c.size}`;

/* ---------- the list ---------- */
export function List() {
  const L = X.list, my = (X.mine && X.mine.my) || {}, staff = isStaff(), dr = (X.mine && X.mine.drafts) || []; if (!L) return <Wait />;
  const on = L.filter((t) => t.st !== 'done'), old = L.filter((t) => t.st === 'done'), [a, ...rest] = on;
  return <div class="page list">
    <div class="hd"><h1>Турниры</h1>{staff && <Btn onClick={() => set({ pop: { k: 'edit' } })}><Ic k="plus" />Создать</Btn>}</div>
    {a ? <button type="button" class="big-t" onClick={() => go(a.id)}><img src={mapPic(a.map)} alt="" /><span class="bt-b"><Chip st={a.st} /><strong>{a.title}</strong><span class="bt-f"><span>{sizeOf(a)}, {FMT[a.fmt].toLowerCase()}</span><span>{when(a.start)}</span>{a.prize && <span class="gold">Приз: {a.prize}</span>}</span><span class="bt-l"><Places n={a.teams} of={a.slots} /><span class="b go">{my[a.id] ? 'Моя команда' : a.st === 'reg' ? 'Подать заявку' : 'Смотреть сетку'}</span></span></span></button>
      : <div class="none"><img src="/img/cupf_l.webp" alt="" /><h2>Сейчас турниров нет</h2><p>Как откроем запись, бот напишет в группе Clutch Hub, тема «Турниры».</p></div>}
    {rest.length > 0 && <div class="cards">{rest.map((t) => <Card key={t.id} t={t} my={my[t.id]} />)}</div>}
    {dr.length > 0 && <><h2>Черновики</h2><div class="cards">{dr.map((t) => <Card key={t.id} t={t} />)}</div></>}
    {old.length > 0 && <><h2>Прошедшие</h2><div class="cards">{old.map((t) => <Card key={t.id} t={t} />)}</div></>}
  </div>;
}
const Places = ({ n, of }) => <span class="places"><span class="pbar"><i style={{ width: Math.min(100, (n / of) * 100) + '%' }} /></span>{Math.min(n, of)} из {of}</span>;
const Card = ({ t, my }) => <button type="button" class="tc" onClick={() => go(t.id)}><img src={mapPic(t.map)} alt="" /><span><strong>{t.title}</strong><small>{t.st === 'done' ? (t.win ? `Чемпион: ${t.win}` : 'Завершён') : `${sizeOf(t)}, ${when(t.start)}`}</small>{t.st !== 'done' && <span class="tc-r"><Chip st={t.st} />{my && <em>Ты участвуешь</em>}</span>}</span></button>;
export const Wait = () => <div class="wait" role="status">{X.err === 'net' ? <><p>Нет связи с сервером.</p><Btn onClick={() => load()}>Повторить</Btn></> : X.err === 'gone' ? <><p>Этого турнира больше нет.</p><Btn onClick={() => go(0)}>Все турниры</Btn></> : <img src="/card/logo-w.png" alt="Загрузка" />}</div>;

/* ---------- one tournament ---------- */
const tabsOf = (d, staff) => [...(d.ms ? [['net', d.fmt === 'rr' ? 'Таблица' : 'Сетка']] : []), ['teams', 'Команды'], ...(d.ms ? [['plan', 'Матчи']] : []), ['info', 'Правила'], ...(staff ? [['adm', 'Управление']] : [])];
export function Tour() {
  const d = X.d; if (!d) return <Wait />;
  const c = d.cfg, staff = isStaff(), L = tabsOf(d, staff), tab = L.some((x) => x[0] === X.tab) ? X.tab : L[0][0], ok = d.teams.filter((t) => t.st === 'ok' || t.st === 'out').length, apps = X.m && X.m.apps ? X.m.apps.filter((a) => a.st === 'new').length : 0;
  const live = d.ms && d.st === 'live' ? d.ms.filter((m) => m.st === 'ban' || m.st === 'play') : [], stage = !live.length || d.fmt === 'de' || d.fmt === 'rr' ? '' : live[0].b === 'g' ? 'групповой этап' : live[0].b === 'w' ? rname(live[0]).replace(/^1\/\d+$/, '$& финала') : 'финал';
  return <div class="page">
    <img class="hero" src={mapPic(c.map)} alt="" />
    <div class="hd"><div class="hd-t"><h1>{c.title}</h1><p><span class={cx('chip', word(d.st))}>{d.st === 'live' && stage ? 'Идёт ' + stage : ST[d.st]}</span><span>{sizeOf(c)}, {FMT[c.fmt].toLowerCase()}, {teamsN(d.ms ? ok : c.slots)}</span>{X.wide && <span>{boText(c)}</span>}{c.prize && <span class="gold">Приз: {c.prize}</span>}</p></div>
      <nav class="tabs" aria-label="Разделы турнира">{L.map(([k, n]) => <button type="button" key={k} class={tab === k ? 'on' : ''} aria-current={tab === k ? 'page' : undefined} onClick={() => set({ tab: k })}>{n}{k === 'teams' && ok > 0 && <i>{ok}</i>}{k === 'adm' && apps > 0 && <i class="hot">{apps}</i>}</button>)}</nav></div>
    <Now />
    {tab === 'net' ? <Bracket /> : tab === 'teams' ? <Teams /> : tab === 'plan' ? <Plan /> : tab === 'info' ? <Info /> : <Manage />}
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
  return <div class="now reg"><div><strong>Заявки ещё {left(d.regTill - now)}</strong><span>Начало {when(c.start)}. Нужна команда {sizeOf(c)}, один запасной по желанию.</span></div><Places n={ok} of={c.slots} />{g ? <Btn onClick={X.env.login}>Войти и подать заявку</Btn> : <Btn onClick={() => set({ pop: { k: 'apply' } })}>Подать заявку</Btn>}</div>;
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
  useTick(); const d = X.d, t = myTeam(), i = t ? m.t.indexOf(t.id) : -1, A = team(m.t[0]), B = team(m.t[1]), staff = isStaff(), shots = X.m && X.m.shots ? X.m.shots.filter((s) => s.n === m.n) : [], [edit, setEdit] = useState(false), pic = useRef();
  const Head = ({ x, k }) => <div class={cx('mt', m.st === 'done' && m.w !== k && 'lost')}><TAv t={x} s={4.5} /><strong>{x ? x.n : 'Ждём соперника'}</strong></div>, close = () => go(d.id, 0), host = A && A.m.find((x) => x.cap), gid = host && X.m && X.m.gids && X.m.gids[host.id];
  const shot = async (e) => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; let img; try { img = await picture(f); } catch { say('Картинка не открылась'); return; } await send('tour/shot', { id: d.id, n: m.n, img }, 'Скрин отправлен администрации'); };
  return <Win title={rname(m)} sub={`BO${m.bo}${m.st === 'wait' ? (m.at ? `, ${when(m.at)}` : '') : m.st === 'done' ? `, сыгран ${when(m.end)}` : ''}`} close={close} big>
    <div class="mt-h"><Head x={A} k={0} /><div class="mt-s"><b>{m.st === 'done' || points(m, 0) !== '' ? `${points(m, 0)} : ${points(m, 1)}` : 'VS'}</b><small class={m.st === 'ban' ? 'wait' : m.st === 'play' ? 'on' : ''}>{m.st === 'ban' ? 'Бан карт' : m.st === 'play' ? 'Идёт' : m.st === 'done' ? (m.tech ? 'Техническое поражение' : 'Сыграно') : 'Ещё не начался'}</small></div><Head x={B} k={1} /></div>
    {m.st === 'ban' && <Veto m={m} side={i} />}
    {(m.st === 'play' || m.st === 'done') && m.maps.length > 0 && <div class="mps">{m.maps.map((x) => <div key={x.m} class={cx('mp', x.a < 0 && m.st === 'done' && 'off')}><img src={mapPic(x.m)} alt="" /><strong>{MAPS[x.m]}</strong><span>{x.a >= 0 ? <b>{x.a} : {x.b}</b> : m.st === 'done' ? 'не понадобилась' : `За CT начинает ${team(m.t[x.ct]).n}`}</span><small>{x.by >= 0 ? 'Выбор ' + team(m.t[x.by]).n : m.veto.length ? (m.bo > 1 ? 'Решающая' : 'Осталась после банов') : ''}</small></div>)}</div>}
    {i >= 0 && m.st === 'play' && <div class="play-b"><p class="t">{i === 0 && host ? <>Лобби в игре создаёт <b>{host.n}</b>{t.cap ? ' (это ты)' : ''}, соперники добавляются по его ID.</> : host ? <>Лобби в игре создаёт <b>{host.n}</b>. Добавься к нему по ID.</> : null}</p>{gid && <Btn kind="ghost" onClick={() => copy(gid, 'ID скопирован')}><Ic k="copy" />ID {gid}</Btn>}<input ref={pic} type="file" accept="image/*" hidden onChange={shot} /><Btn onClick={() => pic.current.click()}><Ic k="img" />Отправить скрин</Btn></div>}
    {(A || B) && <div class="ros">{[A, B].map((x, k) => <div key={k}>{x ? x.m.map((y) => <Man key={y.id} m={y} />) : <p class="t">Соперник станет известен после предыдущего матча.</p>}</div>)}</div>}
    {m.veto.length > 0 && m.st !== 'ban' && <p class="t log">{m.veto.filter((v) => v.act !== 'left').map((v) => `${team(m.t[v.s]).n}: ${v.act === 'ban' ? 'бан' : 'выбор'} ${MAPS[v.m]}${v.auto ? ' (время вышло)' : ''}`).join('. ')}.</p>}
    {staff && d.st !== 'draft' && <section class="st"><h3>Управление матчем</h3>
      {shots.length > 0 && <div class="shs">{shots.map((s) => <a key={s.id} href={'/api/cimg/' + s.id} target="_blank" rel="noopener"><img src={'/api/cimg/' + s.id} alt={'Скрин от ' + s.by} onError={(e) => { e.target.closest('a').remove(); }} /><small>{s.by}, {hm(s.at)}</small></a>)}</div>}
      {edit ? <Score m={m} done={() => setEdit(false)} /> : <div class="acts">{m.st !== 'wait' && <Btn onClick={() => setEdit(true)}>{m.st === 'done' ? 'Исправить счёт' : 'Внести счёт'}</Btn>}
        {m.st === 'wait' && <When m={m} />}{m.st === 'wait' && A && B && <Btn onClick={() => adm('go', { n: m.n }, 'Матч начат')}>Начать сейчас</Btn>}
        {A && B && [A, B].map((x, k) => <Btn key={k} kind="ghost" onClick={async () => { if ((await ask({ title: `Тех. поражение: ${x.n}?`, text: `Дальше пройдёт ${(k ? A : B).n}.`, yes: 'Поставить', bad: true })) !== null) return adm('tech', { n: m.n, loser: k }, 'Готово'); }}>Тех. поражение {x.n}</Btn>)}
        {m.st === 'done' && <Btn kind="ghost" onClick={async () => { if ((await ask({ title: 'Снять результат?', text: 'Матч снова станет открытым, следующий за ним подождёт.', yes: 'Снять', bad: true })) !== null) return adm('undo', { n: m.n }, 'Результат снят'); }}>Снять результат</Btn>}
        {(m.st === 'ban' || (m.st === 'play' && !m.maps.some((x) => x.a >= 0))) && <Btn kind="ghost" onClick={() => adm('reveto', { n: m.n }, 'Баны начались заново')}>Баны заново</Btn>}</div>}</section>}
  </Win>;
}
/** The captains ban in turn: tap a map, then the button, so a slip of the finger bans nothing. */
function Veto({ m, side }) {
  const [p, setP] = useState(-1), d = X.d, t = myTeam(), my = side >= 0 && t.cap && m.turn === side, who = team(m.t[m.turn]), at = (k) => m.veto.find((v) => v.m === k); useEffect(() => setP(-1), [m.veto.length]);
  return <div class="veto"><div class={cx('vt-h', my && 'my')}><strong>{my ? (m.act === 'pick' ? 'Выбери карту, на которой хочешь играть' : 'Твой ход: убери карту') : `${who.n} ${m.act === 'pick' ? 'выбирает карту' : 'банит карту'}`}</strong><Clock to={Date.now() + tillOf(m)} end="…" /></div>
    <div class="vts">{d.pool.map((k) => { const v = at(k); return <button type="button" key={k} disabled={!my || !!v} class={cx('vm', v && v.act, p === k && 'sel')} aria-pressed={p === k} onClick={() => setP(k)}><img src={mapPic(k)} alt="" /><strong>{MAPS[k]}</strong><small>{v ? `${v.act === 'ban' ? 'Бан' : 'Выбор'}: ${team(m.t[v.s]).n}` : ''}</small></button>; })}</div>
    {my && <Btn big disabled={p < 0} onClick={() => send('tour/ban', { id: d.id, n: m.n, map: p })}>{p < 0 ? 'Нажми на карту' : `${m.act === 'pick' ? 'Выбрать' : 'Забанить'} ${MAPS[p]}`}</Btn>}</div>;
}
function When({ m }) {
  const [v, setV] = useState(m.at ? stamp(m.at) : ''); return <div class="when"><label class="f"><span>Время матча</span><input type="datetime-local" value={v} onInput={(e) => setV(e.target.value)} /></label><Btn kind="ghost" disabled={!v} onClick={() => adm('time', { n: m.n, at: new Date(v).getTime() }, 'Время поставлено, игрокам написали')}>Поставить</Btn>{m.at > 0 && <Btn kind="ghost" onClick={() => adm('time', { n: m.n, at: 0 }, 'Время убрано')}>Убрать</Btn>}</div>;
}
function Score({ m, done }) {
  const row = (i) => { const x = m.maps[i]; return x ? { m: x.m, a: x.a >= 0 ? String(x.a) : '', b: x.b >= 0 ? String(x.b) : '' } : { m: X.d.pool.find((k) => !m.maps.some((q) => q.m === k)) ?? 0, a: '', b: '' }; }, [L, setL] = useState(Array.from({ length: m.bo }, (_, i) => row(i))), put = (i, o) => setL(L.map((x, k) => (k === i ? { ...x, ...o } : x)));
  const F = L.filter((x) => x.a !== '' && x.b !== ''), N = [0, 1].map((k) => team(m.t[k]).n);
  return <div class="score"><div class="sc-h"><span>Карта</span><span>{N[0]}</span><span>{N[1]}</span></div>{L.map((x, i) => <div key={i} class="sc-r"><select value={x.m} aria-label={`Карта ${i + 1}`} onChange={(e) => put(i, { m: Number(e.target.value) })}>{X.d.pool.map((k) => <option key={k} value={k}>{MAPS[k]}</option>)}</select>{['a', 'b'].map((k, j) => <input key={k} inputMode="numeric" pattern="[0-9]*" maxLength={2} aria-label={`Раунды ${N[j]}, карта ${i + 1}`} value={x[k]} onInput={(e) => put(i, { [k]: e.target.value.replace(/\D/g, '') })} />)}</div>)}
    {m.bo > 1 && <p class="t">Заполни сыгранные карты, остальные оставь пустыми.</p>}
    <div class="acts"><Btn disabled={!F.length} onClick={async () => { const r = await adm('score', { n: m.n, maps: F.map((x) => ({ m: x.m, a: Number(x.a), b: Number(x.b) })) }, 'Счёт записан'); if (r.ok) done(); }}>Сохранить счёт</Btn><Btn kind="ghost" onClick={done}>Отмена</Btn></div></div>;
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

/* ---------- the staff ---------- */
const stamp = (t) => { const d = new Date(t), p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`; };
export function Edit() {
  const d = X.id ? X.d : null, tm = () => { const x = new Date(); x.setDate(x.getDate() + 1); x.setHours(19, 0, 0, 0); return x.getTime(); }, [c, setC] = useState(d ? { ...d.cfg } : { title: '', size: 2, fmt: 'se', slots: 16, bo: 1, boS: 1, boF: 3, third: true, seed: 'elo', mode: 'row', start: tm(), prize: '', rules: '', map: 4 }), [at, setAt] = useState(stamp(c.start)), put = (o) => setC({ ...c, ...o });
  const run = !!d && (d.st === 'live' || d.st === 'done'), slots = c.fmt === 'rr' ? [4, 5, 6, 8, 10] : c.fmt === 'gr' ? [8, 16, 32] : [4, 8, 16, 32], fmt = (f) => { const S = f === 'rr' ? [4, 5, 6, 8, 10] : f === 'gr' ? [8, 16, 32] : [4, 8, 16, 32]; put({ fmt: f, slots: S.includes(c.slots) ? c.slots : f === 'rr' ? 6 : 16 }); };
  const save = async () => { const start = d && stamp(d.cfg.start) === at ? d.cfg.start : new Date(at).getTime(), r = await X.env.api('admin/tour/save', { ...(d ? { id: d.id } : {}), cfg: { ...c, start } }); if (!r.ok) { say(why(r)); return; } if (d) { shut(); say('Сохранено'); load(Date.now() % 1e9); } else { say('Черновик создан'); go(r.id, 0, 'adm'); } };
  const G = ({ t, note, children }) => <div class="f"><span>{t}</span>{children}{note && <small>{note}</small>}</div>;
  return <Win big title={d ? 'Настройки турнира' : 'Новый турнир'} sub={d ? '' : 'Сначала черновик: игроки увидят его, когда откроешь запись.'} foot={<Btn big disabled={c.title.trim().length < 3 || !at} onClick={save}>{d ? 'Сохранить' : 'Создать черновик'}</Btn>}>
    <label class="f"><span>Название</span><input value={c.title} maxLength={40} placeholder="Например, Зимний турнир 2×2" onInput={(e) => put({ title: e.target.value })} /></label>
    {!run && <>
      {G({ t: 'Команды', children: <Seg v={c.size} set={(size) => put({ size })} list={[[2, '2×2'], [5, '5×5']]} /> })}
      {G({ t: 'Формат', note: { se: 'Проиграл матч, вылетел.', de: 'Проигравший падает в нижнюю сетку, вылет после второго поражения.', gr: 'Группы по 3–6 команд, из каждой двое идут в плей-офф.', rr: 'Все играют со всеми, побеждает первый в таблице.' }[c.fmt], children: <Seg wrap v={c.fmt} set={fmt} list={Object.entries(FMT)} /> })}
      {G({ t: 'Сколько команд', note: 'Наберётся меньше, сетка подстроится сама.', children: <Seg v={c.slots} set={(x) => put({ slots: x })} list={slots.map((x) => [x, String(x)])} /> })}
      <div class="f2">{G({ t: 'Все матчи', children: <Seg v={c.bo} set={(bo) => put({ bo })} list={[[1, 'BO1'], [3, 'BO3']]} /> })}{c.fmt !== 'rr' && G({ t: 'Полуфиналы', children: <Seg v={c.boS} set={(boS) => put({ boS })} list={[[1, 'BO1'], [3, 'BO3']]} /> })}{c.fmt !== 'rr' && G({ t: 'Финал', children: <Seg v={c.boF} set={(boF) => put({ boF })} list={[[1, 'BO1'], [3, 'BO3'], [5, 'BO5']]} /> })}</div>
      {(c.fmt === 'se' || c.fmt === 'gr') && G({ t: 'Матч за 3 место', children: <Seg v={c.third} set={(third) => put({ third })} list={[[true, 'Играем'], [false, 'Не нужен']]} /> })}
      {G({ t: 'Кто с кем', note: c.seed === 'elo' ? 'Сильные по ELO не встретятся в начале.' : 'Пары выпадут случайно.', children: <Seg v={c.seed} set={(seed) => put({ seed })} list={[['elo', 'По ELO'], ['rnd', 'Жребий']]} /> })}
      <label class="f"><span>Начало</span><input type="datetime-local" value={at} onInput={(e) => setAt(e.target.value)} /><small>По твоему времени. Заявки закроются за час до начала, дальше чек-ин.</small></label></>}
    {G({ t: 'Время матчей', note: c.mode === 'row' ? 'Следующий матч начинается сразу, как сыграны предыдущие.' : 'Время каждому матчу ставишь ты, без времени он не начнётся.', children: <Seg v={c.mode} set={(mode) => put({ mode })} list={[['row', 'Подряд'], ['plan', 'По расписанию']]} /> })}
    <label class="f"><span>Приз</span><input value={c.prize} maxLength={80} placeholder="Например, 3 000 голды" onInput={(e) => put({ prize: e.target.value })} /></label>
    <label class="f"><span>Правила</span><textarea rows={4} maxLength={1500} value={c.rules} placeholder="Что важно знать именно на этом турнире" onInput={(e) => put({ rules: e.target.value })} /></label>
    <div class="f"><span>Картинка</span><div class="covers">{MAPS.map((n, i) => <button type="button" key={n} aria-pressed={c.map === i} aria-label={n} class={c.map === i ? 'on' : ''} onClick={() => put({ map: i })}><img src={mapPic(i)} alt="" /><small>{n}</small></button>)}</div></div></Win>;
}
function Manage() {
  const d = X.d, A = (X.m && X.m.apps) || [], nw = A.filter((a) => a.st === 'new'), no = A.filter((a) => a.st === 'no'), ok = d.teams.filter((t) => t.st === 'ok'), res = d.teams.filter((t) => t.st === 'res'), [all, setAll] = useState(false), here = [...ok, ...res].filter((t) => t.ci || all).length;
  const dec = (t, st) => async () => { let w = ''; if (st === 'no') { w = await ask({ title: `Отказать «${t.n}»?`, input: 'Причина, её увидит капитан', ph: 'Можно оставить пустым', yes: 'Отказать', bad: true }); if (w === null) return; } return adm('team', { team: t.id, st, why: w }, (r) => (r.st === 'ok' ? 'Команда принята' : r.st === 'res' ? (st === 'ok' ? 'Мест нет, команда в запасе' : 'Команда в запасе') : 'Заявка отклонена')); };
  const One = ({ t, children }) => <section class="tm"><header><TAv t={t} s={2.5} /><h3>{t.n}</h3>{t.ci && <span class="chip ok">Здесь</span>}</header>{t.m.map((m) => <Man key={m.id} m={m} note={m.ban ? 'Заблокирован' : ''} />)}{t.why && <p class="t">Причина отказа: {t.why}</p>}<div class="acts">{children}</div></section>;
  const cancel = async () => { const w = await ask({ title: 'Отменить турнир?', text: 'Все участники получат сообщение.', input: 'Причина', ph: 'Можно оставить пустым', yes: 'Отменить турнир', no: 'Не надо', bad: true }); if (w !== null) return adm('cancel', { why: w }, 'Турнир отменён'); };
  const pre = d.st === 'reg' || d.st === 'check';
  return <div class="mng">
    <div class="acts top">
      {d.st === 'draft' && <Btn big onClick={() => adm('open', {}, 'Запись открыта')}>Открыть запись</Btn>}
      {pre && <Btn big onClick={async () => { if ((await ask({ title: 'Начать турнир?', text: `В сетку попадут ${teamsN(Math.min(here, d.cfg.slots))}. ${all ? 'Берём всех принятых, даже без чек-ина.' : 'Только те, кто отметился на чек-ине.'}`, yes: 'Начать' })) !== null) { const r = await adm('start', { all }, 'Турнир начался'); if (r.ok) set({ tab: 'net' }); } }}>Начать турнир</Btn>}
      {d.st !== 'cancel' && <Btn kind="ghost" onClick={() => set({ pop: { k: 'edit' } })}><Ic k="pen" />Настройки</Btn>}
      {d.st === 'live' && <Btn kind="ghost" onClick={async () => { if ((await ask({ title: 'Пересобрать сетку?', text: 'Пары выпадут заново. Можно, пока никто не начал банить.', yes: 'Пересобрать' })) !== null) return adm('redraw', {}, 'Новая сетка готова'); }}>Пересобрать сетку</Btn>}
      {(pre || d.st === 'live') && <Btn kind="ghost" onClick={cancel}>Отменить турнир</Btn>}
      {['draft', 'cancel', 'done'].includes(d.st) && <Btn kind="ghost" onClick={async () => { if ((await ask({ title: 'Удалить турнир?', text: d.st === 'done' ? 'Сетка и результаты пропадут навсегда.' : '', yes: 'Удалить', bad: true })) === null) return; const r = await X.env.api('admin/tour/del', { id: d.id }); if (r.ok) { go(0); say('Удалён'); } else say(why(r)); }}><Ic k="trash" />Удалить</Btn>}
    </div>
    {pre && <label class="chk"><input type="checkbox" checked={all} onChange={(e) => setAll(e.target.checked)} /><span>Взять и тех, кто не отметился на чек-ине</span></label>}
    {pre && <p class="t">Принято {ok.length} из {d.cfg.slots}, в запасе {res.length}, отметились {[...ok, ...res].filter((t) => t.ci).length}.</p>}
    {nw.length > 0 && <><h2>Новые заявки</h2><div class="tms">{nw.map((t) => <One key={t.id} t={t}>{pre && <><Btn onClick={dec(t, 'ok')}>Принять</Btn><Btn kind="ghost" onClick={dec(t, 'res')}>В запас</Btn><Btn kind="ghost" onClick={dec(t, 'no')}>Отказать</Btn></>}</One>)}</div></>}
    {pre && !nw.length && <p class="t">Новых заявок нет.</p>}
    {(pre || d.st === 'live') && ok.length > 0 && <><h2>В турнире</h2><div class="tms">{ok.map((t) => <One key={t.id} t={t}>{d.st === 'check' && <Btn kind="ghost" onClick={() => adm('ci', { team: t.id }, t.ci ? 'Отметка снята' : 'Отметил')}>{t.ci ? 'Снять отметку' : 'Отметить'}</Btn>}{pre && <><Btn kind="ghost" onClick={dec(t, 'res')}>В запас</Btn><Btn kind="ghost" onClick={dec(t, 'no')}>Отказать</Btn></>}{d.st === 'live' && <Btn kind="ghost" onClick={async () => { const w = await ask({ title: `Снять «${t.n}»?`, text: 'Все оставшиеся матчи станут техническими поражениями. Вернуть команду нельзя.', input: 'Причина', yes: 'Снять', bad: true }); if (w !== null) return adm('drop', { team: t.id, why: w }, 'Команда снята'); }}>Снять с турнира</Btn>}</One>)}</div></>}
    {pre && res.length > 0 && <><h2>Запас</h2><div class="tms">{res.map((t) => <One key={t.id} t={t}><Btn onClick={dec(t, 'ok')}>Принять</Btn>{d.st === 'check' && <Btn kind="ghost" onClick={() => adm('ci', { team: t.id }, 'Готово')}>{t.ci ? 'Снять отметку' : 'Отметить'}</Btn>}<Btn kind="ghost" onClick={dec(t, 'no')}>Отказать</Btn></One>)}</div></>}
    {no.length > 0 && <><h2>Отказано</h2><div class="tms">{no.map((t) => <One key={t.id} t={t}>{pre && <Btn kind="ghost" onClick={dec(t, 'ok')}>Всё-таки принять</Btn>}</One>)}</div></>}
  </div>;
}
export { Nick, pl };
