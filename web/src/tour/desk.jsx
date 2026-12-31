// The staff's desk (31.12, the owner: «сделай удобно для админов»): the first tab of a tournament. On top the stage and the one button that
// comes next, under it what waits for an answer: applications with ✓ and ✕, matches with the score typed right in the row. Rare and dangerous
// things live behind «Ещё». Here too: the form of a tournament, the start, a message to the players, the staff's part of a match.
import { useEffect, useRef, useState } from 'preact/hooks';
import { X, set, cx, go, load, adm, say, why, team, teamsN, isStaff, rname, MAPS, FMT, boText, when, hm, left, pl, tillOf, Ic, Btn, TAv, Lvl, Man, Seg, Clock, useTick, Win, ask, pick, show, shut, copy, Cells, T } from './kit.jsx';
import { Row, points } from './bracket.jsx';

const num = (n, a, b, c) => `${n} ${pl(n, a, b, c)}`;
/** What waits in one line: '' = nothing. */
export const todoText = (q) => (!q ? '' : [q.go ? 'Пора начинать' : '', q.apps ? num(q.apps, 'новая заявка', 'новые заявки', 'новых заявок') : '', q.score ? num(q.score, 'матч ждёт счёт', 'матча ждут счёт', 'матчей ждут счёт') : ''].filter(Boolean).join(', '));
const shotsOf = (m) => (X.m && X.m.shots ? X.m.shots.filter((s) => s.n === m.n) : []);
const nameOf = (m, i) => (team(m.t[i]) || {}).n || 'Ждём соперника';

/* ---------- the stage ---------- */
const STEPS = [['reg', 'Запись'], ['check', 'Чек-ин'], ['live', 'Матчи'], ['done', 'Итог']];
function Stage() {
  useTick(); const d = X.d, c = d.cfg, now = Date.now(), at = STEPS.findIndex((s) => s[0] === d.st), L = d.teams, ok = L.filter((t) => t.st === 'ok').length, inn = L.filter((t) => t.st === 'ok' || t.st === 'res'), ci = inn.filter((t) => t.ci).length, late = now >= c.start;
  const ms = d.ms || [], done = ms.filter((m) => m.st === 'done').length, play = ms.filter((m) => m.st === 'play').length, ban = ms.filter((m) => m.st === 'ban').length, sent = ms.filter((m) => m.st === 'play' && shotsOf(m).length).length, start = () => set({ pop: { k: 'start' } });
  const V = {
    draft: ['Черновик готов', 'Игроки его не видят. Когда откроешь запись, бот выложит пост в Clutch Hub.', <Btn big onClick={() => adm('open', {}, 'Запись открыта')}>Открыть запись</Btn>],
    reg: [`Принято ${ok} из ${c.slots}`, `Чек-ин откроется сам: ${when(d.regTill)}. Начало ${when(c.start)}.`, <Btn kind="ghost" onClick={start}>Начать раньше</Btn>, <Cells n={c.slots} on={Math.min(ok, c.slots)} />],
    check: [late ? 'Пора начинать' : `Отметились ${ci} из ${inn.length}`, late ? `Отметились ${ci} из ${inn.length}. Кто не успел, того можно взять всё равно.` : `Начало через ${left(c.start - now)}, ${hm(c.start)}.`, <Btn big onClick={start}>Начать турнир</Btn>, <Cells n={Math.max(c.slots, ok)} on={Math.min(ok, c.slots)} ok={Math.min(ci, c.slots)} />],
    live: [`Сыграно ${done} из ${ms.length}`, [sent ? num(sent, 'матч ждёт счёт', 'матча ждут счёт', 'матчей ждут счёт') : '', play - sent > 0 ? num(play - sent, 'матч играют', 'матча играют', 'матчей играют') : '', ban ? num(ban, 'матч на банах', 'матча на банах', 'матчей на банах') : ''].filter(Boolean).join(', ') || 'Сейчас никто не играет.', null, <Cells n={ms.length} on={done} hot={play + ban} />],
    done: [`Чемпион: ${(team((d.top || [])[0]) || {}).n || 'не определён'}`, `Закончился ${when(d.done)}.`, <Btn big onClick={() => set({ pop: { k: 'edit', from: c } })}><Ic k="again" />Провести ещё раз</Btn>],
    cancel: ['Турнир отменён', 'Игроки получили сообщение.', <Btn kind="ghost" onClick={() => set({ pop: { k: 'edit', from: c } })}><Ic k="again" />Провести заново</Btn>],
  }[d.st];
  return <section class={cx('stage', d.st === 'check' && late && 'late')}>
    <ol class="steps">{STEPS.map(([k, n], i) => <li key={k} class={i < at ? 'was' : i === at ? 'on' : ''} aria-current={i === at ? 'step' : undefined}>{n}</li>)}</ol>
    <h2>{V[0]}</h2><p>{V[1]}</p>{V[3]}{V[2]}
    <div class="quick"><button type="button" onClick={() => set({ pop: { k: 'edit' } })} disabled={d.st === 'cancel'}><Ic k="gear" s={1.45} />Настройки</button><button type="button" disabled={d.st === 'draft' || d.st === 'cancel'} onClick={() => set({ pop: { k: 'say' } })}><Ic k="send" s={1.45} />Написать</button><button type="button" disabled={d.st === 'draft'} onClick={() => copy(`${location.origin}/t/${d.id}`, 'Ссылка скопирована')}><Ic k="link" s={1.45} />Ссылка</button><button type="button" onClick={more}><Ic k="dots" s={1.45} />Ещё</button></div>
  </section>;
}
async function more() {
  const d = X.d, pre = d.st === 'reg' || d.st === 'check', live = d.st === 'live', free = live && !d.ms.some((m) => m.st === 'done' || m.st === 'play' || m.veto.length), del = ['draft', 'cancel', 'done'].includes(d.st);
  const k = await pick({ title: d.cfg.title, list: [
    pre && ['shift', 'clock', 'Сдвинуть начало', 'На 15, 30 минут или час, капитаны получат сообщение'],
    free && ['redraw', 'mix', 'Пересобрать сетку', 'Пары выпадут заново, пока никто не начал банить'],
    d.st !== 'draft' && ['again', 'again', 'Повторить турнир', 'Новый с такими же настройками'],
    (pre || live) && ['cancel', 'x', 'Отменить турнир', 'Все участники получат сообщение', true],
    del && ['del', 'trash', 'Удалить', d.st === 'done' ? 'Сетка и результаты пропадут навсегда' : 'Вернуть будет нельзя', true]] });
  if (k === 'shift') { const m = await pick({ title: 'Начать позже', sub: `Сейчас начало ${when(d.cfg.start)}`, list: [[15, 'clock', 'На 15 минут'], [30, 'clock', 'На 30 минут'], [60, 'clock', 'На час']] }); if (m) await adm('shift', { min: m }, 'Время сдвинуто, капитанам написали'); }
  if (k === 'redraw' && (await ask({ title: 'Пересобрать сетку?', text: 'Пары выпадут заново.', yes: 'Пересобрать' })) !== null) await adm('redraw', {}, 'Новая сетка готова');
  if (k === 'again') set({ pop: { k: 'edit', from: d.cfg } });
  if (k === 'cancel') { const w = await ask({ title: 'Отменить турнир?', text: 'Все участники получат сообщение с причиной.', input: 'Причина', ph: 'Можно оставить пустым', chips: ['Мало команд', 'Технические проблемы', 'Переносим на другой день'], yes: 'Отменить турнир', no: 'Не надо', bad: true }); if (w !== null) await adm('cancel', { why: w }, 'Турнир отменён'); }
  if (k === 'del' && (await ask({ title: 'Удалить турнир?', text: d.st === 'done' ? 'Сетка и результаты пропадут навсегда.' : '', yes: 'Удалить', bad: true })) !== null) { const r = await X.env.api('admin/tour/del', { id: d.id }); if (r.ok) { go(0); say('Удалён'); } else say(why(r)); }
}
/** Who gets into the bracket. */
export function Start() {
  const d = X.d, L = d.teams.filter((t) => t.st === 'ok' || t.st === 'res'), full = L.filter((t) => t.m.filter((m) => !m.sub).length >= d.cfg.size), here = full.filter((t) => t.ci).length, [all, setAll] = useState(d.st === 'reg' || !here), n = Math.min(all ? full.length : here, d.cfg.slots), min = T.TOUR.min[d.cfg.fmt];
  return <Win title="Начать турнир" sub="Сетка соберётся сама, капитаны получат сообщение." foot={<Btn big disabled={n < min} onClick={async () => { const r = await adm('start', { all }, 'Турнир начался'); if (r.ok) set({ pop: null }); }}>{n < min ? `Нужно хотя бы ${teamsN(min)}` : `Начать: ${teamsN(n)}`}</Btn>}>
    <div class="opts" role="radiogroup" aria-label="Кого берём">{[[false, 'Только отметившиеся', teamsN(here)], [true, 'Все принятые', `${teamsN(full.length)}, даже без чек-ина`]].map(([k, t, s]) => <button type="button" role="radio" key={t} aria-checked={all === k} class={all === k ? 'on' : ''} onClick={() => setAll(k)}><i /><span><strong>{t}</strong><small>{s}</small></span></button>)}</div>
    {n >= min && n < d.cfg.slots && <p class="t">Мест {d.cfg.slots}, сетка подстроится под {teamsN(n)}.</p>}</Win>;
}
/** The times of all the matches ahead in one go. */
export function Times() {
  const M = X.d.ms.filter((m) => m.st === 'wait'), next = () => { const x = new Date(Date.now() + 10 * 6e4); x.setMinutes(Math.ceil(x.getMinutes() / 15) * 15, 0, 0); return x.getTime(); }, [from, setFrom] = useState(stamp(next())), [by, setBy] = useState('round'), [step, setStep] = useState(45);
  return <Win title="Расставить время" sub={`Для ${num(M.length, 'матча', 'матчей', 'матчей')} впереди. Потом любое можно поменять.`} foot={<Btn big disabled={!from} onClick={async () => { const r = await adm('times', { from: new Date(from).getTime(), by, step }, 'Время стоит, игрокам написали'); if (r.ok) shut(); }}>Расставить</Btn>}>
    <label class="f"><span>Первый матч</span><input type="datetime-local" value={from} onInput={(e) => setFrom(e.target.value)} /></label>
    <div class="f"><span>Как играем</span><Seg v={by} set={setBy} list={[['round', 'Весь раунд сразу'], ['one', 'По одному']]} /></div>
    <div class="f"><span>{by === 'one' ? 'Между матчами' : 'Между раундами'}</span><Seg v={step} set={setStep} list={[[30, '30 мин'], [45, '45 мин'], [60, 'Час'], [1440, 'День']]} /></div></Win>;
}
export function Say() {
  const d = X.d, [v, setV] = useState(''), [caps, setCaps] = useState(false), W = d.st === 'live' ? ['Пришлите скрины сыгранных матчей', 'Капитаны, баньте карты', 'Перерыв 10 минут'] : ['Задержимся минут на 15', 'Проверьте составы команд', 'Скоро чек-ин, будьте на связи'];
  return <Win title="Написать участникам" sub="Придёт от бота в личку." foot={<Btn big disabled={v.trim().length < 2} onClick={async () => { const r = await adm('say', { text: v.trim(), caps }, (q) => `Отправляю, ${num(q.n, 'игрок получит', 'игрока получат', 'игроков получат')} сообщение`); if (r.ok) shut(); }}>Отправить</Btn>}>
    <div class="f"><span>Кому</span><Seg v={caps} set={setCaps} list={[[false, 'Всем игрокам'], [true, 'Капитанам']]} /></div>
    <label class="f"><span>Сообщение</span><textarea rows={4} maxLength={400} value={v} onInput={(e) => setV(e.target.value)} placeholder="Коротко и по делу" /></label>
    <div class="chips">{W.map((t) => <button type="button" key={t} onClick={() => setV(t)}>{t}</button>)}</div></Win>;
}

/* ---------- teams ---------- */
const REASONS = ['Мест больше нет', 'Такое название не подойдёт', 'Игрок уже в другой команде'];
const decide = (t, st) => async () => {
  let w = ''; if (st === 'no') { w = await ask({ title: `Отказать «${t.n}»?`, input: 'Причина, её увидит капитан', ph: 'Можно оставить пустым', chips: REASONS, yes: 'Отказать', bad: true }); if (w === null) return; }
  return adm('team', { team: t.id, st, why: w }, (r) => (r.st === 'ok' ? `«${t.n}» в турнире` : r.st === 'res' ? (st === 'ok' ? 'Мест нет, команда в запасе' : 'Команда в запасе') : 'Заявка отклонена'));
};
const drop = (t) => async () => { const w = await ask({ title: `Снять «${t.n}»?`, text: 'Все оставшиеся матчи станут техническими поражениями. Вернуть команду нельзя.', input: 'Причина', chips: ['Не выходит на связь', 'Нарушение правил', 'Попросили сами'], yes: 'Снять', bad: true }); if (w !== null) return adm('drop', { team: t.id, why: w }, 'Команда снята'); };
/** One team in one row; a tap opens the players and what is needed rarely. kind: new, ok, res, no. */
function Team({ t, kind }) {
  const [on, setOn] = useState(false), d = X.d, pre = d.st === 'reg' || d.st === 'check', elo = t.m.filter((m) => m.elo && !m.sub), full = d.teams.filter((x) => x.st === 'ok').length >= d.cfg.slots, bad = t.m.some((m) => m.ban);
  return <section class={cx('ap', on && 'open')}><div class="ap-r"><button type="button" class="ap-h" aria-expanded={on} onClick={() => setOn(!on)}><TAv t={t} s={2.75} /><span class="ap-n"><strong>{t.n}</strong><span>{t.m.map((m) => <span key={m.id} class={cx('pn', m.sub && 'sub', m.ban && 'ban')}><Lvl n={m.lv} s={1.25} />{m.n}</span>)}</span></span></button>
    {kind === 'new' && pre && <><Btn kind="ghost" class="sq" aria-label={`Отказать ${t.n}`} onClick={decide(t, 'no')}><Ic k="x" s={1.35} /></Btn><Btn class="sq" aria-label={full ? `В запас ${t.n}` : `Принять ${t.n}`} onClick={decide(t, 'ok')}><Ic k="check" s={1.35} /></Btn></>}
    {kind !== 'new' && kind !== 'no' && d.st === 'check' ? <button type="button" class={cx('mark', t.ci && 'on')} aria-pressed={t.ci} onClick={() => adm('ci', { team: t.id }, t.ci ? 'Отметка снята' : `«${t.n}» здесь`)}>{t.ci ? 'Здесь' : 'Отметить'}</button> : kind !== 'new' && <button type="button" class="more-b" aria-label={on ? 'Свернуть' : 'Подробнее'} onClick={() => setOn(!on)}><Ic k="down" /></button>}</div>
    {bad && !on && <p class="t warn">Есть заблокированный игрок</p>}
    {on && <div class="ap-x">{t.m.map((m) => <Man key={m.id} m={m} note={m.ban ? 'Заблокирован' : ''} />)}{elo.length > 0 && <p class="t">Средний ELO основы: {Math.round(elo.reduce((n, m) => n + m.elo, 0) / elo.length)}</p>}{t.why && <p class="t">Причина отказа: {t.why}</p>}
      <div class="acts">{pre && kind !== 'ok' && kind !== 'new' && <Btn onClick={decide(t, 'ok')}>{kind === 'no' ? 'Всё-таки принять' : 'В турнир'}</Btn>}{pre && (kind === 'new' || kind === 'ok') && <Btn kind="ghost" onClick={decide(t, 'res')}>В запас</Btn>}{pre && (kind === 'ok' || kind === 'res') && <Btn kind="ghost" onClick={decide(t, 'no')}>Отказать</Btn>}{d.st === 'live' && kind === 'ok' && <Btn kind="ghost" onClick={drop(t)}>Снять с турнира</Btn>}</div></div>}</section>;
}
/** A part that can be closed; n = how many are inside. */
function Part({ t, n, open = true, right, children, note }) {
  const [on, setOn] = useState(open); return <section class="part"><header><button type="button" aria-expanded={on} class={on ? 'on' : ''} onClick={() => setOn(!on)}><h2>{t}</h2><i>{n}</i><Ic k="down" /></button>{on && right}</header>{on && note && <p class="t">{note}</p>}{on && children}</section>;
}

/* ---------- the score ---------- */
const word = (n, i) => ['Первая', 'Вторая', 'Третья', 'Четвёртая', 'Пятая'][i];
/** The score where it stands: a field for every team and map, the button says who wins. free = the maps are chosen by hand (nobody banned, or they played another one). */
export function Fast({ m, done, open = false }) {
  const known = m.maps.length >= m.bo, [free, setFree] = useState(open || !known), pool = X.d.pool, first = () => Array.from({ length: m.bo }, (_, i) => { const x = m.maps[i]; return { m: x ? x.m : -1, a: x && x.a >= 0 ? String(x.a) : '', b: x && x.b >= 0 ? String(x.b) : '' }; }), [L, setL] = useState(first), box = useRef();
  useEffect(() => { setL(first()); setFree(open || m.maps.length < m.bo); }, [m.maps.map((x) => [x.m, x.a, x.b]).join()]);
  const put = (i, o) => setL(L.map((x, k) => (k === i ? { ...x, ...o } : x))), F = L.map((x, i) => ({ ...x, i })).filter((x) => x.a !== '' && x.b !== ''), W = (m.bo + 1) / 2, s = [0, 0]; for (const x of F) s[Number(x.a) > Number(x.b) ? 0 : 1]++;
  const half = L.some((x) => (x.a === '') !== (x.b === '')), draw = F.some((x) => Number(x.a) === Number(x.b)), miss = free && F.some((x) => x.m < 0), w = s[0] >= W ? 0 : s[1] >= W ? 1 : -1, N = [nameOf(m, 0), nameOf(m, 1)], okay = F.length > 0 && !half && !draw && !miss && (w >= 0 || m.st !== 'done');
  const type = (i, k) => (e) => { const v = e.target.value.replace(/\D/g, '').slice(0, 2); put(i, { [k]: v }); if (v.length === 2) { const A = [...box.current.querySelectorAll('input')].sort((p, q) => p.dataset.o - q.dataset.o), z = A[A.indexOf(e.target) + 1]; if (z && !z.value) z.focus(); } };
  const save = async () => { const r = await adm('score', { n: m.n, maps: F.map((x) => ({ m: x.m, a: Number(x.a), b: Number(x.b) })) }, w >= 0 ? `Записал, победа «${N[w]}»` : 'Счёт записан'); if (r.ok && done) done(); };
  return <div class="fast" ref={box}>
    <div class="fs" style={{ '--k': m.bo }}>{(m.bo > 1 || free) && <><span />{L.map((x, i) => <span key={i} class="fs-m">{free ? <select value={x.m} aria-label={`Карта ${i + 1}`} onChange={(e) => put(i, { m: Number(e.target.value) })}><option value={-1} disabled>Карта</option>{pool.map((k) => <option key={k} value={k} disabled={L.some((z, j) => j !== i && z.m === k)}>{MAPS[k]}</option>)}</select> : MAPS[x.m]}</span>)}</>}
      {[0, 1].map((j) => <>{<span key={'n' + j} class={cx('fs-t', w === j && 'won')}><TAv t={team(m.t[j])} s={2.25} /><strong>{N[j]}</strong></span>}{L.map((x, i) => { const k = j ? 'b' : 'a'; return <input key={j + '-' + i} data-o={i * 2 + j} inputMode="numeric" pattern="[0-9]*" autocomplete="off" aria-label={`${N[j]}, раунды${m.bo > 1 ? `, ${word(m.bo, i).toLowerCase()} карта` : ''}`} value={x[k]} placeholder="0" onFocus={(e) => e.target.select()} onInput={type(i, k)} />; })}</>)}</div>
    <div class="acts"><Btn disabled={!okay} onClick={save}>{draw ? 'Ничьей быть не может' : miss ? 'Выбери карту' : !F.length || half ? 'Впиши счёт' : w >= 0 ? `Победа «${N[w]}», сохранить` : `Пока ${s[0]}:${s[1]}, сохранить`}</Btn>{done && <Btn kind="ghost" onClick={done}>Отмена</Btn>}</div>
    {known && !free && <button type="button" class="lnk" onClick={() => setFree(true)}>Играли на другой карте</button>}</div>;
}
const Shots = ({ l }) => l.length > 0 && <div class="shs">{l.map((s, i) => <button type="button" key={s.id} aria-label={`Скрин от ${s.by}`} onClick={() => show(l, i)}><img src={'/api/cimg/' + s.id} alt="" onError={(e) => { e.target.closest('button').remove(); }} /><small>{s.by}, {hm(s.at)}</small></button>)}</div>;
/** Rare things about a match. */
async function matchMenu(m, inside) {
  const A = team(m.t[0]), B = team(m.t[1]), both = A && B, clean = m.st === 'ban' || (m.st === 'play' && !m.maps.some((x) => x.a >= 0));
  const k = await pick({ title: rname(m), sub: `${nameOf(m, 0)} и ${nameOf(m, 1)}`, list: [
    !inside && ['open', 'right', 'Открыть матч', 'Составы, баны, скрины'],
    m.st === 'wait' && both && ['go', 'check', 'Начать сейчас', 'Капитаны сразу банят карты'],
    both && ['t0', 'flag', `Не пришла ${A.n}`, `Техническое поражение, дальше ${B.n}`],
    both && ['t1', 'flag', `Не пришла ${B.n}`, `Техническое поражение, дальше ${A.n}`],
    clean && ['reveto', 'again', 'Баны заново', 'Карты выбирают с начала'],
    m.st === 'done' && ['undo', 'back', 'Снять результат', 'Матч снова откроется, следующий подождёт', true]] });
  if (k === 'open') go(X.id, m.n);
  if (k === 'go') return adm('go', { n: m.n }, 'Матч начат');
  if (k === 't0' || k === 't1') { const i = k === 't1' ? 1 : 0; if ((await ask({ title: `Тех. поражение: ${nameOf(m, i)}?`, text: `Дальше пройдёт ${nameOf(m, 1 - i)}. Обе команды получат сообщение.`, yes: 'Поставить', bad: true })) !== null) return adm('tech', { n: m.n, loser: i }, 'Готово'); }
  if (k === 'reveto') return adm('reveto', { n: m.n }, 'Баны начались заново');
  if (k === 'undo' && (await ask({ title: 'Снять результат?', text: 'Матч снова станет открытым, следующий за ним подождёт.', yes: 'Снять', bad: true })) !== null) return adm('undo', { n: m.n }, 'Результат снят');
}
const Dots = ({ m, inside }) => <button type="button" class="more-b" aria-label="Другие действия" onClick={() => matchMenu(m, inside)}><Ic k="dots" s={1.4} /></button>;

/* ---------- the matches ---------- */
function Job({ m }) {
  const l = shotsOf(m); return <section class={cx('job', l.length && 'sent')}><header><div><strong>{rname(m)}</strong><small>{m.bo === 1 && m.maps[0] ? MAPS[m.maps[0].m] : 'BO' + m.bo}, играют {left(Date.now() - m.open)}</small></div><Dots m={m} /></header><Shots l={l} /><Fast m={m} /></section>;
}
function Banning({ m }) { useTick(); return <section class="job slim"><header><button type="button" class="job-t" onClick={() => go(X.id, m.n)}><strong>{nameOf(m, 0)} и {nameOf(m, 1)}</strong><small>{rname(m)}, ходит {nameOf(m, m.turn)}</small></button><Clock to={Date.now() + tillOf(m)} end="…" /><Dots m={m} /></header></section>; }
const stamp = (t) => { const d = new Date(t), p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`; };
function Timed({ m }) {
  const was = m.at ? stamp(m.at) : '', [v, setV] = useState(was); useEffect(() => setV(was), [was]); const known = m.t[0] > 0 || m.t[1] > 0;
  return <section class="job slim"><header><button type="button" class="job-t" onClick={() => go(X.id, m.n)}><strong>{known ? `${nameOf(m, 0)} и ${nameOf(m, 1)}` : rname(m)}</strong><small>{known ? rname(m) : 'Соперники ещё не известны'}</small></button><Dots m={m} /></header>
    <div class="tm-in"><input type="datetime-local" value={v} aria-label="Время матча" onInput={(e) => setV(e.target.value)} />{v !== was && <Btn disabled={!v} onClick={() => adm('time', { n: m.n, at: new Date(v).getTime() }, 'Время поставлено, игрокам написали')}>Поставить</Btn>}{v === was && was && <Btn kind="ghost" onClick={() => adm('time', { n: m.n, at: 0 }, 'Время убрано')}>Убрать</Btn>}</div></section>;
}
/** The staff's part of an open match. */
export function StaffMatch({ m }) {
  const [on, setOn] = useState(false), l = shotsOf(m); if (m.st === 'wait') return <section class="st"><header><h3>Для админов</h3><Dots m={m} inside /></header><Timed m={m} /></section>;
  return <section class="st"><header><h3>{m.st === 'play' ? 'Счёт' : 'Для админов'}</h3><Dots m={m} inside /></header><Shots l={l} />{m.st === 'play' || on ? <Fast m={m} key={m.st} done={m.st === 'play' ? null : () => setOn(false)} /> : <div class="acts"><Btn kind="ghost" onClick={() => setOn(true)}><Ic k="pen" />{m.st === 'done' ? 'Исправить счёт' : 'Внести счёт без банов'}</Btn></div>}</section>;
}

export function Desk() {
  const d = X.d, A = (X.m && X.m.apps) || [], pre = d.st === 'reg' || d.st === 'check', nw = pre ? A.filter((a) => a.st === 'new') : [], no = pre ? A.filter((a) => a.st === 'no') : [], ok = d.teams.filter((t) => t.st === 'ok'), res = d.teams.filter((t) => t.st === 'res'), ms = d.st === 'live' ? d.ms : [];
  const play = ms.filter((m) => m.st === 'play').sort((a, b) => Number(shotsOf(b).length > 0) - Number(shotsOf(a).length > 0) || a.open - b.open), ban = ms.filter((m) => m.st === 'ban').sort((a, b) => tillOf(a) - tillOf(b)), wait = ms.filter((m) => m.st === 'wait'), plan = d.cfg.mode === 'plan' ? [...wait].sort((a, b) => Number(!!a.at) - Number(!!b.at) || Number(b.t[0] > 0 && b.t[1] > 0) - Number(a.t[0] > 0 && a.t[1] > 0) || a.at - b.at || a.n - b.n) : [], old = ms.filter((m) => m.st === 'done').sort((a, b) => b.end - a.end), noAt = plan.filter((m) => !m.at).length;
  const all = async () => { if (nw.length > 1 && (await ask({ title: `Принять все заявки?`, text: `${teamsN(nw.length)}. Кому не хватит места, попадут в запас.`, yes: 'Принять всех' })) === null) return; return adm('all', {}, (r) => [r.n.ok && `Принято: ${r.n.ok}`, r.n.res && `в запас: ${r.n.res}`, r.n.skip && `не вышло: ${r.n.skip}`].filter(Boolean).join(', ') || 'Заявок нет'); };
  const main = <>
    {play.length > 0 && <Part t="Ждут счёта" n={play.length}><div class="jobs">{play.map((m) => <Job key={m.n} m={m} />)}</div></Part>}
    {ban.length > 0 && <Part t="Банят карты" n={ban.length}><div class="jobs">{ban.map((m) => <Banning key={m.n} m={m} />)}</div></Part>}
    {plan.length > 0 && <Part t="Расписание" n={plan.length} right={<Btn kind={noAt ? '' : 'ghost'} onClick={() => set({ pop: { k: 'times' } })}>Расставить</Btn>} note={noAt ? `Без времени матч не начнётся: ${num(noAt, 'матч', 'матча', 'матчей')}.` : ''}><div class="jobs">{plan.map((m) => <Timed key={m.n} m={m} />)}</div></Part>}
    {nw.length > 0 && <Part t="Заявки" n={nw.length} right={nw.length > 1 && <Btn onClick={all}>Принять всех</Btn>}><div class="aps">{nw.map((t) => <Team key={t.id} t={t} kind="new" />)}</div></Part>}
    {pre && !nw.length && <p class="calm"><Ic k="check" />Новых заявок нет</p>}
    {d.st === 'live' && !play.length && !ban.length && <p class="calm"><Ic k="check" />Сейчас от тебя ничего не нужно</p>}
  </>, side = <>
    {(pre || d.st === 'live') && ok.length > 0 && <Part t="В турнире" n={ok.length} open={pre} key={'ok' + pre}><div class="aps">{ok.map((t) => <Team key={t.id} t={t} kind="ok" />)}</div></Part>}
    {pre && res.length > 0 && <Part t="Запас" n={res.length}><div class="aps">{res.map((t) => <Team key={t.id} t={t} kind="res" />)}</div></Part>}
    {no.length > 0 && <Part t="Отказано" n={no.length} open={false}><div class="aps">{no.map((t) => <Team key={t.id} t={t} kind="no" />)}</div></Part>}
    {old.length > 0 && <Part t="Сыграно" n={old.length} open={false}><div class="rows">{old.map((m) => <Row key={m.n} m={m} />)}</div></Part>}
  </>;
  return X.wide ? <div class="desk two-c"><div><Stage />{!pre && side}</div><div>{main}{pre && side}</div></div> : <div class="desk"><Stage />{main}{side}</div>;
}

/* ---------- the form of a tournament ---------- */
const DAY = 86_400_000, WD = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'], hours = [18, 19, 20, 21];
const base = { title: '', size: 2, fmt: 'se', slots: 8, bo: 1, boS: 1, boF: 3, third: false, seed: 'elo', mode: 'row', prize: '', rules: '' };
const day0 = (t) => { const x = new Date(t); x.setHours(0, 0, 0, 0); return x.getTime(); };
/** The nearest evening: today when there is an hour and a half left, otherwise tomorrow. */
const evening = (h = 20) => { const x = new Date(); x.setHours(h, 0, 0, 0); if (x.getTime() < Date.now() + 90 * 6e4) x.setDate(x.getDate() + 1); return x.getTime(); };
const weekend = () => { const x = new Date(); x.setHours(18, 0, 0, 0); do x.setDate(x.getDate() + 1); while (x.getDay() !== 6); return x.getTime(); };
const slotsFor = (f) => (f === 'rr' ? [4, 5, 6, 8, 10] : f === 'gr' ? [8, 16, 32] : [4, 8, 16, 32]);
const PIC = { se: <path d="M3 5h9v8H3M3 19h9v8H3M12 9h9v14h-9M21 16h8" />, de: <path d="M3 4h8v6H3M11 7h8M3 15h8v6H3M11 18h8V7M19 12h10M3 27h16V18" />, gr: <><rect x="3" y="4" width="11" height="10" rx="2" /><rect x="3" y="18" width="11" height="10" rx="2" /><path d="M14 9h7v14h-7M21 16h8M3 9h11M3 23h11" /></>, rr: <><rect x="4" y="4" width="24" height="24" rx="3" /><path d="M4 12h24M4 20h24M12 4v24M20 4v24" /></> };
const NOTE = { se: 'Проиграл матч, вылетел', de: 'Вылет после второго поражения', gr: 'Из группы дальше идут двое', rr: 'Побеждает первый в таблице' };
export function Edit({ from }) {
  const d = X.id && !from ? X.d : null, run = !!d && (d.st === 'live' || d.st === 'done'), fresh = !d, [c, setC] = useState(() => (d ? { ...d.cfg } : from ? { ...base, ...from, start: evening(new Date(from.start).getHours()) } : { ...base, start: evening() })), put = (o) => setC((q) => ({ ...q, ...o })), [fine, setFine] = useState(false), [tpl, setTpl] = useState(from ? '' : 'fun'), [other, setOther] = useState(false), names = useRef();
  const last = fresh && !from && X.list ? X.list.filter((t) => t.st !== 'draft').sort((a, b) => b.id - a.id)[0] : null, t0 = day0(Date.now()), days = Array.from({ length: 7 }, (_, i) => day0(t0 + i * DAY + DAY / 2)), D = new Date(c.start), own = day0(c.start), H = D.getHours(), M = D.getMinutes();
  const at = (day, h, m) => { const x = new Date(day); x.setHours(h, m, 0, 0); put({ start: x.getTime() }); }, soon = !run && c.start < Date.now() + 10 * 6e4 && !(d && d.cfg.start === c.start);
  const TP = [['fun', 'Фан 2×2', '8 команд, финал BO3, ближайший вечер', () => ({ ...base, title: c.title, prize: c.prize, rules: c.rules, start: evening() })], ['big', 'Большой 5×5', '16 команд, полуфиналы и финал BO3, суббота', () => ({ ...base, title: c.title, prize: c.prize, rules: c.rules, size: 5, slots: 16, boS: 3, third: true, start: weekend() })], last && ['last', 'Как прошлый', last.title, null]].filter(Boolean);
  const use = async (k, f) => { setTpl(k); if (f) { setC(f()); return; } const r = await fetch('/api/t/' + last.id).then((x) => x.json()).catch(() => null); if (r && r.ok) setC({ ...base, ...r.cfg, title: c.title.trim() || r.cfg.title, start: evening(new Date(r.cfg.start).getHours()) }); else say('Не получилось открыть прошлый турнир'); };
  const save = (open) => async () => {
    const r = await X.env.api('admin/tour/save', { ...(d ? { id: d.id } : {}), cfg: c }); if (!r.ok) { say(why(r)); return; }
    if (d) { shut(); say('Сохранено'); load(Date.now() % 1e9); return; }
    if (open) { const o = await X.env.api('admin/tour/open', { id: r.id }); say(o.ok ? 'Запись открыта, бот выложит пост' : why(o)); } else say('Черновик сохранён');
    go(r.id, 0, 'adm');
  };
  const bad = c.title.trim().length < 3 ? 'Впиши название' : soon ? 'Выбери время позже' : '', sum = [boText(c), c.third && (c.fmt === 'se' || c.fmt === 'gr') ? 'матч за 3 место' : '', c.seed === 'elo' ? 'пары по ELO' : 'пары жребием', c.mode === 'row' ? 'матчи подряд' : 'матчи по расписанию'].filter(Boolean).join(', ');
  const F = ({ t, note, children }) => <div class="f"><span>{t}</span>{children}{note && <small>{note}</small>}</div>;
  return <Win big title={d ? 'Настройки турнира' : from ? 'Провести ещё раз' : 'Новый турнир'} foot={d ? <Btn big disabled={!!bad} onClick={save()}>{bad || 'Сохранить'}</Btn> : <>{!bad && <Btn kind="ghost" big onClick={save(false)}>В черновики</Btn>}<Btn big disabled={!!bad} onClick={save(true)}>{bad || 'Открыть запись'}</Btn></>}>
    {fresh && !from && <div class="tpls">{TP.map(([k, t, s, f]) => <button type="button" key={k} aria-pressed={tpl === k} class={tpl === k ? 'on' : ''} onClick={() => use(k, f)}><strong>{t}</strong><small>{s}</small></button>)}</div>}
    <label class="f"><span>Название</span><input ref={names} value={c.title} maxLength={40} placeholder="Например, Зимний турнир" onInput={(e) => put({ title: e.target.value })} /></label>
    <label class="f"><span>Приз</span><input value={c.prize} maxLength={80} placeholder="Например, 3 000 голды" onInput={(e) => put({ prize: e.target.value })} /></label>
    {!run && <>
      <div class="f"><span>Когда</span><div class="days">{days.map((t, i) => { const x = new Date(t); return <button type="button" key={t} aria-pressed={own === t} class={own === t ? 'on' : ''} onClick={() => { setOther(false); at(t, H, M); }}><small>{i === 0 ? 'сегодня' : i === 1 ? 'завтра' : WD[x.getDay()]}</small><strong>{x.getDate()}</strong></button>; })}<button type="button" class={cx('wide', (other || !days.includes(own)) && 'on')} onClick={() => setOther(true)}><small>другой</small><strong>день</strong></button></div>
        {(other || !days.includes(own)) && <input type="date" aria-label="Дата начала" value={stamp(c.start).slice(0, 10)} onInput={(e) => { if (e.target.value) at(new Date(e.target.value + 'T12:00').getTime(), H, M); }} />}
        <div class="hrs">{hours.map((h) => <button type="button" key={h} aria-pressed={H === h && !M} class={H === h && !M ? 'on' : ''} onClick={() => at(own, h, 0)}>{h}:00</button>)}<input type="time" aria-label="Время начала" value={stamp(c.start).slice(11)} onInput={(e) => { const [h, m] = e.target.value.split(':').map(Number); if (Number.isFinite(h)) at(own, h, m); }} /></div>
        <small class={soon ? 'warn' : ''}>{soon ? 'Это время уже прошло или слишком близко.' : `Начало ${when(c.start)} по твоему времени. За час до начала откроется чек-ин.`}</small></div>
      <div class="f2">{F({ t: 'Команды', children: <Seg v={c.size} set={(size) => put({ size })} list={[[2, '2×2'], [5, '5×5']]} /> })}{F({ t: 'Сколько команд', children: <Seg v={c.slots} set={(x) => put({ slots: x })} list={slotsFor(c.fmt).map((x) => [x, String(x)])} /> })}</div>
      <div class="f"><span>Формат</span><div class="fmts">{Object.entries(FMT).map(([k, n]) => <button type="button" key={k} aria-pressed={c.fmt === k} class={c.fmt === k ? 'on' : ''} onClick={() => put({ fmt: k, slots: slotsFor(k).includes(c.slots) ? c.slots : k === 'rr' ? 6 : 16 })}><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">{PIC[k]}</svg><span><strong>{n}</strong><small>{NOTE[k]}</small></span></button>)}</div></div></>}
    <button type="button" class={cx('fold', fine && 'on')} aria-expanded={fine} onClick={() => setFine(!fine)}><span><strong>Матчи и правила</strong><small>{sum}</small></span><Ic k="down" /></button>
    {fine && <>
      {!run && <><div class="f2">{F({ t: 'Все матчи', children: <Seg v={c.bo} set={(bo) => put({ bo })} list={[[1, 'BO1'], [3, 'BO3']]} /> })}{c.fmt !== 'rr' && F({ t: 'Полуфиналы', children: <Seg v={c.boS} set={(boS) => put({ boS })} list={[[1, 'BO1'], [3, 'BO3']]} /> })}{c.fmt !== 'rr' && F({ t: 'Финал', children: <Seg v={c.boF} set={(boF) => put({ boF })} list={[[1, 'BO1'], [3, 'BO3'], [5, 'BO5']]} /> })}</div>
        {(c.fmt === 'se' || c.fmt === 'gr') && F({ t: 'Матч за 3 место', children: <Seg v={c.third} set={(third) => put({ third })} list={[[true, 'Играем'], [false, 'Не нужен']]} /> })}
        {F({ t: 'Кто с кем', note: c.seed === 'elo' ? 'Сильные по ELO не встретятся в начале.' : 'Пары выпадут случайно.', children: <Seg v={c.seed} set={(seed) => put({ seed })} list={[['elo', 'По ELO'], ['rnd', 'Жребий']]} /> })}</>}
      {F({ t: 'Время матчей', note: c.mode === 'row' ? 'Следующий матч начинается сразу, как сыграны предыдущие.' : 'Время каждому матчу ставишь ты, без времени он не начнётся.', children: <Seg v={c.mode} set={(mode) => put({ mode })} list={[['row', 'Подряд'], ['plan', 'По расписанию']]} /> })}
      <label class="f"><span>Правила</span><textarea rows={4} maxLength={1500} value={c.rules} placeholder="Что важно знать именно на этом турнире" onInput={(e) => put({ rules: e.target.value })} /></label></>}
    {fresh && <p class="t">«Открыть запись» сразу выложит пост в группу Clutch Hub. Черновик видят только админы.</p>}</Win>;
}
export { isStaff, points };
