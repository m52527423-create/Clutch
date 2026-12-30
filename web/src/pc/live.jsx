// The match on a computer: lobby → accept → captains → draft → teams → map ban → loading → room with the chat.
// The server drives everything (X.LS.lobby); the buttons call the same methods as the phone's screens.
import { useEffect, useRef, useState } from 'preact/hooks';
import { X, Av, Bn, Btn, Ic, Lv, Nick, act, cal, cx, fmt, lp, mapImg, mapName, mmss, pl } from './kit.jsx';
import { InvitePop } from './pages.jsx';

/** Redraws by the clock while a stage is on. */
function useTick(ms = 250) { const [, f] = useState(0); useEffect(() => { const t = setInterval(() => f((x) => x + 1), ms); return () => clearInterval(t); }, [ms]); }
const left = (due) => X.c.lvLeft_(due);
const avg = (K, lg) => (K.length ? Math.round(K.reduce((a, k) => a + lp(k, lg).elo, 0) / K.length) : 0);

function Tall({ k, L, on, cap, onClick, dim }) {
  if (!k) return <div class="tall empty"><Ic k="plus" s={2} /><span>Свободно</span></div>;
  const p = lp(k, L.lg), g = L.grp[k], gs = [...new Set(L.pl.map((x) => L.grp[x]).filter(Boolean))], T = onClick ? 'button' : 'div';
  return <T type={onClick ? 'button' : undefined} onClick={onClick} class={cx('tall', on && 'on', cap && 'cap', dim && 'dim', k === X.LS.me && 'me')}><Bn i={p.bn} cls="tall-bn" />
    {cap && <span class="chip ac">Капитан</span>}{g && <span class={'grp g' + gs.indexOf(g)} title="Одна пати"><Ic k="users" s={1} /></span>}
    <span class="tall-b"><Av p={p} s={4.6} /><Nick p={p} w={14} max={1.12} /><span class="row g05"><Lv elo={p.elo} played={p.played} lg={L.lg} s={2} /><b class="num">{cal(p) ? p.played + '/10' : fmt(p.elo)}</b></span><small>{p.bot ? 'Тестовый бот' : `K/D ${p.kd}, AVG ${p.avg}`}</small></span></T>;
}

function Lobby({ L }) {
  useTick(1000);
  const [pop, setPop] = useState(false), n = L.pl.length, K = L.pl.concat(Array(Math.max(0, 10 - n)).fill('')), a = avg(L.pl, L.lg), rest = 10 - n;
  return <div class="stage-in"><div class="row sb end2"><span><h1>Лобби #{L.id}</h1><span class="mu2">{L.lg ? 'Лига Qual' : 'Лига Default'}, средний ELO {fmt(a)}</span></span><span class="cnt big">{n}<i>/10</i></span></div>
    <div class="tens">{K.map((k, i) => <Tall key={k || 'e' + i} k={k} L={L} />)}</div>
    <div class="row g1"><b class="grow say">{rest > 0 ? `Ждём ещё ${rest} ${pl(rest, 'игрока', 'игроков', 'игроков')}` : 'Все на месте'}{L.eta ? `, около ${L.eta} ${pl(L.eta, 'минуты', 'минут', 'минут')} до матча` : ''}</b>
      <Btn kind="ghost" big onClick={() => { X.c.click(); setPop(true); }}><Ic k="plus" />Позвать друга</Btn>{X.LS.bots && <Btn kind="ghost" big onClick={X.c.lvFill}><Ic k="bot" />Добить ботами</Btn>}<Btn kind="ghost" big onClick={X.c.plLeave}>Выйти из лобби</Btn></div>
    {pop && <InvitePop close={() => setPop(false)} />}</div>;
}

/** «Матч найден»: over any page. */
export function Accept({ L }) {
  useTick();
  const t = left(L.due), mine = L.acc.includes(X.LS.me), n = L.acc.length, ref = useRef();
  useEffect(() => { ref.current && ref.current.focus(); }, []);
  return <div class="acc" role="alertdialog" aria-label="Матч найден"><img class="acc-bg" src={mapImg('Sakura')} alt="" /><div class="acc-in"><h1>Матч найден</h1><p>{L.lg ? 'Лига Qual' : 'Лига Default'}, лобби #{L.id}. Матч начнётся, когда примут все десять.</p>
    <div class="acc-row">{L.pl.map((k) => <Av key={k} p={{ ...lp(k), fr: -1 }} s={4.4} cls={L.acc.includes(k) ? 'yes' : 'no'} />)}</div>
    <div class="acc-t"><i style={{ width: Math.min(100, t / 60 * 100) + '%' }} /></div>
    <button type="button" class="acc-go" ref={ref} disabled={mine} onClick={X.c.plAccept}>{mine ? `Принято, ждём остальных: ${n}/10` : 'Принять матч'}</button><b class="acc-s">{mmss(t)}</b></div></div>;
}

function Team({ L, side, big }) {
  const K = side === 'A' ? L.tA : L.tB, my = K.includes(X.LS.me), cap = L.caps[side === 'A' ? 0 : 1];
  return <section class={cx('team', 'team' + side)}><div class="row sb"><h2>{K.length || cap ? 'Команда ' + lp(cap, L.lg).nick : 'Команда'}{my && <span class="chip ac">Твоя</span>}</h2>{K.length > 0 && <b class="num mu2">{fmt(avg(K, L.lg))}</b>}</div>
    {Array.from({ length: 5 }, (_, i) => K[i]).map((k, i) => (k ? <Seat key={k} k={k} L={L} cap={k === cap} big={big} /> : <div class="seat no" key={'e' + i}>{i === K.length && L.st === 'draft' && L.due2 === side ? 'Сейчас выберут' : ''}</div>))}</section>;
}
function Seat({ k, L, cap, room }) {
  const p = lp(k, L.lg), me = k === X.LS.me, open = () => !p.bot && (me ? X.go('prof') : X.go('player', k));
  return <div class={cx('seat', me && 'me')}><Bn i={p.bn} cls="seat-bn" /><button type="button" class="seat-in" onClick={open}><Av p={p} s={3} /><span class="grow"><Nick p={p} /><small>{cap ? 'Капитан' : p.bot ? 'Тестовый бот' : `K/D ${p.kd}, AVG ${p.avg}`}</small></span><b class="num">{cal(p) ? p.played + '/10' : fmt(p.elo)}</b><Lv elo={p.elo} played={p.played} lg={L.lg} s={2.3} /></button>
    {room && !me && !p.bot && <button type="button" class="ib sm" aria-label={'Пожаловаться на ' + p.nick} title="Пожаловаться" onClick={() => { const i = (X.s.M || []).findIndex((m) => m[13] === k); if (i >= 0) X.c.plReport(i); }}><Ic k="flag" s={1.1} /></button>}</div>;
}

function Caps({ L }) { // the light runs over the ten and stops at a captain, twice; the moments and the sounds are the phone version's (lvCapAnim_)
  const M = X.s.M || [], got = (X.s.caps || []).filter((i) => i >= 0 && M[i]).map((i) => M[i][13]), n = got.length, end = n >= 2, rest = L.pl.filter((k) => !got.includes(k)), [i, setI] = useState(-1);
  useEffect(() => {
    if (end) { setI(-1); return; }
    let t, t0 = 0; const step = () => { if (!t0) t0 = Date.now(); const q = Math.min(1, (Date.now() - t0) / 2800); setI((x) => (x + 3) % rest.length); t = setTimeout(step, 60 + q * q * 300); };
    t = setTimeout(step, n ? 950 : 700); return () => clearTimeout(t);
  }, [n]);
  return <div class="stage-in"><div><h1>{end ? 'Капитаны выбраны' : 'Выбираем капитанов'}</h1><span class="mu2">{end ? got.map((k) => lp(k, L.lg).nick).join(' и ') + ' собирают команды' : 'Капитаном становится игрок с самым высоким ELO, с Premium очередь первая'}</span></div>
    <div class="tens">{L.pl.map((k) => <Tall key={k} k={k} L={L} cap={got.includes(k)} on={!end && i >= 0 && rest[i] === k} dim={end && !got.includes(k)} />)}</div></div>;
}

function Draft({ L }) {
  useTick();
  const t = left(L.due), due = L.due2 || 'A', cap = L.caps[due === 'A' ? 0 : 1], mine = cap === X.LS.me, taken = new Set(L.tA.concat(L.tB)), rest = L.pl.filter((k) => !taken.has(k)), solo = rest.filter((k) => !L.grp[k]).sort((a, b) => lp(b, L.lg).elo - lp(a, L.lg).elo), gr = [...new Set(rest.map((k) => L.grp[k]).filter(Boolean))].map((g) => rest.filter((k) => L.grp[k] === g));
  const pick = (k) => (mine ? X.c.lvPick_(k) : X.c.showToast('Сейчас выбирает ' + lp(cap).nick));
  const row = (k) => { const p = lp(k, L.lg); return <span class="pk-in" key={k}><Av p={{ ...p }} s={3} /><span class="grow"><Nick p={p} /><small>{p.bot ? 'Тестовый бот' : `K/D ${p.kd}, AVG ${p.avg}, винрейт ${p.wr}%`}</small></span><b class="num">{cal(p) ? p.played + '/10' : fmt(p.elo)}</b><Lv elo={p.elo} played={p.played} lg={L.lg} s={2.3} /></span>; };
  return <div class="stage-in three"><Team L={L} side="A" /><section class="mid"><div class="turn"><h1>{mine ? 'Твой выбор' : 'Выбирает ' + lp(cap, L.lg).nick}</h1><b class={cx('clock', t <= 5 && 'hot')}>{t}</b><span class="mu2">{mine ? 'Нажми на игрока или пати. Не успеешь, выберем за тебя.' : 'Пати всегда попадает в одну команду целиком.'}</span></div>
    <div class="pool">{gr.map((G) => <button type="button" class={cx('pk grp', mine && 'can')} key={G[0]} onClick={() => pick(G[0])}><small class="ac">Пати, {G.length} {pl(G.length, 'игрок', 'игрока', 'игроков')}</small>{G.map(row)}</button>)}{solo.map((k) => <button type="button" class={cx('pk', mine && 'can')} key={k} onClick={() => pick(k)}>{row(k)}</button>)}</div></section><Team L={L} side="B" /></div>;
}

const Teams = ({ L }) => <div class="stage-in three"><Team L={L} side="A" /><section class="mid vs"><b>VS</b><span class="mu2">Команды собраны, сейчас баны карт</span></section><Team L={L} side="B" /></div>;

function Ban({ L }) {
  useTick();
  const t = left(L.due), n = L.bans.length, side = n % 2, cap = L.caps[side], mine = cap === X.LS.me, myT = L.tA.includes(X.LS.me) ? 0 : 1, [sel, setSel] = useState(-1), last = n >= 6;
  useEffect(() => setSel(-1), [n]);
  const banOf = (m) => L.bans.find((b) => b[0] === m), best = (x) => (x ? `${x[0]} AVG, ${x[1]}%` : 'нет матчей');
  const tap = (m) => { if (banOf(m) || last) return; if (!mine) { X.c.click(); X.c.showToast('Сейчас банит ' + lp(cap).nick); return; } if (sel === m) X.c.lvBan_(m); else { X.c.click(); setSel(m); } };
  return <div class="stage-in"><div class="row sb end2"><span><h1>{last ? 'Карта выбрана' : mine ? 'Забань карту' : 'Банит ' + lp(cap, L.lg).nick}</h1><span class="mu2">{mine ? 'Нажми на карту, потом ещё раз, чтобы забанить' : side === myT ? 'Ходит капитан твоей команды' : 'Ходят соперники'}</span></span>{!last && <b class={cx('clock', t <= 5 && 'hot')}>{t}</b>}</div>
    <div class="bans">{X.c.PLM.map((x, m) => { const b = banOf(m), S = (L.ms || [])[m] || {}, my = myT ? S.b : S.a, op = myT ? S.a : S.b, won = last && !b; return <button type="button" key={m} class={cx('banm', b && 'off', sel === m && 'sel', mine && !b && 'can', won && 'won')} onClick={() => tap(m)} aria-label={x[0] + (b ? ', забанена' : '')}><img src={mapImg(m)} alt="" /><h2>{x[0]}</h2>{b ? <b class="lose">Бан: {lp(L.caps[b[1]]).nick}</b> : sel === m ? <b class="go">Забанить</b> : won ? <b class="win">Играем здесь</b> : <span class="ms"><small>Мы: {best(my)}</small><small>Они: {best(op)}</small></span>}</button>; })}</div></div>;
}

const Load = ({ L }) => <div class="load"><img src={mapImg(L.map)} alt="" /><div><h1>{(X.c.PLM[L.map] || [''])[0]}</h1><span>Готовим комнату матча</span><i class="load-b" /></div></div>;

function Voice() {
  const v = X.s.vc; if (!v) return null;
  return <div class="box voice"><Ic k="voice" s={1.7} /><span class="grow"><b>Войс команды в Discord</b><small>{v.s === 'on' ? 'Видят только игроки твоей команды' : v.s === 'make' ? 'Создаём канал…' : 'Не получилось создать'}</small></span>{v.s !== 'make' && <Btn onClick={X.c.vcGo}>{v.s === 'on' ? 'Зайти' : 'Ещё раз'}</Btn>}</div>;
}

function Chat({ L }) {
  const s = X.s, ref = useRef(), n = L.chat.length, wait = X.c.chLeft_ ? X.c.chLeft_() : 0;
  useEffect(() => { const e = ref.current; if (e) e.scrollTop = e.scrollHeight; }, [n]);
  return <section class="box chat"><h2>Чат матча</h2><div class="chat-l" ref={ref}>{L.chat.map((c, i) => { const p = lp(c[0]), me = c[0] === X.LS.me; return <div class={cx('msg', me && 'me')} key={(c[2] || 0) + '-' + i}>{!me && <Av p={{ ...p, fr: -1 }} s={2.2} />}<span><b class={L.tA.includes(c[0]) === L.tA.includes(X.LS.me) ? 'win' : 'lose'}>{p.nick}</b>{c[3] ? <button type="button" class="msg-i" onClick={() => X.c.setState({ ivw: '/api/cimg/' + c[3] })}><img src={'/api/cimg/' + c[3]} alt="Картинка из чата" /></button> : <span>{c[1]}</span>}</span></div>; })}{!n && <p class="empty">Напиши первым: например, кто создаёт лобби.</p>}</div>
    <form class="chat-f" onSubmit={(e) => { e.preventDefault(); X.c.plSend(); }}><label class="ib" title="Картинка"><Ic k="img" /><input type="file" accept="image/*" onChange={X.c.plImgF} aria-label="Прикрепить картинку" /></label><input value={s.chIn || ''} onInput={X.c.plChIn} placeholder="Сообщение" aria-label="Сообщение в чат матча" maxLength={120} /><button type="submit" class="ib ac" aria-label="Отправить">{wait > 0 ? <b>{wait}</b> : <Ic k="send" />}</button></form></section>;
}

function Room({ L }) {
  useTick(1000);
  const s = X.s, T = X.c.lvRoomT_(L), host = lp(L.host, L.lg), iHost = L.host === X.LS.me, votes = L.cv.length, mine = L.cv.includes(X.LS.me), sent = !!s.mRes || (L.done && L.done === 'sent');
  return <div class="stage-in room"><div class="row sb end2"><span><h1>Матч #{L.match}</h1><span class="mu2">{L.lg ? 'Лига Qual' : 'Лига Default'}, {(X.c.PLM[L.map] || [''])[0]}</span></span><span class="col end"><b class="clock sm">{T > 0 ? mmss(T) : 'Идёт'}</b><span class="mu2">{T > 0 ? 'Сбор в игре' : 'Играйте, потом скрин'}</span></span></div>
    <div class="three"><Room2 L={L} side="A" /><section class="mid col g1">
      <div class="box host"><Av p={host} s={3.8} /><span class="grow"><small>{iHost ? 'Ты хост: создай лобби в игре' : 'Лобби создаёт ' + host.nick}</small><b class="sid">{L.sid || '—'}</b></span><Btn onClick={() => X.c.copy_(L.sid, 'WalkerX ID скопирован')}><Ic k="copy" />Копировать</Btn></div>
      <Voice />
      <Chat L={L} />
      <div class="row g05"><Btn big class="grow" onClick={X.c.plResOpen}><Ic k="img" />{sent ? 'Скрин отправлен' : 'Отправить скрин результата'}</Btn></div>
      <div class="row g05">{mine ? <Btn kind="ghost" class="grow" onClick={X.c.plCanUn}>Забрать голос за отмену, {votes}/7</Btn> : <Btn kind="ghost" class="grow" onClick={X.c.plCanOpen}>Отменить игру{votes ? `, ${votes}/7` : ''}</Btn>}<Btn kind="ghost" class="grow" onClick={X.c.plSkipOpen}>Выйти без скрина</Btn></div>
    </section><Room2 L={L} side="B" /></div></div>;
}
function Room2({ L, side }) {
  const K = side === 'A' ? L.tA : L.tB, cap = L.caps[side === 'A' ? 0 : 1], my = K.includes(X.LS.me);
  return <section class={cx('team', 'team' + side)}><div class="row sb"><h2>{lp(cap, L.lg).nick}{my && <span class="chip ac">Твоя</span>}</h2><b class="num mu2">{fmt(avg(K, L.lg))}</b></div>{K.map((k) => <Seat key={k} k={k} L={L} cap={k === cap} room />)}</section>;
}

export function Match({ L }) {
  const bg = L.st === 'room' ? mapImg(L.map) : mapImg('Rust'), V = { wait: Lobby, acc: Lobby, cap: Caps, draft: Draft, teams: Teams, ban: Ban, load: Load, room: Room }[L.st] || Lobby;
  return <div class={'stage s-' + L.st}><div class="art dark" style={{ backgroundImage: `url("${bg}")` }} /><V L={L} key={L.st === 'acc' ? 'wait' : L.st} /></div>;
}
