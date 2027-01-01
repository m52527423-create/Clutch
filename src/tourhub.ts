// Tournaments in the Hub: the tables, the applications, the check-in, the clock and everything the staff and the captains do.
// The brackets themselves are in tour.ts, the texts of the bot in tourbot.ts. Every method here is synchronous: nothing can come between
// a check and a change. Whatever the bot has to say goes into the table tour_out and is sent by the Hub's alarm.
import * as T from './tour';
import type { TCfg, TEvent, TMatch, TSt, TState } from './tour';
import type { PublicPlayer } from './hub';
import { cleanNick, nickKey, nickProblem } from './names';
import { CALIB_MATCHES, levelOf } from './elo';
import * as B from './tourbot';
import type { TMsg } from './tourbot';

export interface Member { id: number; tg: number; sub: boolean }
export interface Team { id: number; name: string; cap: number; st: 'new' | 'ok' | 'res' | 'no' | 'out'; ci: number; at: number; why: string; chat: string; msg: number; mem: Member[] }
export interface Tour { id: number; st: TSt; cfg: TCfg; ck: number; v: number; by: number; byNick: string; at: number; open: number; done: number; fl: { say?: number; ping?: 1; go?: 1; late?: 1 }; S: TState | null }
type Err = { ok: false; error: string; nick?: string; need?: number; have?: number };
type Res<X = Record<string, unknown>> = ({ ok: true } & X) | Err;
const no = (error: string): Err => ({ ok: false, error });
export interface TourHost {
  sql: SqlStorage;
  players(ids: number[]): PublicPlayer[];
  banned(tg: number): boolean;
  user(tg: number): string; // the Telegram name, for the staff
  push(id: number, v: number, tgs: number[]): void; // «look again» to the open apps; tgs = whose own state changed
  arm(): void;
  card(id: number, what: 'open' | 'grid' | 'win', key: string): void; // a picture for the group
  log(by: number, nick: string, what: string): void;
}
export interface Who { tg: number; nick: string }
type Ans = Promise<{ ok: boolean; error?: string; [k: string]: unknown }>;
/** The Hub's methods of the tournaments as the Worker calls them. */
export interface TourApi {
  tourPub(id: number): Ans; tourList(): Ans; tourMine(tg: number, id: number, staff: boolean): Ans; tourAct(u: Who, route: string, b: Record<string, unknown>): Ans;
  tourTap(u: Who, what: string, team: number): Ans; tourAdm(u: Who, act: string, b: Record<string, unknown>): Ans; tourAdminTeam(u: Who, team: number, st: string): Ans; tourReply(u: Who, chat: string, msg: number, nums: [number, number][]): Promise<{ ok: boolean; error?: string; [k: string]: unknown } | null>;
}
export const tourApi = (h: unknown): TourApi => h as TourApi;

const MIN = 60_000, int = (v: unknown) => { const n = Number(v); return Number.isSafeInteger(n) ? n : NaN; };
const line = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/[\p{C}]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, max) : '');
const text = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/[^\P{C}\n]/gu, '').replace(/\n{3,}/g, '\n\n').trim().slice(0, max) : '');

export class Tours {
  private cache = new Map<number, Tour>();
  constructor(private h: TourHost) {}

  static schema(sql: SqlStorage): void {
    sql.exec(`CREATE TABLE IF NOT EXISTS tours (id INTEGER PRIMARY KEY AUTOINCREMENT, st TEXT NOT NULL, cfg TEXT NOT NULL, br TEXT, ck INTEGER NOT NULL DEFAULT 3600000, fl TEXT NOT NULL DEFAULT '{}', v INTEGER NOT NULL DEFAULT 1,
      by_id INTEGER NOT NULL, by_nick TEXT NOT NULL, at INTEGER NOT NULL, open_at INTEGER NOT NULL DEFAULT 0, done_at INTEGER NOT NULL DEFAULT 0)`);
    sql.exec(`CREATE TABLE IF NOT EXISTS tour_teams (id INTEGER PRIMARY KEY AUTOINCREMENT, tour INTEGER NOT NULL, name TEXT NOT NULL, nkey TEXT NOT NULL, cap INTEGER NOT NULL, st TEXT NOT NULL DEFAULT 'new', ci INTEGER NOT NULL DEFAULT 0,
      at INTEGER NOT NULL, why TEXT NOT NULL DEFAULT '', chat TEXT NOT NULL DEFAULT '', msg INTEGER NOT NULL DEFAULT 0)`);
    sql.exec('CREATE INDEX IF NOT EXISTS tour_teams_t ON tour_teams (tour)');
    sql.exec('CREATE TABLE IF NOT EXISTS tour_members (id INTEGER PRIMARY KEY AUTOINCREMENT, tour INTEGER NOT NULL, team INTEGER NOT NULL, tg INTEGER NOT NULL, sub INTEGER NOT NULL DEFAULT 0)');
    sql.exec('CREATE INDEX IF NOT EXISTS tour_members_t ON tour_members (tour, tg)');
    sql.exec('CREATE INDEX IF NOT EXISTS tour_members_g ON tour_members (team)');
    sql.exec('CREATE TABLE IF NOT EXISTS tour_shots (id TEXT PRIMARY KEY, tour INTEGER NOT NULL, n INTEGER NOT NULL, tg INTEGER NOT NULL, at INTEGER NOT NULL, chat TEXT NOT NULL DEFAULT \'\', msg INTEGER NOT NULL DEFAULT 0)');
    sql.exec('CREATE TABLE IF NOT EXISTS tour_out (id INTEGER PRIMARY KEY AUTOINCREMENT, data TEXT NOT NULL, due INTEGER NOT NULL, tries INTEGER NOT NULL DEFAULT 0)');
  }

  /* ---------- reading ---------- */
  private of(r: Record<string, SqlStorageValue>): Tour {
    return { id: Number(r.id), st: String(r.st) as TSt, cfg: JSON.parse(String(r.cfg)), ck: Number(r.ck), v: Number(r.v), by: Number(r.by_id), byNick: String(r.by_nick), at: Number(r.at), open: Number(r.open_at), done: Number(r.done_at), fl: JSON.parse(String(r.fl || '{}')), S: r.br ? JSON.parse(String(r.br)) : null };
  }
  get(id: number): Tour | null {
    const c = this.cache.get(id); if (c) return c;
    const r = Number.isSafeInteger(id) && id > 0 ? this.h.sql.exec('SELECT * FROM tours WHERE id = ?', id).toArray()[0] : null;
    if (!r) return null;
    const t = this.of(r); if (this.cache.size > 30) this.cache.clear(); this.cache.set(id, t);
    return t;
  }
  private active(): Tour[] { return this.h.sql.exec("SELECT id FROM tours WHERE st IN ('reg', 'check', 'live')").toArray().map((r) => this.get(Number(r.id))!); }
  teams(id: number): Team[] {
    const M = new Map<number, Member[]>();
    for (const m of this.h.sql.exec('SELECT * FROM tour_members WHERE tour = ? ORDER BY sub, id', id).toArray()) { const k = Number(m.team), L = M.get(k) ?? []; L.push({ id: Number(m.id), tg: Number(m.tg), sub: !!Number(m.sub) }); M.set(k, L); }
    return this.h.sql.exec('SELECT * FROM tour_teams WHERE tour = ? ORDER BY at, id', id).toArray().map((r) => { const cap = Number(r.cap); return { id: Number(r.id), name: String(r.name), cap, st: String(r.st) as Team['st'], ci: Number(r.ci), at: Number(r.at), why: String(r.why), chat: String(r.chat), msg: Number(r.msg), mem: (M.get(Number(r.id)) ?? []).sort((a, b) => Number(b.tg === cap) - Number(a.tg === cap)) }; });
  }
  private teamOf(id: number, tg: number): Team | null { return this.teams(id).find((x) => x.st !== 'no' && x.mem.some((m) => m.tg === tg)) ?? null; }
  regTill(t: Tour): number { return t.cfg.start - t.ck; }

  /** What the page shows. Telegram ids stay inside: a picture is asked for by the number of the place in the team. */
  view(t: Tour, staff = false): Record<string, unknown> {
    const all = this.teams(t.id), L = all.filter((x) => x.st === 'ok' || x.st === 'res' || x.st === 'out'), F = new Map(this.h.players(L.flatMap((x) => x.mem.map((m) => m.tg))).map((p) => [Number(p.key.slice(1)), p])), S = t.S, now = Date.now();
    return {
      ok: true, id: t.id, v: t.v, now, st: t.st, cfg: t.cfg, regTill: this.regTill(t), done: t.done, ...(staff ? { by: t.byNick } : {}),
      wait: all.filter((x) => x.st === 'new').length,
      teams: L.map((x) => ({ id: x.id, n: x.name, st: x.st, ci: !!x.ci, s: S?.seeds[x.id] ?? 0, m: x.mem.map((m) => this.face(m, F.get(m.tg), x.cap)) })),
      ...(S ? { ms: T.real(S).map((m) => ({ ...m, ...(m.st === 'ban' ? { turn: T.turnOf(m), act: T.vetoPlan(m.bo, S.pool.length)[m.veto.length], left: Math.max(0, m.till - now) } : {}) })), groups: S.groups, seeds: S.seeds, pool: S.pool, fmt: S.fmt, top: t.st === 'done' ? T.podium(S) : [] } : {}),
    };
  }
  private face(m: Member, p: PublicPlayer | undefined, cap: number) {
    return { id: m.id, n: p?.nick ?? 'Игрок удалён', ...(p?.nc ? { c: p.nc } : {}), ...(p?.ct ? { tag: p.ct, tc: p.cc } : {}), lv: !p || p.played < CALIB_MATCHES ? 0 : levelOf(p.elo), elo: p && p.played >= CALIB_MATCHES ? p.elo : 0, av: !!p?.av, ...(p && p.fEq >= 0 ? { f: p.fEq } : {}), ...(p && p.bEq >= 0 ? { b: p.bEq } : {}), ...(m.sub ? { sub: 1 } : {}), ...(m.tg === cap ? { cap: 1 } : {}) };
  }
  pub(id: number): Record<string, unknown> { const t = this.get(id); return t && t.st !== 'draft' ? this.view(t) : no('not_found'); }
  private brief(t: Tour): Record<string, unknown> {
    const n = Number(this.h.sql.exec("SELECT COUNT(*) AS n FROM tour_teams WHERE tour = ? AND st IN ('ok', 'out')", t.id).one().n), top = t.st === 'done' && t.S ? T.podium(t.S)[0] : 0;
    // the faces on the card of the list: the captains who have a picture
    const av = t.st === 'done' || t.st === 'draft' ? [] : this.h.sql.exec("SELECT m.id, m.tg FROM tour_teams g JOIN tour_members m ON m.team = g.id AND m.tg = g.cap WHERE g.tour = ? AND g.st = 'ok' ORDER BY g.at LIMIT 24", t.id).toArray(), P = new Set(av.length ? this.h.players(av.map((r) => Number(r.tg))).filter((p) => p.av).map((p) => Number(p.key.slice(1))) : []);
    return { id: t.id, v: t.v, st: t.st, title: t.cfg.title, size: t.cfg.size, fmt: t.cfg.fmt, slots: t.cfg.slots, start: t.cfg.start, regTill: this.regTill(t), prize: t.cfg.prize, teams: n, done: t.done, ...(P.size ? { av: av.filter((r) => P.has(Number(r.tg))).slice(0, 6).map((r) => Number(r.id)) } : {}), ...(top ? { win: String(this.h.sql.exec('SELECT name FROM tour_teams WHERE id = ?', top).toArray()[0]?.name ?? '') } : {}) };
  }
  list(): Record<string, unknown> {
    const L = this.h.sql.exec("SELECT id FROM tours WHERE st NOT IN ('draft', 'cancel') ORDER BY CASE st WHEN 'live' THEN 0 WHEN 'check' THEN 1 WHEN 'reg' THEN 2 ELSE 3 END, CASE st WHEN 'done' THEN -done_at ELSE json_extract(cfg, '$.start') END LIMIT 60").toArray();
    return { ok: true, now: Date.now(), list: L.map((r) => this.brief(this.get(Number(r.id))!)) };
  }
  /** Everything about me: my team, the names behind the numbers, for the staff the applications and the drafts. */
  mine(tg: number, id: number, staff: boolean): Record<string, unknown> {
    if (!id) {
      const my = this.h.sql.exec("SELECT m.tour, g.st FROM tour_members m JOIN tour_teams g ON g.id = m.team JOIN tours t ON t.id = m.tour WHERE m.tg = ? AND t.st IN ('reg', 'check', 'live')", tg).toArray();
      return { ok: true, staff, my: Object.fromEntries(my.map((r) => [Number(r.tour), String(r.st)])), todo: staff ? Object.fromEntries(this.active().map((t) => [t.id, this.todo(t)])) : undefined, drafts: staff ? this.h.sql.exec("SELECT id FROM tours WHERE st = 'draft' ORDER BY id DESC LIMIT 30").toArray().map((r) => this.brief(this.get(Number(r.id))!)) : [] };
    }
    const t = this.get(id); if (!t || (t.st === 'draft' && !staff)) return no('not_found');
    const all = this.teams(id), my = all.find((x) => x.mem.some((m) => m.tg === tg)), P = new Map(this.h.players(all.flatMap((x) => x.mem.map((m) => m.tg))).map((p) => [Number(p.key.slice(1)), p]));
    const cur = my && t.S ? t.S.ms.filter((m) => m.t.includes(my.id) && (m.st === 'ban' || m.st === 'play')) : [], seen = new Set<number>(cur.flatMap((m) => m.t)); if (my) seen.add(my.id);
    const full = (x: Team) => ({ id: x.id, n: x.name, st: x.st, why: x.why, ci: !!x.ci, at: x.at, m: x.mem.map((m) => ({ ...this.face(m, P.get(m.tg), x.cap), key: 'u' + m.tg, gid: P.get(m.tg)?.gid ?? '', ...(this.h.banned(m.tg) ? { ban: 1 } : {}) })) });
    return {
      ok: true, staff, team: my ? { ...full(my), cap: my.cap === tg } : null,
      keys: Object.fromEntries(all.filter((x) => x.st !== 'no').flatMap((x) => x.mem.map((m) => [m.id, 'u' + m.tg]))),
      gids: Object.fromEntries(all.filter((x) => staff || seen.has(x.id)).flatMap((x) => x.mem.map((m) => [m.id, P.get(m.tg)?.gid ?? '']))),
      ...(staff ? { t: t.st === 'draft' ? this.view(t, true) : undefined, apps: all.filter((x) => x.st === 'new' || x.st === 'no').map(full), shots: this.h.sql.exec('SELECT * FROM tour_shots WHERE tour = ? ORDER BY at DESC LIMIT 100', id).toArray().map((s) => ({ id: String(s.id), n: Number(s.n), at: Number(s.at), by: P.get(Number(s.tg))?.nick ?? '' })) } : {}),
    };
  }
  /** What waits for the staff: applications without an answer, matches with a screenshot but no score, a start that is late. */
  private todo(t: Tour): { apps: number; score: number; go: number } {
    const apps = t.st === 'reg' || t.st === 'check' ? Number(this.h.sql.exec("SELECT COUNT(*) AS n FROM tour_teams WHERE tour = ? AND st = 'new'", t.id).one().n) : 0;
    const on = t.st === 'live' && t.S ? t.S.ms.filter((m) => m.st === 'play').map((m) => m.n) : [], sent = on.length ? new Set(this.h.sql.exec('SELECT DISTINCT n FROM tour_shots WHERE tour = ?', t.id).toArray().map((r) => Number(r.n))) : new Set<number>();
    return { apps, score: on.filter((n) => sent.has(n)).length, go: t.st === 'check' && Date.now() >= t.cfg.start ? 1 : 0 };
  }
  /** One line for the main screen: the tournament that concerns the player most. */
  hint(tg: number, staff = false): Record<string, unknown> | null {
    const A = this.active(); if (!A.length) return null;
    const inn = new Set(this.h.sql.exec('SELECT tour FROM tour_members WHERE tg = ?', tg).toArray().map((r) => Number(r.tour)));
    const L = A.map((t) => {
      const my = inn.has(t.id) ? this.teamOf(t.id, tg) : null, S = t.S; let act = '', n = 0;
      if (my && t.st === 'check' && my.cap === tg && !my.ci && my.st !== 'new') act = 'ci';
      if (my && t.st === 'live' && S) for (const m of S.ms) if (m.t.includes(my.id) && (m.st === 'ban' || m.st === 'play')) { n = m.n; act = m.st === 'play' ? 'play' : m.t[T.turnOf(m)] === my.id && my.cap === tg ? 'ban' : 'wait'; }
      return { t, my, act, n, rank: act && act !== 'wait' ? 0 : act ? 1 : my ? 2 : t.st === 'reg' ? 3 : 4 }; // what waits for him first, then his own, then what he can still join
    }).sort((a, b) => a.rank - b.rank || a.t.cfg.start - b.t.cfg.start), { t, my, act, n } = L[0];
    const D = staff ? A.map((x) => this.todo(x)) : [], sum = (k: 'apps' | 'score' | 'go') => D.reduce((q, x) => q + x[k], 0);
    return { ...this.brief(t), my: my ? my.st : '', act, n, more: A.length - 1, ...(staff ? { todo: { apps: sum('apps'), score: sum('score'), go: sum('go') } } : {}) };
  }
  avatar(member: number): number { return Number(this.h.sql.exec('SELECT tg FROM tour_members WHERE id = ?', member).toArray()[0]?.tg ?? 0); }

  /* ---------- writing ---------- */
  private save(t: Tour, tgs: number[] = []): void {
    t.v++; this.cache.set(t.id, t);
    this.h.sql.exec('UPDATE tours SET st = ?, cfg = ?, br = ?, ck = ?, fl = ?, v = ?, open_at = ?, done_at = ? WHERE id = ?', t.st, JSON.stringify(t.cfg), t.S ? JSON.stringify(t.S) : null, t.ck, JSON.stringify(t.fl), t.v, t.open, t.done, t.id);
    this.h.push(t.id, t.v, tgs); this.h.arm();
  }
  private out(m: TMsg, due = Date.now()): void { this.h.sql.exec('INSERT INTO tour_out (data, due) VALUES (?, ?)', JSON.stringify(m), due); this.h.arm(); }
  private dm(tgs: number[], html: string, t: Tour, btn = 'Открыть турнир', n = 0, extra?: B.Btn[]): void { for (const tg of new Set(tgs)) this.out({ k: 'dm', tg, html, kb: [...(extra ? [extra] : []), [{ text: btn, icon: 'trophy', app: B.link(t.id, n) }]] }); }
  outDue(): number { const d = this.h.sql.exec('SELECT MIN(due) AS d FROM tour_out').one().d; return d == null ? Infinity : Number(d); }
  outTake(): { id: number; m: TMsg; tries: number }[] { return this.h.sql.exec('SELECT * FROM tour_out WHERE due <= ? ORDER BY id LIMIT 10', Date.now() + 100).toArray().map((r) => ({ id: Number(r.id), m: JSON.parse(String(r.data)) as TMsg, tries: Number(r.tries) })); }
  /** wait > 0: once more after so many ms. */
  outDone(id: number, wait = 0): void { if (wait) this.h.sql.exec('UPDATE tour_out SET due = ?, tries = tries + 1 WHERE id = ?', Date.now() + wait, id); else this.h.sql.exec('DELETE FROM tour_out WHERE id = ?', id); }
  staffMsg(team: number, chat: string, msg: number): void { this.h.sql.exec('UPDATE tour_teams SET chat = ?, msg = ? WHERE id = ?', chat, msg, team); }
  shotMsg(id: string, chat: string, msg: number): void { this.h.sql.exec('UPDATE tour_shots SET chat = ?, msg = ? WHERE id = ?', chat, msg, id); }
  /** The staff answered a screenshot with the score: «13:7», «13:7 9:13 13:11». The first number is the first team's. */
  reply(u: Who, chat: string, msg: number, nums: [number, number][]): Res | null {
    const s = this.h.sql.exec('SELECT tour, n FROM tour_shots WHERE chat = ? AND msg = ?', chat, msg).toArray()[0], t = s ? this.get(Number(s.tour)) : null, m = t?.S ? T.byN(t.S, Number(s!.n)) : undefined; if (!t || !m) return null;
    const pool = [...m.maps.map((x) => x.m), ...t.S!.pool.filter((x) => !m.maps.some((q) => q.m === x))], r = this.adm(u, 'score', { id: t.id, n: m.n, maps: nums.map(([a, b], i) => ({ m: pool[i], a, b })) }), N = this.names(t);
    return r.ok ? { ok: true, a: N.get(m.t[0]), b: N.get(m.t[1]), s: m.s.join(':'), maps: nums.map((x) => x.join(':')).join(', '), over: m.st === 'done', w: m.w } : r;
  }
  private staffCard(t: Tour, x: Team, tail = ''): string { return B.appText(t, x, this.h.players(x.mem.map((m) => m.tg)), (tg) => this.h.user(tg)) + tail; }
  /** The staff's message about an application gets the decision under it, wherever it was made. */
  private staffPaint(t: Tour, x: Team, tail: string): void { if (x.chat && x.msg) this.out({ k: 'edit', chat: x.chat, msg: x.msg, html: this.staffCard(t, x, '\n\n' + tail) }); }

  /* ---------- the players ---------- */
  private roster(t: Tour, tg: number, b: Record<string, unknown>, team = 0): { ok: true; name: string; key: string; mates: number[]; sub: number } | Err {
    const name = cleanNick(b.name); if (!name) return no('bad_name');
    const bad = nickProblem(name); if (bad) return no(bad === 'nick_rude' ? 'name_rude' : bad === 'nick_reserved' ? 'name_reserved' : 'bad_name');
    const id = (v: unknown) => { const n = int(String(v ?? '').replace(/^u/, '')); return n > 0 ? n : 0; };
    const mates = (Array.isArray(b.mates) ? b.mates : []).map(id).filter(Boolean), sub = b.sub ? id(b.sub) : 0, all = [tg, ...mates, ...(sub ? [sub] : [])];
    if (mates.length !== t.cfg.size - 1) return no('need_mates');
    if (new Set(all).size !== all.length) return no('twice');
    const P = this.h.players(all); if (P.length !== all.length) return no('no_player');
    for (const x of all) {
      const nick = P.find((p) => p.key === 'u' + x)?.nick ?? '';
      if (this.h.banned(x)) return { ok: false, error: x === tg ? 'banned' : 'mate_banned', nick };
      const o = this.teamOf(t.id, x); if (o && o.id !== team) return { ok: false, error: x === tg ? 'in_team' : 'mate_in_team', nick };
    }
    const key = nickKey(name); if (this.h.sql.exec("SELECT 1 FROM tour_teams WHERE tour = ? AND nkey = ? AND id != ? AND st != 'no'", t.id, key, team).toArray().length) return no('name_taken');
    return { ok: true, name, key, mates, sub };
  }
  private seat(t: Tour, team: number, tg: number, r: { mates: number[]; sub: number }): void {
    const want = new Map<number, number>([[tg, 0], ...r.mates.map((x) => [x, 0] as [number, number]), ...(r.sub ? [[r.sub, 1] as [number, number]] : [])]);
    for (const m of this.h.sql.exec('SELECT id, tg FROM tour_members WHERE team = ?', team).toArray()) { const s = want.get(Number(m.tg)); if (s === undefined) this.h.sql.exec('DELETE FROM tour_members WHERE id = ?', Number(m.id)); else { this.h.sql.exec('UPDATE tour_members SET sub = ? WHERE id = ?', s, Number(m.id)); want.delete(Number(m.tg)); } }
    for (const [x, s] of want) this.h.sql.exec('INSERT INTO tour_members (tour, team, tg, sub) VALUES (?, ?, ?, ?)', t.id, team, x, s);
  }
  private called(t: Tour, x: Team, tgs: number[]): void { const by = this.h.players([x.cap])[0]?.nick ?? ''; this.dm(tgs, B.calledText(t, x.name, by), t, 'Открыть турнир', 0, [{ text: 'Выйти из команды', icon: 'door', data: 'to:l:' + x.id }]); }

  act(u: Who, route: string, b: Record<string, unknown>): Res {
    const t = this.get(int(b.id)); if (!t || t.st === 'draft') return no('not_found');
    const now = Date.now(), mine = this.teamOf(t.id, u.tg);
    if (route === 'tour/apply') {
      if (t.st !== 'reg' || now >= this.regTill(t)) return no('reg_closed');
      if (!this.h.players([u.tg]).length) return no('not_registered');
      if (mine) return no('in_team');
      if (Number(this.h.sql.exec("SELECT COUNT(*) AS n FROM tour_teams WHERE tour = ? AND st != 'no'", t.id).one().n) >= T.TOUR.apps) return no('apps_full');
      const r = this.roster(t, u.tg, b); if (!r.ok) return r;
      for (const old of this.teams(t.id).filter((x) => x.st === 'no' && x.cap === u.tg)) { this.h.sql.exec('DELETE FROM tour_members WHERE team = ?', old.id); this.h.sql.exec('DELETE FROM tour_teams WHERE id = ?', old.id); } // a new try after a refusal
      this.h.sql.exec("INSERT INTO tour_teams (tour, name, nkey, cap, st, at) VALUES (?, ?, ?, ?, 'new', ?)", t.id, r.name, r.key, u.tg, now);
      const id = Number(this.h.sql.exec('SELECT last_insert_rowid() AS id').one().id); this.seat(t, id, u.tg, r);
      const x = this.teams(t.id).find((q) => q.id === id)!, mates = [...r.mates, ...(r.sub ? [r.sub] : [])];
      this.called(t, x, mates);
      this.out({ k: 'staff', html: this.staffCard(t, x), kb: B.appKb(t, id), team: id });
      this.save(t, [u.tg, ...mates]);
      return { ok: true, team: id };
    }
    if (!mine) return no('no_team');
    const cap = mine.cap === u.tg;
    if (route === 'tour/edit') {
      if (!cap) return no('not_cap');
      if (t.st !== 'reg' && t.st !== 'check') return no('started');
      const r = this.roster(t, u.tg, b, mine.id); if (!r.ok) return r;
      const was = new Set(mine.mem.map((m) => m.tg)), now_ = [u.tg, ...r.mates, ...(r.sub ? [r.sub] : [])], added = now_.filter((x) => !was.has(x)), gone = [...was].filter((x) => !now_.includes(x));
      if (!added.length && !gone.length && r.name === mine.name && !mine.mem.some((m) => m.sub !== (m.tg === r.sub))) return { ok: true };
      this.h.sql.exec('UPDATE tour_teams SET name = ?, nkey = ? WHERE id = ?', r.name, r.key, mine.id); this.seat(t, mine.id, u.tg, r);
      const x = this.teams(t.id).find((q) => q.id === mine.id)!;
      this.called(t, x, added); this.dm(gone, B.goneText(t, x.name), t);
      if (mine.st === 'new') this.staffPaintNew(t, x); else this.out({ k: 'staff', html: this.staffCard(t, x, `\n\n${B.icon('note')} Капитан поменял состав после одобрения.`) });
      this.save(t, [...was, ...added]);
      return { ok: true };
    }
    if (route === 'tour/leave') {
      if (cap) {
        if (t.st === 'live') { if (!t.S || t.S.out.includes(mine.id) || mine.st === 'res') return no('no_team'); return this.drop(t, mine, 'Капитан снял команду', u); }
        if (t.st !== 'reg' && t.st !== 'check') return no('started');
        this.wipe(mine.id); this.staffPaint(t, mine, `${B.icon('door')} Капитан забрал заявку.`); if (mine.st !== 'new') this.out({ k: 'staff', html: B.leftText(t, mine.name, 'команда снялась с турнира') });
        this.dm(mine.mem.map((m) => m.tg).filter((x) => x !== u.tg), B.goneText(t, mine.name, true), t); this.save(t, mine.mem.map((m) => m.tg));
        return { ok: true };
      }
      if (t.st !== 'reg' && t.st !== 'check') return no('started');
      this.h.sql.exec('DELETE FROM tour_members WHERE team = ? AND tg = ?', mine.id, u.tg);
      this.dm([mine.cap], B.leftDm(t, mine.name, u.nick), t, 'Поменять состав'); this.save(t, mine.mem.map((m) => m.tg));
      return { ok: true, team: mine.name };
    }
    if (route === 'tour/checkin') {
      if (!cap) return no('not_cap');
      if (t.st !== 'check') return no(t.st === 'reg' ? 'early' : 'started');
      if (mine.st !== 'ok' && mine.st !== 'res') return no('not_ok');
      if (mine.mem.filter((m) => !m.sub).length < t.cfg.size) return no('not_full');
      if (!mine.ci) { this.h.sql.exec('UPDATE tour_teams SET ci = ? WHERE id = ?', now, mine.id); this.save(t, mine.mem.map((m) => m.tg)); }
      return { ok: true };
    }
    const m = t.S ? T.byN(t.S, int(b.n)) : undefined, side = m ? m.t.indexOf(mine.id) : -1;
    if (!m || side < 0) return no('no_match');
    if (route === 'tour/ban') {
      if (!cap) return no('not_cap');
      if (m.st !== 'ban') return no('ban_over');
      if (T.turnOf(m) !== side) return no('not_turn');
      if (!T.leftOf(t.S!, m).includes(int(b.map))) return no('map_gone');
      const ev: TEvent[] = []; if (T.choose(t.S!, m, int(b.map), now)) ev.push({ e: 'maps', n: m.n });
      this.tell(t, ev); this.save(t);
      return { ok: true };
    }
    if (route === 'tour/shot') {
      if (m.st !== 'play' && m.st !== 'done') return no('no_match');
      if (typeof b.img !== 'string' || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(b.img) || b.img.length > 700_000) return no('bad_image');
      if (Number(this.h.sql.exec('SELECT COUNT(*) AS n FROM tour_shots WHERE tour = ? AND n = ? AND tg = ?', t.id, m.n, u.tg).one().n) >= 5) return no('img_many');
      const id = [...crypto.getRandomValues(new Uint8Array(12))].map((x) => x.toString(16).padStart(2, '0')).join('');
      this.h.sql.exec('DELETE FROM chat_imgs WHERE at < ?', now - 86_400_000);
      this.h.sql.exec('INSERT INTO chat_imgs (id, match_id, tg_id, data, at) VALUES (?, ?, ?, ?, ?)', id, -t.id, u.tg, b.img, now);
      this.h.sql.exec('INSERT INTO tour_shots (id, tour, n, tg, at) VALUES (?, ?, ?, ?, ?)', id, t.id, m.n, u.tg, now);
      this.out({ k: 'staff', img: id, shot: id, html: B.shotText(t, m, this.names(t), mine.name, u.nick, u.tg, this.h.user(u.tg)), kb: [[{ text: 'Открыть матч', icon: 'trophy', start: `tour_${t.id}_${m.n}` }]] });
      return { ok: true };
    }
    return no('not_found');
  }
  private staffPaintNew(t: Tour, x: Team): void { if (x.chat && x.msg) this.out({ k: 'edit', chat: x.chat, msg: x.msg, html: this.staffCard(t, x), kb: B.appKb(t, x.id) }); }
  private wipe(team: number): void { this.h.sql.exec('DELETE FROM tour_members WHERE team = ?', team); this.h.sql.exec('DELETE FROM tour_teams WHERE id = ?', team); }
  private names(t: Tour): Map<number, string> { return new Map(this.h.sql.exec('SELECT id, name FROM tour_teams WHERE tour = ?', t.id).toArray().map((r) => [Number(r.id), String(r.name)])); }
  /** A button of the bot's messages: the player leaves the team, the captain is here. */
  tap(u: Who, what: string, team: number): Res {
    const r = this.h.sql.exec('SELECT tour FROM tour_teams WHERE id = ?', team).toArray()[0], id = r ? Number(r.tour) : 0, mine = id ? this.teamOf(id, u.tg) : null;
    if (!mine || mine.id !== team) return no('no_team');
    if (what === 'l' && mine.cap === u.tg) return no('is_cap');
    const x = this.act(u, what === 'l' ? 'tour/leave' : 'tour/checkin', { id }); return x.ok ? { ok: true, team: mine.name } : x;
  }

  /* ---------- the staff ---------- */
  private cfg(raw: unknown, now: number): TCfg | string {
    const c = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>, title = line(c.title, 40), fmt = String(c.fmt) as TCfg['fmt'], one = (v: unknown, L: number[], d: number) => (L.includes(Number(v)) ? Number(v) : d);
    if ([...title].length < 3) return 'bad_title';
    if (!T.FMT_NAME[fmt]) return 'bad_fmt';
    const slots = int(c.slots); if (fmt === 'rr' ? !(slots >= 3 && slots <= T.TOUR.rrMax) : !T.TOUR.slots.includes(slots) || (fmt === 'gr' && slots < 8)) return 'bad_slots';
    const start = int(c.start); if (!(start > now + 10 * MIN)) return 'bad_start'; if (start > now + 90 * 86_400_000) return 'far_start';
    return { title, fmt, slots, start, size: Number(c.size) === 5 ? 5 : 2, bo: one(c.bo, [1, 3], 1), boS: one(c.boS, [1, 3], 1), boF: one(c.boF, [1, 3, 5], 3), third: c.third === true && fmt !== 'de' && fmt !== 'rr', seed: c.seed === 'rnd' ? 'rnd' : 'elo', mode: c.mode === 'plan' ? 'plan' : 'row', prize: line(c.prize, 80), rules: text(c.rules, 1500), map: one(c.map, [0, 1, 2, 3, 4, 5, 6], 0) };
  }
  /** The check-in is an hour long; when the applications open late, half of the time that is left. */
  private span(t: Tour, now: number): number { return Math.max(5 * MIN, Math.min(T.TOUR.check, Math.floor((t.cfg.start - now) / 2))); }
  adm(u: Who, act: string, b: Record<string, unknown>): Res {
    const now = Date.now(), log = (s: string) => this.h.log(u.tg, u.nick, s);
    if (act === 'save' && !b.id) {
      const c = this.cfg(b.cfg, now); if (typeof c === 'string') return no(c);
      this.h.sql.exec("INSERT INTO tours (st, cfg, by_id, by_nick, at) VALUES ('draft', ?, ?, ?, ?)", JSON.stringify(c), u.tg, u.nick, now);
      const id = Number(this.h.sql.exec('SELECT last_insert_rowid() AS id').one().id); log(`создал турнир #${id} «${c.title}»`);
      return { ok: true, id };
    }
    const t = this.get(int(b.id)); if (!t) return no('not_found');
    const L = this.teams(t.id), caps = (w: Team[]) => w.map((x) => x.cap);
    switch (act) {
      case 'save': {
        const old = t.cfg, raw = { ...old, ...(b.cfg as object) } as Record<string, unknown>;
        if (t.st === 'live' || t.st === 'done') { t.cfg = { ...old, title: line(raw.title, 40) || old.title, prize: line(raw.prize, 80), rules: text(raw.rules, 1500), map: int(raw.map) >= 0 && int(raw.map) < 7 ? int(raw.map) : old.map, mode: raw.mode === 'plan' ? 'plan' : 'row' }; if (t.S) t.S.mode = t.cfg.mode; this.step(t, now); this.save(t); return { ok: true, id: t.id }; }
        if (t.st === 'cancel') return no('cancelled');
        const same = int(raw.start) === old.start, c = this.cfg(same && t.st !== 'draft' ? { ...raw, start: now + 11 * MIN } : raw, now); if (typeof c === 'string') return no(c); if (same) c.start = old.start;
        if (c.size !== old.size && L.some((x) => x.st !== 'no')) return no('has_teams');
        t.cfg = c;
        if (!same && (t.st === 'reg' || t.st === 'check')) { t.ck = this.span(t, now); t.fl = {}; if (t.st === 'check' && now < this.regTill(t)) { t.st = 'reg'; this.h.sql.exec('UPDATE tour_teams SET ci = 0 WHERE tour = ?', t.id); } this.dm(caps(L.filter((x) => x.st !== 'no')), B.movedText(t), t); }
        this.save(t); log(`изменил турнир #${t.id}`);
        return { ok: true, id: t.id };
      }
      case 'open': {
        if (t.st !== 'draft') return no('bad_state');
        if (t.cfg.start < now + 10 * MIN) return no('bad_start');
        t.st = 'reg'; t.open = now; t.ck = this.span(t, now); this.save(t); this.h.card(t.id, 'open', `tour:open:${t.id}`); log(`открыл заявки на турнир #${t.id}`);
        return { ok: true };
      }
      case 'team': {
        const x = L.find((q) => q.id === int(b.team)), why = line(b.why, 120); if (!x) return no('no_team');
        if (t.st !== 'reg' && t.st !== 'check') return no('started');
        let st = b.st === 'ok' || b.st === 'res' || b.st === 'no' ? b.st : ''; if (!st) return no('bad_state');
        if (st === 'ok' && x.st !== 'ok' && L.filter((q) => q.st === 'ok').length >= t.cfg.slots) st = 'res';
        if (st !== 'no') { const o = this.clash(L, x); if (o) return { ok: false, error: 'mate_in_team', nick: o }; }
        if (st !== x.st) {
          this.h.sql.exec('UPDATE tour_teams SET st = ?, why = ?, ci = CASE WHEN ? = \'no\' THEN 0 ELSE ci END WHERE id = ?', st, st === 'no' ? why : '', st, x.id);
          this.dm(st === 'no' ? [x.cap] : [x.cap], B.verdictText(t, x.name, st as 'ok' | 'res' | 'no', why, this.regTill(t)), t); this.staffPaint(t, x, B.decided(st, u.nick, why)); this.save(t, x.mem.map((m) => m.tg)); log(`турнир #${t.id}: «${x.name}» → ${{ ok: 'принята', res: 'в запас', no: 'отказ' }[st as 'ok']}`);
        }
        return { ok: true, st };
      }
      case 'all': { // every new application, in the order they came: who does not fit goes to the reserve
        if (t.st !== 'reg' && t.st !== 'check') return no('started');
        const n = { ok: 0, res: 0, skip: 0 }; for (const x of L.filter((q) => q.st === 'new')) { const r = this.adm(u, 'team', { id: t.id, team: x.id, st: 'ok' }); if (r.ok) n[r.st === 'ok' ? 'ok' : 'res']++; else n.skip++; }
        return { ok: true, n };
      }
      case 'shift': { // later by some minutes; the check-in goes on, the marks stay
        const min = int(b.min); if (t.st !== 'reg' && t.st !== 'check') return no('bad_state'); if (min < 5 || min > 240) return no('bad_time');
        const till = this.regTill(t); t.cfg = { ...t.cfg, start: Math.max(t.cfg.start, now) + min * MIN }; if (t.st === 'check') t.ck = t.cfg.start - till; delete t.fl.go; if (t.cfg.start - T.TOUR.ping > now) delete t.fl.ping;
        this.dm(caps(L.filter((x) => x.st !== 'no')), B.movedText(t), t); this.save(t); log(`турнир #${t.id}: начало позже на ${min} мин`);
        return { ok: true };
      }
      case 'say': { // a few words from the staff to everybody who plays
        const s = text(b.text, 400), who = L.filter((x) => (t.st === 'live' ? x.st === 'ok' && !t.S?.out.includes(x.id) : x.st === 'ok' || x.st === 'res' || x.st === 'new')); if (t.st === 'draft' || t.st === 'cancel') return no('bad_state');
        if (s.length < 2) return no('bad_text'); if (!who.length) return no('nobody'); if (now - (t.fl.say ?? 0) < MIN / 2) return no('say_soon');
        t.fl.say = now; const tgs = b.caps === true ? caps(who) : who.flatMap((x) => x.mem.map((m) => m.tg)); this.dm(tgs, B.sayText(t, s), t); this.save(t); log(`написал участникам турнира #${t.id}: ${s.slice(0, 120)}`);
        return { ok: true, n: new Set(tgs).size };
      }
      case 'ci': {
        const x = L.find((q) => q.id === int(b.team)); if (!x || t.st !== 'check' || (x.st !== 'ok' && x.st !== 'res')) return no('bad_state');
        this.h.sql.exec('UPDATE tour_teams SET ci = ? WHERE id = ?', x.ci ? 0 : now, x.id); this.save(t, [x.cap]);
        return { ok: true };
      }
      case 'drop': { const x = L.find((q) => q.id === int(b.team)); if (!x || t.st !== 'live' || !t.S || t.S.out.includes(x.id) || x.st === 'res') return no('bad_state'); return this.drop(t, x, line(b.why, 120) || 'Решение администрации', u); }
      case 'start': {
        if (t.st !== 'reg' && t.st !== 'check') return no('bad_state');
        const all = b.all === true, full = (x: Team) => x.mem.filter((m) => !m.sub).length >= t.cfg.size, ok = L.filter((x) => (x.st === 'ok' || x.st === 'res') && full(x) && (all || x.ci)).sort((p, q) => Number(p.st === 'res') - Number(q.st === 'res') || p.at - q.at).slice(0, t.cfg.slots);
        if (ok.length < T.TOUR.min[t.cfg.fmt]) return { ok: false, error: 'few_teams', need: T.TOUR.min[t.cfg.fmt], have: ok.length };
        const P = new Map(this.h.players(ok.flatMap((x) => x.mem.map((m) => m.tg))).map((p) => [Number(p.key.slice(1)), p.elo])), avg = (x: Team) => { const M = x.mem.filter((m) => !m.sub); return M.reduce((n, m) => n + (P.get(m.tg) ?? 1000), 0) / M.length; }, key = new Map(ok.map((x) => [x.id, t.cfg.seed === 'rnd' ? Math.random() * 1e4 : avg(x)]));
        ok.sort((p, q) => key.get(q.id)! - key.get(p.id)! || p.at - q.at);
        t.S = T.build(t.cfg, ok.map((x) => x.id)); const inn = new Set(ok.map((x) => x.id));
        for (const x of L) if (inn.has(x.id)) this.h.sql.exec("UPDATE tour_teams SET st = 'ok' WHERE id = ?", x.id); else if (x.st === 'ok') this.h.sql.exec("UPDATE tour_teams SET st = 'res' WHERE id = ?", x.id);
        t.st = 'live'; this.dm(ok.flatMap((x) => x.mem.map((m) => m.tg)), B.startedText(t, ok.length), t, 'Открыть сетку'); this.dm(caps(L.filter((x) => !inn.has(x.id) && (x.st === 'ok' || x.st === 'res'))), B.notInText(t), t);
        this.step(t, now); this.save(t, L.flatMap((x) => x.mem.map((m) => m.tg))); this.h.card(t.id, 'grid', `tour:grid:${t.id}:${t.v}`); log(`начал турнир #${t.id}: команд ${ok.length}`);
        return { ok: true };
      }
      case 'redraw': {
        if (t.st !== 'live' || !t.S || t.S.ms.some((m) => m.st === 'done' || m.st === 'play' || m.veto.length)) return no('has_results');
        const ids = Object.entries(t.S.seeds).sort((a, b2) => a[1] - b2[1]).map((x) => Number(x[0])), P = ids.map((x) => [Math.random(), x] as const).sort((a, b2) => a[0] - b2[0]).map((x) => x[1]);
        t.S = T.build(t.cfg, P); this.step(t, now); this.save(t); this.h.card(t.id, 'grid', `tour:grid:${t.id}:${t.v}`); log(`пересобрал сетку турнира #${t.id}`);
        return { ok: true };
      }
      case 'cancel': {
        if (t.st === 'done' || t.st === 'cancel' || t.st === 'draft') return no('bad_state');
        const why = line(b.why, 160); t.st = 'cancel'; t.done = now; this.dm(L.filter((x) => x.st !== 'no').flatMap((x) => x.mem.map((m) => m.tg)), B.cancelText(t, why), t); this.out({ k: 'hub', html: B.cancelText(t, why) }); this.save(t, L.flatMap((x) => x.mem.map((m) => m.tg))); log(`отменил турнир #${t.id}`);
        return { ok: true };
      }
      case 'del': {
        if (t.st !== 'draft' && t.st !== 'cancel' && t.st !== 'done') return no('bad_state');
        for (const q of ['tour_members', 'tour_teams', 'tour_shots']) this.h.sql.exec(`DELETE FROM ${q} WHERE tour = ?`, t.id); this.h.sql.exec('DELETE FROM tours WHERE id = ?', t.id); this.cache.delete(t.id); this.h.push(t.id, 0, []); log(`удалил турнир #${t.id} «${t.cfg.title}»`);
        return { ok: true };
      }
    }
    if (act === 'times') { // a schedule in one go: match after match, or a whole round at once
      const S = t.S, from = int(b.from), step = int(b.step); if (!S || t.st !== 'live') return no('bad_state'); if (!(from > now - MIN && from < now + 90 * 86_400_000)) return no('bad_time'); if (step < 5 || step > 1440) return no('bad_time');
      const D = T.depths(S), M = T.real(S).filter((m) => m.st === 'wait').sort((p, q) => D.get(p.n)! - D.get(q.n)! || Number(p.b === 'f') - Number(q.b === 'f') || p.n - q.n), // the match for the third place before the final
        R = [...new Set(M.map((m) => D.get(m.n)!))], N = this.names(t);
      M.forEach((m, i) => { m.at = from + (b.by === 'one' ? i : R.indexOf(D.get(m.n)!)) * step * MIN; delete m.rem; if (m.t[0] > 0 && m.t[1] > 0) this.dm(this.people(t, m), B.timeText(t, m, N), t, 'Открыть матч', m.n); });
      this.step(t, now); this.save(t); log(`расставил время матчей турнира #${t.id}: ${M.length}`);
      return { ok: true, n: M.length };
    }
    // a match
    const S = t.S, m = S ? T.byN(S, int(b.n)) : undefined; if (!S || !m || (t.st !== 'live' && t.st !== 'done') || T.ghost(m)) return no('no_match');
    const ev: TEvent[] = [], w0 = m.w, was = t.st, name = (i: 0 | 1) => this.names(t).get(m.t[i]) ?? '?'; let e = 'not_found';
    if (act === 'score') e = T.score(S, m, (Array.isArray(b.maps) ? b.maps : []).map((x: Record<string, unknown>) => ({ m: int(x?.m), a: int(x?.a), b: int(x?.b) })), now, ev);
    else if (act === 'tech') e = T.tech(S, m, Number(b.loser) === 1 ? 1 : 0, now, ev);
    else if (act === 'undo') e = T.reopen(S, m);
    else if (act === 'time') { const at = b.at ? int(b.at) : 0; e = m.st !== 'wait' ? 'not_wait' : at && !(at > now - MIN && at < now + 90 * 86_400_000) ? 'bad_time' : ''; if (!e) { m.at = at; delete m.rem; if (at && m.t[0] > 0 && m.t[1] > 0) this.dm(this.people(t, m), B.timeText(t, m, this.names(t)), t, 'Открыть матч', m.n); } }
    else if (act === 'go' || act === 'reveto') { e = m.t[0] <= 0 || m.t[1] <= 0 ? 'not_open' : act === 'go' ? (m.st === 'wait' ? '' : 'not_wait') : m.st === 'ban' || (m.st === 'play' && !m.maps.some((x) => x.a >= 0)) ? '' : 'has_results'; if (!e) { T.start(S, m, now); ev.push({ e: 'open', n: m.n }); } }
    if (e) return no(e);
    if (was === 'done' && !T.over(S)) { t.st = 'live'; t.done = 0; }
    this.tell(t, ev, was === 'done' || w0 >= 0); this.step(t, now); this.save(t);
    log(`турнир #${t.id}, матч ${m.n} «${name(0)}» и «${name(1)}»: ${{ score: 'счёт ' + m.s.join(':'), tech: 'техническое поражение', undo: 'результат снят', time: 'новое время', go: 'начат', reveto: 'баны заново' }[act] ?? act}`);
    return { ok: true };
  }
  /** Somebody of the team plays in another one that is in. */
  private clash(L: Team[], x: Team): string { for (const m of x.mem) if (L.some((q) => q.id !== x.id && q.st !== 'no' && q.mem.some((z) => z.tg === m.tg))) return this.h.players([m.tg])[0]?.nick ?? '?'; return ''; }
  private drop(t: Tour, x: Team, why: string, u: Who): Res {
    t.S!.out.push(x.id); this.h.sql.exec("UPDATE tour_teams SET st = 'out', why = ? WHERE id = ?", why, x.id);
    this.dm(x.mem.map((m) => m.tg), B.outText(t, x.name, why), t); this.out({ k: 'staff', html: B.leftText(t, x.name, `снята с турнира. ${why}`) });
    this.step(t, Date.now()); this.save(t, x.mem.map((m) => m.tg)); this.h.log(u.tg, u.nick, `турнир #${t.id}: «${x.name}» снята (${why})`);
    return { ok: true };
  }

  /* ---------- the clock and the news ---------- */
  due(): number {
    let d = Infinity; const now = Date.now();
    for (const t of this.active()) {
      if (t.st === 'reg') d = Math.min(d, this.regTill(t));
      else if (t.st === 'check') { if (!t.fl.ping) d = Math.min(d, t.cfg.start - T.TOUR.ping); if (!t.fl.go) d = Math.min(d, t.cfg.start); }
      else if (t.S) d = Math.min(d, T.due(t.S, now));
    }
    return d;
  }
  tick(): void {
    const now = Date.now();
    for (const t of this.active()) {
      if (t.st === 'reg' && now >= this.regTill(t)) {
        const L = this.teams(t.id), inn = L.filter((x) => x.st === 'ok' || x.st === 'res'), wait = L.filter((x) => x.st === 'new').length;
        t.st = 'check'; for (const x of inn) this.dm([x.cap], B.checkText(t, x.name, x.st === 'res'), t, 'Открыть турнир', 0, [{ text: 'Мы здесь', icon: 'yes', data: 'to:c:' + x.id }]);
        this.out({ k: 'hub', html: B.checkPost(t, inn.filter((x) => x.st === 'ok').length), kb: [[{ text: 'Открыть турнир', icon: 'trophy', url: B.link(t.id) }]] }); if (wait) this.out({ k: 'staff', html: B.waitText(t, wait), kb: [[{ text: 'Разобрать заявки', icon: 'ticket', start: `tour_${t.id}` }]] });
        this.save(t, inn.flatMap((x) => x.mem.map((m) => m.tg))); continue;
      }
      if (t.st === 'check') {
        let ch = false;
        if (!t.fl.ping && now >= t.cfg.start - T.TOUR.ping) { t.fl.ping = 1; ch = true; if (t.ck > 20 * MIN) for (const x of this.teams(t.id)) if ((x.st === 'ok' || x.st === 'res') && !x.ci) this.dm([x.cap], B.pingText(t, x.name), t, 'Открыть турнир', 0, [{ text: 'Мы здесь', icon: 'yes', data: 'to:c:' + x.id }]); }
        if (!t.fl.go && now >= t.cfg.start) { t.fl.go = 1; ch = true; const L = this.teams(t.id); this.out({ k: 'staff', html: B.goText(t, L), kb: [[{ text: 'Открыть и начать', icon: 'rocket', start: `tour_${t.id}` }]] }); }
        if (ch) this.save(t);
      }
      if (t.st === 'live' && t.S && T.due(t.S, now) <= now + 100) { this.step(t, now + 100); this.save(t); }
    }
  }
  private people(t: Tour, m: TMatch): number[] { return this.teams(t.id).filter((x) => m.t.includes(x.id)).flatMap((x) => x.mem.map((y) => y.tg)); }
  /** Opens what may begin now, reminds of the matches with a time, ends the tournament. */
  private step(t: Tour, now: number): void {
    if (!t.S || t.st !== 'live') return;
    const ev: TEvent[] = [];
    for (const m of t.S.ms) if (m.st === 'wait' && m.at && !m.rem && m.t[0] > 0 && m.t[1] > 0 && now >= m.at - T.TOUR.ping) { m.rem = 1; if (now < m.at - MIN) this.dm(this.people(t, m), B.soonText(t, m, this.names(t)), t, 'Открыть матч', m.n); }
    T.pump(t.S, now, ev); this.tell(t, ev);
    if (T.over(t.S)) this.finish(t, now);
  }
  private tell(t: Tour, ev: TEvent[], fix = false): void {
    const S = t.S!, N = this.names(t); let L: Team[] | null = null; const all = () => (L ??= this.teams(t.id)), team = (id: number) => all().find((x) => x.id === id);
    for (const { e, n } of ev) {
      const m = T.byN(S, n)!, sides = [0, 1].map((i) => team(m.t[i]));
      if (e === 'open') sides.forEach((x, i) => { if (x) this.dm([x.cap], B.banText(t, m, N, i as 0 | 1), t, 'Банить карты', n); });
      if (e === 'maps') { const nick = this.h.players([sides[0]?.cap ?? 0])[0]; sides.forEach((x, i) => { if (x) this.dm(x.mem.map((y) => y.tg), B.readyText(t, m, N, i as 0 | 1, nick ? { nick: nick.nick, gid: nick.gid } : null), t, 'Открыть матч', n); }); }
      if (e === 'done') {
        sides.forEach((x, i) => { if (x && !S.out.includes(x.id)) this.dm(x.mem.map((y) => y.tg), B.overText(t, m, N, i as 0 | 1, fix), t, 'Открыть сетку', n); });
        if (m.b !== 'f' || m.tech) this.out({ k: 'hub', html: B.resultPost(t, m, N, fix), kb: [[{ text: 'Открыть сетку', icon: 'trophy', url: B.link(t.id) }]] });
      }
    }
  }
  private finish(t: Tour, now: number): void {
    t.st = 'done'; t.done = now; const top = T.podium(t.S!), L = this.teams(t.id);
    top.forEach((id, i) => { const x = L.find((q) => q.id === id); if (x) this.dm(x.mem.map((m) => m.tg), B.placeText(t, x.name, i + 1), t, 'Открыть сетку'); });
    this.h.card(t.id, 'win', `tour:win:${t.id}:${now}`);
    this.out({ k: 'staff', html: B.winPost(t, top, this.names(t), []) });
  }
}
