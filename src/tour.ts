// Tournaments (31.12, the owner; project doc claude/tournaments.md): the pure part, without a database and without the bot. It draws the
// brackets (single and double elimination, groups with playoffs, round robin), moves the teams along them, runs the map bans and counts
// the tables. The Hub keeps everything (tourhub.ts), the pages use the same names and tables (web/src/tour).
export type TFmt = 'se' | 'de' | 'gr' | 'rr';
/** draft: only the staff sees it; reg: applications; check: «Мы здесь» for an hour; live; done; cancel. */
export type TSt = 'draft' | 'reg' | 'check' | 'live' | 'done' | 'cancel';
export interface TCfg {
  title: string; size: 2 | 5; fmt: TFmt; slots: number;
  bo: number; boS: number; boF: number; // maps: all the matches, the semifinals, the final
  third: boolean; // a match for the third place
  seed: 'elo' | 'rnd'; // the strong ones apart, or a draw
  mode: 'row' | 'plan'; // one match after another in an evening, or a time for every match
  start: number; prize: string; rules: string; map: number; // map: the picture on top (an index of MAPS)
}
export type Side = 0 | 1;
export interface TMap { m: number; by: Side | -1; ct: Side; a: number; b: number } // by: who picked it (-1 = what was left); ct: who starts as CT; a, b: rounds (-1 = not played)
export interface TVeto { s: Side; act: 'ban' | 'pick' | 'left'; m: number; auto?: 1 }
export interface TMatch {
  n: number; // number and id within the tournament
  b: 'w' | 'l' | 'f' | '3' | 'g'; // the upper (or the only) bracket, the lower one, the final, the third place, a group or the round robin
  r: number; p: number; g?: number; // round, place in the round, group
  bo: number;
  t: [number, number]; // team ids; 0 = not known yet, -1 = nobody comes (a bye)
  gp?: [[number, number], [number, number]]; // the playoffs after groups: [group, place] of both
  to?: [number, Side]; lo?: [number, Side]; // where the winner and the loser go
  st: 'wait' | 'ban' | 'play' | 'done' | 'skip';
  at: number; // the time set by the staff (0 = none)
  open: number; till: number; f: Side; // since when it goes on; until when the captain has to choose; who began the bans
  veto: TVeto[]; maps: TMap[]; s: [number, number]; // maps won
  w: -1 | Side; tech?: 1; end: number; rem?: 1;
}
export interface TState { fmt: TFmt; mode: TCfg['mode']; pool: number[]; ms: TMatch[]; seeds: Record<number, number>; out: number[]; groups?: number[][] }
export type TEvent = { e: 'open' | 'maps' | 'done' | 'end'; n: number };

const MIN = 60_000;
export const TOUR = {
  slots: [4, 8, 16, 32], rrMax: 10, min: { se: 2, de: 3, gr: 4, rr: 3 } as Record<TFmt, number>,
  check: 60 * MIN, // the check-in opens this long before the start
  ping: 15 * MIN, // a reminder to a captain who has not pressed; and before a match with a time
  first: 5 * MIN, step: MIN, // the captain's time for his first choice of the match and for every next one
  apps: 64, // applications for one tournament
  tech: 13, // a technical defeat in a group counts as 13:0
  roundMax: 60,
};
export const FMT_NAME: Record<TFmt, string> = { se: 'На вылет', de: 'Верхняя и нижняя сетка', gr: 'Группы и плей-офф', rr: 'Каждый с каждым' };
export const TOUR_MAPS = ['Sandstone', 'Rust', 'Province', 'Zone 7', 'Dune', 'Breeze', 'Sakura'];
const P2 = (n: number) => { let k = 1; while (k < n) k *= 2; return k; };
const other = (s: Side): Side => (s ? 0 : 1);

/** The places of the seeds in the first round: 1–16, 8–9, … so that the strong ones meet late. */
export function seedOrder(size: number): number[] { let L = [0]; while (L.length < size) { const k = L.length * 2; L = L.flatMap((x) => [x, k - 1 - x]); } return L; }

const blank = (n: number, b: TMatch['b'], r: number, p: number, bo: number): TMatch => ({ n, b, r, p, bo, t: [0, 0], st: 'wait', at: 0, open: 0, till: 0, f: 0, veto: [], maps: [], s: [0, 0], w: -1, end: 0 });

/** One elimination bracket; first = the teams (or places of groups) of the first round. */
function elimination(cfg: TCfg, size: number, from: number): { ms: TMatch[]; at: (r: number, p: number) => TMatch } {
  const R = Math.log2(size), ms: TMatch[] = [], idx = new Map<string, TMatch>(); let n = from;
  for (let r = 1; r <= R; r++) for (let p = 0; p < size / 2 ** r; p++) { const m = blank(++n, r === R ? 'f' : 'w', r, p, r === R ? cfg.boF : r === R - 1 ? cfg.boS : cfg.bo); ms.push(m); idx.set(r + ':' + p, m); }
  const at = (r: number, p: number) => idx.get(r + ':' + p)!;
  for (let r = 1; r < R; r++) for (let p = 0; p < size / 2 ** r; p++) at(r, p).to = [at(r + 1, p >> 1).n, (p & 1) as Side];
  if (cfg.third && R >= 2) { const m = blank(++n, '3', R, 0, cfg.boS); ms.push(m); at(R - 1, 0).lo = [m.n, 0]; at(R - 1, 1).lo = [m.n, 1]; }
  return { ms, at };
}

/** Everybody plays everybody (the circle method): pairs by rounds; an odd number = one of them rests. */
function circle(ids: number[]): [number, number][][] {
  const L = ids.length % 2 ? [...ids, 0] : ids.slice(), k = L.length, out: [number, number][][] = [];
  for (let r = 0; r < k - 1; r++) {
    const round: [number, number][] = [];
    for (let i = 0; i < k / 2; i++) { const a = L[i], b = L[k - 1 - i]; if (a && b) round.push(i === 0 && r % 2 ? [b, a] : [a, b]); }
    out.push(round); L.splice(1, 0, L.pop()!);
  }
  return out;
}
export const groupCount = (n: number): number => [8, 4, 2, 1].find((g) => n / g >= 3) ?? 1;

/** Draws the bracket. ids = the teams from the first seed to the last. */
export function build(cfg: TCfg, ids: number[]): TState {
  const S: TState = { fmt: cfg.fmt, mode: cfg.mode, pool: TOUR_MAPS.map((_, i) => i), ms: [], seeds: Object.fromEntries(ids.map((x, i) => [x, i + 1])), out: [] };
  if (cfg.fmt === 'rr') { let n = 0; circle(ids).forEach((L, r) => L.forEach((t, p) => { const m = blank(++n, 'g', r + 1, p, cfg.bo); m.g = 0; m.t = t; S.ms.push(m); })); S.groups = [ids.slice()]; return S; }
  if (cfg.fmt === 'gr') {
    const g = groupCount(ids.length), G: number[][] = Array.from({ length: g }, () => []); let n = 0;
    ids.forEach((id, i) => { const row = Math.floor(i / g), k = i % g; G[row % 2 ? g - 1 - k : k].push(id); }); // a snake: 1 2 3 4 / 8 7 6 5
    const R = G.map(circle);
    for (let r = 0; r < Math.max(...R.map((x) => x.length)); r++) R.forEach((X, gi) => (X[r] ?? []).forEach((t, p) => { const m = blank(++n, 'g', r + 1, p, cfg.bo); m.g = gi; m.t = t; S.ms.push(m); }));
    S.groups = G;
    const size = 2 * g, E = elimination(cfg, size, n); S.ms.push(...E.ms);
    if (g === 1) E.at(1, 0).gp = [[0, 1], [0, 2]];
    else { const A = Array.from({ length: g / 2 }, (_, i) => [[[2 * i, 1], [2 * i + 1, 2]], [[2 * i + 1, 1], [2 * i, 2]]]); // A1–B2 … in the upper half, B1–A2 … in the lower one
      A.forEach((x, i) => { E.at(1, i).gp = x[0] as TMatch['gp']; E.at(1, i + g / 2).gp = x[1] as TMatch['gp']; }); }
    return S;
  }
  const size = Math.max(cfg.fmt === 'de' ? 4 : 2, P2(ids.length)), O = seedOrder(size);
  if (cfg.fmt === 'se') { const E = elimination(cfg, size, 0); S.ms = E.ms; for (let p = 0; p < size / 2; p++) E.at(1, p).t = [ids[O[2 * p]] ?? -1, ids[O[2 * p + 1]] ?? -1]; settle(S); return S; }
  // Two brackets: a loser of the upper one drops into the lower one, a second defeat ends it. One grand final.
  const k = Math.log2(size), U = new Map<string, TMatch>(), D = new Map<string, TMatch>(); let n = 0;
  const add = (M: Map<string, TMatch>, b: 'w' | 'l', r: number, cnt: number, bo: number) => { for (let p = 0; p < cnt; p++) { const m = blank(++n, b, r, p, bo); M.set(r + ':' + p, m); S.ms.push(m); } };
  const low = 2 * (k - 1), cntL = (r: number) => size / 2 ** (Math.floor((r + 1) / 2) + 1);
  for (let r = 1; r <= k; r++) { add(U, 'w', r, size / 2 ** r, r === k ? cfg.boS : cfg.bo); if (r === 1) add(D, 'l', 1, cntL(1), low === 1 ? cfg.boS : cfg.bo); else for (const q of [2 * r - 2, 2 * r - 1]) if (q <= low) add(D, 'l', q, cntL(q), q === low ? cfg.boS : cfg.bo); }
  const fin = blank(++n, 'f', 1, 0, cfg.boF); S.ms.push(fin);
  const u = (r: number, p: number) => U.get(r + ':' + p)!, d = (r: number, p: number) => D.get(r + ':' + p)!;
  for (let p = 0; p < size / 2; p++) { const m = u(1, p); m.t = [ids[O[2 * p]] ?? -1, ids[O[2 * p + 1]] ?? -1]; m.lo = [d(1, p >> 1).n, (p & 1) as Side]; }
  for (let r = 1; r <= k; r++) for (let p = 0; p < size / 2 ** r; p++) {
    const m = u(r, p), c = size / 2 ** r; m.to = r === k ? [fin.n, 0] : [u(r + 1, p >> 1).n, (p & 1) as Side];
    if (r > 1) m.lo = [d(2 * r - 2, r % 2 ? (p + c / 2) % c | 0 : c - 1 - p).n, 0]; // crossed, so the same two do not meet again at once
  }
  for (let r = 1; r <= low; r++) for (let p = 0; p < cntL(r); p++) d(r, p).to = r === low ? [fin.n, 1] : r % 2 ? [d(r + 1, p).n, 1] : [d(r + 1, p >> 1).n, (p & 1) as Side];
  settle(S); return S;
}

export const byN = (S: TState, n: number): TMatch | undefined => S.ms.find((m) => m.n === n);
/** A match that will never be played: somebody has nobody to play against. The pages leave it out. */
export const ghost = (m: TMatch): boolean => m.st === 'skip' || (m.t.includes(-1) && !m.tech);
export const real = (S: TState): TMatch[] => S.ms.filter((m) => !ghost(m));

function put(S: TState, to: [number, Side] | undefined, team: number): void { if (to) byN(S, to[0])!.t[to[1]] = team; }
/** Byes go on by themselves. */
function settle(S: TState): void {
  for (let again = true; again;) {
    again = false;
    for (const m of S.ms) if (m.st === 'wait' && m.t[0] && m.t[1] && m.t.includes(-1)) { m.st = 'skip'; m.w = m.t[0] === -1 && m.t[1] !== -1 ? 1 : 0; put(S, m.to, m.t[m.w]); put(S, m.lo, -1); again = true; }
  }
}

/* ---------- tables of the groups ---------- */
export interface TRow { id: number; n: number; w: number; l: number; a: number; b: number }
/** Wins, then the match between the two (when exactly two are level), then the difference of rounds, the rounds, the seed. */
export function table(S: TState, g: number): TRow[] {
  const T = new Map<number, TRow>((S.groups?.[g] ?? []).map((id) => [id, { id, n: 0, w: 0, l: 0, a: 0, b: 0 }])), M = S.ms.filter((m) => m.b === 'g' && m.g === g && m.st === 'done' && m.w >= 0);
  for (const m of M) {
    const A = T.get(m.t[0]), B = T.get(m.t[1]); if (!A || !B) continue;
    A.n++; B.n++; (m.w ? B : A).w++; (m.w ? A : B).l++;
    const [x, y] = m.tech ? (m.w ? [0, TOUR.tech] : [TOUR.tech, 0]) : m.maps.reduce((q, z) => (z.a < 0 ? q : [q[0] + z.a, q[1] + z.b]), [0, 0]);
    A.a += x; A.b += y; B.a += y; B.b += x;
  }
  const L = [...T.values()], tied = new Map<number, number>(); L.forEach((x) => tied.set(x.w, (tied.get(x.w) ?? 0) + 1));
  const met = (x: TRow, y: TRow) => { const m = M.find((q) => q.t.includes(x.id) && q.t.includes(y.id)); return m ? (m.t[m.w as Side] === x.id ? -1 : 1) : 0; };
  return L.sort((x, y) => y.w - x.w || (tied.get(x.w) === 2 ? met(x, y) : 0) || (y.a - y.b) - (x.a - x.b) || y.a - x.a || S.seeds[x.id] - S.seeds[y.id]);
}
const groupOver = (S: TState, g: number) => S.ms.every((m) => m.b !== 'g' || m.g !== g || m.st === 'done');

/* ---------- the map bans ---------- */
/** BO1: all but one are banned. BO3 on seven maps: two bans, a pick each, two bans, the last one decides. BO5: two bans, four picks, the last one. */
export function vetoPlan(bo: number, pool: number): ('ban' | 'pick')[] {
  const B = (n: number) => Array.from({ length: Math.max(0, n) }, () => 'ban' as const), K = Array.from({ length: Math.max(0, Math.min(bo, pool) - 1) }, () => 'pick' as const), free = pool - Math.min(bo, pool);
  return bo === 1 ? B(pool - 1) : [...B(Math.min(2, free)), ...K, ...B(free - Math.min(2, free))];
}
export const turnOf = (m: TMatch): Side => ((m.veto.length + m.f) % 2) as Side;
export const leftOf = (S: TState, m: TMatch): number[] => S.pool.filter((x) => !m.veto.some((v) => v.m === x));
const coin = (): Side => (Math.random() < 0.5 ? 0 : 1);
/** A ban or a pick of the side whose turn it is. true = the maps are ready. */
export function choose(S: TState, m: TMatch, map: number, now: number, auto = false): boolean {
  const plan = vetoPlan(m.bo, S.pool.length), act = plan[m.veto.length], s = turnOf(m);
  m.veto.push({ s, act, m: map, ...(auto ? { auto: 1 as const } : {}) });
  if (act === 'pick') m.maps.push({ m: map, by: s, ct: other(s), a: -1, b: -1 }); // whoever did not pick the map chooses nothing, he starts as CT
  m.till = now + TOUR.step;
  if (m.veto.length < plan.length) return false;
  const last = leftOf(S, m)[0]; m.veto.push({ s: 0, act: 'left', m: last }); m.maps.push({ m: last, by: -1, ct: coin(), a: -1, b: -1 });
  m.st = 'play'; m.till = 0; m.open = now;
  return true;
}

/* ---------- the clock ---------- */
const busy = (S: TState, id: number, but = 0) => S.ms.some((m) => m.n !== but && (m.st === 'ban' || m.st === 'play') && m.t.includes(id));
const isOut = (S: TState, id: number) => S.out.includes(id);
/** Opens the matches whose time has come, gives the defeats of the teams that are out, chooses for a captain who let his time run out. */
export function pump(S: TState, now: number, ev: TEvent[] = []): TEvent[] {
  for (let again = true; again;) {
    again = false;
    for (const m of S.ms) {
      if (m.st === 'done' || m.st === 'skip' || !m.t[0] || !m.t[1]) continue;
      const a = isOut(S, m.t[0]), b = isOut(S, m.t[1]);
      if (a || b) { end(S, m, a && b ? (m.t[0] < m.t[1] ? 0 : 1) : a ? 1 : 0, now, true, ev, a && b); again = true; continue; }
      while (m.st === 'ban' && m.till <= now) { const L = leftOf(S, m); if (choose(S, m, L[Math.floor(Math.random() * L.length)], now, true)) ev.push({ e: 'maps', n: m.n }); }
    }
    for (const m of S.ms) {
      if (m.st !== 'wait' || m.t[0] <= 0 || m.t[1] <= 0 || (m.at ? m.at > now : S.mode !== 'row') || busy(S, m.t[0]) || busy(S, m.t[1])) continue;
      start(S, m, now); ev.push({ e: 'open', n: m.n });
    }
  }
  return ev;
}
export function start(S: TState, m: TMatch, now: number): void {
  m.st = 'ban'; m.open = now; m.till = now + TOUR.first; m.veto = []; m.maps = []; m.s = [0, 0]; m.w = -1; delete m.tech;
  m.f = S.seeds[m.t[0]] <= S.seeds[m.t[1]] ? 0 : 1; // the better seed begins
}
/** The next moment pump() has something to do. */
export function due(S: TState, now: number): number {
  let t = Infinity;
  for (const m of S.ms) {
    if (m.st === 'ban') t = Math.min(t, m.till);
    else if (m.st === 'wait' && m.at && m.t[0] > 0 && m.t[1] > 0) { if (!m.rem && m.at - TOUR.ping > now - 60_000) t = Math.min(t, m.at - TOUR.ping); if (m.at > now) t = Math.min(t, m.at); }
  }
  return t;
}

/* ---------- results ---------- */
/** nobody: both teams are out, nobody goes on. */
function end(S: TState, m: TMatch, w: Side, now: number, tech: boolean, ev: TEvent[], nobody = false): void {
  m.st = 'done'; m.w = w; m.end = now; m.till = 0; if (tech) m.tech = 1; else delete m.tech;
  put(S, m.to, nobody ? -1 : m.t[w]); put(S, m.lo, m.t[other(w)]);
  if (m.b === 'g' && S.fmt === 'gr' && groupOver(S, m.g!)) { const T = table(S, m.g!); for (const x of S.ms) x.gp?.forEach((q, i) => { if (q[0] === m.g) x.t[i] = T[q[1] - 1]?.id ?? -1; }); }
  settle(S);
  ev.push({ e: 'done', n: m.n });
  if (over(S)) ev.push({ e: 'end', n: m.n });
}
export const over = (S: TState): boolean => S.ms.every((m) => m.st === 'done' || m.st === 'skip');
const need = (bo: number) => Math.floor(bo / 2) + 1;

/** '' or why not: 'next_done' = a match after it is already over. dry = only look. */
function pull(S: TState, to: [number, Side] | undefined, dry: boolean): string {
  if (!to) return '';
  const x = byN(S, to[0])!; if (x.st === 'done') return 'next_done';
  if (x.st === 'skip') { const e = pull(S, x.to, dry) || pull(S, x.lo, dry); if (e) return e; }
  if (!dry) { x.t[to[1]] = 0; if (x.st !== 'wait') { x.st = 'wait'; x.open = x.till = 0; x.veto = []; x.maps = []; x.w = -1; delete x.rem; } }
  return '';
}
/** Takes a result back: the match goes on, what came after it waits again. */
export function reopen(S: TState, m: TMatch): string {
  if (m.st !== 'done') return 'not_done';
  const G: [number, Side][] = m.b === 'g' ? S.ms.flatMap((x) => (x.gp ?? []).flatMap((q, i) => (q[0] === m.g && x.t[i] ? [[x.n, i as Side] as [number, Side]] : []))) : [], L = [m.to, m.lo, ...G];
  for (const dry of [true, false]) for (const x of L) { const e = pull(S, x, dry); if (e) return e; }
  m.st = 'play'; m.w = -1; m.end = 0; m.s = [0, 0]; m.open = m.open || Date.now(); delete m.tech;
  return '';
}
/** The score of every map, entered by the staff. '' or an error. */
export function score(S: TState, m: TMatch, maps: { m: number; a: number; b: number }[], now: number, ev: TEvent[]): string {
  if (m.st === 'wait' || m.st === 'skip' || m.t[0] <= 0 || m.t[1] <= 0) return 'not_open';
  const L = maps.slice(0, m.bo), W = need(m.bo), s: [number, number] = [0, 0];
  if (!L.length) return 'bad_score';
  for (const x of L) {
    if (![x.a, x.b].every((v) => Number.isInteger(v) && v >= 0 && v <= TOUR.roundMax) || x.a === x.b || !S.pool.includes(x.m)) return 'bad_score';
    if (s[0] >= W || s[1] >= W) return 'extra_map'; // the match was decided before this map
    s[x.a > x.b ? 0 : 1]++;
  }
  if (new Set(L.map((x) => x.m)).size !== L.length) return 'same_map';
  const w = s[0] >= W ? 0 : s[1] >= W ? 1 : -1; if (w < 0 && m.st === 'done') return 'bad_score';
  const was = m.w;
  if (m.st === 'done' && (was !== w || m.b === 'g' || m.tech)) { const e = reopen(S, m); if (e) return e; }
  const old = m.maps;
  m.maps = L.map((x) => { const o = old.find((q) => q.m === x.m); return { m: x.m, by: o ? o.by : -1, ct: o ? o.ct : 0, a: x.a, b: x.b }; });
  for (const o of old) if (!m.maps.some((q) => q.m === o.m) && m.maps.length < m.bo) m.maps.push({ ...o, a: -1, b: -1 }); // the maps of the bans that were not played stay: a BO3 in the middle, or one that ended 2:0
  m.s = s; if (m.st === 'ban') { m.st = 'play'; m.till = 0; }
  if (w >= 0 && m.st !== 'done') end(S, m, w as Side, now, false, ev);
  return '';
}
export function tech(S: TState, m: TMatch, loser: Side, now: number, ev: TEvent[]): string {
  if (m.st === 'skip' || m.t[0] <= 0 || m.t[1] <= 0) return 'not_open';
  if (m.st === 'done') { const e = reopen(S, m); if (e) return e; }
  m.maps.forEach((x) => { x.a = x.b = -1; }); m.s = loser ? [need(m.bo), 0] : [0, need(m.bo)];
  end(S, m, other(loser), now, true, ev);
  return '';
}

/** How many matches have to end before this one can begin: the order of a schedule. The playoffs go after all the groups. */
export function depths(S: TState): Map<number, number> {
  const D = new Map<number, number>(), G = Math.max(0, ...S.ms.filter((m) => m.b === 'g').map((m) => m.r));
  const of = (m: TMatch): number => {
    const k = D.get(m.n); if (k !== undefined) return k; if (m.b === 'g') { D.set(m.n, m.r); return m.r; }
    const v = 1 + Math.max(G, ...S.ms.filter((x) => (x.to?.[0] === m.n || x.lo?.[0] === m.n)).map((x) => (ghost(x) ? of(x) - 1 : of(x)))); D.set(m.n, v); return v;
  };
  S.ms.forEach(of); return D;
}

/* ---------- names and places ---------- */
export const letter = (g: number) => 'ABCDEFGH'[g] ?? String(g + 1);
const stage = (left: number) => (left <= 1 ? 'Финал' : `1/${left}`);
/** How many rounds the elimination part has. */
export const roundsOf = (S: Pick<TState, 'ms'>): number => S.ms.reduce((n, m) => (m.b === 'w' || m.b === 'f' ? Math.max(n, m.r) : n), 0);
/** «1/4», «Финал», «Нижняя, раунд 2»: the name of the round of a match. */
export function roundName(S: Pick<TState, 'ms' | 'fmt'>, m: Pick<TMatch, 'b' | 'r' | 'g'>): string {
  if (m.b === 'g') return S.fmt === 'rr' ? `Тур ${m.r}` : `Группа ${letter(m.g ?? 0)}, тур ${m.r}`;
  if (m.b === '3') return 'За 3 место';
  if (m.b === 'f') return 'Финал';
  if (S.fmt === 'de') {
    const last = S.ms.reduce((n, x) => (x.b === m.b ? Math.max(n, x.r) : n), 0);
    return m.b === 'w' ? (m.r === last ? 'Финал верхней' : `Верхняя, раунд ${m.r}`) : m.r === last ? 'Финал нижней' : `Нижняя, раунд ${m.r}`;
  }
  return stage(2 ** (roundsOf(S) - m.r));
}
/** The first three when it is over: [champion, second, third or 0]. */
export function podium(S: TState): number[] {
  if (S.fmt === 'rr') return table(S, 0).slice(0, 3).map((x) => x.id);
  const f = S.ms.find((m) => m.b === 'f'), t = S.ms.find((m) => m.b === '3'); if (!f || f.st !== 'done' && f.st !== 'skip') return [];
  const low = S.fmt === 'de' ? S.ms.filter((m) => m.b === 'l').sort((a, b) => b.r - a.r)[0] : null, pos = (x: number) => (x > 0 ? x : 0);
  return [pos(f.t[f.w as Side]), pos(f.t[other(f.w as Side)]), t && t.st === 'done' ? pos(t.t[t.w as Side]) : low && low.st === 'done' ? pos(low.t[other(low.w as Side)]) : 0];
}
