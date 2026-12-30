// The five sections of the site on a computer: Играть, Профиль, Рейтинг, Магазин, Клан and the menu «Ещё».
import { useEffect, useState } from 'preact/hooks';
import { X, Av, Bar, Bn, Btn, Chart, Empty, Ic, Lv, Nick, Seg, act, cal, cx, fmt, level, lp, mapImg, mapName, me, pl, when, who } from './kit.jsx';

/* ---------- Играть ---------- */
const FST = (p, s) => { // what a friend is doing, and whether he can be asked into the party
  const L = X.LS, P = L && L.party, k = p.k;
  if (P && P.mem.includes(k)) return ['В твоей пати', 'ac', 0];
  if (P && P.inv.includes(k)) return ['Приглашение отправлено', 'ac', 0];
  if (p.on) return ['В сети', 'win', 1];
  return ['Был ' + (p.seen ? X.c.frAgo_(p.seen) : 'давно'), 'mu', 2];
};
export function friends() { return (X.s.frL || []).filter((r) => r[0] === 'u').map((r) => ({ ...who(X.c.frP_(r)), k: r, on: X.c.frP_(r).st === 'online', seen: X.c.frP_(r).seen })).sort((a, b) => b.on - a.on || b.elo - a.elo); }
export function invite(k) { const P = X.LS && X.LS.party; if (P && P.lead !== X.LS.me) { X.c.showToast('Звать друзей может только лидер пати'); return; } X.c.click(); const F = X.c.frP_(k); act({ a: 'p_inv', k }, F.st === 'online' ? 'Приглашение отправлено' : F.nick + ' не в сети, бот пришлёт ему приглашение'); }

function PartyCard({ k, mid, lead, lg }) {
  const m = X.LS && k === X.LS.me, p = m && !X.LS.people[k] ? me() : lp(k, lg), canKick = !m && X.LS.party && X.LS.party.lead === X.LS.me;
  return <div class={cx('pcard', mid && 'lead')}>
    <button type="button" class="pcard-in" onClick={() => (m ? X.go('prof') : !p.bot && X.go('player', k))}>
      <Bn i={p.bn} move cls="pcard-bn" />
      {lead && <span class="chip ac">Лидер</span>}{p.bot && <span class="chip">Бот</span>}
      <span class="pcard-b"><Av p={p} s={mid ? 7 : 5.8} /><Nick p={p} big w={(mid ? 12.4 : 10.2) - (innerWidth <= 1240 ? 2 : 0)} max={mid ? 1.5 : 1.25} /><span class="row g05"><Lv elo={p.elo} played={p.played} lg={lg} s={mid ? 2.9 : 2.5} /><b class="num">{cal(p) ? p.played + '/10' : fmt(p.elo)}</b></span><span class="row g15 mu2"><span>K/D {p.kd}</span><span>AVG {p.avg}</span></span></span>
    </button>
    {canKick && <button type="button" class="pcard-x" aria-label={'Убрать из пати: ' + p.nick} onClick={() => { X.c.click(); act({ a: 'p_kick', k }); }}><Ic k="x" s={1.1} /></button>}
  </div>;
}
function Slot({ onClick }) { return <button type="button" class="pcard slot" onClick={onClick}><Ic k="plus" s={2.6} /><b>Позвать друга</b></button>; }

export function InvitePop({ close }) {
  const [q, setQ] = useState(''), L = friends().filter((p) => !q || (p.nick + ' ' + p.tag).toLowerCase().includes(q.toLowerCase()));
  return <div class="pop-dim" onClick={(e) => e.target === e.currentTarget && close()}><div class="pop" role="dialog" aria-label="Позвать в пати">
    <div class="row sb"><h2>Позвать в пати</h2><button type="button" class="ib" aria-label="Закрыть" onClick={close}><Ic k="x" /></button></div>
    <label class="find"><Ic k="search" /><input value={q} onInput={(e) => setQ(e.target.value)} placeholder="Ник друга" autoFocus /></label>
    <div class="scroll" style={{ maxHeight: '24rem' }}>{L.map((p) => { const [t, c, ok] = FST(p); return <div class="frow" key={p.k}><Av p={p} s={2.7} /><span class="grow"><Nick p={p} /><small class={c}>{t}</small></span>{ok ? <Btn kind="ghost sm" onClick={() => invite(p.k)}>Позвать</Btn> : null}</div>; })}{!L.length && <Empty>{q ? 'Никого не нашли.' : 'Друзей пока нет. Найди игрока и отправь заявку.'}</Empty>}</div>
    <div class="row g1"><Btn kind="ghost" class="grow" onClick={() => { close(); X.c.moFriends(); }}><Ic k="users" />Найти друзей</Btn>{X.LS && X.LS.bots && <Btn kind="ghost" class="grow" onClick={() => { X.c.click(); act({ a: 'p_bot' }); }}><Ic k="bot" />Добавить бота</Btn>}</div>
  </div></div>;
}

function LobbyCard({ l, lg, first }) {
  const P = l.pl.map((k) => lp(k, lg)), n = P.length, left = 10 - n, avg = n ? Math.round(P.reduce((a, p) => a + p.elo, 0) / n) : 0, wait = l.st === 'wait';
  const join = () => { if (X.c.mmBlock_ && X.c.mmBlock_()) return; X.c.click(); X.c.whoosh(); act({ a: 'l_join', id: l.id }); };
  return <div class={cx('lob', first && 'hot', !wait && 'off')}>
    <div class="row sb"><span><h3>Лобби #{l.id}</h3>{first && <b class="sub">{n ? `${left === 1 ? 'Не хватает' : 'Не хватает'} ${left} ${pl(left, 'игрока', 'игроков', 'игроков')}` : 'Зайди первым, остальные подтянутся'}</b>}</span><b class="cnt">{n}/10</b></div>
    <div class="row sb"><span class="stack">{P.slice(0, first ? 9 : 6).map((p) => <Av key={p.k} p={{ ...p, fr: -1 }} s={first ? 2.6 : 2.3} />)}{!n && !first && <small>Пока пусто</small>}</span></div>
    <div class="row sb"><small>{n ? 'Средний ELO ' + fmt(avg) : lg ? 'Лига Qual' : 'Лига Default'}</small>{wait ? <Btn kind={first ? 'dark' : 'ghost'} onClick={join}>Войти</Btn> : <small>Матч начинается</small>}</div>
  </div>;
}

export function Play() {
  const s = X.s, L = X.LS, lg = s.plLg || '', R = s.meR || {}, q = lg ? R.q || {} : R, m = me(), [pop, setPop] = useState(false);
  useEffect(() => { const f = () => { if (!document.hidden && X.c.loadFriends_) X.c.loadFriends_(); }; f(); const t = setInterval(f, 40000); return () => clearInterval(t); }, []); // who is in the network now
  const elo = q.elo || 1000, played = q.played || 0, lv = level(elo), lo = X.c.LVF[lv - 1], hi = X.c.LVF[lv], P = L && L.party, mem = P ? P.mem : L ? [L.me] : [], ql = L ? L.ql : R.q && R.q.on;
  // the leader stands in the middle, the others on both sides
  const lead = P ? P.lead : L && L.me, rest = mem.filter((k) => k !== lead), side = [rest[0], rest[1]];
  const lobs = ((L && L.lobbies) || []).filter((l) => (l.lg || '') === lg), F = friends(), on = F.filter((p) => p.on), last = (R.hist || [])[0], bg = mapImg(last && last.map) || mapImg('Sakura');
  const inP = P && P.mem.length > 1, max = !P || P.mem.length + P.inv.length < 3;
  return <div class="play">
    <div class="art" style={{ backgroundImage: `url("${bg}")` }} />
    <div class="play-top">
      <section class="play-l">
        <div class="lgs"><button type="button" class={lg ? '' : 'on'} onClick={() => X.c.lgSet_('')}>Default</button><button type="button" class={lg ? 'on' : ''} onClick={() => (ql ? X.c.lgSet_('q') : X.c.qlOpen())}>Qual{!ql && <Ic k="lock" s={1.6} />}</button></div>
        <div class="row g1 elo"><Lv elo={elo} played={played} lg={lg} s={5.2} /><span><b class="huge">{played < 10 ? played + '/10' : fmt(elo)}</b><span class="mu2">{played < 10 ? 'Калибровка' : q.rank ? `ELO, ${q.rank}-е место в сезоне` : 'ELO'}</span></span></div>
        {played < 10 ? <Bar w={played * 10} /> : <Bar w={lv >= 10 ? 100 : (elo - lo) / (hi - lo) * 100} />}
        <span class="mu2">{played < 10 ? `Ещё ${10 - played} ${pl(10 - played, 'матч', 'матча', 'матчей')}, и получишь уровень` : lv >= 10 ? 'Максимальный уровень' : `Ещё ${fmt(hi - elo)} ELO до ${lv + 1} уровня`}</span>
        {s.pend && s.pend.length > 0 && <button type="button" class="note" onClick={() => X.c.mpOpen_(s.pend[0].id)}><Ic k="clock" /><span>Матч #{s.pend[0].id} {s.pend[0].why ? 'ждёт новый скрин' : 'на проверке у гейм-регов'}</span></button>}
      </section>
      <section class="party">
        {side[0] ? <PartyCard k={side[0]} lg={lg} /> : max ? <Slot onClick={() => { X.c.click(); setPop(true); }} /> : <span class="pcard slot ghost">Ждём ответа</span>}
        {lead ? <PartyCard k={lead} mid lead={inP} lg={lg} key={lead} /> : <div class="pcard lead">{<Av p={m} s={7} />}</div>}
        {side[1] ? <PartyCard k={side[1]} lg={lg} /> : max && (side[0] || !P || !P.inv.length) ? <Slot onClick={() => { X.c.click(); setPop(true); }} /> : <span class="pcard slot ghost">Ждём ответа</span>}
      </section>
      <section class="play-r">
        <h2>{on.length ? `${on.length} ${pl(on.length, 'друг', 'друга', 'друзей')} в сети` : 'Друзья'}</h2>
        {(on.length ? on : F).slice(0, 6).map((p) => { const [t, c, ok] = FST(p); return <button type="button" class="fr" key={p.k} onClick={() => (ok === 1 ? invite(p.k) : X.go('player', p.k))}><span><Nick p={p} bd={false} /><small class={c}>{ok === 1 ? 'Позвать в пати' : t}</small></span><Av p={{ ...p, fr: -1 }} s={2.7} /></button>; })}
        {!F.length && <p class="mu2">Добавь друзей, чтобы играть вместе.</p>}
        <span class="row g05 end"><Btn kind="ghost sm" onClick={() => X.c.moFriends()}>Все друзья{s.rin && s.rin.length > 0 && <i class="dot">{s.rin.length}</i>}</Btn>{inP && <Btn kind="ghost sm" onClick={X.c.ptGo}>{s.cf2 === 'ptl' ? 'Точно выйти?' : 'Выйти из пати'}</Btn>}</span>
      </section>
    </div>
    <div class="film">{lobs.map((l, i) => <LobbyCard key={l.id} l={l} lg={lg} first={i === 0 && l.st === 'wait'} />)}{!lobs.length && <div class="lob hot"><h3>{L ? 'Лобби пока нет' : 'Подключаемся…'}</h3></div>}</div>
    {pop && <InvitePop close={() => setPop(false)} />}
  </div>;
}

/* ---------- Профиль ---------- */
const cache = new Map();
/** The list of matches from the server: once for a tab, again after a minute. */
function useMatches(key, lg, on) {
  const id = key + '|' + lg, [, set] = useState(0), C = cache.get(id);
  const load = (before) => X.c.srv_(`matches?key=${key}&lg=${lg}&before=${before || 0}`).then((r) => { const o = cache.get(id); cache.set(id, { at: Date.now(), L: (before && o && o.L ? o.L : []).concat((r && r.ok && r.list) || []), more: !!(r && r.more), err: !(r && r.ok) }); set((x) => x + 1); });
  useEffect(() => { if (on && (!C || Date.now() - C.at > 60000)) load(0); }, [id, on]);
  return [C, () => load(C && C.L.length ? C.L[C.L.length - 1].id : 0)];
}
const delta = (x) => (x.cal ? (x.win ? '+?' : '−?') : x.delta == null ? '' : x.delta > 0 ? '+' + x.delta : x.delta < 0 ? '−' + -x.delta : '0');
/** How a match ended, for me: [text, colour, is it words]. */
const MST = { wait: ['Проверка', 'gold'], rej: ['Нужен скрин', 'gold'], live: ['Идёт', 'win'], cancel: ['Отменён', 'mu'], void: ['Без ELO', 'mu'], noshot: ['Без скрина', 'mu'] };
function resOf(x) {
  if (x.st && x.st !== 'done') return [...(MST[x.st] || ['Проверка', 'mu']), true];
  const c = x.win ? 'win' : 'lose', sc = x.score ? (x.win === (x.score[0] >= x.score[1]) ? x.score : [x.score[1], x.score[0]]) : null;
  return sc ? [sc[0] + ' : ' + sc[1], c, false] : [x.win ? 'Победа' : 'Поражение', c, true];
}
const played = (x) => (!x.st || x.st === 'done') && x.k != null;
export function MatchRow({ x }) {
  const [t, c, w] = resOf(x);
  return <button type="button" class="mrow" onClick={() => X.c.mpOpen_(x.id)}><img src={mapImg(x.map, 1)} alt="" loading="lazy" /><span class="grow"><b>{mapName(x.map)}</b><small>{when(x.at)}</small></span><b class={cx('sc', c, w && 'w')}>{t}</b><span class="kad">{played(x) ? `${x.k} / ${x.a} / ${x.d}` : ''}</span><span class="kd">{played(x) ? (x.k / Math.max(1, x.d)).toFixed(2) : ''}</span><b class={cx('dl', c)}>{delta(x)}</b></button>;
}
function mapsOf(M) { const o = {}; (M || []).forEach((x) => { const k = mapName(x.m), y = o[k] || (o[k] = { m: k, n: 0, w: 0, k: 0, d: 0 }); y.n += x.n; y.w += x.w; y.k += x.k; y.d += x.d; }); return Object.values(o).map((x) => ({ ...x, wr: Math.round(x.w / Math.max(1, x.n) * 100), kd: (x.k / Math.max(1, x.d)).toFixed(2) })).sort((a, b) => b.n - a.n); }
const PT = ['k', 'h', 't', 'l', 'w'];

export function Profile({ k }) {
  const s = X.s, mine = !k, [tab, setTab] = useState('o'), [rg, setRg] = useState(1), D = mine ? s.meR || {} : s.ppg && s.ppg.key === k ? s.ppg : null, F = mine ? null : X.c.frP_(k);
  const hasQ = mine ? D.q && D.q.on : D && D.q, [lgS, setLg] = useState(''), lg = hasQ ? lgS : '';
  const p0 = mine ? me() : who({ ...F, k }), q = lg && D ? D.q : null, p = q ? { ...p0, elo: q.elo, played: q.played } : p0, RU = !mine && X.c.RU && X.c.RU[k];
  const sp = q ? q.played : D && D.sp, wr = !q && !mine ? parseInt(F.wr, 10) || 0 : sp ? Math.round((q ? q.wins : D.wins || 0) / sp * 100) : 0;
  const kd = q ? (q.kills || q.deaths ? (q.kills / Math.max(1, q.deaths)).toFixed(2) : q.kd || '—') : p.kd, avg = q ? (q.played && q.kills != null ? (q.kills / q.played).toFixed(1) : q.avg || '—') : mine ? p.avg : (D && D.avg) || '—';
  const c = p.played < 10, lv = level(p.elo), hi = X.c.LVF[lv], pts = String((mine ? s.myPt : RU && RU.pt) || ''), maps = mapsOf(q ? q.maps : D && D.maps), hist = ((q ? q.hist : D && D.hist) || []).map((x) => ({ ...x, delta: x.after - x.before }));
  const from = rg === 2 ? 0 : Date.now() - (rg ? 30 : 7) * 864e5, line = ((q ? q.chart : D && D.chart) || []).filter((x) => x[0] >= from), [ML, more] = useMatches(mine ? '' : k, lg, tab === 'm' || tab === 'o');
  const clan = mine ? s.myClan : RU && RU.ct ? { tag: RU.ct, color: RU.cc } : null, st = mine ? D.st || {} : {}, fpl = p.vs.includes('f'), ql = p.vs.includes('q'), fr = !mine && (s.frL || []).includes(k), out = !mine && (s.rout || []).includes(k);
  useEffect(() => { setTab('o'); setLg(''); }, [k]);
  const L = ML && ML.L.length ? ML.L : hist;
  return <div class="prof">
    <div class="hero"><Bn i={p.bn} move cls="hero-bn" />
      <div class="hero-in"><Av p={p} s={10} /><div class="grow col g08"><Nick p={p} big w={42} max={4.1} />
        <span class="row g08 wrap"><button type="button" class="lnk" onClick={() => X.c.copy_(mine ? s.gid : F.id, 'ID скопирован')}>WalkerX ID {mine ? s.gid : F.id}<Ic k="copy" s={1.05} /></button>{fpl && <span class="chip red">FPL</span>}{ql && <span class="chip blue">Qual</span>}{clan && <button type="button" class="lnk ac" onClick={() => mine && X.go('clan')}>{clan.name || '[' + clan.tag + ']'}{mine && s.myClR === 'leader' ? ', лидер' : ''}</button>}{!mine && <span class={F.st === 'online' ? 'win' : 'mu2'}>{F.st === 'online' ? 'В сети' : 'Был ' + X.c.frAgo_(F.seen)}</span>}</span></div>
        <div class="row g1"><span class="col end"><b class="mega">{c ? p.played + '/10' : fmt(p.elo)}</b><span class="mu2">{c ? 'Калибровка' : lv >= 10 ? 'Максимальный уровень' : `ещё ${fmt(hi - p.elo)} ELO до ${lv + 1} уровня`}</span></span><Lv elo={p.elo} played={p.played} lg={lg} s={9} /></div></div></div>
    <div class="tabs row g05 wrap">{[['o', 'Обзор'], ['m', 'Матчи'], ['k', 'Карты']].map(([a, b]) => <Btn key={a} kind={tab === a ? 'white' : 'ghost'} onClick={() => { X.c.click(); setTab(a); }}>{b}</Btn>)}
      {mine && <><Btn kind="ghost" onClick={X.c.achGo}>Достижения {s.achSum ? s.achSum.done + '/' + s.achSum.total : ''}{s.achSum && s.achSum.ready > 0 && <i class="dot">{s.achSum.ready}</i>}</Btn><Btn kind="ghost" onClick={() => X.c.ptOpen_('me', '')}>Нашивки</Btn><Btn kind="ghost" onClick={X.c.openBag}>Инвентарь</Btn></>}{!mine && <Btn kind="ghost" onClick={() => X.c.ptOpen_(k, '')}>Нашивки</Btn>}
      <span class="grow" />{hasQ && <Seg v={lg} set={(v) => { X.c.click(); setLg(v); }} list={[['', 'Default'], ['q', 'Qual']]} />}
      {mine ? <Btn kind="ghost" onClick={X.c.peOpen}><Ic k="pen" />Редактировать</Btn> : <>{fr ? <Btn onClick={() => invite(k)}><Ic k="plus" />Позвать в пати</Btn> : out ? <Btn kind="ghost" onClick={() => X.c.plFrCancel(k)}>Отменить заявку</Btn> : (s.rin || []).includes(k) ? <Btn onClick={() => X.c.plFrAcc(k)}>Принять в друзья</Btn> : <Btn onClick={() => X.c.plFrAdd(k)}><Ic k="plus" />В друзья</Btn>}{s.myClan && X.c.clHelp_ && X.c.clHelp_(s) && !(RU && RU.ct) && <Btn kind="ghost" onClick={() => X.env.api('clan/invite', { key: k }).then((r) => X.c.showToast(r.ok ? 'Приглашение в клан отправлено' : X.c.CLE[r.error] || 'Не получилось'))}>В клан</Btn>}{fr && <Btn kind="ghost" onClick={() => X.c.sure_('frd' + k, 'Удалить из друзей? Нажми ещё раз') && X.c.plFrDel(k)}>Удалить</Btn>}{s.role && X.c.apOpen_ && <Btn kind="ghost" onClick={() => X.c.apOpen_(k)}><Ic k="shield" />Админ</Btn>}</>}</div>
    {!D && <Empty>Загружаем профиль…</Empty>}
    {D && tab === 'o' && <div class="g3">
      <section class="col g15"><div class="row sb nums">{[[fmt(q ? q.played : mine ? D.played : p.played), 'матчей'], [wr + '%', 'винрейт'], [avg, 'AVG'], [kd, 'K/D']].map(([a, b]) => <span key={b}><b>{a}</b><small>{b}</small></span>)}</div>
        {mine || q || (D.chart && D.chart.length) ? <><div class="row sb"><h2>История ELO</h2><Seg v={rg} set={setRg} list={[[0, '7Д'], [1, '30Д'], [2, 'Всё']]} /></div>{c ? <Empty>График откроется после калибровки.</Empty> : <Chart pts={line} />}</> : null}
        <button type="button" class="pts" onClick={() => X.c.ptOpen_(mine ? 'me' : k, '')}><h2>Нашивки</h2><span class="row g05">{PT.map((x) => <img key={x} src={`img/patch_${x}.webp`} alt="" class={pts.includes(x) ? '' : 'off'} />)}</span></button></section>
      <section><h2>Карты</h2>{maps.length ? maps.slice(0, 7).map((x) => <button type="button" class="mapr" key={x.m} onClick={() => X.c.mzOpen_(mine ? 'me' : k, lg, x.m)}><img src={mapImg(x.m, 1)} alt="" /><b>{x.m}</b><Bar w={x.wr} c={x.wr >= 50 ? 'var(--win)' : 'var(--lose)'} /><b class="wr">{x.wr}%</b></button>) : <Empty>Карты появятся после калибровки.</Empty>}</section>
      <section><div class="row sb"><h2>Последние матчи</h2>{L.length > 5 && <button type="button" class="lnk ac" onClick={() => setTab('m')}>Вся история</button>}</div>{L.slice(0, 5).map((x) => { const [t, c, w] = resOf(x); return <button type="button" class="mcard" key={x.id} onClick={() => X.c.mpOpen_(x.id)}><img src={mapImg(x.map)} alt="" loading="lazy" /><b class={cx('msc', c, w && 'w')}>{t}</b><span class="grow"><b>{mapName(x.map)}</b><small>{played(x) ? `${x.k} / ${x.a} / ${x.d}, ` : ''}{when(x.at)}</small></span><b class="dl">{played(x) ? delta(x) : ''}</b></button>; })}{!L.length && <Empty>{mine ? 'Матчей пока нет. Зайди в лобби и сыграй первый.' : 'Матчей пока нет.'}</Empty>}</section>
    </div>}
    {D && tab === 'm' && <div class="tbl"><div class="mrow th"><span class="im" /><span class="grow">Карта</span><span class="sc">Счёт</span><span class="kad">K / A / D</span><span class="kd">K/D</span><span class="dl">ELO</span></div>{!ML && <Empty>Загружаем…</Empty>}{ML && ML.L.map((x) => <MatchRow key={x.id} x={x} />)}{ML && !ML.L.length && <Empty>{ML.err ? 'Не получилось загрузить.' : 'Матчей пока нет.'}</Empty>}{ML && ML.more && <Btn kind="ghost" class="mid" onClick={more}>Показать ещё</Btn>}</div>}
    {D && tab === 'k' && <div class="maps">{maps.map((x) => <button type="button" class="mapc" key={x.m} onClick={() => X.c.mzOpen_(mine ? 'me' : k, lg, x.m)}><img src={mapImg(x.m)} alt="" /><h3>{x.m}</h3><b>{x.wr}%</b><small>{x.n} {pl(x.n, 'матч', 'матча', 'матчей')}, K/D {x.kd}</small></button>)}{!maps.length && <Empty>Карты появятся после калибровки.</Empty>}</div>}
  </div>;
}

/* ---------- Рейтинг ---------- */
const Pod = ({ n, onClick, bn, move, children }) => <button type="button" class={'pod pod' + n} onClick={onClick}><Bn i={bn} move={move} cls="pod-bn" /><b class="pl">{n}</b>{children}</button>;
export const ClAv = ({ c, s = 3 }) => <span class="clav" style={{ width: s + 'rem', height: s + 'rem', fontSize: s / (c.tag.length > 3 ? 4 : 3) + 'rem' }}>{c.av > 0 ? <img src={`/api/av/c${c.id}?v=${c.av}`} alt="" /> : <i class={c.color ? 'nc nc-' + c.color : ''}>{c.tag}</i>}</span>;
export function Top() {
  const s = X.s, t = s.rtab === 1 ? 'q' : s.rtab === 2 ? 'c' : '', L = t === 'c' ? s.clTop : t ? s.tpQ : s.tpS, near = t === 'c' ? [] : (t ? s.tpQN : s.tpNear) || [], set = (k) => X.c[k === 'c' ? 'rt2' : k ? 'rt1' : 'rt0'](), [n, setN] = useState(30);
  const mine = t === 'c' ? s.myClan : null, R = s.meR || {}, q = t === 'q' ? R.q || {} : R, my = t === 'c' ? null : (L || []).find((p) => p.me) || near.find((p) => p.me);
  return <div class="top"><div class="row sb head"><span><h1>Рейтинг</h1><span class="mu2">Сезон 1</span></span><Seg v={t} set={set} list={[['', 'Default'], ['q', 'Qual'], ['c', 'Кланы']]} /></div>
    {!L ? <Empty>{L === false ? 'Не получилось загрузить рейтинг.' : 'Загружаем…'}</Empty> : t === 'c' ? <>
      <div class="pod-row">{[1, 0, 2].map((i) => L[i] && <Pod key={i} n={i + 1} bn={L[i].bn} move={L[i].mv} onClick={() => X.go('clan', L[i].id)}><ClAv c={L[i]} s={i ? 5 : 6} /><span class="nick big"><i class={L[i].color ? 'nc nc-' + L[i].color : ''}>[{L[i].tag}]</i> <b>{L[i].name}</b></span><b class="num">{fmt(L[i].elo)} ELO</b><small>{L[i].members} из {L[i].slots}</small></Pod>)}</div>
      <div class="tbl">{L.slice(3).map((c) => <button type="button" class={cx('trow', mine && c.id === mine.id && 'me')} key={c.id} onClick={() => X.go('clan', c.id)}><b class="n">{c.rank}</b><ClAv c={c} s={2.6} /><span class="grow nick"><i class={c.color ? 'nc nc-' + c.color : ''}>[{c.tag}]</i> <b>{c.name}</b></span><small>{c.members} из {c.slots}</small><b class="num">{fmt(c.elo)}</b></button>)}{!L.length && <Empty>Кланов пока нет. Создай первый.</Empty>}</div></> : <>
      <div class="pod-row">{[1, 0, 2].map((i) => { const p = L[i] && who(L[i]); return p && <Pod key={i} n={i + 1} bn={p.bn} move onClick={() => (L[i].me ? X.go('prof') : X.go('player', p.k))}><Av p={p} s={i ? 5.4 : 6.8} /><Nick p={p} big /><span class="row g05"><Lv elo={p.elo} lg={t} s={2.6} /><b class="num">{fmt(p.elo)}</b></span><small>K/D {p.kd}, AVG {p.avg}, винрейт {L[i].wr}%</small></Pod>; })}</div>
      <div class="tbl"><div class="trow th"><b class="n">#</b><span class="grow">Игрок</span><span class="w5">Матчи</span><span class="w5">Винрейт</span><span class="w5">AVG</span><span class="w5">K/D</span><span class="w7">ELO</span></div>
        {L.slice(3, n).concat(my && !L.includes(my) ? near : []).map((x) => { const p = who(x); return <button type="button" class={cx('trow', x.me && 'me')} key={x.key} onClick={() => (x.me ? X.go('prof') : X.go('player', x.key))}><b class="n">{x.n}</b><Bn i={p.bn} cls="trow-bn" /><Av p={p} s={2.7} /><span class="grow"><Nick p={p} /></span><span class="w5">{x.played}</span><span class="w5">{x.wr}%</span><span class="w5">{x.avg}</span><span class="w5">{x.kd}</span><span class="w7 row g05 end"><b class="num">{fmt(x.elo)}</b><Lv elo={x.elo} lg={t} s={2.2} /></span></button>; })}
        {L.length > n && <Btn kind="ghost" class="mid" onClick={() => setN(n + 40)}>Показать ещё</Btn>}{!L.length && <Empty>Пока никто не закончил калибровку.</Empty>}</div>
      {!my && (q.played || 0) < 10 && <p class="foot">Ты появишься в рейтинге после калибровки: осталось {10 - (q.played || 0)} {pl(10 - (q.played || 0), 'матч', 'матча', 'матчей')}.</p>}</>}
  </div>;
}

/* ---------- Магазин ---------- */
const RC = { common: '#A8B0C0', rare: '#4A8CFF', epic: '#A35CFF', legend: '#FFB020' }, RN = { common: 'Обычный', rare: 'Редкий', epic: 'Эпический', legend: 'Легендарный' };
const Coin = ({ n }) => <span class="coin"><img src="img/w_cc.webp" alt="" />{fmt(n)}</span>;
const Star = ({ n }) => <span class="star">{n} ★</span>;
export function Shop({ sub }) {
  const s = X.s, c = X.c, cfg = s.cfg || {}, tab = sub || 'all', set = (k) => X.go('shop', k), m = me(), pr = s.shPr || {};
  const item = (kind, i) => { const f = kind === 'f', it = (f ? c.FR : c.BN)[i], own = (f ? s.fOwn : s.bOwn)[i], eq = (f ? s.fEq : s.bEq) === i, price = (f ? cfg.frames : cfg.banners || [])[i] ?? it[3];
    const go = () => { c.setState(f ? { fSel: i } : { bSel: i }); setTimeout(() => c.buyOrEquip(kind), 0); };
    return <div class="it" key={kind + i} style={{ '--r': RC[it[2]] }}>{f ? <div class="it-f"><Av p={{ ...m, fr: i }} s={6.4} /></div> : <div class="it-b"><img src={it[0]} alt="" loading="lazy" style={{ objectPosition: (c.BFOC[i] || 50) + '% 50%' }} /></div>}<b>{it[1]}</b><small style={{ color: RC[it[2]] }}>{RN[it[2]]}</small>{own ? <Btn kind={eq ? 'white' : 'ghost'} onClick={go}>{eq ? 'Снять' : 'Надеть'}</Btn> : f && i === c.FRPM ? <Btn kind="ghost" onClick={c.prOpen}>С Premium</Btn> : <Btn onClick={go} disabled={s.bal < price}><Coin n={price} /></Btn>}</div>; };
  const fr = c.FR.map((_, i) => i).filter((i) => !c.FRG.includes(i) && (i !== c.WKF || s.fOwn[i])), bn = c.BN.slice(0, c.NBS).map((_, i) => i);
  const cases = <div class="cases">{c.CASES.map((x, i) => i !== c.WKC && <button type="button" class={'case k-' + x[0]} key={x[0]} onClick={() => c.openCase(i)}><img src={`card/case/${x[0]}.webp`} alt="" loading="lazy" /><h3>{x[1]}</h3>{(s.ckeys || [])[i] > 0 ? <b class="win">Бесплатно ×{s.ckeys[i]}</b> : <Coin n={(cfg.cases || [])[i] ?? x[2]} />}</button>)}</div>;
  return <div class="shop"><div class="row sb head"><span><h1>Магазин</h1><Coin n={s.bal} /></span><Seg v={tab} set={set} list={[['all', 'Главное'], ['cs', 'Кейсы'], ['fr', 'Рамки'], ['bn', 'Баннеры'], ['cc', 'Монеты']]} /></div>
    {tab === 'all' && <><div class="promo">
      <button type="button" class="ban free" onClick={c.openFree}><img src="img/weekcase.webp" alt="" /><span><h2>Бесплатные призы</h2><small>{s.claimed ? 'Награду дня ты уже забрал' : 'Награда дня готова'}</small></span></button>
      <button type="button" class="ban prem" onClick={c.prOpen}><span><h2>Premium</h2><small>Монеты за матч ×2, рамка, корона у ника, свой анимированный баннер</small><Star n={pr.pr30} /></span><img src="img/premcrown.webp" alt="" /></button>
      <button type="button" class="ban qual" onClick={c.qlOpen}><span><h2>Qual League</h2><small>Свои лобби, свой ELO и топ</small>{X.LS && X.LS.ql ? <b class="win">Открыта</b> : <Star n={pr.ql30} />}</span><img src="img/qlv10.webp" alt="" /></button></div>
      <h2>Кейсы</h2>{cases}
      <h2>Услуги</h2><div class="svc">{[['Сменить ник', 'Новый ник вместо нынешнего', pr.nick, c.openNick], ['Цветной ник', 'Градиент на 30 или 90 дней', pr.nc30, c.openNick], ['Снять варны', 'Варны обнулятся', pr.unwarn, c.openSrv], ['Сбросить статистику', 'K/D, AVG и винрейт с нуля', pr.reset, c.openSrv]].map(([a, b, p, f]) => <button type="button" key={a} onClick={f}><b>{a}</b><small>{b}</small><Star n={p} /></button>)}<button type="button" onClick={c.openBag}><b>Инвентарь</b><small>Скины, рамки, баннеры, купоны</small></button><button type="button" onClick={c.moPromo}><b>Промокод</b><small>Введи код и забери награду</small></button></div></>}
    {tab === 'cs' && <div class="only-cases">{cases}</div>}
    {tab === 'fr' && <div class="its f">{fr.map((i) => item('f', i))}</div>}
    {tab === 'bn' && <><Btn kind="ghost" class="abn" onClick={() => (s.myPr > Date.now() || c.abPrem_() ? c.peOpen() : c.prOpen())}>Свой анимированный баннер, с Premium</Btn><div class="its b">{bn.map((i) => item('b', i))}</div></>}
    {tab === 'cc' && <div class="packs">{c.PACKS.map((x, i) => { const y = (cfg.packs || [])[i] || x; return <div class="pack" key={i}><img src="img/w_cc.webp" alt="" style={{ width: 5 + i * 1.3 + 'rem' }} /><b class="num">{fmt(y[0])}</b><small>монет</small><Btn onClick={() => c.buyPack(i)}><Star n={y[1]} /></Btn></div>; })}<p class="foot">Звёзды списывает Telegram: счёт откроется в нём, а монеты придут сюда.</p></div>}
  </div>;
}

/* ---------- Клан ---------- */
export function Clan({ id }) {
  const s = X.s, c = X.c, my = s.myClan, cid = id || (my && my.id) || 0, [V, setV] = useState(null), [q, setQ] = useState(''), [n, bump] = useState(0);
  const load = () => cid && c.srv_('clan/get', { id: cid }).then((r) => { if (r && r.ok) setV(r); else { setV(null); c.clErr_(r); } });
  useEffect(() => { setV(null); if (cid) load(); else c.clLoadList_(''); }, [cid, n]);
  const L = (s.clfL && s.clfL.length ? s.clfL : s.clTop) || [], mine = my && cid === my.id;
  const go = (path, b, ok) => c.srv_(path, b).then((r) => { if (r && r.ok) { c.click(); if (ok) c.showToast(ok); c.clLoadList_(''); c.loadMe_(); bump(n + 1); } else c.clErr_(r); });
  if (!cid) return <div class="clan"><div class="row sb head"><span><h1>Кланы</h1><span class="mu2">Вступи в клан или создай свой</span></span><Btn big onClick={c.clcOpen}><Ic k="plus" />Создать клан</Btn></div>
    {(s.clInv || []).map((x) => <div class="note full" key={x.id}><Ic k="shield" /><span class="grow">Тебя зовут в клан <b>[{x.tag}] {x.name}</b></span><Btn onClick={() => c.clAns_(x.id, true)}>Вступить</Btn><Btn kind="ghost" onClick={() => c.clAns_(x.id, false)}>Отказаться</Btn></div>)}
    <label class="find"><Ic k="search" /><input value={q} placeholder="Название или тег" onInput={(e) => { setQ(e.target.value); c.clLoadList_(e.target.value); }} /></label>
    <div class="tbl">{L.map((x) => <button type="button" class="trow" key={x.id} onClick={() => X.go('clan', x.id)}><b class="n">{x.rank}</b><ClAv c={x} s={2.8} /><span class="grow"><span class="nick"><i class={x.color ? 'nc nc-' + x.color : ''}>[{x.tag}]</i> <b>{x.name}</b></span><small>{x.open ? (x.minElo ? 'Набор от ' + fmt(x.minElo) + ' ELO' : 'Набор открыт') : 'Вход по заявке'}</small></span><small>{x.members} из {x.slots}</small><b class="num">{fmt(x.elo)}</b></button>)}{!L.length && <Empty>Кланов не нашли.</Empty>}</div></div>;
  const K = V && V.clan, M = (V && V.members) || [], role = mine ? s.myClR : '', asked = (s.clAsked || []).includes(cid), work = (V && V.work) || null;
  return <div class="clan">{!K ? <Empty>Загружаем клан…</Empty> : <>
    <div class="hero sm"><Bn i={K.bn} move={K.mv} cls="hero-bn" /><div class="hero-in"><ClAv c={K} s={8} /><div class="grow col g08"><span class="nick big"><i class={K.color ? 'nc nc-' + K.color : ''}>[{K.tag}]</i> <b>{K.name}</b></span><span class="mu2">{K.descr || (K.open ? 'Набор открыт' : 'Вход по заявке')}</span></div><div class="row nums"><span><b>#{K.rank}</b><small>в топе</small></span><span><b>{fmt(K.elo)}</b><small>ELO</small></span><span><b>{K.members}/{K.slots}</b><small>игроков</small></span></div></div></div>
    <div class="tabs row g05 wrap">{!mine && <Btn kind="ghost" onClick={() => X.go('clan', 0)}><Ic k="left" />{my ? 'Мой клан' : 'Все кланы'}</Btn>}{mine && role !== 'member' && <><Btn onClick={c.cliOpen}><Ic k="plus" />Позвать</Btn><Btn kind="ghost" onClick={() => { c.clOpen_(K.id); c.setState({ clvTab: 'r' }); }}>Заявки{s.myClReq > 0 && <i class="dot">{s.myClReq}</i>}</Btn></>}{mine && role === 'leader' && <Btn kind="ghost" onClick={() => { c.clOpen_(K.id); c.later_(() => c.cleOpen(), 500); }}><Ic k="pen" />Редактировать</Btn>}{mine && <Btn kind="ghost" onClick={() => X.c.setState({ rtab: 2 }, () => X.go('top'))}>Топ кланов</Btn>}<span class="grow" />
      {mine ? role !== 'leader' && <Btn kind="ghost" onClick={() => c.sure_('clq', 'Выйти из клана? Нажми ещё раз') && go('clan/leave', {}, 'Ты вышел из клана')}>Выйти из клана</Btn> : !my && (asked ? <Btn kind="ghost" onClick={() => go('clan/unask', { id: cid })}>Отозвать заявку</Btn> : <Btn big onClick={() => go('clan/join', { id: cid }, K.open ? 'Ты в клане!' : 'Заявка отправлена')}>{K.open ? 'Вступить' : 'Подать заявку'}</Btn>)}</div>
    <div class="tbl"><div class="trow th"><b class="n">#</b><span class="grow">Состав</span>{work && <span class="w9">За неделю</span>}<span class="w5">K/D</span><span class="w7">ELO</span></div>{M.map((x, i) => { const p = who(x), w = work && (work[x.key] || (Array.isArray(work) && work.find((y) => y.key === x.key))); return <button type="button" class="trow" key={x.key} onClick={() => (mine && role !== 'member' && c.clMember_ ? (c.clOpen_(K.id), c.later_(() => c.clMember_(x.key), 500)) : x.key === 'u' + (X.LS ? X.LS.me.slice(1) : '') ? X.go('prof') : X.go('player', x.key))}><b class="n">{i + 1}</b><Bn i={p.bn} cls="trow-bn" /><Av p={p} s={2.7} /><span class="grow"><Nick p={p} /><small class={x.online ? 'win' : 'mu2'}>{x.role === 'leader' ? 'Лидер, ' : x.role === 'deputy' ? 'Зам, ' : ''}{x.online ? 'в сети' : 'был ' + c.frAgo_(x.seen)}</small></span>{work && <span class="w9">{w ? `${w.n ?? w.games ?? 0} ${pl(w.n ?? w.games ?? 0, 'матч', 'матча', 'матчей')}${w.elo ? ', ' + (w.elo > 0 ? '+' : '−') + Math.abs(w.elo) : ''}` : '—'}</span>}<span class="w5">{x.kd}</span><span class="w7 row g05 end"><b class="num">{x.played < 10 ? x.played + '/10' : fmt(x.elo)}</b><Lv elo={x.elo} played={x.played} s={2.2} /></span></button>; })}</div></>}
  </div>;
}

/* ---------- Ещё ---------- */
export function More() {
  const s = X.s, c = X.c, B = [['palette', 'Цвет оформления', 'Десять цветов для всего сайта', c.moTheme], ['users', 'Друзья', 'Заявки, поиск игроков', c.moFriends, (s.rin || []).length], ['gift', 'Пригласи друга', 'Ссылка и награда за друга', c.moInv], ['book', 'Правила', 'За что наказывают', c.moRules], ['help', 'Поддержка', 'Напиши нам, ответим здесь', c.moHelp], ['gear', 'Настройки', 'Сообщения бота, звук', c.moSet], ['monitor', 'Вход на сайт', 'Пароль и открытые сеансы', () => window.__clutchSite()], ['link', 'Канал и чат', 't.me/clutchfaceit', () => window.open(c.SBL[0], '_blank')]];
  if (s.role) B.push(['shield', 'Админ-панель', 'Игроки, матчи, настройки', c.moAdm]);
  B.push(['out', 'Выйти', s.cf2 === 'out' ? 'Точно? Нажми ещё раз' : 'Из аккаунта на этом компьютере', () => { c.click(); if (c.sure_('out', 'Выйти из аккаунта? Нажми ещё раз')) X.env.api('site/out', {}).then(() => location.reload()); }]);
  return <div class="more"><div class="head"><h1>Ещё</h1></div><div class="grid">{B.map(([k, a, b, f, n]) => <button type="button" key={a} onClick={f}><Ic k={k} s={1.9} /><b>{a}{n > 0 && <i class="dot">{n}</i>}</b><small>{b}</small></button>)}</div></div>;
}
