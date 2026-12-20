// Hub: the single Durable Object that keeps all Clutch data in its SQLite storage.
// Later it will also hold live lobbies (WebSockets). When the VPS with PostgreSQL
// arrives, these tables move there one to one.
import { DurableObject } from 'cloudflare:workers';
import type { Env } from './worker';
import type { TgUser } from './telegram';

export interface Profile {
  nick: string;
  gid: string;
  device: 'mobile' | 'pc';
  avatar: string | null;
  createdAt: number;
  elo: number;
  played: number; // registered matches; calibration while < 10
  wins: number;
  kills: number;
  deaths: number;
  assists: number;
  hist: MatchHist[]; // last registered matches, newest first
  rank: number | null; // place among calibrated players (null while calibrating)
  ranked: number; // calibrated players in total
  toNext: number | null; // ELO to the next place up
}

export interface MatchHist { id: number; map: string; win: boolean; k: number; a: number; d: number; before: number; after: number; at: number }

type Res<T = Record<string, unknown>> = ({ ok: true } & T) | { ok: false; error: string };

const MAX_AVATAR = 220_000; // data URL of a 256x256 jpeg is ~20-60 KB
const MAX_PROGRESS = 4_000;
const ONLINE_MS = 3 * 60_000; // seen within 3 minutes = online
const MAX_FRIENDS = 100;

export interface PublicPlayer {
  key: string;
  nick: string;
  gid: string;
  device: 'mobile' | 'pc';
  av: boolean;
  fEq: number;
  bEq: number;
  online: boolean;
  seen: number;
  elo: number;
  played: number;
  wins: number;
  kd: string;
}

function nickKey(n: string): string {
  return n.normalize('NFKC').toLowerCase();
}

export function cleanNick(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const n = raw.normalize('NFKC').replace(/\s+/g, ' ').trim();
  const len = [...n].length;
  if (len < 2 || len > 20) return null;
  if (/[\u0000-\u001f\u007f<>]/.test(n)) return null;
  return n;
}

export function cleanGid(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const g = raw.normalize('NFKC').trim();
  return /^[\p{L}\p{N}]{4,16}$/u.test(g) ? g : null;
}

// Keeps only known progress fields with sane values.
export function cleanProgress(raw: unknown): Record<string, unknown> | null {
  if (!raw || typeof raw !== 'object') return null;
  const p = raw as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  const int = (v: unknown, lo: number, hi: number) =>
    typeof v === 'number' && Number.isFinite(v) ? Math.max(lo, Math.min(hi, Math.round(v))) : undefined;
  const arr = (v: unknown, max: number, bool: boolean) =>
    Array.isArray(v) && v.length <= max ? v.map((x) => (bool ? !!x : int(x, 0, 1_000_000) ?? 0)) : undefined;
  const set = (k: string, v: unknown) => { if (v !== undefined) out[k] = v; };
  set('bal', int(p.bal, 0, 1_000_000_000));
  set('sOwn', arr(p.sOwn, 32, false));
  set('fOwn', arr(p.fOwn, 64, true));
  set('bOwn', arr(p.bOwn, 64, true));
  set('fEq', int(p.fEq, -1, 63));
  set('bEq', int(p.bEq, -1, 63));
  set('freeOpen', int(p.freeOpen, 0, 1000));
  set('spins', int(p.spins, 0, 1000));
  return out;
}

export class Hub extends DurableObject<Env> {
  private sql: SqlStorage;

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    ctx.blockConcurrencyWhile(async () => this.migrate());
  }

  private migrate(): void {
    this.sql.exec(`CREATE TABLE IF NOT EXISTS players (
      tg_id INTEGER PRIMARY KEY,
      nick TEXT NOT NULL,
      nick_key TEXT NOT NULL UNIQUE,
      gid TEXT NOT NULL,
      gid_key TEXT NOT NULL UNIQUE,
      device TEXT NOT NULL,
      avatar TEXT,
      progress TEXT,
      tg_username TEXT,
      tg_name TEXT,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL,
      seen_at INTEGER NOT NULL
    )`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS bot_users (
      tg_id INTEGER PRIMARY KEY,
      username TEXT,
      name TEXT,
      started_at INTEGER NOT NULL,
      last_at INTEGER NOT NULL
    )`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS friends (
      a INTEGER NOT NULL,
      b INTEGER NOT NULL,
      created_at INTEGER NOT NULL,
      PRIMARY KEY (a, b)
    )`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS friend_reqs (
      from_id INTEGER NOT NULL,
      to_id INTEGER NOT NULL,
      created_at INTEGER NOT NULL,
      PRIMARY KEY (from_id, to_id)
    )`);
    this.sql.exec('CREATE INDEX IF NOT EXISTS friend_reqs_to ON friend_reqs (to_id)');
    this.sql.exec(`CREATE TABLE IF NOT EXISTS settings (
      k TEXT PRIMARY KEY,
      v TEXT NOT NULL
    )`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS match_reports (
      match_id INTEGER NOT NULL,
      tg_id INTEGER NOT NULL,
      topic_id INTEGER,
      created_at INTEGER NOT NULL,
      PRIMARY KEY (match_id, tg_id)
    )`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS client_errors (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tg_id INTEGER,
      msg TEXT,
      build TEXT,
      ua TEXT,
      at INTEGER NOT NULL
    )`);
    // Rating columns (added after launch).
    const cols = new Set(this.sql.exec('PRAGMA table_info(players)').toArray().map((c) => String(c.name)));
    for (const [c, def] of [['elo', '1000'], ['played', '0'], ['wins', '0'], ['kills', '0'], ['assists', '0'], ['deaths', '0']])
      if (!cols.has(c)) this.sql.exec(`ALTER TABLE players ADD COLUMN ${c} INTEGER NOT NULL DEFAULT ${def}`);
    // One row per match sent to the game-registrars' group.
    this.sql.exec(`CREATE TABLE IF NOT EXISTS matches (
      id INTEGER PRIMARY KEY,
      chat TEXT NOT NULL,
      topic INTEGER NOT NULL,
      msg INTEGER NOT NULL,
      caption TEXT NOT NULL,
      roster TEXT NOT NULL,
      map TEXT,
      file_id TEXT,
      status TEXT NOT NULL,
      taker INTEGER,
      taker_name TEXT,
      tmpl_msg INTEGER,
      stats TEXT,
      winner TEXT,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    )`);
    this.sql.exec('CREATE INDEX IF NOT EXISTS matches_topic ON matches (chat, topic)');
    this.sql.exec(`CREATE TABLE IF NOT EXISTS elo_log (
      match_id INTEGER NOT NULL,
      tg_id INTEGER NOT NULL,
      win INTEGER NOT NULL,
      k INTEGER NOT NULL,
      a INTEGER NOT NULL,
      d INTEGER NOT NULL,
      before INTEGER NOT NULL,
      after INTEGER NOT NULL,
      created_at INTEGER NOT NULL,
      PRIMARY KEY (match_id, tg_id)
    )`);
  }

  private row(tgId: number): Record<string, SqlStorageValue> | null {
    const rows = this.sql.exec('SELECT * FROM players WHERE tg_id = ?', tgId).toArray();
    return rows[0] ?? null;
  }

  private profileOf(r: Record<string, SqlStorageValue>): Profile {
    return {
      nick: String(r.nick),
      gid: String(r.gid),
      device: r.device === 'pc' ? 'pc' : 'mobile',
      avatar: (r.avatar as string | null) ?? null,
      createdAt: Number(r.created_at),
      elo: Number(r.elo ?? 1000),
      played: Number(r.played ?? 0),
      wins: Number(r.wins ?? 0),
      kills: Number(r.kills ?? 0),
      deaths: Number(r.deaths ?? 0),
      assists: Number(r.assists ?? 0),
      hist: this.hist(Number(r.tg_id)),
      ...this.rankOf(Number(r.elo ?? 1000), Number(r.played ?? 0)),
    };
  }

  private rankOf(elo: number, played: number): { rank: number | null; ranked: number; toNext: number | null } {
    const ranked = Number(this.sql.exec('SELECT COUNT(*) AS n FROM players WHERE played >= 10').one().n);
    if (played < 10) return { rank: null, ranked, toNext: null };
    const above = this.sql.exec('SELECT COUNT(*) AS n, MIN(elo) AS next FROM players WHERE played >= 10 AND elo > ?', elo).one();
    return { rank: Number(above.n) + 1, ranked, toNext: above.next == null ? null : Number(above.next) - elo };
  }

  private hist(tgId: number): MatchHist[] {
    return this.sql.exec(`SELECT l.match_id, l.win, l.k, l.a, l.d, l.before, l.after, l.created_at, m.map
      FROM elo_log l LEFT JOIN matches m ON m.id = l.match_id WHERE l.tg_id = ? ORDER BY l.created_at DESC LIMIT 10`, tgId).toArray()
      .map((x) => ({ id: Number(x.match_id), map: String(x.map ?? ''), win: !!Number(x.win), k: Number(x.k), a: Number(x.a), d: Number(x.d), before: Number(x.before), after: Number(x.after), at: Number(x.created_at) }));
  }

  async me(user: TgUser): Promise<Res<{ profile: Profile | null; progress: Record<string, unknown> | null }>> {
    const r = this.row(user.id);
    if (!r) return { ok: true, profile: null, progress: null };
    this.sql.exec('UPDATE players SET seen_at = ?, tg_username = ?, tg_name = ? WHERE tg_id = ?',
      Date.now(), user.username ?? null, tgName(user), user.id);
    let progress: Record<string, unknown> | null = null;
    try { progress = r.progress ? JSON.parse(String(r.progress)) : null; } catch { progress = null; }
    return { ok: true, profile: this.profileOf(r), progress };
  }

  async register(user: TgUser, body: { nick?: unknown; gid?: unknown; device?: unknown }): Promise<Res<{ profile: Profile }>> {
    const nick = cleanNick(body.nick);
    if (!nick) return { ok: false, error: 'bad_nick' };
    const gid = cleanGid(body.gid);
    if (!gid) return { ok: false, error: 'bad_gid' };
    const device = body.device === 'pc' ? 'pc' : body.device === 'mobile' ? 'mobile' : null;
    if (!device) return { ok: false, error: 'bad_device' };
    const nk = nickKey(nick), gk = gid.toLowerCase();
    if (this.sql.exec('SELECT 1 FROM players WHERE nick_key = ? AND tg_id != ?', nk, user.id).toArray().length)
      return { ok: false, error: 'nick_taken' };
    if (this.sql.exec('SELECT 1 FROM players WHERE gid_key = ? AND tg_id != ?', gk, user.id).toArray().length)
      return { ok: false, error: 'gid_taken' };
    const now = Date.now();
    this.sql.exec(
      `INSERT INTO players (tg_id, nick, nick_key, gid, gid_key, device, tg_username, tg_name, created_at, updated_at, seen_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(tg_id) DO UPDATE SET nick = excluded.nick, nick_key = excluded.nick_key, gid = excluded.gid,
         gid_key = excluded.gid_key, device = excluded.device, tg_username = excluded.tg_username,
         tg_name = excluded.tg_name, updated_at = excluded.updated_at, seen_at = excluded.seen_at`,
      user.id, nick, nk, gid, gk, device, user.username ?? null, tgName(user), now, now, now);
    return { ok: true, profile: this.profileOf(this.row(user.id)!) };
  }

  async setAvatar(user: TgUser, av: unknown): Promise<Res> {
    if (typeof av !== 'string' || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(av) || av.length > MAX_AVATAR)
      return { ok: false, error: 'bad_avatar' };
    if (!this.row(user.id)) return { ok: false, error: 'not_registered' };
    this.sql.exec('UPDATE players SET avatar = ?, updated_at = ? WHERE tg_id = ?', av, Date.now(), user.id);
    return { ok: true };
  }

  async setProgress(user: TgUser, raw: unknown): Promise<Res> {
    const p = cleanProgress(raw);
    if (!p) return { ok: false, error: 'bad_progress' };
    const json = JSON.stringify(p);
    if (json.length > MAX_PROGRESS) return { ok: false, error: 'bad_progress' };
    if (!this.row(user.id)) return { ok: false, error: 'not_registered' };
    this.sql.exec('UPDATE players SET progress = ?, updated_at = ? WHERE tg_id = ?', json, Date.now(), user.id);
    return { ok: true };
  }

  async botSeen(user: TgUser): Promise<void> {
    const now = Date.now();
    this.sql.exec(
      `INSERT INTO bot_users (tg_id, username, name, started_at, last_at) VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(tg_id) DO UPDATE SET username = excluded.username, name = excluded.name, last_at = excluded.last_at`,
      user.id, user.username ?? null, tgName(user), now, now);
  }

  async logError(tgId: number | null, msg: string, build: string, ua: string): Promise<void> {
    this.sql.exec('INSERT INTO client_errors (tg_id, msg, build, ua, at) VALUES (?, ?, ?, ?, ?)',
      tgId, msg.slice(0, 600), build.slice(0, 40), ua.slice(0, 200), Date.now());
    this.sql.exec('DELETE FROM client_errors WHERE id <= (SELECT MAX(id) - 300 FROM client_errors)');
  }

  /* ---------- friends ---------- */

  private pub(r: Record<string, SqlStorageValue>): PublicPlayer {
    let prog: Record<string, unknown> = {};
    try { prog = r.progress ? JSON.parse(String(r.progress)) : {}; } catch { prog = {}; }
    const seen = Number(r.seen_at);
    return {
      key: 'u' + r.tg_id,
      nick: String(r.nick),
      gid: String(r.gid),
      device: r.device === 'pc' ? 'pc' : 'mobile',
      av: !!r.avatar,
      fEq: typeof prog.fEq === 'number' ? prog.fEq : -1,
      bEq: typeof prog.bEq === 'number' ? prog.bEq : -1,
      online: Date.now() - seen < ONLINE_MS,
      seen,
      elo: Number(r.elo ?? 1000),
      played: Number(r.played ?? 0),
      wins: Number(r.wins ?? 0),
      kd: kdOf(Number(r.kills ?? 0), Number(r.deaths ?? 0)),
    };
  }

  private players(ids: number[]): PublicPlayer[] {
    if (!ids.length) return [];
    const rows = this.sql.exec(`SELECT tg_id, nick, gid, device, avatar IS NOT NULL AS avatar, progress, seen_at, elo, played, wins, kills, deaths FROM players WHERE tg_id IN (${ids.map(() => '?').join(',')})`, ...ids).toArray();
    return rows.map((r) => this.pub(r));
  }

  async ping(user: TgUser): Promise<void> {
    this.sql.exec('UPDATE players SET seen_at = ? WHERE tg_id = ?', Date.now(), user.id);
  }

  async friends(user: TgUser): Promise<Res<{ friends: PublicPlayer[]; incoming: PublicPlayer[]; outgoing: PublicPlayer[] }>> {
    if (!this.row(user.id)) return { ok: false, error: 'not_registered' };
    this.sql.exec('UPDATE players SET seen_at = ? WHERE tg_id = ?', Date.now(), user.id);
    const col = (q: string) => this.sql.exec(q, user.id).toArray().map((r) => Number(r.id));
    return {
      ok: true,
      friends: this.players(col('SELECT b AS id FROM friends WHERE a = ?')),
      incoming: this.players(col('SELECT from_id AS id FROM friend_reqs WHERE to_id = ? ORDER BY created_at DESC')),
      outgoing: this.players(col('SELECT to_id AS id FROM friend_reqs WHERE from_id = ?')),
    };
  }

  async search(user: TgUser, raw: string): Promise<Res<{ players: PublicPlayer[] }>> {
    const q = String(raw || '').normalize('NFKC').trim().replace(/^#/, '').toLowerCase().slice(0, 24);
    if (q.length < 2) return { ok: true, players: [] };
    const like = q.replace(/[\\%_]/g, (c) => '\\' + c);
    const rows = this.sql.exec(
      `SELECT tg_id, nick, gid, device, avatar IS NOT NULL AS avatar, progress, seen_at, elo, played, wins, kills, deaths FROM players
       WHERE tg_id != ? AND (gid_key = ? OR gid_key LIKE ? ESCAPE '\\' OR nick_key LIKE ? ESCAPE '\\')
       ORDER BY (gid_key = ?) DESC, (nick_key = ?) DESC, (nick_key LIKE ? ESCAPE '\\') DESC, seen_at DESC LIMIT 8`,
      user.id, q, like + '%', '%' + like + '%', q, q, like + '%').toArray();
    return { ok: true, players: rows.map((r) => this.pub(r)) };
  }

  private targetOf(key: unknown): number | null {
    const id = Number(String(key || '').replace(/^u/, ''));
    return Number.isSafeInteger(id) && id > 0 ? id : null;
  }

  /** Sends a request, or makes friends at once if the other side already asked. */
  async friendAdd(user: TgUser, key: unknown): Promise<Res<{ state: 'sent' | 'friends'; notify?: { tgId: number; nick: string } }>> {
    const me = this.row(user.id), to = this.targetOf(key);
    if (!me) return { ok: false, error: 'not_registered' };
    if (!to || to === user.id || !this.row(to)) return { ok: false, error: 'no_player' };
    if (this.sql.exec('SELECT 1 FROM friends WHERE a = ? AND b = ?', user.id, to).toArray().length) return { ok: true, state: 'friends' };
    if (this.sql.exec('SELECT 1 FROM friend_reqs WHERE from_id = ? AND to_id = ?', to, user.id).toArray().length) {
      this.makeFriends(user.id, to);
      return { ok: true, state: 'friends' };
    }
    if (Number(this.sql.exec('SELECT COUNT(*) AS n FROM friends WHERE a = ?', user.id).one().n) >= MAX_FRIENDS) return { ok: false, error: 'friends_full' };
    const fresh = !this.sql.exec('SELECT 1 FROM friend_reqs WHERE from_id = ? AND to_id = ?', user.id, to).toArray().length;
    this.sql.exec('INSERT OR IGNORE INTO friend_reqs (from_id, to_id, created_at) VALUES (?, ?, ?)', user.id, to, Date.now());
    return { ok: true, state: 'sent', notify: fresh ? { tgId: to, nick: String(me.nick) } : undefined };
  }

  private makeFriends(a: number, b: number): void {
    const now = Date.now();
    this.sql.exec('DELETE FROM friend_reqs WHERE (from_id = ? AND to_id = ?) OR (from_id = ? AND to_id = ?)', a, b, b, a);
    this.sql.exec('INSERT OR IGNORE INTO friends (a, b, created_at) VALUES (?, ?, ?)', a, b, now);
    this.sql.exec('INSERT OR IGNORE INTO friends (a, b, created_at) VALUES (?, ?, ?)', b, a, now);
  }

  async friendAccept(user: TgUser, key: unknown): Promise<Res<{ notify?: { tgId: number; nick: string } }>> {
    const from = this.targetOf(key), me = this.row(user.id);
    if (!from || !me) return { ok: false, error: 'no_player' };
    if (!this.sql.exec('SELECT 1 FROM friend_reqs WHERE from_id = ? AND to_id = ?', from, user.id).toArray().length) return { ok: false, error: 'no_request' };
    this.makeFriends(user.id, from);
    return { ok: true, notify: { tgId: from, nick: String(me.nick) } };
  }

  async friendDecline(user: TgUser, key: unknown): Promise<Res> {
    const from = this.targetOf(key);
    if (!from) return { ok: false, error: 'no_player' };
    this.sql.exec('DELETE FROM friend_reqs WHERE from_id = ? AND to_id = ?', from, user.id);
    return { ok: true };
  }

  async friendCancel(user: TgUser, key: unknown): Promise<Res> {
    const to = this.targetOf(key);
    if (!to) return { ok: false, error: 'no_player' };
    this.sql.exec('DELETE FROM friend_reqs WHERE from_id = ? AND to_id = ?', user.id, to);
    return { ok: true };
  }

  async friendRemove(user: TgUser, key: unknown): Promise<Res> {
    const o = this.targetOf(key);
    if (!o) return { ok: false, error: 'no_player' };
    this.sql.exec('DELETE FROM friends WHERE (a = ? AND b = ?) OR (a = ? AND b = ?)', user.id, o, o, user.id);
    return { ok: true };
  }

  async avatarOf(key: string): Promise<string | null> {
    const id = this.targetOf(key);
    if (!id) return null;
    const r = this.sql.exec('SELECT avatar FROM players WHERE tg_id = ?', id).toArray()[0];
    return r && r.avatar ? String(r.avatar) : null;
  }

  /* ---------- settings / match reports ---------- */

  async getSetting(k: string): Promise<string | null> {
    const r = this.sql.exec('SELECT v FROM settings WHERE k = ?', k).toArray()[0];
    return r ? String(r.v) : null;
  }

  async setSetting(k: string, v: string | null): Promise<void> {
    if (v === null) this.sql.exec('DELETE FROM settings WHERE k = ?', k);
    else this.sql.exec('INSERT INTO settings (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v', k, v);
  }

  async reporter(user: TgUser): Promise<{ nick: string; gid: string } | null> {
    const r = this.row(user.id);
    return r ? { nick: String(r.nick), gid: String(r.gid) } : null;
  }

  /** One report per player per match; returns false if this player already sent one. */
  async reportOnce(matchId: number, tgId: number): Promise<boolean> {
    if (this.sql.exec('SELECT 1 FROM match_reports WHERE match_id = ? AND tg_id = ?', matchId, tgId).toArray().length) return false;
    this.sql.exec('INSERT INTO match_reports (match_id, tg_id, created_at) VALUES (?, ?, ?)', matchId, tgId, Date.now());
    return true;
  }

  async reportUndo(matchId: number, tgId: number): Promise<void> {
    this.sql.exec('DELETE FROM match_reports WHERE match_id = ? AND tg_id = ?', matchId, tgId);
  }

  /* ---------- matches and rating ---------- */

  async matchGet(id: number): Promise<MatchRow | null> {
    const r = this.sql.exec('SELECT * FROM matches WHERE id = ?', id).toArray()[0];
    return r ? toMatch(r) : null;
  }

  /** Next match number: 1, 2, 3… for the whole project. */
  async nextMatchNo(): Promise<number> {
    let n = Number((await this.getSetting('match_seq')) || 0);
    do n++; while (this.sql.exec('SELECT 1 FROM matches WHERE id = ?', n).toArray().length || this.sql.exec('SELECT 1 FROM match_reports WHERE match_id = ?', n).toArray().length);
    await this.setSetting('match_seq', String(n));
    return n;
  }

  /** A free match number (test matches are numbered by each player's own app, so they collide). */
  async matchFreeId(want: number): Promise<number> {
    const max = Number(this.sql.exec('SELECT COALESCE(MAX(id), 0) AS n FROM matches').one().n);
    return Math.max(want, max + 1);
  }

  async matchByTopic(chat: string, topic: number): Promise<MatchRow | null> {
    const r = this.sql.exec('SELECT * FROM matches WHERE chat = ? AND topic = ?', chat, topic).toArray()[0];
    return r ? toMatch(r) : null;
  }

  async matchCreate(m: { id: number; chat: string; topic: number; msg: number; caption: string; roster: RosterPlayer[]; map: string; fileId: string | null }): Promise<boolean> {
    if (this.sql.exec('SELECT 1 FROM matches WHERE id = ?', m.id).toArray().length) return false;
    const now = Date.now();
    this.sql.exec('INSERT INTO matches (id, chat, topic, msg, caption, roster, map, file_id, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      m.id, m.chat, m.topic, m.msg, m.caption, JSON.stringify(m.roster), m.map, m.fileId, 'new', now, now);
    return true;
  }

  /** Changes a match only if it is still in one of the given states (so two registrars can't race). */
  async matchUpdate(id: number, from: MatchStatus[], set: Partial<{ status: MatchStatus; taker: number | null; takerName: string | null; tmplMsg: number | null; stats: Record<string, number[]> | null; winner: 'ct' | 't' | null }>): Promise<MatchRow | null> {
    const cur = await this.matchGet(id);
    if (!cur || !from.includes(cur.status)) return null;
    const cols: Record<string, string> = { status: 'status', taker: 'taker', takerName: 'taker_name', tmplMsg: 'tmpl_msg', stats: 'stats', winner: 'winner' };
    const parts: string[] = [], vals: SqlStorageValue[] = [];
    for (const [k, v] of Object.entries(set)) {
      parts.push(cols[k] + ' = ?');
      vals.push(k === 'stats' ? (v === null ? null : JSON.stringify(v)) : (v as SqlStorageValue));
    }
    this.sql.exec(`UPDATE matches SET ${parts.join(', ')}, updated_at = ? WHERE id = ?`, ...vals, Date.now(), id);
    return this.matchGet(id);
  }

  async ratingOf(ids: number[]): Promise<Record<string, { elo: number; played: number; nick: string }>> {
    const out: Record<string, { elo: number; played: number; nick: string }> = {};
    for (const id of ids) {
      const r = this.row(id);
      if (r) out[id] = { elo: Number(r.elo), played: Number(r.played), nick: String(r.nick) };
    }
    return out;
  }

  /** Writes a registered match: ELO, counters and the log used to undo it. */
  async matchApply(id: number, changes: { tg: number; win: boolean; k: number; a: number; d: number; before: number; after: number }[]): Promise<boolean> {
    const cur = await this.matchGet(id);
    if (!cur || cur.status !== 'confirm') return false;
    const now = Date.now();
    this.ctx.storage.transactionSync(() => {
      for (const c of changes) {
        if (!this.row(c.tg)) continue;
        this.sql.exec('UPDATE players SET elo = ?, played = played + 1, wins = wins + ?, kills = kills + ?, assists = assists + ?, deaths = deaths + ? WHERE tg_id = ?',
          c.after, c.win ? 1 : 0, c.k, c.a, c.d, c.tg);
        this.sql.exec('INSERT OR REPLACE INTO elo_log (match_id, tg_id, win, k, a, d, before, after, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
          id, c.tg, c.win ? 1 : 0, c.k, c.a, c.d, c.before, c.after, now);
      }
      this.sql.exec("UPDATE matches SET status = 'done', updated_at = ? WHERE id = ?", now, id);
    });
    return true;
  }

  /** Takes a registered match back: every player gets the ELO change reversed. */
  async matchUndo(id: number): Promise<{ tg: number; delta: number }[] | null> {
    const cur = await this.matchGet(id);
    if (!cur || cur.status !== 'done') return null;
    const logs = this.sql.exec('SELECT * FROM elo_log WHERE match_id = ?', id).toArray();
    const out: { tg: number; delta: number }[] = [];
    this.ctx.storage.transactionSync(() => {
      for (const l of logs) {
        const delta = Number(l.after) - Number(l.before);
        this.sql.exec('UPDATE players SET elo = MAX(100, elo - ?), played = MAX(0, played - 1), wins = MAX(0, wins - ?), kills = MAX(0, kills - ?), assists = MAX(0, assists - ?), deaths = MAX(0, deaths - ?) WHERE tg_id = ?',
          delta, Number(l.win), Number(l.k), Number(l.a), Number(l.d), Number(l.tg_id));
        out.push({ tg: Number(l.tg_id), delta });
      }
      this.sql.exec('DELETE FROM elo_log WHERE match_id = ?', id);
      this.sql.exec("UPDATE matches SET status = 'taken', stats = NULL, winner = NULL, tmpl_msg = NULL, updated_at = ? WHERE id = ?", Date.now(), id);
    });
    return out;
  }

  async stats(): Promise<{ players: number; botUsers: number; errors: number }> {
    const one = (q: string) => Number(this.sql.exec(q).one().n);
    return {
      players: one('SELECT COUNT(*) AS n FROM players'),
      botUsers: one('SELECT COUNT(*) AS n FROM bot_users'),
      errors: one('SELECT COUNT(*) AS n FROM client_errors'),
    };
  }
}

export type MatchStatus = 'new' | 'taken' | 'reg' | 'side' | 'confirm' | 'done';

export interface RosterPlayer {
  key: string; // Telegram id for real players, d1..d9 for demo players
  tg: number | null;
  nick: string;
  side: 'ct' | 't'; // side the player started on
  cap: boolean;
}

export interface MatchRow {
  id: number;
  chat: string;
  topic: number;
  msg: number;
  caption: string;
  roster: RosterPlayer[];
  map: string;
  fileId: string | null;
  status: MatchStatus;
  taker: number | null;
  takerName: string;
  tmplMsg: number | null;
  stats: Record<string, number[]> | null;
  winner: 'ct' | 't' | null;
}

function toMatch(r: Record<string, SqlStorageValue>): MatchRow {
  return {
    id: Number(r.id), chat: String(r.chat), topic: Number(r.topic), msg: Number(r.msg), caption: String(r.caption),
    roster: JSON.parse(String(r.roster)), map: String(r.map ?? ''), fileId: (r.file_id as string | null) ?? null,
    status: String(r.status) as MatchStatus, taker: r.taker == null ? null : Number(r.taker), takerName: String(r.taker_name ?? ''),
    tmplMsg: r.tmpl_msg == null ? null : Number(r.tmpl_msg), stats: r.stats ? JSON.parse(String(r.stats)) : null,
    winner: (r.winner as 'ct' | 't' | null) ?? null,
  };
}

function kdOf(k: number, d: number): string {
  if (!k && !d) return '—';
  return (k / Math.max(1, d)).toFixed(2);
}

function tgName(u: TgUser): string {
  return [u.first_name, u.last_name].filter(Boolean).join(' ').slice(0, 64);
}
