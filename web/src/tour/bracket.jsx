// The brackets. On a wide screen a bracket stands whole, from left to right, the final on the right with the cup. On a phone one round fills
// the screen and the next one looks in from the side: tabs or a swipe go on, and the tree closes up so that the round always begins at the top.
import { useRef, useState } from 'preact/hooks';
import { takeOff, flyOf, Plane, useSlide } from './fx.jsx';
import { X, set, cx, go, team, myTeam, rname, mapPic, MAPS, hm, when, T, TAv, Clock, tillOf, pl } from './kit.jsx';

/** The word on a match that is not played yet or goes on: [text, class]. */
export function state(m, long) {
  if (m.st === 'ban') return [long ? 'Банят карты' : 'Баны', 'wait'];
  if (m.st === 'play') return [long && m.maps.length ? 'Идёт, ' + m.maps.map((x) => MAPS[x.m]).join(', ') : 'Идёт', 'on'];
  if (m.st === 'wait') return [m.at ? (long ? when(m.at) : hm(m.at)) : '', ''];
  return [m.tech ? 'тех. поражение' : '', ''];
}
/** The score of a side: rounds in a BO1, maps otherwise. */
export function points(m, i) {
  if (m.tech) return m.w === i ? 'W' : 'L';
  const p = m.maps.filter((x) => x.a >= 0); if (m.st !== 'done' && !p.length) return '';
  return m.bo === 1 ? (p[0] ? (i ? p[0].b : p[0].a) : m.s[i]) : m.s[i];
}
const nobody = (m, i) => { if (m.b === 'f' && X.d.fmt === 'de') return i ? 'Победитель нижней' : 'Победитель верхней'; const g = m.gp && m.gp[i]; if (g) return `${g[1]} место, группа ${T.letter(g[0])}`; const f = X.d.ms.find((x) => (x.to && x.to[0] === m.n && x.to[1] === i) || (x.lo && x.lo[0] === m.n && x.lo[1] === i)); return !f ? 'Ждём соперника' : f.lo && f.lo[0] === m.n && f.lo[1] === i ? 'Проигравший пары' : 'Победитель пары'; };
export const Side = ({ m, i, s = 1.45 }) => { const t = team(m.t[i]), lost = m.st === 'done' && m.w !== i, d = flyOf(m).land[i]; return <span data-t={t ? t.id : undefined} class={cx('sd', !t && 'no', lost && 'lost', m.st === 'done' && !lost && 'won', d !== undefined && 'land')} style={d !== undefined ? { '--l': d + 'ms' } : undefined}><TAv t={t} s={s} /><span class="sd-n">{t ? t.n : nobody(m, i)}</span><b>{points(m, i)}</b></span>; };
export const mine = (m) => { const t = myTeam(); return !!t && m.t.includes(t.id); };
const label = (m) => `${rname(m)}: ${[0, 1].map((i) => { const t = team(m.t[i]); return t ? t.n : nobody(m, i); }).join(' и ')}${m.st === 'done' ? `, счёт ${points(m, 0)}:${points(m, 1)}` : ''}`;
export function Box({ m, style, s, tight }) {
  const [w, c] = state(m), f = flyOf(m).on; return <button type="button" class={cx('mb', f && 'res', mine(m) && 'my', (m.st === 'ban' || m.st === 'play') && 'live', m.b === 'f' && 'fin')} style={f ? { ...style, '--d': f.at + 'ms' } : style} onClick={() => go(X.id, m.n)} aria-label={label(m)}><Side m={m} i={0} s={s} /><Side m={m} i={1} s={s} />{w && m.st !== 'done' && (tight && c ? <em class={cx(c, 'pt')} title={w} /> : <em class={c}>{w}</em>)}</button>;
}

/** Columns of one bracket. */
function cols(d, b) {
  const L = d.ms.filter((m) => (b === 'l' ? m.b === 'l' : m.b === 'w' || m.b === 'f')), key = (m) => (m.b === 'f' ? 99 : m.r), R = [...new Set(L.map(key))].sort((a, c) => a - c);
  return R.map((r) => { const ms = L.filter((m) => key(m) === r).sort((a, c) => a.p - c.p); return { r, ms, name: rname(ms[0]) }; });
}
/** The height of every match in rows: the base column is packed, the ones after it stand between their feeders, the ones before it beside what they lead to. */
function heights(C, base) {
  const Y = new Map(), n = C.length, into = (m, c) => (c + 1 < n && m.to ? C[c + 1].ms.find((x) => x.n === m.to[0]) : null);
  C[base].ms.forEach((m, i) => Y.set(m.n, i));
  const push = (ms) => { let last = -Infinity; for (const m of ms) { if (Y.get(m.n) < last + 1) Y.set(m.n, last + 1); last = Y.get(m.n); } };
  for (let c = base + 1; c < n; c++) { C[c].ms.forEach((m, i) => { const F = C[c - 1].ms.filter((x) => into(x, c - 1) === m).map((x) => Y.get(x.n)); Y.set(m.n, F.length ? F.reduce((a, b) => a + b, 0) / F.length : i * 2 ** (c - base)); }); push(C[c].ms); }
  for (let c = base - 1; c >= 0; c--) { C[c].ms.forEach((m, i) => { const to = into(m, c), two = to && C[c].ms.filter((x) => into(x, c) === to).length > 1; Y.set(m.n, to ? Y.get(to.n) + (two ? (m.to[1] ? 0.5 : -0.5) : 0) : i); }); push(C[c].ms); }
  return Y;
}
/** The lines of a bracket: not decided yet, decided, the way of one team (walked and still ahead of it), the ones that light up now with the plates on them. */
function lines(d, C, id, way, fly) {
  const L = { gray: '', lit: '', own: '', next: '', go: [], fly: [] }; let last = null;
  C.forEach((c, i) => c.ms.forEach((m) => { const to = i + 1 < C.length && m.to ? C[i + 1].ms.find((z) => z.n === m.to[0]) : null; if (id && m.t.includes(id)) last = m; if (!to) return; const p = way(m, i, to); if (!p) return; const won = m.st === 'done' ? m.t[m.w] : 0, f = flyOf(m).on;
    if (f) { L.gray += p; L.go.push({ n: m.n, p, at: f.at, my: won === id }); const q = fly(m, i, to, team(won)); if (q && q.t) L.fly.push({ ...q, n: m.n, at: f.at }); } else if (won && won === id) L.own += p; else if (won) L.lit += p; else L.gray += p; }));
  if (last && last.st !== 'done') for (let m = last, i = C.findIndex((c) => c.ms.includes(m)); i + 1 < C.length && m.to; i++) { const to = C[i + 1].ms.find((z) => z.n === m.to[0]); if (!to) break; L.next += way(m, i, to) || ''; m = to; }
  return L;
}
const Lines = ({ l }) => <><path class="l0" d={l.gray} /><path class="l1" d={l.lit} /><path class="l3" d={l.next} /><path class="l2" d={l.own} />{l.go.map((q) => <path key={q.n} class={cx('lg', q.my && 'my')} d={q.p} pathLength="1" style={{ '--d': q.at + 'ms' }} />)}</>;
const widest = (C) => C.reduce((b, c, i) => (c.ms.length > C[b].ms.length ? i : b), 0);
const path = (x0, y0, x1, y1) => `M${x0} ${y0}H${(x0 + x1) / 2}V${y1}H${x1}`;

/** The whole bracket for a computer. All sizes are rem. */
function Wide({ d, b }) {
  const [hov, setHov] = useState(0), C = cols(d, b); if (!C.length) return null;
  const fin = b !== 'l' && C[C.length - 1].r === 99, k = fin ? C.length - 1 : C.length, FW = k > 3 ? 18.500 : 22.500, rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16, room = Math.min(84, (innerWidth * 0.933) / rem) - (fin ? FW : 0), GAP = 3.500, W = Math.max(11.500, Math.min(21, room / Math.max(1, k) - GAP)), H = 4.150, ROW = 4.850, TOP = 3;
  const Y = heights(C, widest(C)), rows = Math.max(...Y.values()) + 1, FH = 21, hAll = Math.max(rows * ROW, fin ? FH + 2 : 0), shift = (hAll - rows * ROW) / 2, y = (m) => TOP + shift + Y.get(m.n) * ROW + ROW / 2, x = (c) => c * (W + GAP), f = fin ? C[k].ms[0] : null, fy = f ? Math.max(TOP + FH / 2, Math.min(TOP + hAll - FH / 2, y(f))) : 0;
  const LN = lines(d, C, hov || (myTeam() || {}).id, (m, i, to) => path(x(i) + W, y(m), x(i + 1), to === f ? fy : y(to)), (m, i, to, t) => { const h = H / 2, last = to === f, k2 = m.to[1]; return { t, a: [x(i), y(m) - h + m.w * h], b: last ? [x(k) + 1.2, fy + FH / 2 - 1.2 - 2.9 - (k2 ? 0 : 3.35)] : [x(i + 1), y(to) - h + k2 * h], w: W, h, s: 1.45 }; });
  const w = x(k) + (fin ? FW : -GAP), h = TOP + hAll;
  const over = matchMedia('(hover:hover)').matches ? { onMouseOver: (e) => { const q = e.target.closest('[data-t]'), v = q ? Number(q.dataset.t) : 0; if (v !== hov) setHov(v); }, onMouseLeave: () => setHov(0) } : {};
  return <div class="br-s"><div class={cx('br-w', hov && 'hov')} style={{ height: h + 'rem', width: w + 'rem' }} {...over}>
    {C.map((c, i) => <h3 key={c.r} class={cx('cap', c.ms.some((m) => m.st === 'ban' || m.st === 'play') && 'on')} style={{ left: x(i) + 'rem', width: (i === k ? FW : W) + 'rem' }}>{c.name}<small>{c.ms.every((m) => m.st === 'done') ? 'сыграно' : c.ms.some((m) => m.st !== 'wait') ? `${c.ms.filter((m) => m.st === 'done').length} из ${c.ms.length}` : ''}</small></h3>)}
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: w + 'rem', height: h + 'rem' }} fill="none" aria-hidden="true"><Lines l={LN} /></svg>
    {C.slice(0, k).map((c, i) => c.ms.map((m) => <Box key={m.n} m={m} tight={W < 15} style={{ left: x(i) + 'rem', top: y(m) - H / 2 + 'rem', width: W + 'rem', height: H + 'rem' }} />))}
    {LN.fly.map((q) => <Plane key={q.n} {...q} />)}
    {f && <Final m={f} style={{ left: x(k) + 'rem', top: fy - FH / 2 + 'rem', width: FW + 'rem', height: FH + 'rem' }} />}
  </div></div>;
}
const Third = ({ m }) => <div class="third"><h3 class="cap">Матч за 3 место</h3><Box m={m} /></div>;
export function Final({ m, style }) {
  const [w, c] = state(m, true), fl = flyOf(m).on; return <button type="button" class={cx('final', fl && 'res', mine(m) && 'my')} style={fl ? { ...style, '--d': fl.at + 'ms' } : style} onClick={() => go(X.id, m.n)} aria-label={label(m)}><img src="/img/cupf_l.webp" alt="" /><strong>{m.st === 'done' ? 'Чемпион' : 'Финал'}</strong><span class={c}>{m.st === 'done' ? (team(m.t[m.w]) || {}).n : [`BO${m.bo}`, w].filter(Boolean).join(', ')}</span><Side m={m} i={0} s={1.900} /><Side m={m} i={1} s={1.900} /></button>;
}
/** A phone: the round X.rd and the edge of the next one. */
function Narrow({ d, b, third }) {
  const C = cols(d, b), fl = X.fly ? C.findIndex((c) => c.ms.some((m) => { const q = X.fly.list.get(m.n); return q && q.k === X.fly.k; })) : -1, at = Math.max(0, Math.min(C.length - 1, X.rd >= 0 ? X.rd : fl >= 0 ? fl : now(C))), t0 = useRef(null); if (!C.length) return null;
  const Y = heights(C, at), W = 16.400, GAP = 2.500, H = 5.750, ROW = 8.250, x = (c) => (c - at) * (W + GAP), y = (m) => Y.get(m.n) * ROW, rows = Math.max(...C[at].ms.map((m) => Y.get(m.n)), ...(C[at + 1] ? C[at + 1].ms.map((m) => Y.get(m.n)) : [])) + 1;
  const LN = lines(d, C, (myTeam() || {}).id, (m, i, to) => (i < at - 1 || i > at + 1 ? '' : path(x(i) + W, y(m) + H / 2, x(i + 1), y(to) + H / 2)), (m, i, to, t) => (i !== at ? null : { t, a: [x(i), y(m) + m.w * H / 2], b: [x(i + 1), y(to) + m.to[1] * H / 2], w: W, h: H / 2, s: 1.75 }));
  const to = (i) => { const k = Math.max(0, Math.min(C.length - 1, i)); if (k !== at) set({ rd: k }); }, last = C[at].r === 99, swipe = { onTouchStart: (e) => { t0.current = [e.touches[0].clientX, e.touches[0].clientY]; }, onTouchEnd: (e) => { const a = t0.current, z = e.changedTouches[0]; t0.current = null; if (!a || Math.abs(z.clientX - a[0]) < 45 || Math.abs(z.clientX - a[0]) < Math.abs(z.clientY - a[1]) * 1.500) return; to(at + (z.clientX < a[0] ? 1 : -1)); } };
  return <>
    <div class="rounds" role="tablist">{C.map((c, i) => <button type="button" role="tab" key={c.r} aria-selected={i === at} class={i === at ? 'on' : ''} onClick={() => to(i)}>{c.name.replace(/^(Верхняя|Нижняя), раунд /, 'Раунд ').replace(/^Финал (верхней|нижней)$/, 'Финал сетки')}</button>)}</div>
    {last ? <div class="last" {...swipe}><Final m={C[at].ms[0]} />{third && <Third m={third} />}</div> : <div class="br-n" style={{ height: rows * ROW + 'rem' }} {...swipe}>
      <svg key={at} viewBox={`0 0 22.375 ${rows * ROW}`} style={{ width: '22.375rem', height: rows * ROW + 'rem' }} fill="none" aria-hidden="true"><Lines l={LN} /></svg>
      {C.map((c, i) => Math.abs(i - at) < 3 && c.ms.map((m) => { const [w, k] = state(m, true), done = m.st === 'done' && !m.tech ? m.maps.filter((z) => z.a >= 0).map((z) => MAPS[z.m]).join(', ') : ''; return <div key={m.n} class="cell" style={{ transform: `translate(${x(i)}rem,${y(m)}rem)`, visibility: i < at - 1 || i > at + 1 ? 'hidden' : '' }} aria-hidden={i !== at}><Box m={m} s={1.750} style={{ width: W + 'rem', height: H + 'rem' }} /><small class={k}>{w || done}</small></div>; }))}
      {LN.fly.map((q) => <Plane key={q.n} {...q} />)}
    </div>}
    <p class="hint">{at < C.length - 1 ? 'Листай вбок, чтобы увидеть следующий раунд.' : ''}</p>
  </>;
}
/** The round that is played now, or the last one with a result. */
const now = (C) => { const t = myTeam(), live = C.findIndex((c) => c.ms.some((m) => (m.st === 'ban' || m.st === 'play') && (!t || m.t.includes(t.id)))), any = C.findIndex((c) => c.ms.some((m) => m.st !== 'done')); return live >= 0 ? live : any >= 0 ? any : C.length - 1; };

/* ---------- groups ---------- */
export function Table({ g, name, up }) {
  const box = useRef(), L = T.table({ ...X.d, out: [], mode: '' }, g), t = myTeam(), sg = (n) => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n);
  useSlide(box, L.map((r) => r.id).join()); return <section class="grp"><h3>{name}</h3><table><thead><tr><th scope="col">Команда</th><th scope="col"><abbr title="Игры">И</abbr></th><th scope="col"><abbr title="Победы">В</abbr></th><th scope="col"><abbr title="Поражения">П</abbr></th><th scope="col"><abbr title="Разница раундов">Р</abbr></th><th scope="col"><abbr title="Очки">О</abbr></th></tr></thead>
    <tbody ref={box}>{L.map((r, i) => { const x = team(r.id); return <tr key={r.id} data-row={r.id} class={cx(i < up && 'up', t && t.id === r.id && 'my')}><th scope="row"><i>{i + 1}</i><TAv t={x} s={1.600} /><span>{x ? x.n : '—'}</span></th><td>{r.n}</td><td>{r.w}</td><td>{r.l}</td><td>{sg(r.a - r.b)}</td><td><b>{r.w * 3}</b></td></tr>; })}</tbody></table></section>;
}
const Tours = ({ ms }) => <div class="rows">{[...new Set(ms.map((m) => m.r))].map((r) => <div key={r}><h4>Тур {r}</h4>{ms.filter((m) => m.r === r).map((m) => <Row key={m.n} m={m} bare />)}</div>)}</div>;
/** One match in a line: the schedule, the rounds of a group. */
export function Row({ m, bare }) {
  const [w, c] = state(m, true), A = team(m.t[0]), B = team(m.t[1]), P = (t, i) => <span class={cx('rw-t', i && 'r', !t && 'no', m.st === 'done' && m.w !== i && 'lost')}><TAv t={t} s={1.900} /><span>{t ? t.n : nobody(m, i)}</span></span>;
  return <button type="button" class={cx('rw', mine(m) && 'my')} onClick={() => go(X.id, m.n)} aria-label={label(m)}>{!bare && <span class="rw-r">{rname(m)}</span>}{P(A, 0)}<span class="rw-s"><b>{m.st === 'done' || points(m, 0) !== '' ? `${points(m, 0)} : ${points(m, 1)}` : 'VS'}</b><small class={c}>{m.st === 'ban' ? <>Баны <Clock to={Date.now() + tillOf(m)} /></> : w}</small></span>{P(B, 1)}</button>;
}

export function Bracket() {
  takeOff();
  const d = X.d, B = X.wide ? Wide : Narrow, third = d.ms.find((m) => m.b === '3'), elim = d.ms.some((m) => m.b === 'w' || m.b === 'f'), n = d.groups ? d.groups.length : 0;
  if (d.fmt === 'rr') return <div class="two"><Table g={0} name="Таблица" up={1} /><Tours ms={d.ms} /></div>;
  const sub = d.fmt === 'gr' ? [['g', n > 1 ? 'Группы' : 'Группа'], ['w', 'Плей-офф']] : d.fmt === 'de' ? [['w', 'Верхняя сетка'], ['l', 'Нижняя сетка']] : null, gOver = d.ms.every((m) => m.b !== 'g' || m.st === 'done'), cur = X.sub || (d.fmt === 'gr' && !gOver ? 'g' : 'w'), both = X.wide && d.fmt === 'de';
  return <>
    {sub && !both && <div class="subs">{sub.map(([k, t]) => <button type="button" key={k} aria-pressed={cur === k} class={cur === k ? 'on' : ''} onClick={() => set({ sub: k, rd: -1 })}>{t}</button>)}</div>}
    {cur === 'g' && d.fmt === 'gr' ? <><p class="t">Из каждой группы дальше идут двое: {n * 2} {pl(n * 2, 'команда', 'команды', 'команд')} в плей-офф.</p><div class="grps">{d.groups.map((_, g) => <div key={g}><Table g={g} name={'Группа ' + T.letter(g)} up={2} /><Tours ms={d.ms.filter((m) => m.b === 'g' && m.g === g)} /></div>)}</div></>
      : elim && <>{both && <h2 class="br-t">Верхняя сетка</h2>}<B d={d} b={both ? 'w' : cur} key={cur} third={third} />{X.wide && third && cur !== 'l' && <Third m={third} />}{both && <><h2 class="br-t">Нижняя сетка</h2><p class="t">Сюда падают проигравшие. Второе поражение заканчивает турнир.</p><B d={d} b="l" /></>}</>}
  </>;
}
export { mapPic };
