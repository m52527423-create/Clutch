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
}

type Res<T = Record<string, unknown>> = ({ ok: true } & T) | { ok: false; error: string };

const MAX_AVATAR = 220_000; // data URL of a 256x256 jpeg is ~20-60 KB
const MAX_PROGRESS = 4_000;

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
    this.sql.exec(`CREATE TABLE IF NOT EXISTS client_errors (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tg_id INTEGER,
      msg TEXT,
      build TEXT,
      ua TEXT,
      at INTEGER NOT NULL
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
    };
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

  async stats(): Promise<{ players: number; botUsers: number; errors: number }> {
    const one = (q: string) => Number(this.sql.exec(q).one().n);
    return {
      players: one('SELECT COUNT(*) AS n FROM players'),
      botUsers: one('SELECT COUNT(*) AS n FROM bot_users'),
      errors: one('SELECT COUNT(*) AS n FROM client_errors'),
    };
  }
}

function tgName(u: TgUser): string {
  return [u.first_name, u.last_name].filter(Boolean).join(' ').slice(0, 64);
}
