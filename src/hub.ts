// Hub: the single Durable Object that keeps all Clutch data in its SQLite storage.
// Later it will also hold live lobbies (WebSockets). When the VPS with PostgreSQL
// arrives, these tables move there one to one.
import { DurableObject } from 'cloudflare:workers';
import type { Env } from './worker';
import type { TgUser } from './telegram';
import { SITE, passBad, passHash, passSame, rnd, type SiteMeta, type SiteUser } from './site';
import { em, msk, PUNISH_NAME } from './botui';
import { setOwn } from './ownemoji';
import { emojiStep, type EmojiJob } from './emojipack';
import { runBanner, runPost, tgLink, POST_GAP_MS, type PostKind, type CardStats } from './hubposts';
import { ITEMS, isItem, itemsFor, type ItemId } from './shop';
import { ncById, NICK_COLORS } from './nickcolor';
import * as Lv from './live';
import { buildRanked, foundText, inviteText, readyText, achDmText, appHost, draw, type DmTarget } from './hubposts';
import { dm, dmPhoto } from './botui';
import { botApi, waitAsked } from './telegram';
import { logBroadcastDone, logWeek, plainHtml, postPicks, staffSend, type PickRow } from './staff';
import { CLAN, cleanTag, cleanClanName, cleanDescr, cleanColor, clanCode, clanHelps, clanKey, type ClanBrief, type ClanInv, type ClanWork } from './clans';
import { WEEK, WEEK_STEPS, dayOf, postWeek, weekDates, weekDm, weekKey, weekOut, weekPage, weekSoon, weekStart, type WeekData } from './weekly';
import type { WeekFace } from './weekcard';
import { Cool, FLOOD, LIVE_RULE, ruleOf, secs, TURNS } from './guard';
import { BANNERS_TOTAL, LEVEL_ALL, LEVEL_TEN, LEVEL_SET, levelBanner, isLevelBanner, achList, PATCHES, longestRun, mskDayNo, mskHour, type AchStats, type AchState, type AchItem } from './ach';
import { mapSlug, mvpOf, ratingOf as cardRating } from './cards';
import { AB, AB_DAY, AB_PAUSE, coverOf, packOf, readAnim, readUpload, stillOf, writeAnim, type BannerJob } from './abanner';
import { levelOf, CALIB_MATCHES, START_ELO } from './elo';
import { cleanNick, nickKey, nickProblem, skeleton } from './names';
import { regSweep } from './matchreg';
import { PAINT_GAP, paintDrop, type Airdrop } from './airdrop';
import { CHECK_WHY, CK, checkBanText, checkStep, checkSweep, postSignal, type Check, type CheckCard, type CheckJob, type CheckMe, type CheckPatch, type CheckSt, type CheckVerdict } from './anticheat';
import { VOICE, dropVoice, makeVoice, voiceText, type Side, type VoiceData, type VoiceMode } from './voice';
import { DC_ERR, addLink, fatal, findServer, type DcServer } from './discord';
import { Tours, type TourHost, type Who } from './tourhub';
import { postTour, sendTour } from './tourbot';
import type { CardTour } from './tourcard';
import { podium } from './tour';
import { HELLO, HELLO_SIZE, dropLine, giveRole, headCount, helloCard, helloSetup, postHello, type HelloCfg, type HelloCheck, type Join } from './hello';
import { QUAL, DAY, stdFrom, stdOk, type League, type QualProfile, type QualStd } from './qual';
import { C as CAT, SPIN_FREE_MS, THEMES, rollCase, WCASE, rollWheel, dailyReward, mergeCfg, validateCfg, defaultCfg, cleanReward, rewardText, itemName, goneFrame, VOUCHERS, type Drop, type EconCfg, type Reward, PREM, premCfg } from './econ';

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
  hist: MatchHist[];
  chart?: [number, number][];
  maps?: { m: string; n: number; w: number; k: number; d: number }[]; // last registered matches, newest first
  rank: number | null; // place among calibrated players (null while calibrating)
  ranked: number; // calibrated players in total
  toNext: number | null; // ELO to the next place up
  sp: number; // matches counted in K/D, AVG and winrate (since the last paid stats reset)
  nc: string; // gradient nick shown now ('' = plain)
  ncSel: string; // last chosen gradient, kept after the term ends
  ncUntil: number; // end of the paid term (0 = never bought)
  st: Statuses;
  q?: QualProfile | null; // the Qual League, while the player is in it
}

/** Player statuses given by the staff. FPL is for good and opens QUAL by itself; QUAL and Premium have a term (0 = none). */
export interface Statuses { vs: string; fpl: boolean; ql: number; pr: number; nc: string; v: boolean; y: string; t: string }
export const STATUS_NAME: Record<string, string> = { f: 'FPL', q: 'QUAL', p: 'Premium', v: 'Verification', y: 'YouTube', t: 'TikTok' };

export interface EconState {
  /** spins: all the player can use now (stored ones + the free one); spinIn: ms until the next free one, 0 = it is ready. */
  bal: number; spins: number; spinIn: number; freeOpen: number; keys: number[]; tOwn: boolean[]; vouch: Record<string, number>; fOwn: boolean[]; bOwn: boolean[]; sOwn: number[];
  inv: { id: number; idx: number; src: string; at: number; status: string; legacy: boolean }[];
  daily: { n: number; claimed: boolean };
}
const mskDay = (ts: number) => new Date(ts + 3 * 3600_000).toISOString().slice(0, 10);

const ncName = (id: string) => ncById(id)?.name ?? id;
/** A line of the weekly case in words. */
function weekPrize(i: number): string {
  const [k, v] = WCASE.prizes[i];
  return k === 'coin' ? `${v} монет` : k === 'prem' ? `Premium на ${v} дней` : k === 'nc' ? `цветной ник на ${v} дней` : k === 'case' ? 'ещё одно открытие' : itemName(k, v);
}
/** Human list of what changed in the settings («Кейс Gold: 25000 → 30000»). */
function cfgDiff(a: EconCfg, b: EconCfg): string[] {
  const out: string[] = [];
  const RAR: Record<string, string> = { common: 'обычная', rare: 'редкая', epic: 'эпическая', legend: 'легендарная' };
  a.week.forEach((v, i) => { if (v !== b.week[i]) out.push(`Кейс недели, ${weekPrize(i)}: ${v}% → ${b.week[i]}%`); });
  a.cases.forEach((v, i) => { if (v !== b.cases[i] && i !== WCASE.case) out.push(`Кейс ${CAT.cases[i][1]}: ${v} → ${b.cases[i]}`); });
  a.themes.forEach((v, i) => { if (v !== b.themes[i]) out.push(`Цвет «${THEMES[i][1]}»: ${v} → ${b.themes[i]}`); });
  a.frames.forEach((v, i) => { if (v !== b.frames[i] && i !== CAT.premFrame && i !== WCASE.frame && !goneFrame(i)) out.push(`Рамка «${CAT.frames[i][0]}»: ${v} → ${b.frames[i]}`); });
  a.banners.forEach((v, i) => { if (v !== b.banners[i]) out.push(`Баннер «${CAT.banners[i][0]}»: ${v} → ${b.banners[i]}`); });
  for (const k of Object.keys(a.weights) as (keyof EconCfg['weights'])[]) if (a.weights[k] !== b.weights[k]) out.push(`Шанс (${RAR[k]}): ${a.weights[k]}% → ${b.weights[k]}%`);
  a.daily.forEach((v, i) => { if (v !== b.daily[i]) out.push(`Награда дня ${i + 1}: ${v} → ${b.daily[i]}`); });
  const SV: Record<string, string> = { nick: 'Смена ника', nc30: 'Цветной ник 30 дн.', nc90: 'Цветной ник 90 дн.', unwarn: 'Снятие варна', reset: 'Сброс статы', pr30: 'Premium 30 дн.', pr90: 'Premium 90 дн.', pr180: 'Premium 180 дн.', ql30: 'QUAL Лига' };
  for (const k of Object.keys(a.stars) as (keyof EconCfg['stars'])[]) if (a.stars[k] !== b.stars[k]) out.push(`${SV[k]}: ${a.stars[k]}⭐ → ${b.stars[k]}⭐`);
  a.packs.forEach((p, i) => { const q = b.packs[i]; if (p[0] !== q[0] || p[1] !== q[1]) out.push(`Пакет ${i + 1}: ${p[0]} за ${p[1]}⭐ → ${q[0]} за ${q[1]}⭐`); });
  if (a.dupCoins !== b.dupCoins) out.push(`Монет за повтор: ${a.dupCoins} → ${b.dupCoins}`);
  if (a.startBal !== b.startBal) out.push(`Стартовый баланс: ${a.startBal} → ${b.startBal}`);
  if (a.matchCoins !== b.matchCoins) out.push(`Монет за матч: ${a.matchCoins} → ${b.matchCoins}`);
  if (a.killCoins !== b.killCoins) out.push(`Монет за килл: ${a.killCoins} → ${b.killCoins}`);
  if (a.weekP !== b.weekP) out.push(`Игроку недели: ${a.weekP} → ${b.weekP}`);
  if (a.weekT !== b.weekT) out.push(`Каждому из пати недели: ${a.weekT} → ${b.weekT}`);
  return out;
}

export interface MatchHist { id: number; map: string; win: boolean; k: number; a: number; d: number; before: number; after: number; at: number; cal: boolean }

/** An answer that goes to the app as it is. */
export type Json = Record<string, unknown>;
type Res<T = Record<string, unknown>> = ({ ok: true } & T) | { ok: false; error: string; wait?: number };

const MAX_AVATAR = 220_000; // data URL of a 256x256 jpeg is ~20-60 KB
const MAX_PROGRESS = 4_000;
const ONLINE_MS = 3 * 60_000; // seen within 3 minutes = online
const MAX_FRIENDS = 100, MAX_INCOMING = 200;
const REQ_HOUR = 30, REQ_DM_MS = 86_400_000; // friend requests: 30 an hour; the bot writes about the same player once a day
const WINS_QUEUE = 20; // case drops waiting for the group: the oldest give way
const TICKETS_OPEN = 3; // own tickets still waiting for the staff's answer
export const WARN_LIMIT = 3; // 3/3 warns → automatic mute (no matches)
const AUTO_MUTE_MS = 2 * 3600_000;
export const SYSTEM_NICK = 'System (Bot)';

/** Coins for an invited friend, paid once when the friend has played this many matches. */
const REF_COINS = 2000, REF_MATCHES = 10;
export const REPORT_REASONS: Record<string, string> = { cheat: 'Читы (п. 2.3)', ruin: 'Руин игры (п. 3.3)', noshow: 'Не зашёл в лобби (п. 3.1)', toxic: 'Оскорбления (п. 5.1)', other: 'Другое' };
/** How long after a match its players can complain about each other from its page. */
export const REPORT_DAYS = 7;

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
  sp: number;
  kd: string;
  nc: string;
  ct?: string; // clan tag
  cc?: string; // clan tag colour
  vs: string; // statuses shown by the nick: letters of f (FPL), q (QUAL), p (Premium); badges s (staff), v (verified), y (YouTube), t (TikTok)
  yt?: string; // channel links behind the badges
  tt?: string;
  pt?: string; // patches (letters), only on the player's page
  bn?: boolean; // the account is blocked now
}

// Stats shown after a paid reset count from the moment of the reset; the match count stays whole.
const spOf = (r: Record<string, SqlStorageValue>) => Math.max(0, Number(r.played ?? 0) - Number(r.base_played ?? 0));
const winsOf = (r: Record<string, SqlStorageValue>) => Math.max(0, Number(r.wins ?? 0) - Number(r.base_wins ?? 0));
/** The gradient of the nick: the one bought on its own while its term runs, else the one picked for Premium. */
const ncPaid = (r: Record<string, SqlStorageValue>) => Number(r.nc_until ?? 0) > Date.now();
const ncOf = (r: Record<string, SqlStorageValue>) => (ncPaid(r) ? (ncById(r.nc) ? String(r.nc) : '') : Number(r.st_pr ?? 0) > Date.now() && ncById(r.pr_nc) ? String(r.pr_nc) : '');
/** Statuses given by the staff or bought: f FPL, q QUAL, p Premium. The badges (s staff, v verified, y YouTube, t TikTok) are added by Hub.vs. */
const premOn = (r: Record<string, SqlStorageValue>) => Number(r.st_pr ?? 0) > Date.now();
const qualOn = (r: Record<string, SqlStorageValue>) => !!Number(r.st_fpl ?? 0) || Number(r.st_ql ?? 0) > Date.now();
const vsBase = (r: Record<string, SqlStorageValue>) => { const f = !!Number(r.st_fpl ?? 0); return (f ? 'f' : '') + (f || Number(r.st_ql ?? 0) > Date.now() ? 'q' : '') + (premOn(r) ? 'p' : '') + (Number(r.st_v ?? 0) ? 'v' : '') + (r.st_yt ? 'y' : '') + (r.st_tt ? 't' : ''); };
const escHtml = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function cleanGid(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const g = raw.normalize('NFKC').trim();
  return /^[\p{L}\p{N}]{4,16}$/u.test(g) && new Set(g.toLowerCase()).size > 1 ? g : null; // «000000» is nobody's id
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
  set('bOwn', arr(p.bOwn, 512, true));
  set('fEq', int(p.fEq, -1, 63));
  set('bEq', int(p.bEq, -1, 1e9)); // AB + id = an animated banner
  set('tEq', int(p.tEq, 0, 63));
  set('freeOpen', int(p.freeOpen, 0, 1000));
  set('spins', int(p.spins, 0, 1000));
  return out;
}

export class Hub extends DurableObject<Env> {
  private sql: SqlStorage;

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    ctx.blockConcurrencyWhile(async () => { this.migrate(); await this.armAlarm(); }); // a clock set by a new version (the week's results) starts without waiting for anybody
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
    for (const [c, def] of [['prefs', 'TEXT'], ['ref_by', 'INTEGER'], ['daily_at', 'TEXT']])
      if (!cols.has(c)) this.sql.exec(`ALTER TABLE players ADD COLUMN ${c} ${def}`);
    const bcols = new Set(this.sql.exec('PRAGMA table_info(bot_users)').toArray().map((c) => String(c.name)));
    if (!bcols.has('ref')) this.sql.exec('ALTER TABLE bot_users ADD COLUMN ref INTEGER');
    this.sql.exec(`CREATE TABLE IF NOT EXISTS roles (tg_id INTEGER PRIMARY KEY, role TEXT NOT NULL, by INTEGER, at INTEGER NOT NULL)`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS punishments (
      id INTEGER PRIMARY KEY AUTOINCREMENT, tg_id INTEGER NOT NULL, type TEXT NOT NULL, reason TEXT NOT NULL,
      until INTEGER, by INTEGER, by_nick TEXT, at INTEGER NOT NULL, lifted_at INTEGER, lifted_by TEXT)`);
    this.sql.exec('CREATE INDEX IF NOT EXISTS punish_tg ON punishments (tg_id)');
    this.sql.exec(`CREATE TABLE IF NOT EXISTS notifs (
      id INTEGER PRIMARY KEY AUTOINCREMENT, tg_id INTEGER NOT NULL, kind TEXT NOT NULL, title TEXT NOT NULL, body TEXT, at INTEGER NOT NULL, read INTEGER NOT NULL DEFAULT 0)`);
    this.sql.exec('CREATE INDEX IF NOT EXISTS notifs_tg ON notifs (tg_id, id)');
    this.sql.exec(`CREATE TABLE IF NOT EXISTS tickets (
      id INTEGER PRIMARY KEY AUTOINCREMENT, tg_id INTEGER NOT NULL, topic TEXT NOT NULL, match_id INTEGER, status TEXT NOT NULL, at INTEGER NOT NULL, updated INTEGER NOT NULL)`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS ticket_msgs (
      id INTEGER PRIMARY KEY AUTOINCREMENT, ticket_id INTEGER NOT NULL, tg_id INTEGER NOT NULL, staff INTEGER NOT NULL, text TEXT NOT NULL, at INTEGER NOT NULL)`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS admin_log (
      id INTEGER PRIMARY KEY AUTOINCREMENT, by INTEGER NOT NULL, by_nick TEXT, action TEXT NOT NULL, target INTEGER, details TEXT, at INTEGER NOT NULL)`);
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
    // Final score [winners, losers], read from the screenshot and checked by the registrar.
    const mcols = new Set(this.sql.exec('PRAGMA table_info(matches)').toArray().map((c) => String(c.name)));
    if (!mcols.has('score')) this.sql.exec('ALTER TABLE matches ADD COLUMN score TEXT');
    // Match numbers handed out by match/new, so only the player who got a number can post its Ranked card.
    this.sql.exec('CREATE TABLE IF NOT EXISTS match_issued (id INTEGER PRIMARY KEY, tg_id INTEGER NOT NULL, at INTEGER NOT NULL)');
    // Cards for the public group: a queue worked off by the alarm, and what was posted (to delete on undo).
    this.sql.exec('CREATE TABLE IF NOT EXISTS post_queue (id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, data TEXT NOT NULL, key TEXT, tries INTEGER NOT NULL DEFAULT 0, at INTEGER NOT NULL)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS hub_posts (key TEXT PRIMARY KEY, chat TEXT, msg INTEGER, at INTEGER NOT NULL)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS post_log (id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, ok INTEGER NOT NULL, info TEXT, link TEXT, at INTEGER NOT NULL)');
    // Paid services: gradient nick term, stats reset offsets, Stars orders.
    const pcols = new Set(this.sql.exec('PRAGMA table_info(players)').toArray().map((c) => String(c.name)));
    for (const [c, def] of [['nc', 'TEXT'], ['nc_until', 'INTEGER NOT NULL DEFAULT 0'], ['base_played', 'INTEGER NOT NULL DEFAULT 0'], ['base_wins', 'INTEGER NOT NULL DEFAULT 0'],
      ['st_fpl', 'INTEGER NOT NULL DEFAULT 0'], ['st_ql', 'INTEGER NOT NULL DEFAULT 0'], ['st_pr', 'INTEGER NOT NULL DEFAULT 0'],
      ['st_v', 'INTEGER NOT NULL DEFAULT 0'], ['st_yt', 'TEXT'], ['st_tt', 'TEXT'], ['pr_nc', 'TEXT'], ['pr_day', 'TEXT'], ['wk', "TEXT NOT NULL DEFAULT ''"]])
      if (!pcols.has(c)) this.sql.exec(`ALTER TABLE players ADD COLUMN ${c} ${def}`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT, tg_id INTEGER NOT NULL, item TEXT NOT NULL, arg TEXT, stars INTEGER NOT NULL,
      status TEXT NOT NULL, charge TEXT, note TEXT, at INTEGER NOT NULL, paid_at INTEGER)`);
    this.sql.exec('CREATE INDEX IF NOT EXISTS orders_tg ON orders (tg_id, id)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS once_keys (k TEXT PRIMARY KEY, at INTEGER NOT NULL)');
    // Economy on the server: coins, spins, free case opens, the daily cycle; frames, banners and skins as items.
    const ecols = new Set(this.sql.exec('PRAGMA table_info(players)').toArray().map((c) => String(c.name)));
    for (const c of ['bal', 'spins', 'free_open', 'daily_n', 'econ_init', 'spin_at'])
      if (!ecols.has(c)) this.sql.exec(`ALTER TABLE players ADD COLUMN ${c} INTEGER NOT NULL DEFAULT 0`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT, tg_id INTEGER NOT NULL, kind TEXT NOT NULL, idx INTEGER NOT NULL, src TEXT,
      legacy INTEGER NOT NULL DEFAULT 0, status TEXT NOT NULL DEFAULT 'own', at INTEGER NOT NULL,
      done_at INTEGER, done_by TEXT, pay_chat TEXT, pay_msg INTEGER)`);
    this.sql.exec('CREATE INDEX IF NOT EXISTS items_tg ON items (tg_id, kind)');
    // Free opens of any case (promo codes, admin), free service uses («купоны»).
    const xcols = new Set(this.sql.exec('PRAGMA table_info(players)').toArray().map((c) => String(c.name)));
    for (const c of ['ckeys', 'vouch']) if (!xcols.has(c)) this.sql.exec(`ALTER TABLE players ADD COLUMN ${c} TEXT`);
    // Promo codes and who used them; failed attempts (brute-force guard).
    this.sql.exec(`CREATE TABLE IF NOT EXISTS promos (
      id INTEGER PRIMARY KEY AUTOINCREMENT, code TEXT NOT NULL UNIQUE, rewards TEXT NOT NULL, max_uses INTEGER, used INTEGER NOT NULL DEFAULT 0,
      until INTEGER, active INTEGER NOT NULL DEFAULT 1, by INTEGER, by_nick TEXT, at INTEGER NOT NULL)`);
    this.sql.exec('CREATE TABLE IF NOT EXISTS promo_uses (promo_id INTEGER NOT NULL, tg_id INTEGER NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (promo_id, tg_id))');
    this.sql.exec('CREATE TABLE IF NOT EXISTS promo_fails (tg_id INTEGER NOT NULL, at INTEGER NOT NULL)');
    // Airdrops in the group's chat (airdrop.ts): paint = when the caption has to be redrawn, painted = when it was.
    this.sql.exec(`CREATE TABLE IF NOT EXISTS airdrops (
      id INTEGER PRIMARY KEY AUTOINCREMENT, rewards TEXT NOT NULL, max_uses INTEGER NOT NULL, used INTEGER NOT NULL DEFAULT 0, st TEXT NOT NULL DEFAULT 'new',
      chat TEXT, msg INTEGER, by INTEGER, by_nick TEXT, at INTEGER NOT NULL, done_at INTEGER, paint INTEGER, painted INTEGER NOT NULL DEFAULT 0)`);
    this.sql.exec('CREATE TABLE IF NOT EXISTS airdrop_uses (drop_id INTEGER NOT NULL, tg_id INTEGER NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (drop_id, tg_id))');
    // «Игрок недели» and «Пати недели» (weekly.ts): what was counted, the lying pictures until they are posted, where the post is. players.wk = the badge ('w' player, 'u' party).
    this.sql.exec('CREATE TABLE IF NOT EXISTS weeks (key TEXT PRIMARY KEY, data TEXT NOT NULL, at INTEGER NOT NULL, img0 BLOB, img1 BLOB, chat TEXT, msg INTEGER)');
    if (!this.sql.exec("SELECT 1 FROM settings WHERE k = 'week_next'").toArray().length) this.sql.exec("INSERT INTO settings (k, v) VALUES ('week_next', ?)", String(weekStart(Date.now()))); // the first week that counts
    // Every change of coins and items (player history in the admin panel, statistics).
    this.sql.exec('CREATE TABLE IF NOT EXISTS econ_log (id INTEGER PRIMARY KEY AUTOINCREMENT, tg_id INTEGER NOT NULL, kind TEXT NOT NULL, coins INTEGER NOT NULL DEFAULT 0, detail TEXT, at INTEGER NOT NULL)');
    this.sql.exec('CREATE INDEX IF NOT EXISTS econ_log_tg ON econ_log (tg_id, id)');
    this.sql.exec('CREATE INDEX IF NOT EXISTS econ_log_at ON econ_log (at)');
    // Who opened the app on which day (МСК), for «активные игроки».
    this.sql.exec('CREATE TABLE IF NOT EXISTS activity (day TEXT NOT NULL, tg_id INTEGER NOT NULL, PRIMARY KEY (day, tg_id))');
    this.clanSchema();
    this.sql.exec('CREATE TABLE IF NOT EXISTS live_kv (k TEXT PRIMARY KEY, v TEXT NOT NULL)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS voices (match_id INTEGER PRIMARY KEY, st TEXT NOT NULL, data TEXT NOT NULL, tries INTEGER NOT NULL DEFAULT 0, next_at INTEGER NOT NULL DEFAULT 0, kill_at INTEGER, err TEXT, at INTEGER NOT NULL)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS dc_joins (msg TEXT PRIMARY KEY, id TEXT NOT NULL, nick TEXT NOT NULL, av TEXT NOT NULL, role INTEGER NOT NULL DEFAULT 0, post INTEGER NOT NULL DEFAULT 0, tries INTEGER NOT NULL DEFAULT 0, next_at INTEGER NOT NULL DEFAULT 0, at INTEGER NOT NULL)');
    // Achievements: what was claimed; who hosted, captained or came as a party in a live match.
    this.sql.exec('CREATE TABLE IF NOT EXISTS ach_claims (tg_id INTEGER NOT NULL, id TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (tg_id, id))');
    this.sql.exec('CREATE TABLE IF NOT EXISTS match_meta (match_id INTEGER NOT NULL, tg_id INTEGER NOT NULL, host INTEGER NOT NULL DEFAULT 0, cap INTEGER NOT NULL DEFAULT 0, party INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (match_id, tg_id))');
    this.sql.exec('CREATE INDEX IF NOT EXISTS elo_log_tg ON elo_log (tg_id, created_at)');
    const acols = new Set(this.sql.exec('PRAGMA table_info(players)').toArray().map((c) => String(c.name)));
    if (!acols.has('ach_maxelo')) this.sql.exec('ALTER TABLE players ADD COLUMN ach_maxelo INTEGER NOT NULL DEFAULT 0'); // best ELO after calibration (levels reached)
    if (!acols.has('ach_seeded')) this.sql.exec('ALTER TABLE players ADD COLUMN ach_seeded INTEGER NOT NULL DEFAULT 0'); // what was done before the bot's messages: marked once, silently
    this.sql.exec('CREATE TABLE IF NOT EXISTS match_shots (match_id INTEGER NOT NULL, n INTEGER NOT NULL, tg_id INTEGER, file_id TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (match_id, n))');
    if (!acols.has('ref_paid')) this.sql.exec('ALTER TABLE players ADD COLUMN ref_paid INTEGER NOT NULL DEFAULT 0'); // the inviter got the coins for this player
    this.sql.exec('CREATE TABLE IF NOT EXISTS chat_imgs (id TEXT PRIMARY KEY, match_id INTEGER NOT NULL, tg_id INTEGER NOT NULL, data TEXT NOT NULL, at INTEGER NOT NULL)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS match_skips (match_id INTEGER NOT NULL, tg_id INTEGER NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (match_id, tg_id))');
    this.sql.exec('CREATE TABLE IF NOT EXISTS inv_log (from_id INTEGER NOT NULL, to_id INTEGER NOT NULL, at INTEGER NOT NULL, dm INTEGER NOT NULL DEFAULT 0, no INTEGER NOT NULL DEFAULT 0)');
    this.sql.exec('CREATE INDEX IF NOT EXISTS inv_log_from ON inv_log (from_id, at)');
    const mc = new Set(this.sql.exec('PRAGMA table_info(matches)').toArray().map((c) => String(c.name)));
    if (!mc.has('cancelled')) this.sql.exec('ALTER TABLE matches ADD COLUMN cancelled INTEGER NOT NULL DEFAULT 0'); // the players voted the game off (7/10)
    if (!this.sql.exec('PRAGMA table_info(elo_log)').toArray().some((c) => c.name === 'coins')) this.sql.exec('ALTER TABLE elo_log ADD COLUMN coins INTEGER NOT NULL DEFAULT 0');
    // The Qual League: its own ELO and counters, the term of the standard, the league of every match.
    const qcols = new Set(this.sql.exec('PRAGMA table_info(players)').toArray().map((c) => String(c.name)));
    for (const [c, def] of [['q_elo', 1000], ['q_played', 0], ['q_wins', 0], ['q_kills', 0], ['q_assists', 0], ['q_deaths', 0], ['ql_from', 0], ['ql_end', 0], ['ql_warn', 0]] as const)
      if (!qcols.has(c)) this.sql.exec(`ALTER TABLE players ADD COLUMN ${c} INTEGER NOT NULL DEFAULT ${def}`);
    if (!this.sql.exec('PRAGMA table_info(matches)').toArray().some((c) => c.name === 'lg')) this.sql.exec("ALTER TABLE matches ADD COLUMN lg TEXT NOT NULL DEFAULT ''");
    const lcols = new Set(this.sql.exec('PRAGMA table_info(elo_log)').toArray().map((c) => String(c.name)));
    if (!lcols.has('lg')) this.sql.exec("ALTER TABLE elo_log ADD COLUMN lg TEXT NOT NULL DEFAULT ''");
    if (!lcols.has('rt')) this.sql.exec('ALTER TABLE elo_log ADD COLUMN rt REAL'); // rating of the player in the match
    // QUAL given before the league opened: the standard starts counting now
    this.sql.exec('UPDATE players SET ql_from = ?, ql_end = st_ql WHERE st_ql > ? AND ql_end = 0', Date.now(), Date.now());
    this.sql.exec('CREATE TABLE IF NOT EXISTS ach_seen (tg_id INTEGER NOT NULL, id TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (tg_id, id))');
    // Every match from the moment its room opens: st live → cancel (voted off) / noshot (nobody sent a screenshot). With a screenshot the row in «matches» tells the rest.
    this.sql.exec("CREATE TABLE IF NOT EXISTS mlog (id INTEGER PRIMARY KEY, lg TEXT NOT NULL DEFAULT '', map TEXT, roster TEXT NOT NULL, st TEXT NOT NULL, note TEXT, at INTEGER NOT NULL)");
    this.sql.exec('CREATE INDEX IF NOT EXISTS match_meta_tg ON match_meta (tg_id, match_id)');
    // Animated banners (abanner.ts): one a player, a new upload has a new number; ab_meta = uploads today, no uploads until
    this.sql.exec('CREATE TABLE IF NOT EXISTS abanners (id INTEGER PRIMARY KEY AUTOINCREMENT, tg_id INTEGER NOT NULL, data BLOB NOT NULL, still BLOB NOT NULL, ms INTEGER NOT NULL, at INTEGER NOT NULL, mini BLOB)');
    if (!this.sql.exec('PRAGMA table_info(abanners)').toArray().some((c) => c.name === 'mini')) this.sql.exec('ALTER TABLE abanners ADD COLUMN mini BLOB'); // the light copy for lists
    this.sql.exec('CREATE INDEX IF NOT EXISTS abanners_tg ON abanners (tg_id)');
    this.sql.exec("CREATE TABLE IF NOT EXISTS ab_meta (tg_id INTEGER PRIMARY KEY, day TEXT NOT NULL DEFAULT '', n INTEGER NOT NULL DEFAULT 0, off_until INTEGER NOT NULL DEFAULT 0)");
    // Screenshots a registrar turned down: their sender may send another one.
    this.sql.exec('CREATE TABLE IF NOT EXISTS match_rej (match_id INTEGER NOT NULL, tg_id INTEGER NOT NULL, why TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (match_id, tg_id))');
    const m2 = new Set(this.sql.exec('PRAGMA table_info(matches)').toArray().map((c) => String(c.name)));
    for (const [c, def] of [['sender', 'INTEGER'], ['rem', 'INTEGER NOT NULL DEFAULT 0'], ['fwait', 'INTEGER NOT NULL DEFAULT 0']] as const) if (!m2.has(c)) this.sql.exec(`ALTER TABLE matches ADD COLUMN ${c} ${def}`);
    // Bot messages held back by Telegram's limits (staff logs), and broadcasts worked off by the alarm.
    this.sql.exec("CREATE TABLE IF NOT EXISTS tgq (id INTEGER PRIMARY KEY AUTOINCREMENT, chat TEXT NOT NULL, method TEXT NOT NULL, body TEXT NOT NULL, after TEXT NOT NULL DEFAULT '', tries INTEGER NOT NULL DEFAULT 0, at INTEGER NOT NULL, due INTEGER NOT NULL)");
    this.sql.exec('CREATE TABLE IF NOT EXISTS bcasts (id INTEGER PRIMARY KEY AUTOINCREMENT, text TEXT NOT NULL, host TEXT NOT NULL, by_nick TEXT, total INTEGER NOT NULL, sent INTEGER NOT NULL DEFAULT 0, failed INTEGER NOT NULL DEFAULT 0, cur INTEGER NOT NULL DEFAULT 0, at INTEGER NOT NULL, done_at INTEGER)');
    // Players blocked by players, and the friend requests of the last day.
    // The site in a browser (site.ts): logins that wait for the bot, open sessions, passwords, wrong passwords by address.
    this.sql.exec("CREATE TABLE IF NOT EXISTS site_login (id TEXT PRIMARY KEY, key TEXT NOT NULL, num INTEGER NOT NULL, nums TEXT NOT NULL, ua TEXT NOT NULL, place TEXT NOT NULL, st TEXT NOT NULL DEFAULT 'w', at INTEGER NOT NULL, tg_id INTEGER, usr TEXT)");
    this.sql.exec('CREATE TABLE IF NOT EXISTS site_sess (sid TEXT PRIMARY KEY, tg_id INTEGER NOT NULL, usr TEXT NOT NULL, ua TEXT NOT NULL, place TEXT NOT NULL, via TEXT NOT NULL, at INTEGER NOT NULL, seen INTEGER NOT NULL)');
    this.sql.exec('CREATE INDEX IF NOT EXISTS site_sess_tg ON site_sess (tg_id)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS site_pass (tg_id INTEGER PRIMARY KEY, salt TEXT NOT NULL, hash TEXT NOT NULL, at INTEGER NOT NULL, fails INTEGER NOT NULL DEFAULT 0, till INTEGER NOT NULL DEFAULT 0)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS site_fail (k TEXT NOT NULL, at INTEGER NOT NULL)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS blocks (a INTEGER NOT NULL, b INTEGER NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (a, b))');
    this.sql.exec('CREATE TABLE IF NOT EXISTS turns (k TEXT PRIMARY KEY, day TEXT NOT NULL, n INTEGER NOT NULL, at INTEGER NOT NULL)'); // avatars and banners: the last change and how many today (guard.ts TURNS)
    this.sql.exec('CREATE TABLE IF NOT EXISTS req_log (from_id INTEGER NOT NULL, to_id INTEGER NOT NULL, at INTEGER NOT NULL, dm INTEGER NOT NULL DEFAULT 0)');
    this.sql.exec('CREATE INDEX IF NOT EXISTS req_log_from ON req_log (from_id, at)');
    // Anti-cheat: checks by a call, the bot's messages about them in the staff topic, complaints about cheats, ELO given back after a cheater.
    this.sql.exec(`CREATE TABLE IF NOT EXISTS checks (id INTEGER PRIMARY KEY AUTOINCREMENT, tg_id INTEGER NOT NULL, st TEXT NOT NULL, by_id INTEGER, by_nick TEXT, by_user TEXT, why TEXT NOT NULL, note TEXT, match_id INTEGER, at INTEGER NOT NULL,
      sent_at INTEGER, seen_at INTEGER, due INTEGER NOT NULL DEFAULT 0, warned INTEGER NOT NULL DEFAULT 0, ready_at INTEGER, taker INTEGER, taker_nick TEXT, taker_user TEXT, link TEXT, call_at INTEGER, later INTEGER NOT NULL DEFAULT 0, ask INTEGER NOT NULL DEFAULT 0,
      joined INTEGER, chat TEXT, msg INTEGER, proof TEXT, ban_id INTEGER, nodm INTEGER NOT NULL DEFAULT 0, verdict TEXT, done_at INTEGER, done_by TEXT)`);
    this.sql.exec('CREATE INDEX IF NOT EXISTS checks_tg ON checks (tg_id, st)');
    this.sql.exec('CREATE INDEX IF NOT EXISTS checks_st ON checks (st)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS check_msgs (chat TEXT NOT NULL, msg INTEGER NOT NULL, check_id INTEGER NOT NULL, kind TEXT NOT NULL, PRIMARY KEY (chat, msg))');
    this.sql.exec("CREATE TABLE IF NOT EXISTS cheat_reps (id INTEGER PRIMARY KEY AUTOINCREMENT, tg_id INTEGER NOT NULL, by_id INTEGER NOT NULL, match_id INTEGER, kind TEXT NOT NULL, note TEXT, at INTEGER NOT NULL, done INTEGER NOT NULL DEFAULT 0)");
    this.sql.exec('CREATE INDEX IF NOT EXISTS cheat_reps_tg ON cheat_reps (tg_id, done, at)');
    this.sql.exec("CREATE TABLE IF NOT EXISTS elo_back (match_id INTEGER NOT NULL, tg_id INTEGER NOT NULL, n INTEGER NOT NULL, lg TEXT NOT NULL DEFAULT '', at INTEGER NOT NULL, PRIMARY KEY (match_id, tg_id))");
    if (!this.sql.exec('PRAGMA table_info(tickets)').toArray().some((c) => c.name === 'auto')) {
      this.sql.exec('ALTER TABLE tickets ADD COLUMN auto INTEGER NOT NULL DEFAULT 0'); // a complaint from the match room
      this.sql.exec("UPDATE tickets SET auto = 1 WHERE topic = 'player' AND id IN (SELECT ticket_id FROM ticket_msgs WHERE text LIKE 'Жалоба на %WalkerX ID%')");
    }
    // What each nick looks like: «Аlpha» with a Cyrillic letter is the same nick.
    if (!this.sql.exec('PRAGMA table_info(players)').toArray().some((c) => c.name === 'nick_sk')) this.sql.exec('ALTER TABLE players ADD COLUMN nick_sk TEXT');
    this.sql.exec('CREATE INDEX IF NOT EXISTS players_sk ON players (nick_sk)');
    for (const r of this.sql.exec('SELECT tg_id, nick FROM players WHERE nick_sk IS NULL').toArray()) this.sql.exec('UPDATE players SET nick_sk = ? WHERE tg_id = ?', skeleton(String(r.nick)), Number(r.tg_id));
    Tours.schema(this.sql);
    this.dropGone();
    this.achHarder();
    setOwn(this.sql.exec("SELECT v FROM settings WHERE k = 'emoji_own'").toArray().map((x) => String(x.v))[0] ?? null); // our own emoji in the messages the Hub sends
  }

  /** 30.12, the owner: the tasks became harder. What was claimed stays; whoever had only reached an old goal gets the bot's message again when he reaches the new one. */
  private achHarder(): void {
    const key = 'ach:harder1';
    if (this.sql.exec('SELECT 1 FROM once_keys WHERE k = ?', key).toArray().length) return;
    this.ctx.storage.transactionSync(() => {
      this.sql.exec('INSERT INTO once_keys (k, at) VALUES (?, ?)', key, Date.now());
      this.sql.exec('DELETE FROM ach_seen WHERE NOT EXISTS (SELECT 1 FROM ach_claims c WHERE c.tg_id = ach_seen.tg_id AND c.id = ach_seen.id)');
    });
  }

  /** Frames taken out of the project (catalog.json «gone»; owner, 27.12: «Пламя»): once for each, the owners get its shop price back,
   *  whoever wears it takes it off, promo codes give the coins instead. */
  private dropGone(): void {
    for (const i of (CAT.gone && CAT.gone.frames) || []) {
      const key = 'gone:frame' + i, now = Date.now(), [name, , price] = CAT.frames[i];
      if (this.sql.exec('SELECT 1 FROM once_keys WHERE k = ?', key).toArray().length) continue;
      this.ctx.storage.transactionSync(() => {
        this.sql.exec('INSERT INTO once_keys (k, at) VALUES (?, ?)', key, now);
        for (const it of this.sql.exec("SELECT DISTINCT tg_id FROM items WHERE kind = 'frame' AND idx = ? AND status IN ('own', 'pending')", i).toArray()) {
          const tg = Number(it.tg_id);
          this.sql.exec("UPDATE items SET status = 'gone', done_at = ? WHERE tg_id = ? AND kind = 'frame' AND idx = ? AND status IN ('own', 'pending')", now, tg, i);
          if (!this.row(tg)) continue;
          this.sql.exec('UPDATE players SET bal = bal + ? WHERE tg_id = ?', price, tg);
          this.elog(tg, 'admin', price, `Рамка «${name}» убрана из игры: монеты вернулись`);
          this.sql.exec('INSERT INTO notifs (tg_id, kind, title, body, at) VALUES (?, ?, ?, ?, ?)', tg, 'shop', `Рамки «${name}» больше нет`, `Мы убрали её из Clutch и вернули тебе ${price} монет.`, now);
        }
        for (const p of this.sql.exec('SELECT tg_id, progress FROM players WHERE progress LIKE ?', `%"fEq":${i}%`).toArray()) {
          try { const g = JSON.parse(String(p.progress)) as Record<string, unknown>; if (g.fEq === i) this.sql.exec('UPDATE players SET progress = ? WHERE tg_id = ?', JSON.stringify({ ...g, fEq: -1 }), Number(p.tg_id)); } catch { /* unreadable: nothing is worn */ }
        }
        for (const p of this.sql.exec('SELECT id, rewards FROM promos').toArray()) {
          try { const R = JSON.parse(String(p.rewards)) as Reward[], N = R.map((x): Reward => (x.t === 'frame' && x.i === i ? { t: 'coins', n: price } : x)); if (JSON.stringify(N) !== JSON.stringify(R)) this.sql.exec('UPDATE promos SET rewards = ? WHERE id = ?', JSON.stringify(N), Number(p.id)); } catch { /* unreadable */ }
        }
      });
    }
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
      wins: winsOf(r),
      kills: Number(r.kills ?? 0),
      deaths: Number(r.deaths ?? 0),
      assists: Number(r.assists ?? 0),
      hist: this.hist(Number(r.tg_id)),
      ...this.pstats(Number(r.tg_id)),
      sp: spOf(r),
      nc: ncOf(r),
      ncSel: ncById(r.nc) ? String(r.nc) : '',
      ncUntil: Number(r.nc_until ?? 0),
      st: this.stOf(r),
      q: qualOn(r) ? this.qualOf(r) : null,
      ...this.rankOf(Number(r.elo ?? 1000), Number(r.played ?? 0)),
    };
  }

  /** Players whose account is blocked now (kept until a punishment changes): they leave the rating for that time. */
  private banMap: Map<number, number | null> | null = null;
  private isBanned(tg: number): boolean {
    if (!this.banMap) {
      this.banMap = new Map();
      for (const r of this.sql.exec("SELECT tg_id, until FROM punishments WHERE type = 'ban' AND lifted_at IS NULL").toArray()) {
        const id = Number(r.tg_id), cur = this.banMap.get(id), u = r.until == null ? null : Number(r.until);
        if (cur === undefined || (cur !== null && (u === null || u > cur))) this.banMap.set(id, u);
      }
    }
    const u = this.banMap.get(tg);
    return u !== undefined && (u === null || u > Date.now());
  }
  private outSql(): string {
    this.isBanned(0);
    const ids = [...this.banMap!.keys()].filter((x) => this.isBanned(x));
    return ids.length ? ` AND tg_id NOT IN (${ids.join(',')})` : ''; // numbers only
  }

  private rankOf(elo: number, played: number): { rank: number | null; ranked: number; toNext: number | null } {
    const out = this.outSql();
    const ranked = Number(this.sql.exec(`SELECT COUNT(*) AS n FROM players WHERE played >= 10${out}`).one().n);
    if (played < 10) return { rank: null, ranked, toNext: null };
    const above = this.sql.exec(`SELECT COUNT(*) AS n, MIN(elo) AS next FROM players WHERE played >= 10 AND elo > ?${out}`, elo).one();
    return { rank: Number(above.n) + 1, ranked, toNext: above.next == null ? null : Number(above.next) - elo };
  }

  /** Profile after calibration: ELO after every match from the end of calibration (oldest first, last 300) and per-map numbers. */
  private pstats(tgId: number, lg: League = ''): { chart: [number, number][]; maps: MapStat[] } {
    const all = this.sql.exec('SELECT after, created_at FROM elo_log WHERE tg_id = ? AND lg = ? ORDER BY created_at, match_id', tgId, lg).toArray();
    const played = this.playedOf(tgId, lg), skip = Math.max(0, CALIB_MATCHES - 1 - Math.max(0, played - all.length));
    const chart = all.slice(skip).slice(-300).map((x) => [Number(x.created_at), Number(x.after)] as [number, number]);
    if (played < CALIB_MATCHES) chart.length = 0;
    const maps = this.sql.exec(`SELECT m.map AS m, COUNT(*) AS n, SUM(l.win) AS w, SUM(l.k) AS k, SUM(l.d) AS d
      FROM elo_log l JOIN matches m ON m.id = l.match_id WHERE l.tg_id = ? AND l.lg = ? AND m.map IS NOT NULL AND m.map != '' GROUP BY m.map ORDER BY n DESC, w DESC`, tgId, lg).toArray()
      .map((x) => ({ m: String(x.m), n: Number(x.n), w: Number(x.w ?? 0), k: Number(x.k ?? 0), d: Number(x.d ?? 0) }));
    return { chart, maps };
  }

  /** Registered matches of a player in a league: fewer than 10 = he is calibrating there. */
  private playedOf(tg: number, lg: League = ''): number { const r = this.row(tg); return Number((lg ? r?.q_played : r?.played) ?? 0); }
  private hist(tgId: number, lg: League = ''): MatchHist[] {
    const played = this.playedOf(tgId, lg);
    return this.sql.exec(`SELECT l.match_id, l.win, l.k, l.a, l.d, l.before, l.after, l.created_at, m.map
      FROM elo_log l LEFT JOIN matches m ON m.id = l.match_id WHERE l.tg_id = ? AND l.lg = ? ORDER BY l.created_at DESC LIMIT 10`, tgId, lg).toArray()
      .map((x, i) => ({ id: Number(x.match_id), map: String(x.map ?? ''), win: !!Number(x.win), k: Number(x.k), a: Number(x.a), d: Number(x.d), before: Number(x.before), after: Number(x.after), at: Number(x.created_at),
        cal: played - i <= CALIB_MATCHES })); // one of the 10 calibration matches: its ELO stays «?» for good
  }

  /* ---------- the Qual League (src/qual.ts) ---------- */

  hasQual(tg: number): boolean { const r = this.row(tg); return !!r && qualOn(r); }

  private qualStd(r: Record<string, SqlStorageValue>): QualStd | null {
    const end = Number(r.ql_end ?? 0);
    if (!end) return null;
    const from = stdFrom(Number(r.ql_from ?? 0), end);
    const x = this.sql.exec(`SELECT COUNT(*) AS n, AVG(l.rt) AS rt FROM elo_log l LEFT JOIN matches m ON m.id = l.match_id
      WHERE l.tg_id = ? AND l.lg = 'q' AND COALESCE(m.created_at, l.created_at) >= ? AND COALESCE(m.created_at, l.created_at) < ?`, Number(r.tg_id), from, end).one();
    const games = Number(x.n), rate = Math.round(Number(x.rt ?? 0) * 100) / 100;
    return { from, end, games, need: QUAL.games, rate, min: QUAL.rate, ok: stdOk(games, rate) };
  }

  private qualOf(r: Record<string, SqlStorageValue>): QualProfile {
    const tg = Number(r.tg_id), now = Date.now(), elo = Number(r.q_elo), played = Number(r.q_played), fpl = !!Number(r.st_fpl ?? 0);
    const cal = played < CALIB_MATCHES, IN = `(st_fpl > 0 OR st_ql > ?) AND q_played >= ${CALIB_MATCHES}` + this.outSql();
    const ranked = Number(this.sql.exec(`SELECT COUNT(*) AS n FROM players WHERE ${IN}`, now).one().n);
    const above = this.sql.exec(`SELECT COUNT(*) AS n, MIN(q_elo) AS next FROM players WHERE ${IN} AND q_elo > ?`, now, elo).one();
    const avg = this.sql.exec("SELECT AVG(rt) AS rt FROM elo_log WHERE tg_id = ? AND lg = 'q'", tg).one().rt;
    return {
      on: qualOn(r), fpl, until: Number(r.st_ql ?? 0) > now ? Number(r.st_ql) : 0, std: fpl ? null : this.qualStd(r),
      elo, played, wins: Number(r.q_wins), kills: Number(r.q_kills), deaths: Number(r.q_deaths), assists: Number(r.q_assists), rate: Math.round(Number(avg ?? 0) * 100) / 100,
      rank: cal ? null : Number(above.n) + 1, ranked, toNext: !cal && above.next != null ? Number(above.next) - elo : null,
      hist: this.hist(tg, 'q'), ...this.pstats(tg, 'q'),
    };
  }

  /** The standard of each player, for the message after a match. */
  async qualStds(ids: number[]): Promise<Record<string, QualStd>> {
    const out: Record<string, QualStd> = {};
    for (const id of ids) { const r = this.row(id), s = r && !Number(r.st_fpl ?? 0) ? this.qualStd(r) : null; if (s) out[id] = s; }
    return out;
  }

  /** A league match of the term that is still played or waits for a registrar. */
  private qualPending(tg: number, from: number, end: number): boolean {
    const l = Lv.lobbyOf(this.liveGet(), 'u' + tg);
    if (l && l.lg && l.st !== 'wait') return true;
    return this.sql.exec("SELECT roster FROM matches WHERE lg = 'q' AND status != 'done' AND cancelled = 0 AND created_at >= ? AND created_at < ?", from, end + QUAL.grace).toArray()
      .some((m) => { try { return (JSON.parse(String(m.roster)) as RosterPlayer[]).some((p) => p.tg === tg); } catch { return false; } });
  }

  /** The end of the term: the standard is done → 30 more days for free, else the league closes. A match that is not registered yet is waited for (2 days at most). */
  private qualCheck(tg: number): void {
    const r = this.row(tg), now = Date.now(), end = Number(r?.ql_end ?? 0);
    if (!r || !end) return;
    const std = this.qualStd(r)!, fpl = !!Number(r.st_fpl ?? 0), rate = std.rate.toFixed(2);
    if (now < end) {
      if (Number(r.ql_warn) || now < end - QUAL.warn) return;
      this.sql.exec('UPDATE players SET ql_warn = 1 WHERE tg_id = ?', tg);
      if (!fpl && !std.ok) this.qualTell(tg, 'QUAL: стандарт ещё не выполнен', `Срок до ${msk(end)}. Сейчас: игр ${std.games} из ${std.need}, средний рейтинг ${rate} (нужно от ${std.min.toFixed(2)}).`, '⏳');
      return;
    }
    if (std.ok) {
      let next = end + QUAL.days * DAY;
      while (next <= now) next += QUAL.days * DAY;
      this.sql.exec('UPDATE players SET ql_from = ?, ql_end = ?, st_ql = ?, ql_warn = 0 WHERE tg_id = ?', next - QUAL.days * DAY, next, next, tg);
      if (!fpl) this.qualTell(tg, 'QUAL продлена бесплатно', `Стандарт выполнен: игр ${std.games}, рейтинг ${rate}. Лига открыта до ${msk(next)}, новый отсчёт уже идёт.`, '🏆');
      return;
    }
    if (now < end + QUAL.grace && this.qualPending(tg, std.from, end)) {
      this.sql.exec('UPDATE players SET st_ql = ? WHERE tg_id = ?', Math.min(end + QUAL.grace, now + 6 * 3600_000), tg);
      return;
    }
    this.sql.exec('UPDATE players SET st_ql = 0, ql_from = 0, ql_end = 0, ql_warn = 0 WHERE tg_id = ?', tg);
    if (fpl) return;
    const L = this.liveGet(), l = Lv.lobbyOf(L, 'u' + tg);
    if (l && l.lg && l.st === 'wait') { Lv.expel(L, 'u' + tg, false); Lv.cleanup(L, now); this.liveSave(); }
    this.liveBroadcast();
    this.qualTell(tg, 'QUAL закрыта', `Стандарт не выполнен: игр ${std.games} из ${std.need}, рейтинг ${rate} (нужно от ${std.min.toFixed(2)}). Вернуться можно через магазин, ELO и статистика лиги сохранены.`, '🔒');
  }
  private qualTell(tg: number, title: string, text: string, icon: string): void {
    this.ctx.waitUntil((async () => {
      await this.notify(tg, 'match', title, text);
      if (this.env.BOT_TOKEN) await dm(this.env.BOT_TOKEN, await appHost(this), tg, `${icon} <b>${escHtml(title)}</b>\n${escHtml(text)}`, { text: 'Открыть Clutch', icon: 'game' });
    })().catch((e) => console.error('qual dm', String(e))));
  }
  /** Everybody whose term ended or is about to. */
  private qualSweep(): void {
    const now = Date.now();
    for (const x of this.sql.exec('SELECT tg_id FROM players WHERE ql_end > 0 AND ((ql_end <= ? AND st_ql <= ?) OR (ql_warn = 0 AND ql_end - ? <= ?))', now, now, QUAL.warn, now).toArray()) this.qualCheck(Number(x.tg_id));
  }
  private qualDue(): number {
    const t = this.sql.exec('SELECT MIN(CASE WHEN ql_warn = 0 THEN ql_end - ? ELSE MAX(st_ql, ql_end) END) AS t FROM players WHERE ql_end > 0', QUAL.warn).one().t;
    return t == null ? Infinity : Number(t);
  }
  /** Opens the league or adds days to the term that runs. */
  private qualAdd(tg: number, days: number): number {
    const r = this.row(tg)!, now = Date.now(), run = Number(r.st_ql ?? 0) > now && Number(r.ql_end) > now;
    const until = Math.max(now, Number(r.st_ql ?? 0)) + days * DAY;
    this.sql.exec('UPDATE players SET st_ql = ?, ql_from = ?, ql_end = ?, ql_warn = 0 WHERE tg_id = ?', until, run ? Number(r.ql_from) : now, until, tg);
    this.ctx.waitUntil(this.armAlarm());
    return until;
  }

  async me(user: TgUser): Promise<Res<{ profile: Profile | null; progress: Record<string, unknown> | null; unread?: number; prefs?: Prefs; daily?: string; punish?: ActivePunish; check?: CheckMe; pend?: { id: number; map: string; lg: string; why: string }[]; role?: string | null; econ?: EconState; cfg?: EconCfg; clan?: ReturnType<Hub['myClan']>; clanCfg?: typeof CLAN; liveBots?: boolean; pt?: string; ab?: { id: number; off: number }; ach?: { done: number; total: number; ready: number }; tour?: Record<string, unknown> | null }>> {
    if (!this.row(user.id)) return { ok: true, profile: null, progress: null };
    this.qualCheck(user.id);
    const r = this.row(user.id)!;
    this.achSync(user.id);
    this.sql.exec('UPDATE players SET seen_at = ?, tg_username = ?, tg_name = ? WHERE tg_id = ?',
      Date.now(), user.username ?? null, tgName(user), user.id);
    this.sql.exec('INSERT OR IGNORE INTO activity (day, tg_id) VALUES (?, ?)', mskDay(Date.now()), user.id);
    let progress: Record<string, unknown> | null = null;
    try { const r2 = this.row(user.id); progress = r2 && r2.progress ? JSON.parse(String(r2.progress)) : null; if (progress && typeof progress.bEq === 'number') progress = { ...progress, bEq: wornBanner(progress, r) }; } catch { progress = null; }
    const A = this.achState(user.id, false);
    if (A && !Number(r.ach_seeded)) this.achFresh(user.id, A);
    // my matches of the last 3 days that are not registered yet: at the registrars, or waiting for another screenshot from me
    const pend = this.sql.exec(`SELECT m.id, m.map, m.lg, j.why FROM match_meta x JOIN matches m ON m.id = x.match_id LEFT JOIN match_rej j ON j.match_id = m.id AND j.tg_id = x.tg_id
      WHERE x.tg_id = ? AND m.status != 'done' AND m.cancelled = 0 AND m.created_at > ? ORDER BY j.why IS NULL, m.id DESC LIMIT 4`, user.id, Date.now() - 3 * DAY).toArray()
      .map((x) => ({ id: Number(x.id), map: String(x.map ?? ''), lg: String(x.lg ?? ''), why: x.why == null ? '' : String(x.why) }));
    return { ok: true, pend, check: this.checkMe(user.id), ach: A ? { done: A.done, total: A.total, ready: A.ready } : undefined, tour: this.tours.hint(user.id, ['owner', 'admin'].includes((await this.roleOf(user.id)) ?? '') || Number((await this.getSetting('owner_id')) || 0) === user.id), profile: this.profileOf(r), progress, pt: this.patchesOf(user.id), unread: this.unread(user.id), prefs: await this.prefsOf(user.id), daily: String(r.daily_at ?? ''), punish: await this.activePunish(user.id), role: await this.roleOf(user.id), econ: this.econState(user.id), ab: this.abOf(user.id), cfg: this.cfgFor(r), clan: this.myClan(user.id), clanCfg: CLAN, liveBots: await this.liveBotsOn() };
  }

  async register(user: TgUser, body: { nick?: unknown; gid?: unknown; device?: unknown }): Promise<Res<{ profile: Profile; fresh?: boolean }>> {
    // Registered already: the nick and the WalkerX ID change only through the shop and the admins.
    const mine = this.row(user.id);
    if (mine) return { ok: true, profile: this.profileOf(mine), fresh: false };
    const nick = cleanNick(body.nick);
    if (!nick) return { ok: false, error: 'bad_nick' };
    const bad = nickProblem(nick);
    if (bad) return { ok: false, error: bad };
    const gid = cleanGid(body.gid);
    if (!gid) return { ok: false, error: 'bad_gid' };
    const device = body.device === 'pc' ? 'pc' : body.device === 'mobile' ? 'mobile' : null;
    if (!device) return { ok: false, error: 'bad_device' };
    const nk = nickKey(nick), gk = gid.toLowerCase();
    if (this.nickUsed(nick, user.id)) return { ok: false, error: 'nick_taken' };
    if (this.sql.exec('SELECT 1 FROM players WHERE gid_key = ? AND tg_id != ?', gk, user.id).toArray().length)
      return { ok: false, error: 'gid_taken' };
    const now = Date.now();
    const fresh = !this.row(user.id);
    this.sql.exec(
      `INSERT INTO players (tg_id, nick, nick_key, nick_sk, gid, gid_key, device, tg_username, tg_name, created_at, updated_at, seen_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      user.id, nick, nk, skeleton(nick), gid, gk, device, user.username ?? null, tgName(user), now, now, now);
    const ref = this.sql.exec('SELECT ref FROM bot_users WHERE tg_id = ?', user.id).toArray()[0];
    if (ref && ref.ref != null && Number(ref.ref) !== user.id && this.row(Number(ref.ref)))
      this.sql.exec('UPDATE players SET ref_by = COALESCE(ref_by, ?) WHERE tg_id = ?', Number(ref.ref), user.id);
    return { ok: true, profile: this.profileOf(this.row(user.id)!), fresh };
  }

  /** The nick, or one that looks the same, belongs to somebody else. */
  private nickUsed(nick: string, tg: number): boolean {
    return this.sql.exec('SELECT 1 FROM players WHERE (nick_key = ? OR nick_sk = ?) AND tg_id != ?', nickKey(nick), skeleton(nick), tg).toArray().length > 0;
  }

  /** «Это мой ID»: somebody else has this WalkerX ID. Returns who has it, once a day per person. */
  async gidClaim(user: TgUser, raw: unknown): Promise<Res<{ gid: string; owner: number }>> {
    const gid = cleanGid(raw);
    if (!gid) return { ok: false, error: 'bad_gid' };
    const o = this.sql.exec('SELECT tg_id FROM players WHERE gid_key = ? AND tg_id != ?', gid.toLowerCase(), user.id).toArray()[0];
    if (!o) return { ok: false, error: 'gid_free' };
    if (!(await this.once(`gidclaim:${user.id}:${mskDay(Date.now())}`))) return { ok: false, error: 'already' };
    return { ok: true, gid, owner: Number(o.tg_id) };
  }

  async setAvatar(user: TgUser, av: unknown): Promise<Res> {
    if (typeof av !== 'string' || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(av) || av.length > MAX_AVATAR)
      return { ok: false, error: 'bad_avatar' };
    if (!this.row(user.id)) return { ok: false, error: 'not_registered' };
    const w = this.turnWait('av:' + user.id, TURNS.avatar);
    if (w) return w < 0 ? { ok: false, error: 'av_day' } : { ok: false, error: 'cool', wait: secs(w) };
    this.sql.exec('UPDATE players SET avatar = ?, updated_at = ? WHERE tg_id = ?', av, Date.now(), user.id);
    this.turnDone('av:' + user.id);
    return { ok: true };
  }

  async setProgress(user: TgUser, raw: unknown): Promise<Res> {
    const all = cleanProgress(raw);
    if (!all) return { ok: false, error: 'bad_progress' };
    if (!this.row(user.id)) return { ok: false, error: 'not_registered' };
    // Coins and items live on the server now: the app may only say what is worn, and only if it is owned.
    this.econEnsure(user.id);
    const owns = (kind: string, i: unknown) => typeof i === 'number' && i >= 0 && (kind === 'frame' && i === CAT.premFrame ? premOn(this.row(user.id)!) : !!this.sql.exec("SELECT 1 FROM items WHERE tg_id = ? AND kind = ? AND idx = ? AND status = 'own'", user.id, kind, i).toArray().length);
    const was = this.progOf(this.row(user.id)!), anim = typeof all.bEq === 'number' && all.bEq >= AB;
    let bEq = anim ? (this.abMine(user.id, all.bEq as number) && premOn(this.row(user.id)!) ? all.bEq as number : wornBanner(was, this.row(user.id)!)) : owns('banner', all.bEq) ? all.bEq as number : -1;
    if (bEq < 0 && typeof all.bEq === 'number' && isLevelBanner(all.bEq)) bEq = this.achSync(user.id).cur ?? -1;
    const p = { fEq: owns('frame', all.fEq) ? all.fEq : -1, bEq, tEq: all.tEq && owns('theme', all.tEq) ? all.tEq : 0, ...(bEq >= AB ? { pB: underOf(was) } : {}) };
    const json = JSON.stringify(p);
    if (json.length > MAX_PROGRESS) return { ok: false, error: 'bad_progress' };
    if (!this.row(user.id)) return { ok: false, error: 'not_registered' };
    this.sql.exec('UPDATE players SET progress = ?, updated_at = ? WHERE tg_id = ?', json, Date.now(), user.id);
    return { ok: true };
  }

  /* ---------- animated banners (abanner.ts) ---------- */

  private progOf(r: Record<string, SqlStorageValue>): Record<string, unknown> {
    try { const p = r.progress ? JSON.parse(String(r.progress)) : {}; return p && typeof p === 'object' ? p : {}; } catch { return {}; }
  }
  private abMine(tg: number, i: number): boolean {
    return this.sql.exec('SELECT 1 FROM abanners WHERE id = ? AND tg_id = ?', i - AB, tg).toArray().length > 0;
  }
  async abIdOf(tg: number): Promise<number> { return this.abOf(tg).id; }
  /** Mine: its number (0 = none) and until when nothing can be uploaded. */
  private abOf(tg: number): { id: number; off: number } {
    const b = this.sql.exec('SELECT id FROM abanners WHERE tg_id = ? ORDER BY id DESC LIMIT 1', tg).toArray()[0], m = this.sql.exec('SELECT off_until FROM ab_meta WHERE tg_id = ?', tg).toArray()[0];
    const off = m ? Number(m.off_until) : 0;
    return { id: b ? Number(b.id) : 0, off: off > Date.now() ? off : 0 };
  }

  /** A new animated banner: checked, written again, worn at once; the one before it goes. */
  async abSet(user: TgUser, raw: Uint8Array): Promise<Res<{ id: number; job: BannerJob }>> {
    const r = this.row(user.id), now = Date.now(), day = mskDay(now);
    if (!r) return { ok: false, error: 'not_registered' };
    if (!premOn(r)) return { ok: false, error: 'no_prem' };
    const m = this.sql.exec('SELECT day, n, off_until FROM ab_meta WHERE tg_id = ?', user.id).toArray()[0];
    if (m && Number(m.off_until) > now) return { ok: false, error: 'ab_off' };
    const n = m && String(m.day) === day ? Number(m.n) : 0;
    if (n >= AB_DAY) return { ok: false, error: 'ab_day' };
    const w = this.turnWait('bn:' + user.id, Infinity);
    if (w > 0) return { ok: false, error: 'cool', wait: secs(w) };
    const f = readUpload(raw);
    if (!f) return { ok: false, error: 'bad_banner' };
    this.turnDone('bn:' + user.id);
    const a = f.big;
    const buf = (x: Uint8Array) => x.buffer.slice(x.byteOffset, x.byteOffset + x.byteLength) as ArrayBuffer;
    const again = this.abOf(user.id).id > 0, prog = this.progOf(r);
    let id = 0;
    this.ctx.storage.transactionSync(() => {
      this.sql.exec('DELETE FROM abanners WHERE tg_id = ?', user.id);
      id = Number(this.sql.exec('INSERT INTO abanners (tg_id, data, still, mini, ms, at) VALUES (?, ?, ?, ?, ?, ?) RETURNING id', user.id, buf(writeAnim(a)), buf(coverOf(a)), f.mini ? buf(writeAnim(f.mini)) : null, a.ms, now).one().id);
      this.sql.exec('INSERT INTO ab_meta (tg_id, day, n) VALUES (?, ?, 1) ON CONFLICT(tg_id) DO UPDATE SET day = excluded.day, n = ?', user.id, day, n + 1);
      this.sql.exec('UPDATE players SET progress = ?, updated_at = ? WHERE tg_id = ?', JSON.stringify({ fEq: -1, tEq: 0, ...prog, bEq: AB + id, pB: underOf(prog) }), now, user.id);
    });
    const job: BannerJob = { id, tg: user.id, nick: String(r.nick), user: user.username ?? null, ms: a.ms, again };
    // One picture of it for the staff: an older one of the same player that still waits is out of date.
    this.sql.exec("DELETE FROM post_queue WHERE kind = 'banner' AND data LIKE ?", `%"tg":${user.id},%`);
    if (await this.getSetting('staff_logs')) this.sql.exec('INSERT INTO post_queue (kind, data, key, at) VALUES (?, ?, NULL, ?)', 'banner', JSON.stringify(job), now);
    this.liveBroadcast();
    await this.armAlarm();
    return { ok: true, id, job };
  }

  /** The file: '' = moving, 'm' = its light copy for lists, 's' = the still picture, for the staff 'f0'…'f7' = eight pictures of it and 'g0'…'g3' = four of the light copy. */
  async abGet(id: number, what: string): Promise<Uint8Array | null> {
    const col = what === 's' ? 'still' : what === 'm' || what[0] === 'g' ? 'COALESCE(mini, data)' : 'data', of = what[0] === 'g' ? 4 : 8, x = this.sql.exec(`SELECT ${col} AS b FROM abanners WHERE id = ?`, id).toArray()[0];
    if (!x) return null;
    const b = new Uint8Array(x.b as ArrayBuffer);
    if (what[0] !== 'f' && what[0] !== 'g') return b;
    const a = readAnim(b);
    if (!a) return b; // a still picture
    return a ? stillOf(a.frames[Math.min(a.frames.length - 1, Math.floor((Number(what.slice(1)) + 0.5) / of * a.frames.length))].vp8) : null;
  }

  /** The staff takes one off: the file is deleted, what was worn before comes back, no uploads for a day. */
  async abOff(id: number, byNick: string, by: number, reason: string): Promise<Res<{ tg: number; nick: string; user: string | null }>> {
    const x = this.sql.exec('SELECT tg_id FROM abanners WHERE id = ?', id).toArray()[0];
    if (x && Number(x.tg_id) < 0) { // a clan's
      const cid = -Number(x.tg_id), b = this.clanBrief(cid), name = b ? `[${b.tag}] ${b.name}` : `#${cid}`;
      this.ctx.storage.transactionSync(() => {
        this.sql.exec('DELETE FROM abanners WHERE tg_id = ?', -cid);
        this.sql.exec('INSERT INTO ab_meta (tg_id, off_until) VALUES (?, ?) ON CONFLICT(tg_id) DO UPDATE SET off_until = excluded.off_until', -cid, Date.now() + AB_PAUSE);
        this.sql.exec('UPDATE clans SET bn = -1 WHERE id = ? AND bn >= ?', cid, AB);
        this.sql.exec("DELETE FROM post_queue WHERE kind = 'banner' AND data LIKE ?", `%"tg":${-cid},%`);
      });
      this.logAction(by, byNick, 'clan', null, `${name}: баннер снят`);
      if (b) { await this.notify(b.leader, 'clan', `Баннер клана ${name} снят`, 'На нём нельзя 18+, рекламу и оскорбления. Свой новый можно загрузить через 24 часа.'); this.liveTell(b.leader); }
      return { ok: true, tg: -cid, nick: name, user: null };
    }
    const r = x ? this.row(Number(x.tg_id)) : null;
    if (!x || !r) return { ok: false, error: 'no_banner' };
    const tg = Number(x.tg_id), p = this.progOf(r), now = Date.now();
    this.ctx.storage.transactionSync(() => {
      this.sql.exec('DELETE FROM abanners WHERE tg_id = ?', tg);
      this.sql.exec('INSERT INTO ab_meta (tg_id, off_until) VALUES (?, ?) ON CONFLICT(tg_id) DO UPDATE SET off_until = excluded.off_until', tg, now + AB_PAUSE);
      if (typeof p.bEq === 'number' && p.bEq >= AB) this.sql.exec('UPDATE players SET progress = ?, updated_at = ? WHERE tg_id = ?', JSON.stringify({ ...p, bEq: underOf(p), pB: undefined }), now, tg);
      this.sql.exec("DELETE FROM post_queue WHERE kind = 'banner' AND data LIKE ?", `%"tg":${tg},%`);
    });
    this.logAction(by, byNick, 'edit', tg, `Анимированный баннер снят${reason ? ' · ' + reason : ''}`);
    await this.notify(tg, 'role', 'Анимированный баннер снят', reason ? `Причина: ${reason}. Новый можно загрузить через 24 часа.` : 'На баннере нельзя 18+, рекламу и оскорбления. Новый можно загрузить через 24 часа.');
    this.liveTell(tg);
    this.liveBroadcast();
    return { ok: true, tg, nick: String(r.nick), user: r.tg_username == null ? null : String(r.tg_username) };
  }

  /* ---------- the site in a browser (site.ts) ---------- */

  private siteHash: number[] = [];
  async siteStart(m: SiteMeta): Promise<{ id: string; key: string; num: number }> {
    const now = Date.now(); this.sql.exec('DELETE FROM site_login WHERE at < ?', now - 2 * SITE.wait);
    const id = rnd(16), key = rnd(24), set = new Set<number>(); // 16 bytes = 22 letters: fits Telegram's start parameter
    while (set.size < 3) set.add(10 + (crypto.getRandomValues(new Uint32Array(1))[0] % 90));
    const nums = [...set], num = nums[crypto.getRandomValues(new Uint32Array(1))[0] % 3];
    this.sql.exec('INSERT INTO site_login (id, key, num, nums, ua, place, at) VALUES (?, ?, ?, ?, ?, ?, ?)', id, key, num, JSON.stringify(nums), m.ua, m.place, now);
    return { id, key, num };
  }
  private siteLogin(id: string): Record<string, SqlStorageValue> | null {
    const r = this.sql.exec('SELECT * FROM site_login WHERE id = ?', id).toArray()[0];
    return r && Date.now() - Number(r.at) < SITE.wait ? r : null;
  }
  /** The bot asks: what to show to the player. The first who opens the link takes it, nobody else can answer. */
  async siteLook(id: string, u: TgUser): Promise<(SiteMeta & { nums: number[] }) | null> {
    const r = this.siteLogin(id);
    if (!r || r.st !== 'w' || (r.tg_id != null && Number(r.tg_id) !== u.id)) return null;
    this.sql.exec('UPDATE site_login SET tg_id = ? WHERE id = ?', u.id, id);
    return { ua: String(r.ua), place: String(r.place), nums: JSON.parse(String(r.nums)) as number[] };
  }
  /** num 0 = «Это не я». One answer for one login. */
  async siteAnswer(id: string, u: TgUser, num: number): Promise<'ok' | 'no' | 'wrong' | 'gone'> {
    const r = this.siteLogin(id);
    if (!r || r.st !== 'w' || Number(r.tg_id) !== u.id) return 'gone';
    const ok = num > 0 && num === Number(r.num);
    this.sql.exec('UPDATE site_login SET st = ?, usr = ? WHERE id = ?', ok ? 'y' : 'n', siteUsr(u), id);
    return ok ? 'ok' : num > 0 ? 'wrong' : 'no';
  }
  /** The browser asks every few seconds; a confirmed login turns into a session once. */
  async sitePoll(id: string, key: string): Promise<{ st: 'w' | 'n' | 'gone' } | { st: 'ok'; sid: string }> {
    const r = this.siteLogin(id);
    if (!r || String(r.key) !== key) return { st: 'gone' };
    if (r.st === 'w') return { st: 'w' };
    this.sql.exec('DELETE FROM site_login WHERE id = ?', id);
    if (r.st !== 'y') return { st: 'n' };
    return { st: 'ok', sid: this.siteOpen(Number(r.tg_id), String(r.usr), { ua: String(r.ua), place: String(r.place) }, 't') };
  }
  private siteOpen(tg: number, usr: string, m: SiteMeta, via: 't' | 'p'): string {
    const sid = rnd(32), now = Date.now();
    this.sql.exec('DELETE FROM site_sess WHERE seen < ?', now - SITE.days * 86_400_000);
    this.sql.exec('INSERT INTO site_sess (sid, tg_id, usr, ua, place, via, at, seen) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', sid, tg, usr, m.ua, m.place, via, now, now);
    this.sql.exec('DELETE FROM site_sess WHERE tg_id = ? AND sid NOT IN (SELECT sid FROM site_sess WHERE tg_id = ? ORDER BY seen DESC, at DESC LIMIT ?)', tg, tg, SITE.sess);
    return sid;
  }
  async siteUser(sid: string): Promise<SiteUser | null> {
    const r = this.sql.exec('SELECT * FROM site_sess WHERE sid = ?', sid).toArray()[0], now = Date.now();
    if (!r || now - Number(r.seen) > SITE.days * 86_400_000) return null;
    if (now - Number(r.seen) > 3_600_000) this.sql.exec('UPDATE site_sess SET seen = ? WHERE sid = ?', now, sid);
    return { user: { ...(JSON.parse(String(r.usr)) as TgUser), id: Number(r.tg_id) }, sid, via: r.via === 'p' ? 'p' : 't', at: Number(r.at) };
  }
  /** WalkerX ID and password. A wrong ID and a wrong password sound the same and take the same time. */
  async sitePass(gid: string, pass: string, m: SiteMeta, ip: string): Promise<{ ok: true; sid: string; tg: number } | { ok: false; error: string; wait?: number; guess?: number }> {
    const now = Date.now(), k = 'ip:' + ip;
    this.sql.exec('DELETE FROM site_fail WHERE at < ?', now - SITE.ipWin);
    const f = this.sql.exec('SELECT COUNT(*) AS n, MIN(at) AS a FROM site_fail WHERE k = ?', k).one();
    if (Number(f.n) >= SITE.ipTries) return { ok: false, error: 'cool', wait: Math.ceil((Number(f.a) + SITE.ipWin - now) / 1000) };
    const p = this.sql.exec('SELECT tg_id, tg_username, tg_name FROM players WHERE gid_key = ?', gid.trim().toLowerCase()).toArray()[0];
    const w = p ? this.sql.exec('SELECT * FROM site_pass WHERE tg_id = ?', Number(p.tg_id)).toArray()[0] : undefined;
    if (w && Number(w.till) > now) return { ok: false, error: 'locked', wait: Math.ceil((Number(w.till) - now) / 1000) };
    // a crowd of addresses guessing together must not keep the Hub busy with hashing
    this.siteHash = this.siteHash.filter((t) => now - t < 60_000);
    if (this.siteHash.length >= SITE.perMin) return { ok: false, error: 'cool', wait: 30 };
    this.siteHash.push(now);
    const got = await passHash(this.env.BOT_TOKEN!, w ? String(w.salt) : 'nobody', pass);
    if (!p || !w || !passSame(got, String(w.hash))) {
      this.sql.exec('INSERT INTO site_fail (k, at) VALUES (?, ?)', k, now);
      if (!w) return { ok: false, error: 'bad_login' };
      const n = Number(this.sql.exec('SELECT fails FROM site_pass WHERE tg_id = ?', Number(w.tg_id)).one().fails) + 1, lock = n >= SITE.tries;
      this.sql.exec('UPDATE site_pass SET fails = ?, till = ? WHERE tg_id = ?', lock ? 0 : n, lock ? now + SITE.lock : 0, Number(w.tg_id));
      return lock ? { ok: false, error: 'locked', wait: SITE.lock / 1000, guess: Number(w.tg_id) } : { ok: false, error: 'bad_login' };
    }
    this.sql.exec('UPDATE site_pass SET fails = 0, till = 0 WHERE tg_id = ?', Number(w.tg_id));
    const u: TgUser = { id: Number(p.tg_id), first_name: String(p.tg_name ?? ''), username: p.tg_username ? String(p.tg_username) : undefined };
    return { ok: true, sid: this.siteOpen(u.id, siteUsr(u), m, 'p'), tg: u.id };
  }
  async siteInfo(tg: number, sid: string): Promise<{ pass: boolean; passAt: number; list: { id: string; ua: string; place: string; via: string; at: number; seen: number; me: boolean }[] }> {
    const w = this.sql.exec('SELECT at FROM site_pass WHERE tg_id = ?', tg).toArray()[0];
    const L = this.sql.exec('SELECT * FROM site_sess WHERE tg_id = ? AND seen > ? ORDER BY seen DESC', tg, Date.now() - SITE.days * 86_400_000).toArray();
    return { pass: !!w, passAt: Number(w?.at ?? 0), list: L.map((r) => ({ id: String(r.sid).slice(0, 10), ua: String(r.ua), place: String(r.place), via: String(r.via), at: Number(r.at), seen: Number(r.seen), me: String(r.sid) === sid })) };
  }
  /** A new password closes the other sessions. The old one is asked, unless he has just come through Telegram. */
  async siteSetPass(tg: number, sid: string, trusted: boolean, old: unknown, pass: unknown): Promise<{ ok: true } | { ok: false; error: string; wait?: number }> {
    const r = this.row(tg);
    if (!r) return { ok: false, error: 'not_registered' };
    const bad = passBad(pass, String(r.gid), String(r.nick));
    if (bad) return { ok: false, error: bad };
    const w = this.sql.exec('SELECT * FROM site_pass WHERE tg_id = ?', tg).toArray()[0], now = Date.now();
    if (w && !trusted) {
      if (Number(w.till) > now) return { ok: false, error: 'locked', wait: Math.ceil((Number(w.till) - now) / 1000) };
      if (typeof old !== 'string' || !old) return { ok: false, error: 'need_old' };
      if (!passSame(await passHash(this.env.BOT_TOKEN!, String(w.salt), old.slice(0, SITE.passMax)), String(w.hash))) {
        const n = Number(w.fails) + 1, lock = n >= SITE.tries;
        this.sql.exec('UPDATE site_pass SET fails = ?, till = ? WHERE tg_id = ?', lock ? 0 : n, lock ? now + SITE.lock : 0, tg);
        return { ok: false, error: lock ? 'locked' : 'bad_old', wait: lock ? SITE.lock / 1000 : undefined };
      }
    }
    const salt = rnd(16), hash = await passHash(this.env.BOT_TOKEN!, salt, pass as string);
    this.sql.exec('INSERT INTO site_pass (tg_id, salt, hash, at) VALUES (?, ?, ?, ?) ON CONFLICT(tg_id) DO UPDATE SET salt = excluded.salt, hash = excluded.hash, at = excluded.at, fails = 0, till = 0', tg, salt, hash, now);
    this.sql.exec('DELETE FROM site_sess WHERE tg_id = ? AND sid != ?', tg, sid);
    return { ok: true };
  }
  async siteOut(sid: string): Promise<void> { this.sql.exec('DELETE FROM site_sess WHERE sid = ?', sid); }
  /** Everything but this session ('' = everything); a login that waits goes too. */
  async siteOutAll(tg: number, sid: string): Promise<void> {
    this.sql.exec('DELETE FROM site_sess WHERE tg_id = ? AND sid != ?', tg, sid);
    this.sql.exec('DELETE FROM site_login WHERE tg_id = ?', tg);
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
      fEq: typeof prog.fEq === 'number' && !goneFrame(prog.fEq) && (prog.fEq !== CAT.premFrame || premOn(r)) ? prog.fEq : -1,
      bEq: wornBanner(prog, r),
      online: Date.now() - seen < ONLINE_MS,
      seen,
      elo: Number(r.played ?? 0) < CALIB_MATCHES ? START_ELO : Number(r.elo ?? 1000), // hidden during calibration
      played: Number(r.played ?? 0),
      wins: winsOf(r),
      sp: spOf(r),
      kd: kdOf(Number(r.kills ?? 0), Number(r.deaths ?? 0)),
      nc: ncOf(r),
      vs: this.vs(r),
      ...(this.isBanned(Number(r.tg_id)) ? { bn: true } : {}),
      ...(r.st_yt ? { yt: String(r.st_yt) } : {}),
      ...(r.st_tt ? { tt: String(r.st_tt) } : {}),
    };
  }

  private players(ids: number[]): PublicPlayer[] {
    if (!ids.length) return [];
    const tags = this.clanTags(ids), out = new Map<number, PublicPlayer>();
    for (const part of chunks(ids)) // a query takes 100 values at most
      for (const r of this.sql.exec(`SELECT tg_id, nick, gid, device, avatar IS NOT NULL AS avatar, progress, seen_at, elo, played, wins, kills, deaths, nc, nc_until, base_played, base_wins, st_fpl, st_ql, st_pr, st_v, st_yt, st_tt, pr_nc, wk FROM players WHERE tg_id IN (${part.map(() => '?').join(',')})`, ...part).toArray()) {
        const p = this.pub(r), t = tags.get(Number(r.tg_id));
        out.set(Number(r.tg_id), t ? { ...p, ct: t.t, cc: t.c } : p);
      }
    return ids.map((x) => out.get(x)).filter((x): x is PublicPlayer => !!x); // in the order asked for
  }

  async ping(user: TgUser): Promise<void> {
    this.sql.exec('UPDATE players SET seen_at = ? WHERE tg_id = ?', Date.now(), user.id);
  }

  async friends(user: TgUser): Promise<Res<{ friends: PublicPlayer[]; incoming: PublicPlayer[]; outgoing: PublicPlayer[]; blocked: PublicPlayer[]; inAll: number }>> {
    if (!this.row(user.id)) return { ok: false, error: 'not_registered' };
    this.sql.exec('UPDATE players SET seen_at = ? WHERE tg_id = ?', Date.now(), user.id);
    const col = (q: string) => this.sql.exec(q, user.id).toArray().map((r) => Number(r.id));
    return {
      ok: true,
      friends: this.players(col('SELECT b AS id FROM friends WHERE a = ?')),
      incoming: this.players(col(`SELECT from_id AS id FROM friend_reqs WHERE to_id = ? ORDER BY created_at DESC LIMIT ${MAX_INCOMING}`)),
      outgoing: this.players(col('SELECT to_id AS id FROM friend_reqs WHERE from_id = ? ORDER BY created_at DESC LIMIT 200')),
      blocked: this.players(col('SELECT b AS id FROM blocks WHERE a = ? ORDER BY at DESC LIMIT 200')),
      inAll: Number(this.sql.exec('SELECT COUNT(*) AS n FROM friend_reqs WHERE to_id = ?', user.id).one().n),
    };
  }

  async search(user: TgUser, raw: string): Promise<Res<{ players: PublicPlayer[] }>> {
    const q = String(raw || '').normalize('NFKC').trim().replace(/^#/, '').toLowerCase().slice(0, 24);
    if (q.length < 2) return { ok: true, players: [] };
    const like = q.replace(/[\\%_]/g, (c) => '\\' + c);
    const rows = this.sql.exec(
      `SELECT tg_id, nick, gid, device, avatar IS NOT NULL AS avatar, progress, seen_at, elo, played, wins, kills, deaths, nc, nc_until, base_played, base_wins, st_fpl, st_ql, st_pr, st_v, st_yt, st_tt, pr_nc, wk FROM players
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
    if (this.blockedBy(user.id, to)) return { ok: false, error: 'you_blocked' };
    if (this.blockedBy(to, user.id)) return { ok: false, error: 'closed_reqs' };
    if (this.sql.exec('SELECT 1 FROM friend_reqs WHERE from_id = ? AND to_id = ?', to, user.id).toArray().length) {
      this.makeFriends(user.id, to);
      return { ok: true, state: 'friends' };
    }
    if (Number(this.sql.exec('SELECT COUNT(*) AS n FROM friends WHERE a = ?', user.id).one().n) >= MAX_FRIENDS) return { ok: false, error: 'friends_full' };
    const fresh = !this.sql.exec('SELECT 1 FROM friend_reqs WHERE from_id = ? AND to_id = ?', user.id, to).toArray().length;
    if (!fresh) return { ok: true, state: 'sent' };
    const now = Date.now();
    this.sql.exec('DELETE FROM req_log WHERE at < ?', now - REQ_DM_MS);
    if (Number(this.sql.exec('SELECT COUNT(*) AS n FROM req_log WHERE from_id = ? AND at > ?', user.id, now - 3600_000).one().n) >= REQ_HOUR) return { ok: false, error: 'req_many' };
    const told = this.sql.exec('SELECT 1 FROM req_log WHERE from_id = ? AND to_id = ?', user.id, to).toArray().length > 0; // asked, took it back and asks again: no second message
    this.sql.exec('INSERT INTO req_log (from_id, to_id, at) VALUES (?, ?, ?)', user.id, to, now);
    this.sql.exec('INSERT OR IGNORE INTO friend_reqs (from_id, to_id, created_at) VALUES (?, ?, ?)', user.id, to, now);
    return { ok: true, state: 'sent', notify: told ? undefined : { tgId: to, nick: String(me.nick) } };
  }

  /* ---------- players blocked by a player: no friend requests and no party invitations from them ---------- */
  private blockedBy(a: number, b: number): boolean { return this.sql.exec('SELECT 1 FROM blocks WHERE a = ? AND b = ?', a, b).toArray().length > 0; }
  async blockSet(user: TgUser, key: unknown, on: boolean): Promise<Res> {
    const to = this.targetOf(key);
    if (!this.row(user.id)) return { ok: false, error: 'not_registered' };
    if (!to || to === user.id || !this.row(to)) return { ok: false, error: 'no_player' };
    if (!on) { this.sql.exec('DELETE FROM blocks WHERE a = ? AND b = ?', user.id, to); return { ok: true }; }
    if (Number(this.sql.exec('SELECT COUNT(*) AS n FROM blocks WHERE a = ?', user.id).one().n) >= 200) return { ok: false, error: 'blocks_full' };
    this.sql.exec('INSERT OR IGNORE INTO blocks (a, b, at) VALUES (?, ?, ?)', user.id, to, Date.now());
    this.sql.exec('DELETE FROM friends WHERE (a = ? AND b = ?) OR (a = ? AND b = ?)', user.id, to, to, user.id);
    this.sql.exec('DELETE FROM friend_reqs WHERE (from_id = ? AND to_id = ?) OR (from_id = ? AND to_id = ?)', user.id, to, to, user.id);
    const L = this.liveGet(), p = L.parties.find((x) => x.lead === 'u' + to && x.inv.some((i) => i.k === 'u' + user.id)); // an invitation that hangs now goes too
    if (p) { Lv.declineInvite(L, 'u' + user.id, p.id); Lv.cleanup(L, Date.now()); this.liveSave(); this.liveBroadcast(); }
    return { ok: true };
  }

  private makeFriends(a: number, b: number): void {
    const now = Date.now();
    this.sql.exec('DELETE FROM friend_reqs WHERE (from_id = ? AND to_id = ?) OR (from_id = ? AND to_id = ?)', a, b, b, a);
    this.sql.exec('INSERT OR IGNORE INTO friends (a, b, created_at) VALUES (?, ?, ?)', a, b, now);
    this.sql.exec('INSERT OR IGNORE INTO friends (a, b, created_at) VALUES (?, ?, ?)', b, a, now);
    this.achKick(a); this.achKick(b);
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
    const id = key[0] === 'p' ? this.tours.avatar(Number(key.slice(1))) : this.targetOf(key); // p = a place in a tournament team: the open page names no Telegram ids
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
    if (k === 'owner_id') this.staffIds = null;
    if (k === 'emoji_own') setOwn(v);
    if (v === null) this.sql.exec('DELETE FROM settings WHERE k = ?', k);
    else this.sql.exec('INSERT INTO settings (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v', k, v);
  }

  async reporter(user: TgUser): Promise<{ nick: string; gid: string } | null> {
    const r = this.row(user.id);
    return r ? { nick: String(r.nick), gid: String(r.gid) } : null;
  }

  /** One report per player per match; returns false if this player already sent one. */
  /** Who sent screenshots of a match (first sender first). */
  async matchReporters(matchId: number): Promise<number[]> {
    return this.sql.exec('SELECT tg_id FROM match_reports WHERE match_id = ? ORDER BY created_at', matchId).toArray().map((r) => Number(r.tg_id));
  }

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

  async matchIssue(id: number, tgId: number): Promise<void> {
    this.sql.exec('INSERT OR REPLACE INTO match_issued (id, tg_id, at) VALUES (?, ?, ?)', id, tgId, Date.now());
  }

  async matchIssuedTo(id: number): Promise<number | null> {
    const r = this.sql.exec('SELECT tg_id FROM match_issued WHERE id = ?', id).toArray()[0];
    return r ? Number(r.tg_id) : null;
  }

  /** Equipped banners of real players (for the result card). */
  async bannersOf(ids: number[]): Promise<Record<string, number>> {
    const out: Record<string, number> = {};
    for (const id of ids.slice(0, 20)) {
      const r = this.row(id);
      if (!r) continue;
      const b = wornBanner(this.progOf(r), r);
      if (b >= 0) out[id] = b;
    }
    return out;
  }

  /** What a card shows about a real player. */
  async cardStats(tgId: number, lg: League = ''): Promise<CardStats | null> {
    const r = this.row(tgId);
    if (!r) return null;
    const banner = wornBanner(this.progOf(r), r);
    if (lg) return { nick: String(r.nick), elo: Number(r.q_elo), played: Number(r.q_played), sp: Number(r.q_played), wins: Number(r.q_wins), kills: Number(r.q_kills), deaths: Number(r.q_deaths), avatar: !!r.avatar, banner, nc: ncOf(r), ...this.tagOf(tgId) };
    return { nick: String(r.nick), elo: Number(r.elo), played: Number(r.played), sp: spOf(r), wins: winsOf(r), kills: Number(r.kills), deaths: Number(r.deaths), avatar: !!r.avatar, banner, nc: ncOf(r), ...this.tagOf(tgId) };
  }

  private tagOf(tg: number): { tag: string; tc: string } {
    const t = this.clanTags([tg]).get(tg);
    return { tag: t ? t.t : '', tc: t ? t.c : '' };
  }

  /* ---------- cards for the public group ---------- */

  private winAt = new Map<number, number>();

  /** One drop card per player every 4 seconds at most (stops scripted spam; real openings take longer). */
  async winAllowed(tgId: number): Promise<boolean> {
    const now = Date.now();
    if (now - (this.winAt.get(tgId) || 0) < 4_000) return false;
    this.winAt.set(tgId, now);
    return true;
  }

  /** Queues a card. A key makes it once-only (ranked:12, history:12). */
  async postAdd(kind: PostKind, data: unknown, key: string | null): Promise<boolean> {
    const dms = (data as { dms?: unknown[] } | null)?.dms;
    if (!(await this.getSetting('hub_chat')) && !(Array.isArray(dms) && dms.length)) return false;
    if (key) {
      if (this.sql.exec('SELECT 1 FROM hub_posts WHERE key = ?', key).toArray().length) return false;
      this.sql.exec('INSERT INTO hub_posts (key, at) VALUES (?, ?)', key, Date.now());
    }
    // Case drops never crowd out the matches: only the freshest wait, the older ones give way.
    if (kind === 'wins') this.sql.exec("DELETE FROM post_queue WHERE kind = 'wins' AND id NOT IN (SELECT id FROM post_queue WHERE kind = 'wins' ORDER BY id DESC LIMIT ?)", WINS_QUEUE - 1);
    this.sql.exec('INSERT INTO post_queue (kind, data, key, at) VALUES (?, ?, ?, ?)', kind, JSON.stringify(data), key, Date.now());
    await this.armAlarm();
    return true;
  }

  /** Forgets a posted card (registration undone) and returns where it was, to delete it. */
  async postForget(key: string): Promise<{ chat: string; msg: number } | null> {
    const r = this.sql.exec('SELECT chat, msg FROM hub_posts WHERE key = ?', key).toArray()[0];
    this.sql.exec('DELETE FROM hub_posts WHERE key = ?', key);
    this.sql.exec('DELETE FROM post_queue WHERE key = ?', key);
    return r && r.msg != null ? { chat: String(r.chat), msg: Number(r.msg) } : null;
  }

  private postLog(kind: string, ok: boolean, info: string, link: string | null): void {
    this.sql.exec('INSERT INTO post_log (kind, ok, info, link, at) VALUES (?, ?, ?, ?, ?)', kind, ok ? 1 : 0, info, link, Date.now());
    this.sql.exec('DELETE FROM post_log WHERE id <= (SELECT MAX(id) - 50 FROM post_log)');
  }

  async postStatus(): Promise<{ queue: number; renders: number; log: { kind: string; ok: boolean; info: string; link: string | null }[] }> {
    const day = new Date(Date.now() + 3 * 3600_000).toISOString().slice(0, 10);
    const renders = (await this.getSetting('render_day')) === day ? Number((await this.getSetting('render_n')) || 0) : 0;
    const queue = Number(this.sql.exec('SELECT COUNT(*) AS n FROM post_queue').one().n);
    const log = this.sql.exec('SELECT * FROM post_log ORDER BY id DESC LIMIT 6').toArray()
      .map((r) => ({ kind: String(r.kind), ok: !!r.ok, info: String(r.info ?? ''), link: r.link == null ? null : String(r.link) }));
    return { queue, renders, log };
  }

  async alarm(): Promise<void> {
    await this.liveTick();
    this.qualSweep();
    // Slow work (a card's picture takes seconds) goes on beside the lobby timers, one of each kind at a time.
    if (this.regDue() <= Date.now() + 100) this.beside('reg', () => regSweep(this.env, this as unknown as DurableObjectStub<Hub>));
    if (this.checkDue() <= Date.now() + 100) this.beside('check', () => checkSweep(this.env, this as unknown as DurableObjectStub<Hub>));
    if (this.tgDue() <= Date.now() + 100) this.beside('tg', () => this.tgStep());
    if (this.bcastDue() <= Date.now() + 100) this.beside('bcast', () => this.bcastStep());
    if (this.dropDue() <= Date.now() + 100) this.beside('drop', () => this.dropStep());
    if (this.weekDue() <= Date.now() + 100) this.weekTick();
    if (this.tours.due() <= Date.now() + 100) this.tours.tick();
    if (this.tours.outDue() <= Date.now() + 100) this.beside('tour', () => this.tourStep());
    if (this.voiceDue() <= Date.now() + 100) this.beside('voice', () => this.voiceStep());
    if (this.helloDue() <= Date.now() + 100) this.beside('hello', () => this.helloStep());
    if ((this.emojiNow()?.at ?? Infinity) <= Date.now() + 100) this.beside('emoji', () => this.emojiTick());
    if (Date.now() + 300 >= Number((await this.getSetting('post_next')) || 0)) this.beside('post', () => this.postStep());
    await this.armAlarm();
  }
  private busyWith = new Set<string>();
  private beside(what: string, job: () => Promise<void>): void {
    if (this.busyWith.has(what)) return;
    this.busyWith.add(what);
    this.ctx.waitUntil(job().catch((e) => console.error('hub job', what, String(e))).then(() => { this.busyWith.delete(what); return this.armAlarm(); }));
  }

  // the owner's emoji pack, a few pictures at a time (emojipack.ts)
  private emojiNow(): EmojiJob | null { const r = this.sql.exec("SELECT v FROM settings WHERE k = 'emoji_job'").toArray()[0]; return r?.v ? JSON.parse(String(r.v)) as EmojiJob : null; }
  async emojiBusy(): Promise<EmojiJob | null> { return this.emojiNow(); }
  async emojiJob(j: EmojiJob | null): Promise<void> { await this.setSetting('emoji_job', j && JSON.stringify(j)); await this.armAlarm(); }
  private async emojiTick(): Promise<void> {
    const j = this.emojiNow(); if (!j) return;
    let next: EmojiJob | null;
    try { next = await emojiStep(this.env, this, j); } catch (e) { console.error('emoji step', String(e)); next = ++j.try > 5 ? null : { ...j, at: Date.now() + 10_000 }; }
    if (this.emojiNow()) await this.setSetting('emoji_job', next && JSON.stringify(next)); // «/emoji выкл» in the meantime stops it
  }

  /** One alarm for every clock: lobby timers, QUAL terms, matches left by a registrar, held-back messages, broadcasts, group cards (one every POST_GAP_MS). */
  private async armAlarm(): Promise<void> {
    const w = (what: string, due: () => number) => (this.busyWith.has(what) ? Infinity : due());
    let t = Math.min(Lv.nextDue(this.liveGet()), this.qualDue(), w('reg', () => this.regDue()), w('check', () => this.checkDue()), w('tg', () => this.tgDue()), w('bcast', () => this.bcastDue()), w('drop', () => this.dropDue()), this.weekDue(), this.tours.due(), w('tour', () => this.tours.outDue()), w('voice', () => this.voiceDue()), w('hello', () => this.helloDue()), w('emoji', () => this.emojiNow()?.at ?? Infinity));
    if (!this.busyWith.has('post') && this.sql.exec('SELECT 1 FROM post_queue LIMIT 1').toArray().length) {
      const next = Number((await this.getSetting('post_next')) || 0) || Number((await this.getSetting('post_last')) || 0) + POST_GAP_MS;
      t = Math.min(t, Math.max(Date.now() + 200, next));
    }
    if (t === Infinity) return;
    const cur = await this.ctx.storage.getAlarm();
    if (cur == null || cur > t + 50 || cur < Date.now() - 1000) await this.ctx.storage.setAlarm(Math.max(Date.now() + 50, t));
  }

  private async postStep(): Promise<void> {
    // «Матч готов» first (5 minutes to join), then results, then case drops
    const job = this.sql.exec("SELECT * FROM post_queue ORDER BY CASE kind WHEN 'ranked' THEN 0 WHEN 'history' THEN 1 WHEN 'banner' THEN 2 WHEN 'week' THEN 2 WHEN 'tour' THEN 2 WHEN 'hello' THEN 2 ELSE 3 END, id LIMIT 1").toArray()[0];
    if (!job) return;
    const id = Number(job.id), key = job.key == null ? null : String(job.key);
    let done = false;
    try {
      if (String(job.kind) === 'tour') { await this.tourPost(JSON.parse(String(job.data)), Number(job.tries) >= 2); done = true; }
      else if (String(job.kind) === 'week') { await this.weekStep(JSON.parse(String(job.data)), Number(job.tries) >= 2); done = true; }
      else if (String(job.kind) === 'hello') { await this.helloPost(JSON.parse(String(job.data)), Number(job.tries) < 2); done = true; }
      // After two failed screenshots the card goes out as text.
      else {
      const sent = await (String(job.kind) === 'banner' ? runBanner(this.env, this, JSON.parse(String(job.data)) as BannerJob, Number(job.tries) >= 2) : runPost(this.env, this, String(job.kind) as PostKind, JSON.parse(String(job.data)), Number(job.tries) >= 2)) as { chat: string; msg: number; text?: boolean; dmOnly?: boolean } | null;
      if (sent && !sent.dmOnly && key) this.sql.exec('UPDATE hub_posts SET chat = ?, msg = ? WHERE key = ?', sent.chat, sent.msg, key);
      const link = sent && !sent.dmOnly ? tgLink(sent.chat, sent.msg) : null;
      console.log('group card', job.kind, key, link ? 'posted ' + link : sent ? 'private messages only' : 'dropped: group or topic not set');
      this.postLog(String(job.kind), !!sent, sent ? (sent.dmOnly ? 'только в личку (тема не привязана)' : sent.text ? 'текстом' : '') : 'тема не привязана', link);
      done = true;
      }
    } catch (e) {
      console.error('group card failed', job.kind, key, String(e));
      this.postLog(String(job.kind), false, String(e).slice(0, 160), null);
      done = Number(job.tries) >= 3;
      if (!done) this.sql.exec('UPDATE post_queue SET tries = tries + 1 WHERE id = ?', id);
    }
    if (done) this.sql.exec('DELETE FROM post_queue WHERE id = ?', id);
    if (done && String(job.kind) === 'week') this.weekNext(JSON.parse(String(job.data)));
    await this.setSetting('post_last', String(Date.now()));
    await this.setSetting('post_next', String(Date.now() + POST_GAP_MS + (done ? 0 : 10_000)));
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

  async matchCreate(m: { id: number; chat: string; topic: number; msg: number; caption: string; roster: RosterPlayer[]; map: string; lg: League; fileId: string | null; sender?: number }): Promise<boolean> {
    if (this.sql.exec('SELECT 1 FROM matches WHERE id = ?', m.id).toArray().length) return false;
    const now = Date.now();
    this.sql.exec('INSERT INTO matches (id, chat, topic, msg, caption, roster, map, lg, file_id, sender, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      m.id, m.chat, m.topic, m.msg, m.caption, JSON.stringify(m.roster), m.map, m.lg, m.fileId, m.sender ?? null, 'new', now, now);
    this.ctx.waitUntil(this.armAlarm()); // the registrars get a reminder if nobody takes it
    return true;
  }

  /* ---------- screenshots turned down, matches left without a registrar ---------- */

  /** A registrar turned a screenshot down (n = 0: the first one, else match_shots): its sender may send another. */
  async shotReject(id: number, n: number, why: string): Promise<{ tg: number; nick: string; m: MatchRow } | null> {
    const m = this.sql.exec('SELECT sender, file_id, status FROM matches WHERE id = ?', id).toArray()[0];
    if (!m || m.status === 'done') return null;
    const s = n ? this.sql.exec('SELECT tg_id, file_id FROM match_shots WHERE match_id = ? AND n = ?', id, n).toArray()[0] : null;
    if (n && !s) return null;
    const main = !n || (s && s.file_id === m.file_id);
    const tg = Number((n ? s!.tg_id : m.sender) ?? this.sql.exec('SELECT tg_id FROM match_reports WHERE match_id = ? ORDER BY created_at LIMIT 1', id).toArray()[0]?.tg_id ?? 0);
    if (!tg) return null;
    const now = Date.now();
    this.sql.exec('DELETE FROM match_reports WHERE match_id = ? AND tg_id = ?', id, tg);
    this.sql.exec('INSERT INTO match_rej (match_id, tg_id, why, at) VALUES (?, ?, ?, ?) ON CONFLICT(match_id, tg_id) DO UPDATE SET why = excluded.why, at = excluded.at', id, tg, why, now);
    // the bot was reading this very screenshot: the registration starts over when the new one comes
    if (main) this.sql.exec("UPDATE matches SET fwait = 1, status = CASE WHEN status = 'new' THEN 'new' ELSE 'taken' END, stats = NULL, winner = NULL, score = NULL, tmpl_msg = NULL, updated_at = ? WHERE id = ?", now, id);
    const r = this.row(tg);
    return { tg, nick: String(r?.nick ?? tg), m: (await this.matchGet(id))! };
  }
  /** Why my screenshot of this match was turned down ('' = it was not). */
  async rejOf(id: number, tg: number): Promise<string> {
    const r = this.sql.exec('SELECT why FROM match_rej WHERE match_id = ? AND tg_id = ?', id, tg).toArray()[0];
    return r ? String(r.why) : '';
  }
  /** The new screenshot came: it becomes the one the bot reads when the first was turned down. */
  async rejDone(id: number, tg: number, fileId: string): Promise<{ main: boolean; taker: number | null; takerName: string }> {
    this.sql.exec('DELETE FROM match_rej WHERE match_id = ? AND tg_id = ?', id, tg);
    const m = this.sql.exec('SELECT fwait, taker, taker_name FROM matches WHERE id = ?', id).toArray()[0];
    const main = !!Number(m?.fwait ?? 0);
    if (main) this.sql.exec('UPDATE matches SET file_id = ?, fwait = 0, updated_at = ?, rem = 0 WHERE id = ?', fileId, Date.now(), id);
    return { main, taker: m?.taker == null ? null : Number(m.taker), takerName: String(m?.taker_name ?? '') };
  }
  /** Closed by the staff without ELO (nobody could send a good screenshot). */
  async matchVoid(id: number): Promise<MatchRow | null> {
    const m = await this.matchGet(id);
    if (!m || m.status === 'done' || m.closed) return null;
    this.sql.exec("UPDATE matches SET cancelled = 2, fwait = 0, status = 'new', taker = NULL, taker_name = NULL, tmpl_msg = NULL, stats = NULL, winner = NULL, score = NULL, updated_at = ? WHERE id = ?", Date.now(), id);
    this.sql.exec('DELETE FROM match_rej WHERE match_id = ?', id);
    this.liveFinish(id, 'void');
    return this.matchGet(id);
  }
  /** The match is over for the staff (registered, closed): whoever still sits in its room is let out. */
  private liveFinish(match: number, why: string): void {
    const l = this.liveGet().lobbies.find((x) => x.st === 'room' && x.match === match);
    if (l && !l.done) { l.done = why; this.liveSave(); this.liveBroadcast(); }
  }
  /** What the registrars' clock has to do now: remind about a match nobody took, warn the registrar, give the match back. */
  async regJobs(): Promise<{ what: 'nobody' | 'warn' | 'free'; m: MatchRow; min: number }[]> {
    const now = Date.now(), out: { what: 'nobody' | 'warn' | 'free'; m: MatchRow; min: number }[] = [];
    for (const r of this.sql.exec("SELECT * FROM matches WHERE status != 'done' AND cancelled = 0 AND fwait = 0 AND updated_at > ?", now - DAY).toArray()) {
      const at = regStep(r);
      if (!at || at.at > now) continue;
      const m = toMatch(r);
      if (at.what === 'free') this.sql.exec("UPDATE matches SET status = 'new', taker = NULL, taker_name = NULL, tmpl_msg = NULL, stats = NULL, winner = NULL, score = NULL, rem = 0, updated_at = ? WHERE id = ?", now, m.id);
      else this.sql.exec('UPDATE matches SET rem = rem + 1 WHERE id = ?', m.id);
      out.push({ what: at.what, m, min: Math.round((now - (at.what === 'nobody' ? Number(r.created_at) : Number(r.updated_at))) / 60_000) });
    }
    return out;
  }
  private regDue(): number {
    let t = Infinity;
    for (const r of this.sql.exec("SELECT status, updated_at, rem FROM matches WHERE status != 'done' AND cancelled = 0 AND fwait = 0 AND updated_at > ?", Date.now() - DAY).toArray()) { const s = regStep(r); if (s) t = Math.min(t, s.at); }
    return t;
  }
  /** Game registrars (and admins when there are none), to call them to a match. */
  async regPeople(): Promise<{ tg: number; nick: string }[]> {
    const all = await this.staff(), g = all.filter((x) => x.role === 'game_reg' && !this.isBanned(x.id));
    return (g.length ? g : all.filter((x) => x.role === 'admin')).slice(0, 8).map((x) => ({ tg: x.id, nick: x.nick }));
  }

  /** Changes a match only if it is still in one of the given states (so two registrars can't race). */
  async matchUpdate(id: number, from: MatchStatus[], set: Partial<{ status: MatchStatus; taker: number | null; takerName: string | null; tmplMsg: number | null; stats: Record<string, number[]> | null; winner: 'ct' | 't' | null; score: number[] | null; fileId: string }>): Promise<MatchRow | null> {
    const cur = await this.matchGet(id);
    if (!cur || !from.includes(cur.status)) return null;
    const cols: Record<string, string> = { status: 'status', taker: 'taker', takerName: 'taker_name', tmplMsg: 'tmpl_msg', stats: 'stats', winner: 'winner', score: 'score', fileId: 'file_id' };
    const parts: string[] = [], vals: SqlStorageValue[] = [];
    for (const [k, v] of Object.entries(set)) {
      parts.push(cols[k] + ' = ?');
      vals.push(k === 'stats' || k === 'score' ? (v === null ? null : JSON.stringify(v)) : (v as SqlStorageValue));
    }
    this.sql.exec(`UPDATE matches SET ${parts.join(', ')}, rem = 0, updated_at = ? WHERE id = ?`, ...vals, Date.now(), id);
    this.ctx.waitUntil(this.armAlarm());
    return this.matchGet(id);
  }

  /** ELO and match count before a match in its league. Both leagues start with a calibration (Qual since 30.12). */
  async ratingOf(ids: number[], lg: League = ''): Promise<Record<string, { elo: number; played: number; nick: string; nc: string }>> {
    const out: Record<string, { elo: number; played: number; nick: string; nc: string }> = {};
    for (const id of ids) {
      const r = this.row(id);
      if (r) out[id] = { elo: Number(lg ? r.q_elo : r.elo), played: Number(lg ? r.q_played : r.played), nick: String(r.nick), nc: ncOf(r) };
    }
    return out;
  }

  /* ---------- paid services (Stars) ---------- */

  private orderProblem(tg: number, item: ItemId, arg: string): string | null {
    const r = this.row(tg);
    if (!r) return 'not_registered';
    if (item === 'nick') {
      const nick = cleanNick(arg);
      if (!nick) return 'bad_nick';
      if (nick === String(r.nick)) return 'same_nick';
      const bad = nickProblem(nick);
      if (bad) return bad;
      if (this.nickUsed(nick, tg)) return 'nick_taken';
      if (this.qualWaits(tg)) return 'nick_wait'; // rule 6.2: not until the result of a QUAL match is confirmed (48 hours)
    }
    if (item === 'unwarn' && !this.sql.exec("SELECT 1 FROM punishments WHERE tg_id = ? AND type = 'warn' AND lifted_at IS NULL", tg).toArray().length) return 'no_warns';
    if (item === 'reset' && !Number(r.kills) && !Number(r.deaths) && !Number(r.assists) && spOf(r) === 0) return 'nothing_to_reset';
    if ((item === 'nc30' || item === 'nc90') && !ncById(arg)) return 'bad_color';
    if (item.startsWith('pr') && arg && !ncById(arg)) return 'bad_color';
    if (item === 'ql30' && qualOn(r)) return 'has_qual';
    return null;
  }

  /** A QUAL match of the last 48 hours that is not registered yet. */
  private qualWaits(tg: number): boolean {
    return this.sql.exec("SELECT roster FROM matches WHERE lg = 'q' AND status != 'done' AND cancelled = 0 AND created_at > ?", Date.now() - 2 * DAY).toArray()
      .some((m) => { try { return (JSON.parse(String(m.roster)) as RosterPlayer[]).some((p) => p.tg === tg); } catch { return false; } });
  }

  async orderNew(tg: number, item: string, rawArg: string, stars: number): Promise<Res<{ id: number; arg: string }>> {
    if (!isItem(item)) return { ok: false, error: 'bad_item' };
    const arg = item === 'nick' ? cleanNick(rawArg) ?? '' : rawArg.slice(0, 24);
    const bad = this.orderProblem(tg, item, arg);
    if (bad) return { ok: false, error: bad };
    // Old unpaid orders of the same user are dropped, so only the last invoice can be paid.
    this.sql.exec("UPDATE orders SET status = 'stale' WHERE tg_id = ? AND status = 'new'", tg);
    this.sql.exec("INSERT INTO orders (tg_id, item, arg, stars, status, at) VALUES (?, ?, ?, ?, 'new', ?)", tg, item, arg, stars, Date.now());
    return { ok: true, id: Number(this.sql.exec('SELECT last_insert_rowid() AS id').one().id), arg };
  }

  private order(id: number): Record<string, SqlStorageValue> | null {
    return this.sql.exec('SELECT * FROM orders WHERE id = ?', id).toArray()[0] ?? null;
  }

  /** pre_checkout_query: the order is still this user's, unpaid, at this price, and can still be applied. */
  async orderCheck(id: number, tg: number, amount: number): Promise<Res> {
    const o = this.order(id);
    if (!o || Number(o.tg_id) !== tg) return { ok: false, error: 'no_order' };
    if (o.status === 'done') return { ok: false, error: 'paid_already' };
    if (o.status !== 'new' || Number(o.stars) !== amount) return { ok: false, error: 'no_order' };
    const bad = this.orderProblem(tg, String(o.item) as ItemId, String(o.arg ?? ''));
    return bad ? { ok: false, error: bad } : { ok: true };
  }

  /** successful_payment: applies the order once. A repeat of the same payment is answered with dup. */
  async orderPay(id: number, tg: number, amount: number, charge: string): Promise<Res<{ dup?: boolean; text: string; title: string }>> {
    const o = this.order(id);
    if (!o) return { ok: false, error: 'no_order' };
    if (o.status === 'done' || o.status === 'refunded') return { ok: true, dup: true, text: '', title: '' };
    this.sql.exec('UPDATE orders SET charge = ?, paid_at = COALESCE(paid_at, ?) WHERE id = ?', charge, Date.now(), id);
    const item = String(o.item) as ItemId, arg = String(o.arg ?? '');
    // «refund»: the Stars are on their way back, a repeat of the same payment must not apply the order
    const bad = o.status === 'refund' ? String(o.note || 'no_order') : Number(o.tg_id) !== tg || Number(o.stars) !== amount ? 'no_order' : this.orderProblem(tg, item, arg);
    if (bad) { this.sql.exec("UPDATE orders SET status = 'refund', note = ? WHERE id = ?", bad, id); return { ok: false, error: bad }; }
    let out = { text: '', title: '' };
    this.ctx.storage.transactionSync(() => {
      out = this.applyService(tg, item, arg, `${o.stars}⭐`);
      this.sql.exec("UPDATE orders SET status = 'done' WHERE id = ?", id);
    });
    return { ok: true, ...out };
  }

  /** Paid orders that were neither applied nor given back (the server failed in the middle): the cron finishes them. */
  async ordersStuck(): Promise<{ id: number; tg: number; stars: number; charge: string }[]> {
    return this.sql.exec("SELECT id, tg_id, stars, charge FROM orders WHERE charge IS NOT NULL AND status NOT IN ('done', 'refunded') AND paid_at < ? ORDER BY id LIMIT 20", Date.now() - 10 * 60_000).toArray()
      .map((o) => ({ id: Number(o.id), tg: Number(o.tg_id), stars: Number(o.stars), charge: String(o.charge) }));
  }

  /** What a player bought for Stars, newest first (admin panel). */
  async orderList(tg: number): Promise<{ id: number; title: string; arg: string; stars: number; status: string; at: number }[]> {
    return this.sql.exec("SELECT * FROM orders WHERE tg_id = ? AND charge IS NOT NULL ORDER BY id DESC LIMIT 40", tg).toArray()
      .map((o) => ({ id: Number(o.id), title: ITEMS[String(o.item) as ItemId]?.title ?? String(o.item), arg: String(o.item) === 'nick' ? String(o.arg ?? '') : '', stars: Number(o.stars), status: String(o.status), at: Number(o.paid_at ?? o.at) }));
  }
  async orderGet(id: number): Promise<{ id: number; tg: number; stars: number; status: string; charge: string; title: string } | null> {
    const o = this.order(id);
    return o ? { id, tg: Number(o.tg_id), stars: Number(o.stars), status: String(o.status), charge: String(o.charge ?? ''), title: ITEMS[String(o.item) as ItemId]?.title ?? String(o.item) } : null;
  }
  /** The Stars went back: what the order gave is taken away again (a new nick, an unwarn and a stats reset stay). Returns what was taken. */
  async orderReturned(by: number, byNick: string, id: number): Promise<string> {
    const o = this.order(id);
    if (!o || o.status === 'refunded') return '';
    const tg = Number(o.tg_id), item = String(o.item) as ItemId, r = this.row(tg), now = Date.now();
    let took = '';
    this.ctx.storage.transactionSync(() => {
      if (r && o.status === 'done') {
        if (item.startsWith('pack')) {
          const n = Math.min(Number(o.arg) || 0, Number(r.bal));
          this.sql.exec('UPDATE players SET bal = bal - ? WHERE tg_id = ?', n, tg);
          this.elog(tg, 'admin', -n, `Возврат звёзд, заказ #${id}`);
          took = `${n} Clutch Coins`;
        } else if (item.startsWith('pr')) {
          this.sql.exec('UPDATE players SET st_pr = MAX(0, st_pr - ?) WHERE tg_id = ?', ITEMS[item].days! * DAY, tg); took = `${ITEMS[item].days} дн. Premium`;
        } else if (item === 'nc30' || item === 'nc90') {
          this.sql.exec('UPDATE players SET nc_until = MAX(0, nc_until - ?) WHERE tg_id = ?', ITEMS[item].days! * DAY, tg); took = `${ITEMS[item].days} дн. цветного ника`;
        } else if (item === 'ql30') {
          const until = Math.max(0, Number(r.st_ql ?? 0) - QUAL.days * DAY), on = until > now;
          this.sql.exec('UPDATE players SET st_ql = ?, ql_from = ?, ql_end = ?, ql_warn = 0 WHERE tg_id = ?', on ? until : 0, on ? Number(r.ql_from) : 0, on ? until : 0, tg); took = 'QUAL Лига';
        }
      }
      this.sql.exec("UPDATE orders SET status = 'refunded', note = ? WHERE id = ?", `Возврат: ${byNick}`.slice(0, 200), id);
      this.logAction(by, byNick, 'refund', tg, `Заказ #${id} · ${o.stars}⭐${took ? ' · забрано: ' + took : ''}`);
    });
    this.liveBroadcast();
    return took;
  }

  /** Applies a paid or free («купон») service. Runs inside a transaction; the caller has checked orderProblem. */
  private applyService(tg: number, item: ItemId, arg: string, paid: string): { text: string; title: string } {
    const now = Date.now(), r = this.row(tg)!;
    let text = '', log = '', title = ITEMS[item].title;
    if (item === 'nick') {
      const nick = cleanNick(arg)!;
      this.sql.exec('UPDATE players SET nick = ?, nick_key = ?, nick_sk = ?, updated_at = ? WHERE tg_id = ?', nick, nickKey(nick), skeleton(nick), now, tg);
      text = `✅ Ник изменён: <b>${escHtml(String(r.nick))}</b> → <b>${escHtml(nick)}</b>`;
      log = `${r.nick} → ${nick}`;
    } else if (item === 'unwarn') {
      const w = this.sql.exec("SELECT id FROM punishments WHERE tg_id = ? AND type = 'warn' AND lifted_at IS NULL ORDER BY id DESC LIMIT 1", tg).one();
      this.sql.exec("UPDATE punishments SET lifted_at = ?, lifted_by = 'Магазин' WHERE id = ?", now, Number(w.id));
      const left = Number(this.sql.exec("SELECT COUNT(*) AS n FROM punishments WHERE tg_id = ? AND type = 'warn' AND lifted_at IS NULL", tg).one().n);
      text = `✅ Предупреждение снято. Осталось активных: <b>${left}</b>`;
      log = `warn #${w.id}`;
    } else if (item.startsWith('pack')) {
      const coins = Number(arg) || itemsFor(this.econCfg())[item].coins!;
      this.econEnsure(tg);
      this.sql.exec('UPDATE players SET bal = bal + ? WHERE tg_id = ?', coins, tg);
      this.elog(tg, 'pack', coins, `Пакет монет за ${paid}`);
      title = `${String(coins).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} Clutch Coins`;
      text = `${em('coin')} На баланс зачислено <b>${coins}</b> Clutch Coins.`;
      log = `+${coins} coins`;
    } else if (item === 'reset') {
      this.sql.exec('UPDATE players SET kills = 0, deaths = 0, assists = 0, base_played = played, base_wins = wins, updated_at = ? WHERE tg_id = ?', now, tg);
      text = '✅ Статистика сброшена: K/D, AVG, победы и винрейт считаются заново. Матчи, история и ELO на месте.';
      log = `played ${r.played}, wins ${r.wins}, K/D ${kdOf(Number(r.kills), Number(r.deaths))}`;
    } else if (item === 'ql30') {
      const until = this.qualAdd(tg, ITEMS[item].days!);
      text = `${em('medal')} <b>QUAL Лига</b> открыта до <b>${msk(until)}</b>. Стандарт: ${QUAL.games} игр со средним рейтингом от ${QUAL.rate.toFixed(2)}. Выполнишь, и следующий месяц бесплатный.`;
      log = `→ ${msk(until)}`;
      this.liveBroadcast();
    } else if (item.startsWith('pr')) {
      const days = ITEMS[item].days!, until = Math.max(now, Number(r.st_pr ?? 0)) + days * 86_400_000;
      const nc = arg || (premOn(r) ? String(r.pr_nc ?? '') : '');
      this.sql.exec('UPDATE players SET st_pr = ?, pr_nc = ?, updated_at = ? WHERE tg_id = ?', until, nc || null, now, tg);
      text = `${em('crown')} <b>Premium</b> включён до <b>${msk(until)}</b>. Монеты за матч и награда дня ×2, −10% в магазине, прокрутка рулетки каждый день и капитан первым.`;
      log = `${nc || 'без цвета'} +${days}д → ${msk(until)}`;
      this.liveBroadcast();
    } else {
      const days = ITEMS[item].days!, until = Math.max(now, Number(r.nc_until ?? 0)) + days * 86_400_000;
      this.sql.exec('UPDATE players SET nc = ?, nc_until = ?, updated_at = ? WHERE tg_id = ?', arg, until, now, tg);
      text = `✅ Цветной ник «${escHtml(ncById(arg)!.name)}» включён до <b>${msk(until)}</b>. Цвет можно менять в магазине сколько угодно, пока идёт срок.`;
      log = `${arg} +${days}д → ${msk(until)}`;
    }
    this.logAction(tg, String(r.nick), 'shop', null, `${title} · ${paid} · ${log}`);
    this.sql.exec('INSERT INTO notifs (tg_id, kind, title, body, at) VALUES (?, ?, ?, ?, ?)', tg, 'shop', title, text.replace(/<[^>]+>/g, '').replace(/^✅ /, ''), now);
    return { text, title };
  }

  /** The one nick colour of Premium, when it was not picked with the purchase (or Premium came from the staff). */
  async premNc(tg: number, id: string): Promise<Res> {
    const r = this.row(tg);
    if (!r || !premOn(r)) return { ok: false, error: 'no_prem' };
    if (r.pr_nc) return { ok: false, error: 'nc_set' };
    if (!ncById(id)) return { ok: false, error: 'bad_color' };
    this.sql.exec('UPDATE players SET pr_nc = ? WHERE tg_id = ?', id, tg);
    return { ok: true };
  }

  /** A free service use from a promo code (nick change, unwarn, stats reset). */
  async voucherUse(tg: number, item: ItemId, rawArg: string): Promise<Res<{ text: string }>> {
    const r = this.row(tg);
    if (!r) return { ok: false, error: 'not_registered' };
    const v = this.vouchOf(r);
    if (!(v[item] > 0)) return { ok: false, error: 'no_voucher' };
    const arg = item === 'nick' ? cleanNick(rawArg) ?? '' : rawArg;
    const bad = this.orderProblem(tg, item, arg);
    if (bad) return { ok: false, error: bad };
    let text = '';
    this.ctx.storage.transactionSync(() => {
      v[item]--;
      this.sql.exec('UPDATE players SET vouch = ? WHERE tg_id = ?', JSON.stringify(v), tg);
      text = this.applyService(tg, item, arg, 'купон').text;
    });
    return { ok: true, text };
  }

  async orderMark(id: number, status: string, note: string): Promise<void> {
    this.sql.exec('UPDATE orders SET status = ?, note = ? WHERE id = ?', status, note.slice(0, 200), id);
  }

  async orderStatus(id: number, tg: number): Promise<Res<{ status: string; item: string }>> {
    const o = this.order(id);
    if (!o || Number(o.tg_id) !== tg) return { ok: false, error: 'no_order' };
    return { ok: true, status: String(o.status), item: String(o.item) };
  }

  /** Changing the colour is free while the term runs ('' = plain nick for now). */
  async ncPick(tg: number, id: string): Promise<Res<{ nc: string }>> {
    const r = this.row(tg);
    if (!r) return { ok: false, error: 'not_registered' };
    if (Number(r.nc_until ?? 0) <= Date.now()) return { ok: false, error: 'nc_expired' };
    if (id !== '' && !ncById(id)) return { ok: false, error: 'bad_color' };
    this.sql.exec('UPDATE players SET nc = ? WHERE tg_id = ?', id || null, tg);
    return { ok: true, nc: id };
  }

  async nickColors(ids: number[]): Promise<Record<string, string>> {
    const out: Record<string, string> = {};
    for (const id of ids) { const r = this.row(id); const c = r ? ncOf(r) : ''; if (c) out[id] = c; }
    return out;
  }

  /** Writes a registered match: ELO, counters and the log used to undo it. */
  async matchApply(id: number, changes: { tg: number; win: boolean; k: number; a: number; d: number; before: number; after: number }[]): Promise<boolean> {
    const cur = await this.matchGet(id);
    if (!cur || cur.status !== 'confirm') return false;
    const now = Date.now(), q = cur.lg === 'q', rounds = cur.score && cur.score.length === 2 ? cur.score[0] + cur.score[1] : 24;
    this.ctx.storage.transactionSync(() => {
      for (const c of changes) {
        if (!this.row(c.tg)) continue;
        this.econEnsure(c.tg);
        this.sql.exec(q ? 'UPDATE players SET q_elo = ?, q_played = q_played + 1, q_wins = q_wins + ?, q_kills = q_kills + ?, q_assists = q_assists + ?, q_deaths = q_deaths + ? WHERE tg_id = ?'
          : 'UPDATE players SET elo = ?, played = played + 1, wins = wins + ?, kills = kills + ?, assists = assists + ?, deaths = deaths + ? WHERE tg_id = ?',
          c.after, c.win ? 1 : 0, c.k, c.a, c.d, c.tg);
        const cf = this.econCfg(), pr = premOn(this.row(c.tg)!), coins = (cf.matchCoins + cf.killCoins * c.k) * (pr ? PREM.mult : 1);
        if (coins) {
          this.sql.exec('UPDATE players SET bal = bal + ? WHERE tg_id = ?', coins, c.tg);
          this.elog(c.tg, 'match', coins, `Матч #${id}: ${cf.matchCoins} + ${c.k} × ${cf.killCoins}${pr ? ' · Premium ×' + PREM.mult : ''}`);
        }
        this.sql.exec('INSERT OR REPLACE INTO elo_log (match_id, tg_id, win, k, a, d, before, after, created_at, coins, lg, rt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
          id, c.tg, c.win ? 1 : 0, c.k, c.a, c.d, c.before, c.after, now, coins, cur.lg, cardRating(c.k, c.a, c.d, rounds));
      }
      this.sql.exec("UPDATE matches SET status = 'done', updated_at = ? WHERE id = ?", now, id);
    });
    this.liveFinish(id, 'reg');
    for (const c of changes) if (this.row(c.tg)) { this.achSync(c.tg); this.achKick(c.tg); this.refPay(c.tg); if (q) this.qualCheck(c.tg); }
    this.ctx.waitUntil(this.cheatSignals({ ...cur, roster: cur.roster }, changes).catch((e) => console.error('cheat signal', String(e))));
    return true;
  }

  /** Coins the players got for a registered match. */
  async matchCoinsOf(id: number): Promise<Record<number, { n: number; prem: boolean }>> {
    const out: Record<number, { n: number; prem: boolean }> = {};
    for (const l of this.sql.exec('SELECT tg_id, coins FROM elo_log WHERE match_id = ?', id).toArray()) { const r = this.row(Number(l.tg_id)); if (r) out[Number(l.tg_id)] = { n: Number(l.coins ?? 0), prem: premOn(r) }; }
    return out;
  }

  /** Takes a registered match back: every player gets the ELO change reversed. */
  async matchUndo(id: number): Promise<UndoRow[] | null> {
    const cur = await this.matchGet(id);
    if (!cur || cur.status !== 'done') return null;
    const logs = this.sql.exec('SELECT * FROM elo_log WHERE match_id = ?', id).toArray();
    const out: UndoRow[] = [], lg: League = cur.lg;
    const people = logs.map((l) => Number(l.tg_id)).filter((x) => this.row(x));
    const had = new Map(people.map((x) => [x, this.achReached(x)]));
    this.ctx.storage.transactionSync(() => {
      for (const l of logs) {
        // lost ELO that was already given back (a cheater in the other team) is not given twice
        const back = Number(this.sql.exec('SELECT n FROM elo_back WHERE match_id = ? AND tg_id = ?', id, Number(l.tg_id)).toArray()[0]?.n ?? 0), delta = Number(l.after) - Number(l.before) + back;
        this.sql.exec(String(l.lg ?? '') === 'q' ? 'UPDATE players SET q_elo = MAX(100, q_elo - ?), q_played = MAX(0, q_played - 1), q_wins = MAX(0, q_wins - ?), q_kills = MAX(0, q_kills - ?), q_assists = MAX(0, q_assists - ?), q_deaths = MAX(0, q_deaths - ?) WHERE tg_id = ?'
          : 'UPDATE players SET elo = MAX(100, elo - ?), played = MAX(0, played - 1), wins = MAX(0, wins - ?), kills = MAX(0, kills - ?), assists = MAX(0, assists - ?), deaths = MAX(0, deaths - ?) WHERE tg_id = ?',
          delta, Number(l.win), Number(l.k), Number(l.a), Number(l.d), Number(l.tg_id));
        if (Number(l.coins ?? 0) && this.row(Number(l.tg_id))) {
          this.sql.exec('UPDATE players SET bal = MAX(0, bal - ?) WHERE tg_id = ?', Number(l.coins), Number(l.tg_id));
          this.elog(Number(l.tg_id), 'match', -Number(l.coins), `Матч #${id}: регистрация отменена`);
        }
        // the best ELO ever, if this match had set it
        const r = this.row(Number(l.tg_id));
        if (r && !lg && Number(r.ach_maxelo) === Number(l.after)) this.sql.exec('UPDATE players SET ach_maxelo = 0 WHERE tg_id = ?', Number(l.tg_id));
        out.push({ tg: Number(l.tg_id), delta, coins: Number(l.coins ?? 0), cal: !!r && Number(lg ? r.q_played : r.played) < CALIB_MATCHES, played: Number((lg ? r?.q_played : r?.played) ?? 0), took: [] });
      }
      this.sql.exec('DELETE FROM elo_log WHERE match_id = ?', id);
      this.sql.exec('DELETE FROM elo_back WHERE match_id = ?', id);
      this.sql.exec("UPDATE matches SET status = 'taken', stats = NULL, winner = NULL, tmpl_msg = NULL, updated_at = ? WHERE id = ?", Date.now(), id);
    });
    for (const o of out) if (this.row(o.tg)) { o.took = this.achTakeBack(o.tg, had.get(o.tg)!, id); this.achSync(o.tg); }
    return out;
  }

  /** Tasks whose goal is reached now, claimed or not. */
  private achReached(tg: number): Set<string> {
    const S = this.achStats(tg);
    return new Set(S ? achList(S, new Map()).filter((a) => a.st === 'ready').map((a) => a.id) : []);
  }
  /** After an undone match: the coins and banners of the tasks only that match had finished go back. */
  private achTakeBack(tg: number, had: Set<string>, match: number): string[] {
    const now = this.achReached(tg), names: string[] = [];
    const claimed = new Set(this.sql.exec('SELECT id FROM ach_claims WHERE tg_id = ?', tg).toArray().map((x) => String(x.id)));
    const S = this.achStats(tg);
    if (!S) return [];
    for (const a of achList(S, new Map())) {
      if (!had.has(a.id) || now.has(a.id)) continue;
      this.sql.exec('DELETE FROM ach_seen WHERE tg_id = ? AND id = ?', tg, a.id); // the bot tells about it again when it is done for real
      if (!claimed.has(a.id)) continue;
      this.ctx.storage.transactionSync(() => {
        this.sql.exec('DELETE FROM ach_claims WHERE tg_id = ? AND id = ?', tg, a.id);
        this.sql.exec('UPDATE players SET bal = MAX(0, bal - ?) WHERE tg_id = ?', a.coins, tg);
        this.elog(tg, 'ach', -a.coins, `Достижение «${a.t}» снято: матч #${match} отменён`);
        if (a.bn != null) {
          this.sql.exec("UPDATE items SET status = 'gone', done_at = ? WHERE tg_id = ? AND kind = 'banner' AND idx = ? AND src = 'Достижение' AND status = 'own'", Date.now(), tg, a.bn);
          const r = this.row(tg);
          try { const p = r && r.progress ? JSON.parse(String(r.progress)) : {}; const k = p.bEq >= AB ? 'pB' : 'bEq'; if (p[k] === a.bn) { p[k] = -1; this.sql.exec('UPDATE players SET progress = ? WHERE tg_id = ?', JSON.stringify(p), tg); } } catch { /* no progress */ }
        }
      });
      names.push(a.t);
    }
    return names;
  }

  /* ---------- roles, punishments, notifications, tickets ---------- */

  /** Everybody with a role in the project, the owner included: the red «Staff» badge. */
  private staffIds: Set<number> | null = null;
  private vs(r: Record<string, SqlStorageValue>): string {
    if (!this.staffIds) {
      this.staffIds = new Set(this.sql.exec('SELECT tg_id FROM roles').toArray().map((x) => Number(x.tg_id)));
      const own = this.sql.exec("SELECT v FROM settings WHERE k = 'owner_id'").toArray()[0];
      if (own) this.staffIds.add(Number(own.v));
    }
    return vsBase(r) + (this.staffIds.has(Number(r.tg_id)) ? 's' : '') + String(r.wk ?? '');
  }
  private stOf(r: Record<string, SqlStorageValue>): Statuses {
    const now = Date.now(), t = (x: unknown) => (Number(x ?? 0) > now ? Number(x) : 0);
    return { vs: this.vs(r), fpl: !!Number(r.st_fpl ?? 0), ql: t(r.st_ql), pr: t(r.st_pr), nc: t(r.st_pr) && ncById(r.pr_nc) ? String(r.pr_nc) : '', v: !!Number(r.st_v ?? 0), y: String(r.st_yt ?? ''), t: String(r.st_tt ?? '') };
  }

  async roleOf(tgId: number): Promise<string | null> {
    const r = this.sql.exec('SELECT role FROM roles WHERE tg_id = ?', tgId).toArray()[0];
    return r ? String(r.role) : null;
  }

  /** The role that works now: a blocked member of the staff has none. */
  async roleActive(tgId: number): Promise<string | null> { return this.isBanned(tgId) ? null : this.roleOf(tgId); }

  async setRole(by: number, byNick: string, target: number, role: string | null): Promise<Res<{ same?: boolean }>> {
    if (!this.row(target)) return { ok: false, error: 'no_player' };
    if ((await this.roleOf(target)) === role) return { ok: true, same: true }; // nothing changes: no messages either
    if (role === null) this.sql.exec('DELETE FROM roles WHERE tg_id = ?', target);
    else this.sql.exec('INSERT INTO roles (tg_id, role, by, at) VALUES (?, ?, ?, ?) ON CONFLICT(tg_id) DO UPDATE SET role = excluded.role, by = excluded.by, at = excluded.at', target, role, by, Date.now());
    this.staffIds = null;
    this.logAction(by, byNick, role ? 'role' : 'unrole', target, role ?? '');
    this.liveBroadcast();
    return { ok: true };
  }

  async staff(): Promise<{ id: number; nick: string; role: string; at: number }[]> {
    return this.sql.exec('SELECT r.tg_id, r.role, r.at, p.nick FROM roles r LEFT JOIN players p ON p.tg_id = r.tg_id ORDER BY r.at DESC').toArray()
      .map((r) => ({ id: Number(r.tg_id), nick: String(r.nick ?? r.tg_id), role: String(r.role), at: Number(r.at) }));
  }

  private punRow(r: Record<string, SqlStorageValue>): Punishment {
    return { id: Number(r.id), tg: Number(r.tg_id), type: String(r.type), reason: String(r.reason), until: r.until == null ? null : Number(r.until),
      by: String(r.by_nick ?? ''), at: Number(r.at), lifted: r.lifted_at != null, liftedBy: String(r.lifted_by ?? '') };
  }

  async punish(by: number, byNick: string, target: number, type: string, until: number | null, reason: string, fromCheck = false): Promise<Res<{ p: Punishment; nick: string; warns?: number; auto?: Punishment; qual?: 'closed' | 'fpl' }>> {
    const t = this.row(target);
    if (!t) return { ok: false, error: 'no_player' };
    if (type === 'qwarn' && !qualOn(t)) return { ok: false, error: 'no_qual' };
    const now = Date.now();
    this.sql.exec('INSERT INTO punishments (tg_id, type, reason, until, by, by_nick, at) VALUES (?, ?, ?, ?, ?, ?, ?)', target, type, reason, until, by, byNick, now);
    const id = Number(this.sql.exec('SELECT last_insert_rowid() AS id').one().id);
    this.logAction(by, byNick, 'punish', target, `${PUNISH_NAME[type] || type} · ${until ? 'до ' + msk(until) : type === 'warn' || type === 'qwarn' ? 'warn' : 'навсегда'} · ${reason}`);
    const p = this.punRow(this.sql.exec('SELECT * FROM punishments WHERE id = ?', id).one());
    if (type === 'ban') { this.banMap = null; this.liveBroadcast(); }
    if (type === 'ban' && !fromCheck) { // blocked by hand while a check goes on: there is nothing left to check (a short ban doesn't free from a check that was refused)
      const c = this.checkNow(target);
      if (c && (c.st !== 'ref' || until === null)) await this.checkDone(c.id, [c.st], 'ban', by, byNick);
    }
    if (type === 'ban' || type === 'mm') await this.liveExpel(target, type === 'ban');
    // Rule 6.4: warns of the Qual League, 3/3 close it even if it is paid for. FPL is given by hand and opens QUAL by itself: the staff decides.
    if (type === 'qwarn') {
      const n = this.activeWarns(target, 'qwarn');
      if (n < WARN_LIMIT) return { ok: true, p, nick: String(t.nick), warns: n };
      this.sql.exec("UPDATE punishments SET lifted_at = ?, lifted_by = 'Авто: 3/3' WHERE tg_id = ? AND type = 'qwarn' AND lifted_at IS NULL", now, target);
      this.sql.exec('UPDATE players SET st_ql = 0, ql_from = 0, ql_end = 0, ql_warn = 0 WHERE tg_id = ?', target);
      this.logAction(0, SYSTEM_NICK, 'punish', target, `QUAL закрыта: ${WARN_LIMIT}/${WARN_LIMIT} варнов лиги`);
      const fpl = !!Number(t.st_fpl ?? 0);
      if (!fpl) { const L = this.liveGet(), l = Lv.lobbyOf(L, 'u' + target); if (l && l.lg && l.st === 'wait') { Lv.expel(L, 'u' + target, false); Lv.cleanup(L, now); this.liveSave(); } }
      this.liveBroadcast();
      return { ok: true, p, nick: String(t.nick), warns: n, qual: fpl ? 'fpl' : 'closed' };
    }
    if (type !== 'warn') return { ok: true, p, nick: String(t.nick) };
    // Warns: 3/3 → the system gives a 2-hour mute (no matches) and the warns burn.
    const warns = this.activeWarns(target);
    if (warns < WARN_LIMIT) return { ok: true, p, nick: String(t.nick), warns };
    const muteUntil = now + AUTO_MUTE_MS, why = `${reason} (${WARN_LIMIT}/${WARN_LIMIT} варнов)`;
    this.sql.exec("UPDATE punishments SET lifted_at = ?, lifted_by = 'Авто: 3/3' WHERE tg_id = ? AND type = 'warn' AND lifted_at IS NULL", now, target);
    this.sql.exec("INSERT INTO punishments (tg_id, type, reason, until, by, by_nick, at) VALUES (?, 'mm', ?, ?, 0, ?, ?)", target, why, muteUntil, SYSTEM_NICK, now);
    const mid = Number(this.sql.exec('SELECT last_insert_rowid() AS id').one().id);
    await this.liveExpel(target, false);
    this.logAction(0, SYSTEM_NICK, 'punish', target, `${PUNISH_NAME.mm} · до ${msk(muteUntil)} · ${why}`);
    return { ok: true, p, nick: String(t.nick), warns, auto: this.punRow(this.sql.exec('SELECT * FROM punishments WHERE id = ?', mid).one()) };
  }

  private activeWarns(tg: number, type = 'warn'): number {
    return Number(this.sql.exec('SELECT COUNT(*) AS n FROM punishments WHERE tg_id = ? AND type = ? AND lifted_at IS NULL', tg, type).one().n);
  }

  /** Name, @username and Telegram name of players, for the staff group's logs. */
  async brief(ids: number[]): Promise<Record<string, { nick: string; user: string; name: string; gid: string }>> {
    const out: Record<string, { nick: string; user: string; name: string; gid: string }> = {};
    for (const id of ids) {
      const r = this.row(id);
      if (r) out[id] = { nick: String(r.nick), user: String(r.tg_username ?? ''), name: String(r.tg_name ?? ''), gid: String(r.gid) };
    }
    return out;
  }

  /** A registration that was undone goes back to the registrars: new topic, status «new». */
  async matchReopen(id: number, chat: string, topic: number, msg: number): Promise<MatchRow | null> {
    const cur = await this.matchGet(id);
    if (!cur || cur.status === 'done') return null;
    this.sql.exec("UPDATE matches SET chat = ?, topic = ?, msg = ?, status = 'new', taker = NULL, taker_name = NULL, tmpl_msg = NULL, stats = NULL, winner = NULL, score = NULL, cancelled = 0, fwait = 0, rem = 0, updated_at = ? WHERE id = ?",
      chat, topic, msg, Date.now(), id);
    this.ctx.waitUntil(this.armAlarm());
    return this.matchGet(id);
  }

  /* ---------- economy ---------- */

  /** First touch of the server economy: what the app kept so far is taken over once (coins capped). */
  private econEnsure(tg: number): void {
    const r = this.row(tg);
    if (!r || Number(r.econ_init)) return;
    let p: Record<string, unknown> = {};
    try { p = r.progress ? JSON.parse(String(r.progress)) : {}; } catch { p = {}; }
    const num = (v: unknown, d: number, hi: number) => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0, Math.min(hi, Math.round(v))) : d);
    const had = r.progress != null;
    const now = Date.now();
    this.ctx.storage.transactionSync(() => {
      this.sql.exec('UPDATE players SET bal = ?, spins = ?, free_open = ?, econ_init = 1 WHERE tg_id = ?',
        had ? num(p.bal, this.econCfg().startBal, CAT.importCap) : this.econCfg().startBal, had ? num(p.spins, CAT.startSpins, 20) : CAT.startSpins, num(p.freeOpen, 0, 10), tg);
      const own = (key: string, kind: string, max: number) => (Array.isArray(p[key]) ? (p[key] as unknown[]) : []).forEach((v, i) => {
        if (v && kind === 'frame' && goneFrame(i)) this.sql.exec('UPDATE players SET bal = bal + ? WHERE tg_id = ?', CAT.frames[i][2], tg);
        else if (v && i < max) this.sql.exec("INSERT INTO items (tg_id, kind, idx, src, legacy, at) VALUES (?, ?, ?, 'Перенесено из старой версии', 1, ?)", tg, kind, i, now);
      });
      own('fOwn', 'frame', CAT.frames.length);
      own('bOwn', 'banner', CAT.banners.length);
      (Array.isArray(p.sOwn) ? (p.sOwn as unknown[]) : []).forEach((v, i) => {
        for (let k = 0; k < Math.min(3, num(v, 0, 3)) && i < CAT.skins.length; k++)
          this.sql.exec("INSERT INTO items (tg_id, kind, idx, src, legacy, at) VALUES (?, 'skin', ?, 'Перенесено из старой версии', 1, ?)", tg, i, now);
      });
    });
  }

  private ownsItem(tg: number, kind: string, idx: number): boolean {
    return !!this.sql.exec("SELECT 1 FROM items WHERE tg_id = ? AND kind = ? AND idx = ? AND status IN ('own', 'pending')", tg, kind, idx).toArray().length;
  }

  /** ms until the free spin (one per 24 hours, counted from the last free one); 0 = ready. */
  private spinIn(r: Record<string, unknown>): number {
    return Math.max(0, Number(r.spin_at || 0) + SPIN_FREE_MS - Date.now());
  }

  /** Premium: one wheel spin a day, given when the player opens the app that day (Moscow time). */
  private premSpin(tg: number): void {
    const r = this.row(tg), today = mskDay(Date.now());
    if (!r || !premOn(r) || String(r.pr_day ?? '') === today) return;
    this.sql.exec('UPDATE players SET spins = spins + 1, pr_day = ? WHERE tg_id = ?', today, tg);
    this.elog(tg, 'prem', 0, 'Premium: прокрутка рулетки на сегодня');
  }

  /** Two spins for the project's owner, once (he asked for them on 25.12 to try the new wheel). */
  private ownerGift(tg: number): void {
    const own = this.sql.exec("SELECT v FROM settings WHERE k = 'owner_id'").toArray()[0], key = 'gift:spins2512';
    if (!own || Number(own.v) !== tg || this.sql.exec('SELECT 1 FROM once_keys WHERE k = ?', key).toArray().length) return;
    this.sql.exec('INSERT INTO once_keys (k, at) VALUES (?, ?)', key, Date.now());
    this.sql.exec('UPDATE players SET spins = spins + 2 WHERE tg_id = ?', tg);
    this.elog(tg, 'admin', 0, 'Подарок владельцу: 2 прокрутки рулетки');
  }

  econState(tg: number): EconState | undefined {
    this.econEnsure(tg);
    this.premSpin(tg);
    this.ownerGift(tg);
    const r = this.row(tg);
    if (!r) return undefined;
    const today = mskDay(Date.now()), yesterday = mskDay(Date.now() - 86_400_000);
    const items = this.sql.exec("SELECT * FROM items WHERE tg_id = ? AND status IN ('own', 'pending', 'paid') ORDER BY id DESC", tg).toArray();
    const fOwn = CAT.frames.map(() => false), bOwn: boolean[] = new Array(BANNERS_TOTAL).fill(false), sOwn = CAT.skins.map(() => 0), tOwn = THEMES.map((_, i) => i === 0);
    const inv: EconState['inv'] = [];
    for (const it of items) {
      const i = Number(it.idx), st = String(it.status);
      if (it.kind === 'frame' && i < fOwn.length) fOwn[i] = true;
      else if (it.kind === 'banner' && i < bOwn.length) bOwn[i] = true;
      else if (it.kind === 'theme' && i < tOwn.length) tOwn[i] = true;
      else if (it.kind === 'skin' && i < sOwn.length) {
        if (st !== 'paid') sOwn[i]++;
        inv.push({ id: Number(it.id), idx: i, src: String(it.src ?? ''), at: Number(it.at), status: st, legacy: !!Number(it.legacy) });
      }
    }
    const at = String(r.daily_at ?? ''), n = Number(r.daily_n || 0);
    const daily = at === today ? { n: Math.max(1, n), claimed: true } : { n: at === yesterday && n ? (n % 7) + 1 : 1, claimed: false };
    const keys = this.keysOf(r);
    if (premOn(r)) fOwn[CAT.premFrame] = true;
    const spinIn = this.spinIn(r);
    return { bal: Number(r.bal), spins: Number(r.spins) + (spinIn ? 0 : 1), spinIn, freeOpen: keys[0], keys, tOwn, vouch: this.vouchOf(r), fOwn, bOwn, sOwn, inv: [...inv.filter((x) => x.status !== 'paid'), ...inv.filter((x) => x.status === 'paid').slice(0, 30)].slice(0, 300), daily };
  }

  /** Gives a drop: coins, an item (a frame/banner already owned turns into coins), a free case. Returns the coins it added. */
  private give(tg: number, d: Drop, src: string): { dup: boolean; credit: number; item?: number } {
    const [kind, v] = d;
    if (kind === 'coin') { this.sql.exec('UPDATE players SET bal = bal + ? WHERE tg_id = ?', v, tg); return { dup: false, credit: v }; }
    if (kind === 'case') { if (v) this.setKeys(tg, (a) => { a[v]++; }); else this.sql.exec('UPDATE players SET free_open = free_open + 1 WHERE tg_id = ?', tg); return { dup: false, credit: 0 }; }
    if (kind === 'prem') {
      const now = Date.now(), was = Number(this.row(tg)!.st_pr ?? 0), until = Math.max(now, was) + v * 86_400_000;
      this.sql.exec('UPDATE players SET st_pr = ?, updated_at = ? WHERE tg_id = ?', until, now, tg);
      if (was <= now) this.sql.exec('UPDATE players SET pr_nc = NULL WHERE tg_id = ?', tg); // a new term: the colour of the nick is picked again
      this.sql.exec("INSERT INTO notifs (tg_id, kind, title, body, at) VALUES (?, 'shop', ?, ?, ?)", tg, `Premium на ${v} дней`, `${src}. Работает до ${msk(until)}.`, now);
      return { dup: false, credit: 0 };
    }
    if (kind === 'nc') { this.ncAdd(tg, v); return { dup: false, credit: 0 }; }
    if ((kind === 'frame' || kind === 'banner') && this.ownsItem(tg, kind, v)) {
      const dup = this.econCfg().dupCoins;
      this.sql.exec('UPDATE players SET bal = bal + ? WHERE tg_id = ?', dup, tg);
      return { dup: true, credit: dup };
    }
    if (kind === 'frame' || kind === 'banner' || kind === 'skin') {
      this.sql.exec('INSERT INTO items (tg_id, kind, idx, src, at) VALUES (?, ?, ?, ?, ?)', tg, kind, v, src, Date.now());
      return { dup: false, credit: 0, item: Number(this.sql.exec('SELECT last_insert_rowid() AS id').one().id) };
    }
    if (kind === 'spins') this.sql.exec('UPDATE players SET spins = spins + ? WHERE tg_id = ?', v, tg);
    return { dup: false, credit: 0 };
  }

  async econCase(tg: number, ci: number): Promise<Res<{ drop: Drop; dup: boolean; credit: number; free: boolean; state: EconState }>> {
    if (!Number.isInteger(ci) || !CAT.cases[ci]) return { ok: false, error: 'bad_case' };
    this.econEnsure(tg);
    const r = this.row(tg);
    if (!r) return { ok: false, error: 'not_registered' };
    const cfg = this.econCfg(), name = CAT.cases[ci][1], price = this.cfgFor(r).cases[ci];
    const keys = this.keysOf(r), free = keys[ci] > 0;
    if (!free && ci === WCASE.case) return { ok: false, error: 'week_key' }; // never sold
    if (!free && Number(r.bal) < price) return { ok: false, error: 'no_coins' };
    const drop = rollCase(ci, cfg);
    let got = { dup: false, credit: 0 };
    this.ctx.storage.transactionSync(() => {
      if (free) this.useKey(tg, ci);
      else this.sql.exec('UPDATE players SET bal = bal - ? WHERE tg_id = ?', price, tg);
      got = this.give(tg, drop, `Кейс ${name}`);
      if (drop[2] === 'legend' && drop[0] !== 'coin') this.sql.exec('INSERT OR IGNORE INTO once_keys (k, at) VALUES (?, ?)', 'achlg:' + tg, Date.now());
      this.elog(tg, 'case', (free ? 0 : -price) + got.credit, `Кейс ${name}${free ? ' (бесплатно)' : ''} → ${this.dropText(drop, got.dup)}`);
    });
    this.achKick(tg);
    if (drop[0] === 'prem' || drop[0] === 'nc') this.liveBroadcast(); // the crown and the colour show at once
    return { ok: true, drop, dup: got.dup, credit: got.credit, free, state: this.econState(tg)! };
  }

  async econSpin(tg: number): Promise<Res<{ k: number; drop: Drop; dup: boolean; credit: number; state: EconState }>> {
    this.econEnsure(tg);
    const r = this.row(tg);
    if (!r) return { ok: false, error: 'not_registered' };
    const st = this.econState(tg)!, free = !st.spinIn;
    if (st.spins <= 0) return { ok: false, error: 'no_spins' };
    const { k, drop } = rollWheel();
    let got = { dup: false, credit: 0 };
    this.ctx.storage.transactionSync(() => {
      if (free) this.sql.exec('UPDATE players SET spin_at = ? WHERE tg_id = ?', Date.now(), tg);
      else this.sql.exec('UPDATE players SET spins = spins - 1 WHERE tg_id = ?', tg);
      got = this.give(tg, drop, 'Колесо призов');
      this.elog(tg, 'spin', got.credit, `Рулетка → ${this.dropText(drop, got.dup)}`);
    });
    this.achKick(tg);
    return { ok: true, k, drop, dup: got.dup, credit: got.credit, state: this.econState(tg)! };
  }

  async econBuy(tg: number, kind: string, idx: number): Promise<Res<{ state: EconState }>> {
    const list: unknown[] | null = kind === 'frame' ? CAT.frames : kind === 'banner' ? CAT.banners : kind === 'theme' ? THEMES : null;
    if (!list || !Number.isInteger(idx) || !list[idx] || (kind === 'theme' && idx === 0) || (kind === 'frame' && goneFrame(idx))) return { ok: false, error: 'bad_item' };
    this.econEnsure(tg);
    const r = this.row(tg);
    if (!r) return { ok: false, error: 'not_registered' };
    if (kind === 'frame' && idx === CAT.premFrame) return { ok: false, error: 'prem_only' };
    if (kind === 'frame' && idx === WCASE.frame) return { ok: false, error: 'week_only' };
    if (this.ownsItem(tg, kind, idx)) return { ok: false, error: 'owned' };
    const price = (kind === 'frame' ? this.cfgFor(r).frames : kind === 'banner' ? this.cfgFor(r).banners : this.cfgFor(r).themes)[idx];
    if (Number(r.bal) < price) return { ok: false, error: 'no_coins' };
    this.ctx.storage.transactionSync(() => {
      this.sql.exec('UPDATE players SET bal = bal - ? WHERE tg_id = ?', price, tg);
      this.sql.exec("INSERT INTO items (tg_id, kind, idx, src, at) VALUES (?, ?, ?, 'Магазин', ?)", tg, kind, idx, Date.now());
      this.elog(tg, 'buy', -price, `Покупка: ${itemName(kind as 'frame', idx)}`);
    });
    return { ok: true, state: this.econState(tg)! };
  }

  /** Daily reward: day n of the 7-day cycle; missing a day starts again from day 1. */
  async econDaily(tg: number): Promise<Res<{ n: number; drop: Drop; credit: number; state: EconState }>> {
    this.econEnsure(tg);
    const st = this.econState(tg);
    if (!st) return { ok: false, error: 'not_registered' };
    if (st.daily.claimed) return { ok: false, error: 'already' };
    const n = st.daily.n, drop = dailyReward(n, this.cfgFor(this.row(tg)!));
    let got = { dup: false, credit: 0 };
    this.ctx.storage.transactionSync(() => {
      this.sql.exec('UPDATE players SET daily_at = ?, daily_n = ? WHERE tg_id = ?', mskDay(Date.now()), n, tg);
      got = this.give(tg, drop, 'Награда дня');
      this.elog(tg, 'daily', got.credit, `Награда дня · день ${n}`);
    });
    this.achKick(tg);
    return { ok: true, n, drop, credit: got.credit, state: this.econState(tg)! };
  }

  /** Coins bought for Stars. */
  econAddCoins(tg: number, amount: number): void {
    this.econEnsure(tg);
    this.sql.exec('UPDATE players SET bal = bal + ? WHERE tg_id = ?', amount, tg);
  }

  /** A skin goes to «На выводе»: the staff hands it out in the game, then marks it. */
  async econWithdraw(tg: number, id: number): Promise<Res<{ item: { id: number; idx: number; src: string; at: number; legacy: boolean }; state: EconState }>> {
    const it = this.sql.exec("SELECT * FROM items WHERE id = ? AND tg_id = ? AND kind = 'skin'", id, tg).toArray()[0];
    if (!it) return { ok: false, error: 'no_item' };
    if (it.status !== 'own') return { ok: false, error: it.status === 'pending' ? 'pending' : 'no_item' };
    this.sql.exec("UPDATE items SET status = 'pending' WHERE id = ?", id);
    this.elog(tg, 'withdraw', 0, `Заявка на вывод: ${itemName('skin', Number(it.idx))} (#${id})`);
    return { ok: true, item: { id, idx: Number(it.idx), src: String(it.src ?? ''), at: Number(it.at), legacy: !!Number(it.legacy) }, state: this.econState(tg)! };
  }

  async econPayMsg(id: number, chat: string, msg: number): Promise<void> {
    this.sql.exec('UPDATE items SET pay_chat = ?, pay_msg = ? WHERE id = ?', chat, msg, id);
  }

  /** Staff answer to a withdrawal: paid (the skin leaves the inventory) or declined (it comes back). */
  async econPayout(id: number, ok: boolean, by: string): Promise<Res<{ tg: number; idx: number }>> {
    const it = this.sql.exec("SELECT * FROM items WHERE id = ? AND kind = 'skin'", id).toArray()[0];
    if (!it || it.status !== 'pending') return { ok: false, error: 'not_pending' };
    this.sql.exec('UPDATE items SET status = ?, done_at = ?, done_by = ? WHERE id = ?', ok ? 'paid' : 'own', Date.now(), by, id);
    this.elog(Number(it.tg_id), 'payout', 0, `${ok ? 'Выдан' : 'Вывод отклонён'}: ${itemName('skin', Number(it.idx))} (#${id}) · ${by}`);
    return { ok: true, tg: Number(it.tg_id), idx: Number(it.idx) };
  }

  /* ---------- project settings (admin panel) ---------- */

  private cfgCache: EconCfg | null = null;
  /** Prices, chances and rewards: the defaults from catalog.json with the owner's changes on top. */
  /** The settings as this player sees them: with Premium everything for coins is 10% off, the daily reward is doubled. */
  private cfgFor(r: Record<string, SqlStorageValue>): EconCfg { return premOn(r) ? premCfg(this.econCfg()) : this.econCfg(); }
  econCfg(): EconCfg {
    if (this.cfgCache) return this.cfgCache;
    const raw = this.sql.exec("SELECT v FROM settings WHERE k = 'econ_cfg'").toArray()[0];
    let stored: unknown = null;
    try { stored = raw ? JSON.parse(String(raw.v)) : null; } catch { stored = null; }
    this.cfgCache = stored ? mergeCfg(stored) : defaultCfg();
    return this.cfgCache;
  }

  async getEconCfg(): Promise<{ cfg: EconCfg; def: EconCfg }> {
    return { cfg: this.econCfg(), def: defaultCfg() };
  }

  /** Saves new settings (whole object, checked) or the defaults (null). Returns what changed, for the logs. */
  async setEconCfg(raw: unknown, by: number, byNick: string): Promise<Res<{ cfg: EconCfg; changes: string[] }>> {
    const before = this.econCfg();
    let next: EconCfg;
    if (raw === null) next = defaultCfg();
    else {
      const v = validateCfg(raw);
      if (!v.ok) return { ok: false, error: v.error };
      next = v.cfg;
    }
    const changes = cfgDiff(before, next);
    if (raw === null) this.sql.exec("DELETE FROM settings WHERE k = 'econ_cfg'");
    else this.sql.exec("INSERT INTO settings (k, v) VALUES ('econ_cfg', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v", JSON.stringify(next));
    this.cfgCache = null;
    if (changes.length) this.logAction(by, byNick, 'cfg', null, changes.join('; ').slice(0, 290));
    return { ok: true, cfg: this.econCfg(), changes };
  }

  /* ---------- free case opens, free service uses, the economy log ---------- */

  private keysOf(r: Record<string, SqlStorageValue>): number[] {
    let k: unknown = null;
    try { k = r.ckeys ? JSON.parse(String(r.ckeys)) : null; } catch { k = null; }
    const a = Array.isArray(k) ? k : [];
    return CAT.cases.map((_, i) => Math.max(0, Math.floor(Number(a[i]) || 0)) + (i === 0 ? Number(r.free_open || 0) : 0));
  }

  private setKeys(tg: number, change: (keys: number[]) => void): void {
    const r = this.row(tg)!;
    let k: unknown = null;
    try { k = r.ckeys ? JSON.parse(String(r.ckeys)) : null; } catch { k = null; }
    const a = CAT.cases.map((_, i) => Math.max(0, Math.floor(Number((Array.isArray(k) ? k : [])[i]) || 0)));
    change(a);
    this.sql.exec('UPDATE players SET ckeys = ? WHERE tg_id = ?', JSON.stringify(a.map((x) => Math.max(0, x))), tg);
  }

  /** One free open of case ci: the old daily-reward opens (free_open, case 0) go first. */
  private useKey(tg: number, ci: number): void {
    const r = this.row(tg)!;
    if (ci === 0 && Number(r.free_open) > 0) { this.sql.exec('UPDATE players SET free_open = free_open - 1 WHERE tg_id = ?', tg); return; }
    this.setKeys(tg, (a) => { a[ci]--; });
  }

  private vouchOf(r: Record<string, SqlStorageValue>): Record<string, number> {
    let v: unknown = null;
    try { v = r.vouch ? JSON.parse(String(r.vouch)) : null; } catch { v = null; }
    const o = (v && typeof v === 'object' ? v : {}) as Record<string, unknown>;
    return { nick: Math.max(0, Number(o.nick) || 0), unwarn: Math.max(0, Number(o.unwarn) || 0), reset: Math.max(0, Number(o.reset) || 0) };
  }

  private elog(tg: number, kind: string, coins: number, detail: string): void {
    this.sql.exec('INSERT INTO econ_log (tg_id, kind, coins, detail, at) VALUES (?, ?, ?, ?, ?)', tg, kind, Math.round(coins), detail.slice(0, 200), Date.now());
  }

  /** Days of the coloured nick: they add up; without a colour the old one stays (the player changes it in the shop for free). */
  private ncAdd(tg: number, days: number, g?: string): { id: string; until: number } {
    const p = this.row(tg)!, now = Date.now(), id = g && ncById(g) ? g : ncById(p.nc) ? String(p.nc) : NICK_COLORS[0].id;
    const until = Math.max(now, Number(p.nc_until ?? 0)) + days * 86_400_000;
    this.sql.exec('UPDATE players SET nc = ?, nc_until = ?, updated_at = ? WHERE tg_id = ?', id, until, now, tg);
    return { id, until };
  }

  private dropText(d: Drop, dup: boolean): string {
    const [k, v] = d;
    if (k === 'prem') return `Premium на ${v} дней`;
    if (k === 'nc') return `цветной ник на ${v} дней`;
    if (k === 'case' && v === WCASE.case) return 'ещё одно бесплатное открытие';
    if (k === 'coin') return `${v} монет`;
    if (k === 'case') return 'бесплатный кейс';
    if (k === 'spins') return `${v} прокрутки рулетки`;
    return itemName(k, v) + (dup ? ` (повтор → ${this.econCfg().dupCoins} монет)` : '');
  }

  /** Gives a list of rewards (promo code, admin). Runs inside a transaction. Returns what each line became. */
  private grantRewards(tg: number, rewards: Reward[], src: string): { r: Reward; dup?: boolean; nc?: { id: string; until: number } }[] {
    this.econEnsure(tg);
    const out: { r: Reward; dup?: boolean; nc?: { id: string; until: number } }[] = [];
    const now = Date.now();
    let coins = 0;
    for (const r of rewards) {
      if (r.t === 'coins') { this.sql.exec('UPDATE players SET bal = bal + ? WHERE tg_id = ?', r.n!, tg); coins += r.n!; out.push({ r }); }
      else if (r.t === 'spins') { this.sql.exec('UPDATE players SET spins = spins + ? WHERE tg_id = ?', r.n!, tg); out.push({ r }); }
      else if (r.t === 'case') { this.setKeys(tg, (a) => { a[r.ci!] += r.n!; }); out.push({ r }); }
      else if (r.t === 'frame' || r.t === 'banner' || r.t === 'skin') {
        const g = this.give(tg, [r.t, r.i!, 'common'], src);
        coins += g.credit;
        out.push({ r, dup: g.dup });
      } else if (r.t === 'nc') {
        out.push({ r, nc: this.ncAdd(tg, r.days!, r.g) });
      } else if (r.t in VOUCHERS) {
        const p = this.row(tg)!, v = this.vouchOf(p), k = VOUCHERS[r.t];
        v[k] = (v[k] || 0) + r.n!;
        this.sql.exec('UPDATE players SET vouch = ? WHERE tg_id = ?', JSON.stringify(v), tg);
        out.push({ r });
      }
    }
    this.elog(tg, src.startsWith('Промокод') ? 'promo' : src.startsWith('Аирдроп') ? 'drop' : 'admin', coins, `${src}: ${rewards.map((x) => rewardText(x, ncName)).join(', ')}`);
    return out;
  }

  /* ---------- promo codes ---------- */

  private promoRow(r: Record<string, SqlStorageValue>) {
    let rewards: Reward[] = [];
    try { rewards = JSON.parse(String(r.rewards)); } catch { rewards = []; }
    const until = r.until == null ? null : Number(r.until), max = r.max_uses == null ? null : Number(r.max_uses), used = Number(r.used);
    const status = !Number(r.active) ? 'off' : until && until <= Date.now() ? 'expired' : max && used >= max ? 'spent' : 'on';
    return { id: Number(r.id), code: String(r.code), rewards, max, used, until, active: !!Number(r.active), status, by: String(r.by_nick ?? ''), at: Number(r.at) };
  }

  async promoCreate(by: number, byNick: string, body: Record<string, unknown>): Promise<Res<{ promo: ReturnType<Hub['promoRow']> }>> {
    const code = String(body.code ?? '').trim().toUpperCase();
    if (!/^[A-Z0-9_-]{3,24}$/.test(code)) return { ok: false, error: 'bad_code' };
    const list = Array.isArray(body.rewards) ? body.rewards : [];
    const rewards = list.map((x) => cleanReward(x, (id) => !!ncById(id)));
    if (!rewards.length || rewards.length > 12 || rewards.some((x) => !x)) return { ok: false, error: 'bad_rewards' };
    const max = body.max == null || body.max === '' ? null : Math.floor(Number(body.max));
    if (max !== null && !(max >= 1 && max <= 1_000_000)) return { ok: false, error: 'bad_max' };
    const until = body.until == null || body.until === '' ? null : Math.floor(Number(body.until));
    if (until !== null && !(until > Date.now() && until < Date.now() + 3 * 365 * 86_400_000)) return { ok: false, error: 'bad_until' };
    if (this.sql.exec('SELECT 1 FROM promos WHERE code = ?', code).toArray().length) return { ok: false, error: 'code_taken' };
    this.sql.exec('INSERT INTO promos (code, rewards, max_uses, until, by, by_nick, at) VALUES (?, ?, ?, ?, ?, ?, ?)', code, JSON.stringify(rewards), max, until, by, byNick, Date.now());
    const row = this.sql.exec('SELECT * FROM promos WHERE code = ?', code).one();
    const p = this.promoRow(row);
    this.logAction(by, byNick, 'promo', null, `${code}: ${p.rewards.map((x) => rewardText(x, ncName)).join(', ')} · ${max ? 'лимит ' + max : 'без лимита'} · ${until ? 'до ' + msk(until) : 'бессрочно'}`);
    return { ok: true, promo: p };
  }

  async promoList(): Promise<ReturnType<Hub['promoRow']>[]> {
    return this.sql.exec('SELECT * FROM promos ORDER BY id DESC LIMIT 100').toArray().map((r) => this.promoRow(r));
  }

  async promoSet(by: number, byNick: string, id: number, action: 'on' | 'off' | 'delete'): Promise<Res<{ code: string }>> {
    const r = this.sql.exec('SELECT * FROM promos WHERE id = ?', id).toArray()[0];
    if (!r) return { ok: false, error: 'no_promo' };
    if (action === 'delete') {
      this.sql.exec('DELETE FROM promos WHERE id = ?', id);
      this.sql.exec('DELETE FROM promo_uses WHERE promo_id = ?', id);
    } else this.sql.exec('UPDATE promos SET active = ? WHERE id = ?', action === 'on' ? 1 : 0, id);
    this.logAction(by, byNick, 'promo_' + action, null, String(r.code));
    return { ok: true, code: String(r.code) };
  }

  async promoUses(id: number): Promise<{ tg: number; nick: string; at: number }[]> {
    return this.sql.exec('SELECT u.tg_id, u.at, p.nick FROM promo_uses u LEFT JOIN players p ON p.tg_id = u.tg_id WHERE u.promo_id = ? ORDER BY u.at DESC LIMIT 200', id).toArray()
      .map((x) => ({ tg: Number(x.tg_id), nick: String(x.nick ?? '—'), at: Number(x.at) }));
  }

  /** A player enters a code: checks it, gives the rewards once. 10 wrong codes an hour, then a pause. */
  async promoActivate(tg: number, rawCode: string): Promise<Res<{ code: string; got: { r: Reward; dup?: boolean; nc?: { id: string; until: number } }[]; text: string[]; used: number; max: number | null; state: EconState }>> {
    const r = this.row(tg);
    if (!r) return { ok: false, error: 'not_registered' };
    const now = Date.now();
    this.sql.exec('DELETE FROM promo_fails WHERE at < ?', now - 3600_000);
    if (Number(this.sql.exec('SELECT COUNT(*) AS n FROM promo_fails WHERE tg_id = ?', tg).one().n) >= 10) return { ok: false, error: 'too_many' };
    const code = String(rawCode ?? '').trim().toUpperCase().replace(/\s+/g, '');
    const row = /^[A-Z0-9_-]{3,24}$/.test(code) ? this.sql.exec('SELECT * FROM promos WHERE code = ?', code).toArray()[0] : undefined;
    const fail = (error: string) => { this.sql.exec('INSERT INTO promo_fails (tg_id, at) VALUES (?, ?)', tg, now); return { ok: false as const, error }; };
    if (!row) return fail('promo_not_found');
    const p = this.promoRow(row);
    if (p.status === 'off') return fail('promo_not_found');
    if (p.status === 'expired') return { ok: false, error: 'promo_expired' };
    if (p.status === 'spent') return { ok: false, error: 'promo_spent' };
    if (this.sql.exec('SELECT 1 FROM promo_uses WHERE promo_id = ? AND tg_id = ?', p.id, tg).toArray().length) return { ok: false, error: 'promo_used' };
    let got: ReturnType<Hub['grantRewards']> = [];
    this.ctx.storage.transactionSync(() => {
      this.sql.exec('INSERT INTO promo_uses (promo_id, tg_id, at) VALUES (?, ?, ?)', p.id, tg, now);
      this.sql.exec('UPDATE promos SET used = used + 1 WHERE id = ?', p.id);
      got = this.grantRewards(tg, p.rewards, `Промокод ${p.code}`);
      this.sql.exec('INSERT INTO notifs (tg_id, kind, title, body, at) VALUES (?, ?, ?, ?, ?)', tg, 'shop', `Промокод ${p.code} активирован`, p.rewards.map((x) => rewardText(x, ncName)).join('\n'), now);
    });
    return { ok: true, code: p.code, got, text: p.rewards.map((x) => rewardText(x, ncName)), used: p.used + 1, max: p.max, state: this.econState(tg)! };
  }

  /* ---------- airdrops (airdrop.ts): one post in the group's chat, the first N players take the prize ---------- */

  private dropRow(r: Record<string, SqlStorageValue>): Airdrop {
    let rewards: Reward[] = [];
    try { rewards = JSON.parse(String(r.rewards)); } catch { rewards = []; }
    return { id: Number(r.id), rewards, max: Number(r.max_uses), used: Number(r.used), st: String(r.st) as Airdrop['st'], by: String(r.by_nick ?? ''), at: Number(r.at), done: r.done_at == null ? null : Number(r.done_at), chat: String(r.chat ?? ''), msg: Number(r.msg ?? 0) };
  }
  private dropGet(id: number): Record<string, SqlStorageValue> | undefined { return this.sql.exec('SELECT * FROM airdrops WHERE id = ?', id).toArray()[0]; }

  /** The row first, the post after it (admin.ts): a failed post takes the row away again. */
  async dropCreate(by: number, byNick: string, body: Record<string, unknown>): Promise<Res<{ drop: Airdrop }>> {
    const list = Array.isArray(body.rewards) ? body.rewards : [];
    const rewards = list.map((x) => cleanReward(x, (id) => !!ncById(id)));
    if (!rewards.length || rewards.length > 12 || rewards.some((x) => !x)) return { ok: false, error: 'bad_rewards' };
    const max = Math.floor(Number(body.max)), now = Date.now();
    if (!(max >= 1 && max <= 100_000)) return { ok: false, error: 'bad_max' };
    if (!(await this.getSetting('hub_chat'))) return { ok: false, error: 'no_hub' };
    if (this.sql.exec('SELECT 1 FROM airdrops WHERE at > ?', now - 5000).toArray().length) return { ok: false, error: 'wait' }; // a double tap, two admins at once
    this.sql.exec('INSERT INTO airdrops (rewards, max_uses, by, by_nick, at) VALUES (?, ?, ?, ?, ?)', JSON.stringify(rewards), max, by, byNick, now);
    return { ok: true, drop: this.dropRow(this.sql.exec('SELECT * FROM airdrops ORDER BY id DESC LIMIT 1').one()) };
  }
  async dropPosted(by: number, byNick: string, id: number, chat: string, msg: number): Promise<void> {
    this.sql.exec("UPDATE airdrops SET chat = ?, msg = ?, st = CASE st WHEN 'new' THEN 'live' ELSE st END, painted = ? WHERE id = ?", chat, msg, Date.now(), id);
    const r = this.dropGet(id);
    if (!r) return;
    const d = this.dropRow(r);
    this.logAction(by, byNick, 'drop', null, `#${id}: ${d.rewards.map((x) => rewardText(x, ncName)).join(', ')} · активаций ${d.max}`);
    if (d.used) this.dropPaint(id); // somebody was faster than this line
    await this.armAlarm();
  }
  async dropFail(id: number): Promise<void> { this.sql.exec("DELETE FROM airdrops WHERE id = ? AND used = 0 AND msg IS NULL", id); }

  async dropList(): Promise<(Airdrop & { link: string })[]> {
    return this.sql.exec('SELECT * FROM airdrops ORDER BY id DESC LIMIT 60').toArray().map((r) => { const d = this.dropRow(r); return { ...d, link: d.chat && d.msg ? tgLink(d.chat, d.msg) : '' }; });
  }
  async dropUses(id: number): Promise<{ tg: number; nick: string; at: number }[]> {
    return this.sql.exec('SELECT u.tg_id, u.at, p.nick FROM airdrop_uses u LEFT JOIN players p ON p.tg_id = u.tg_id WHERE u.drop_id = ? ORDER BY u.at DESC LIMIT 200', id).toArray()
      .map((x) => ({ tg: Number(x.tg_id), nick: String(x.nick ?? '—'), at: Number(x.at) }));
  }
  async dropStop(by: number, byNick: string, id: number): Promise<Res<{ drop: Airdrop }>> {
    const r = this.dropGet(id);
    if (!r) return { ok: false, error: 'no_drop' };
    if (String(r.st) !== 'live' && String(r.st) !== 'new') return { ok: false, error: 'over' };
    this.sql.exec("UPDATE airdrops SET st = 'stop', done_at = ? WHERE id = ?", Date.now(), id);
    this.logAction(by, byNick, 'drop_stop', null, `#${id}: забрали ${Number(r.used)} из ${Number(r.max_uses)}`);
    this.dropPaint(id, true);
    await this.armAlarm();
    return { ok: true, drop: this.dropRow(this.dropGet(id)!) };
  }

  /** «Получить»: once per player, no more than max. The whole claim is one transaction. */
  async dropClaim(id: number, tg: number): Promise<Res<{ text: string[]; used: number; max: number }>> {
    const row = this.dropGet(id);
    if (!row) return { ok: false, error: 'over' };
    const d = this.dropRow(row), now = Date.now();
    if (this.sql.exec('SELECT 1 FROM airdrop_uses WHERE drop_id = ? AND tg_id = ?', id, tg).toArray().length) return { ok: false, error: 'used' };
    if (d.st === 'done' || d.used >= d.max) return { ok: false, error: 'spent' };
    if (d.st === 'stop') return { ok: false, error: 'over' };
    if (!this.row(tg)) return { ok: false, error: 'not_registered' };
    const used = d.used + 1, last = used >= d.max, dupCoins = this.econCfg().dupCoins;
    let text: string[] = [];
    this.ctx.storage.transactionSync(() => {
      this.sql.exec('INSERT INTO airdrop_uses (drop_id, tg_id, at) VALUES (?, ?, ?)', id, tg, now);
      this.sql.exec('UPDATE airdrops SET used = ?, st = CASE WHEN ? THEN \'done\' ELSE st END, done_at = CASE WHEN ? THEN ? ELSE done_at END WHERE id = ?', used, last ? 1 : 0, last ? 1 : 0, now, id);
      text = this.grantRewards(tg, d.rewards, `Аирдроп #${id}`).map((g) => rewardText(g.r, ncName) + (g.dup ? ` (уже есть, вместо него ${dupCoins} монет)` : ''));
      this.sql.exec('INSERT INTO notifs (tg_id, kind, title, body, at) VALUES (?, ?, ?, ?, ?)', tg, 'shop', 'Аирдроп получен', text.join('\n'), now);
    });
    this.dropPaint(id, last);
    this.liveTell(tg); // an open app asks for the new balance
    await this.armAlarm();
    return { ok: true, text, used, max: d.max };
  }

  private dropPaint(id: number, now = false): void { this.sql.exec('UPDATE airdrops SET paint = MAX(?, painted + ?) WHERE id = ?', Date.now(), now ? 0 : PAINT_GAP, id); }
  private dropDue(): number { const r = this.sql.exec('SELECT MIN(paint) AS t FROM airdrops WHERE paint IS NOT NULL AND msg IS NOT NULL').one(); return r.t == null ? Infinity : Number(r.t); }
  private async dropStep(): Promise<void> {
    const r = this.sql.exec('SELECT * FROM airdrops WHERE paint IS NOT NULL AND msg IS NOT NULL ORDER BY paint LIMIT 1').toArray()[0];
    if (!r || !this.env.BOT_TOKEN) return;
    const d = this.dropRow(r), over = d.st === 'done' || d.st === 'stop';
    // the mark goes first: a claim that comes while Telegram answers sets a new one
    this.sql.exec('UPDATE airdrops SET paint = NULL, painted = ? WHERE id = ?', Date.now(), d.id);
    const names = over ? this.sql.exec('SELECT p.nick FROM airdrop_uses u JOIN players p ON p.tg_id = u.tg_id WHERE u.drop_id = ? ORDER BY u.at, u.rowid LIMIT 10', d.id).toArray().map((x) => String(x.nick)) : [];
    if (over && !this.botUser) { const me = await botApi<{ username: string }>(this.env.BOT_TOKEN, 'getMe', {}); if (me.ok) this.botUser = me.result!.username; }
    const w = await paintDrop(this.env, d, names, this.botUser);
    if (w) this.sql.exec('UPDATE airdrops SET paint = ? WHERE id = ? AND paint IS NULL', Date.now() + (w > 0 ? w * 1000 + 300 : 5000), d.id);
  }
  private botUser = '';

  /* ---------- «Игрок недели» and «Пати недели» (weekly.ts) ---------- */

  private setting(k: string): string { return String(this.sql.exec('SELECT v FROM settings WHERE k = ?', k).toArray()[0]?.v ?? ''); }
  private weekDue(): number { const f = Number(this.setting('week_next')); return f ? weekOut(f) : Infinity; }

  private weekFace(tg: number, host: string): WeekFace {
    const r = this.row(tg)!, cal = Number(r.played) < CALIB_MATCHES, q = cal && Number(r.q_played) >= CALIB_MATCHES;
    return { ...(cal && !q ? { cal: true } : {}), nick: String(r.nick), nc: ncOf(r), ...this.tagOf(tg), avatar: r.avatar ? `https://${host}/api/av/u${tg}` : null, elo: q ? Number(r.q_elo) : cal ? START_ELO : Number(r.elo) }; // the ELO of a calibration is nobody's business
  }

  /** The week from Monday `from`: who won the most ELO, alone and as a party. Matches with test bots count only while the bots are switched on. */
  private weekCount(from: number, min: number, minParty: number, to: number | null = null): WeekData {
    const bots = this.setting('live_bots') === '1', host = this.setting('app_host') || 'app.clutchfaceit.com', cf = this.econCfg();
    type Row = { id: number; tg: number; win: number; k: number; a: number; d: number; e: number; map: string; at: number; party: number };
    const skip = new Map<number, boolean>(), cals = new Map<string, Set<number>>(), rows: Row[] = [], cal = new Set<string>();
    for (const x of this.sql.exec(`SELECT l.match_id, l.tg_id, l.win, l.k, l.a, l.d, l.before, l.after, l.lg, m.map, m.roster, m.created_at, y.party FROM matches m JOIN elo_log l ON l.match_id = m.id
      LEFT JOIN match_meta y ON y.match_id = l.match_id AND y.tg_id = l.tg_id WHERE m.created_at >= ? AND m.created_at < ? AND m.status = 'done' AND m.cancelled = 0`, from, from + 7 * DAY)) {
      const id = Number(x.match_id), tg = Number(x.tg_id);
      if (!skip.has(id)) { let b = false; try { b = !bots && (JSON.parse(String(x.roster)) as { tg?: number | null }[]).some((p) => !p.tg); } catch { b = true; } skip.set(id, b); }
      if (skip.get(id) || !this.row(tg) || this.isBanned(tg)) continue;
      const lg: League = x.lg === 'q' ? 'q' : '', ck = tg + ':' + lg; if (!cals.has(ck)) cals.set(ck, this.calSet(tg, lg)); if (cals.get(ck)!.has(id)) { cal.add(id + ':' + Number(x.party ?? 0)); continue; }
      rows.push({ id, tg, win: Number(x.win), k: Number(x.k), a: Number(x.a), d: Number(x.d), e: Number(x.after) - Number(x.before), map: mapSlug(String(x.map ?? '')), at: Number(x.created_at), party: Number(x.party ?? 0) });
    }
    const sum = (L: Row[], f: (r: Row) => number) => L.reduce((n, r) => n + f(r), 0);
    const best = (L: Row[]) => { const M = new Map<string, number>(); for (const r of L) if (r.map) M.set(r.map, (M.get(r.map) ?? 0) + r.e + 0.01); return [...M].sort((a, b) => b[1] - a[1])[0]?.[0] ?? ''; };
    const avg = (L: Row[]) => (sum(L, (r) => r.k) / Math.max(1, L.length)).toFixed(1), kd = (L: Row[]) => (sum(L, (r) => r.k) / Math.max(1, sum(L, (r) => r.d))).toFixed(2);
    // players
    const by = new Map<number, Row[]>();
    for (const r of rows) by.set(r.tg, [...(by.get(r.tg) ?? []), r]);
    const P = [...by].map(([tg, L]) => ({ tg, L, d: sum(L, (r) => r.e), w: sum(L, (r) => r.win) })).filter((x) => x.L.length >= min && x.d > 0).sort((a, b) => b.d - a.d || b.w - a.w || a.L.length - b.L.length);
    // parties: the same people in one party of a match (party > 1 = its number); a match in which one of them was calibrating does not count
    const g = new Map<string, Row[]>();
    for (const r of rows) if (r.party > 1 && !cal.has(r.id + ':' + r.party)) g.set(r.id + ':' + r.party, [...(g.get(r.id + ':' + r.party) ?? []), r]);
    const teams = new Map<string, Row[][]>();
    for (const L of g.values()) if (L.length > 1) { const k = L.map((r) => r.tg).sort((a, b) => a - b).join(','); teams.set(k, [...(teams.get(k) ?? []), L]); }
    const T = [...teams].map(([k, M]) => { const tgs = k.split(',').map(Number), w = M.filter((L) => L[0].win).length; return { tgs, M, w, l: M.length - w, each: Math.round(sum(M.flat(), (r) => r.e) / tgs.length) }; })
      .filter((x) => x.M.length >= minParty && x.each > 0).sort((a, b) => b.each - a.each || b.w - b.l - (a.w - a.l));
    const p = P[0], t = T[0], dates = weekDates(from), soon = weekSoon(from);
    const days = (L: Row[]) => Array.from({ length: 7 }, (_, i) => { const D = L.filter((r) => dayOf(from, r.at) === i); return D.length ? sum(D, (r) => r.e) : null; });
    const mem = t ? t.tgs.map((tg) => ({ tg, L: t.M.flat().filter((r) => r.tg === tg) })).map((x) => ({ ...x, d: sum(x.L, (r) => r.e) })).sort((a, b) => b.d - a.d) : [];
    const t2 = t && T.find((x) => x !== t && !x.tgs.some((tg) => t.tgs.includes(tg)));
    return {
      from, to, coins: { p: cf.weekP, t: cf.weekT },
      player: p ? { tg: p.tg, dates, soon, ...(to && Date.now() < from + 7 * DAY ? { till: dayOf(from, Date.now()) } : {}), p: this.weekFace(p.tg, host), d: p.d, days: days(p.L), map: best(p.L), n: p.L.length, w: p.w, kd: kd(p.L), avg: avg(p.L), next: P.slice(1, 3).map((x) => ({ p: this.weekFace(x.tg, host), d: x.d })) } : null,
      party: t ? { tgs: mem.map((x) => x.tg), dates, soon, m: mem.map((x) => ({ p: this.weekFace(x.tg, host), kd: kd(x.L), avg: avg(x.L), d: x.d })), w: t.w, l: t.l, each: t.each, map: best(t.M.flat()),
        next: t2 ? [{ p: t2.tgs.map((tg) => this.weekFace(tg, host)), w: t2.w, l: t2.l, each: t2.each }] : [] } : null,
    };
  }

  /** Monday 18:00: count, pay, move the badges, and leave the pictures to the post queue. */
  private weekTick(): void {
    const now = Date.now();
    let from = Number(this.setting('week_next'));
    if (!from || weekOut(from) > now + 100) return;
    while (weekOut(from + 7 * DAY) <= now) from += 7 * DAY; // slept through some weeks: only the last one
    const d = this.weekCount(from, WEEK.minMatches, WEEK.minParty), key = weekKey(from), P = d.player, T = d.party;
    this.ctx.storage.transactionSync(() => {
      this.sql.exec("UPDATE settings SET v = ? WHERE k = 'week_next'", String(from + 7 * DAY));
      if (this.sql.exec('SELECT 1 FROM weeks WHERE key = ?', key).toArray().length) return;
      this.sql.exec('INSERT INTO weeks (key, data, at) VALUES (?, ?, ?)', key, JSON.stringify(d), now);
      this.sql.exec("UPDATE players SET wk = '' WHERE wk != ''");
      const pay = (tg: number, n: number, what: string, title: string) => {
        this.econEnsure(tg);
        if (n) { this.sql.exec('UPDATE players SET bal = bal + ? WHERE tg_id = ?', n, tg); this.elog(tg, 'week', n, `${what} · ${weekDates(from)}`); }
        this.sql.exec('INSERT INTO notifs (tg_id, kind, title, body, at) VALUES (?, ?, ?, ?, ?)', tg, 'shop', title, `${n ? `+${n} Clutch Coins и значок` : 'Значок'} у ника до следующих итогов`, now);
      };
      if (T) { for (const tg of T.tgs) pay(tg, d.coins.t, 'Пати недели', 'Вы пати недели'); this.sql.exec(`UPDATE players SET wk = 'u' WHERE tg_id IN (${T.tgs.map(() => '?').join(',')})`, ...T.tgs); }
      if (P) { pay(P.tg, d.coins.p, 'Игрок недели', 'Ты игрок недели'); this.sql.exec("UPDATE players SET wk = 'w' WHERE tg_id = ?", P.tg); }
      if (P || T) this.sql.exec("INSERT INTO post_queue (kind, data, key, at) VALUES ('week', ?, NULL, ?)", JSON.stringify({ key, step: P ? 0 : 1 }), now);
    });
    for (const tg of new Set([...(P ? [P.tg] : []), ...(T ? T.tgs : [])])) this.liveTell(tg);
    this.liveBroadcast();
    this.ctx.waitUntil(logWeek(this.env, this, d).catch((e) => console.error('week log', String(e))));
  }

  /** One step of the post queue: a picture, the post, a picture with the private messages. */
  private async weekStep(j: { key: string; step: number }, textOnly: boolean): Promise<void> {
    const x = this.sql.exec('SELECT data, img0, img1 FROM weeks WHERE key = ?', j.key).toArray()[0];
    if (!x || !this.env.BOT_TOKEN) return;
    const d = JSON.parse(String(x.data)) as WeekData, host = await appHost(this), pg = weekPage(`https://${host}/`, d, j.step);
    if (j.step === 2) {
      const chat = d.to ? String(d.to) : await this.getSetting('hub_chat');
      if (!chat) { this.postLog('week', false, 'группа не привязана', null); return; }
      const p = await postWeek(this.env, chat, d, [x.img0, x.img1].filter((b) => b != null).map((b) => new Uint8Array(b as ArrayBuffer)));
      this.sql.exec('UPDATE weeks SET chat = ?, msg = ?, img0 = NULL, img1 = NULL WHERE key = ?', p.chat, p.msg, j.key);
      this.postLog('week', true, d.to ? 'пример' : p.text ? 'текстом' : '', d.to ? null : tgLink(p.chat, p.msg));
      return;
    }
    const pic = pg && !textOnly ? await draw(this.env, this, () => pg) : null;
    if (j.step < 2) { if (pic) this.sql.exec(`UPDATE weeks SET img${j.step} = ? WHERE key = ?`, pic.buffer.slice(pic.byteOffset, pic.byteOffset + pic.byteLength) as ArrayBuffer, j.key); } else await weekDm(this.env, host, d, j.step, pic);
  }
  private weekNext(j: { key: string; step: number }): void {
    const x = this.sql.exec('SELECT data FROM weeks WHERE key = ?', j.key).toArray()[0];
    if (!x) return;
    const d = JSON.parse(String(x.data)) as WeekData;
    let n = j.step + 1;
    while (n < WEEK_STEPS && n !== 2 && !weekPage('', d, n)) n++;
    if (n < WEEK_STEPS) this.sql.exec("INSERT INTO post_queue (kind, data, key, at) VALUES ('week', ?, NULL, ?)", JSON.stringify({ key: j.key, step: n }), Date.now());
    else if (d.to) this.sql.exec('DELETE FROM weeks WHERE key = ?', j.key);
  }

  /** The owner looks at the posts before the first results: this week so far (or the last one), sent only to him. */
  async weekTest(tg: number): Promise<Res<{ player: string; party: string }>> {
    if (this.sql.exec("SELECT 1 FROM post_queue WHERE kind = 'week' LIMIT 1").toArray().length) return { ok: false, error: 'busy' };
    const from = weekStart(Date.now());
    let d = this.weekCount(from, 1, 1, tg);
    if (!d.player && !d.party) d = this.weekCount(from - 7 * DAY, 1, 1, tg);
    if (!d.player && !d.party) return { ok: false, error: 'no_matches' };
    const key = `test:${tg}:${Date.now()}`;
    this.sql.exec('INSERT INTO weeks (key, data, at) VALUES (?, ?, ?)', key, JSON.stringify(d), Date.now());
    this.sql.exec("INSERT INTO post_queue (kind, data, key, at) VALUES ('week', ?, NULL, ?)", JSON.stringify({ key, step: d.player ? 0 : 1 }), Date.now());
    await this.armAlarm();
    return { ok: true, player: d.player?.p.nick ?? '', party: d.party ? d.party.m.map((x) => x.p.nick).join(' + ') : '' };
  }

  /* ---------- player economy in the admin panel ---------- */

  async adminEcon(tg: number): Promise<Res<{ state: EconState; items: { id: number; kind: string; idx: number; src: string; at: number; status: string }[]; nc: string; ncUntil: number; log: { kind: string; coins: number; detail: string; at: number }[]; promos: { code: string; at: number }[] }>> {
    const st = this.econState(tg);
    if (!st) return { ok: false, error: 'not_registered' };
    const r = this.row(tg)!;
    const log = this.sql.exec('SELECT kind, coins, detail, at FROM econ_log WHERE tg_id = ? ORDER BY id DESC LIMIT 40', tg).toArray()
      .map((x) => ({ kind: String(x.kind), coins: Number(x.coins), detail: String(x.detail ?? ''), at: Number(x.at) }));
    const promos = this.sql.exec('SELECT p.code, u.at FROM promo_uses u JOIN promos p ON p.id = u.promo_id WHERE u.tg_id = ? ORDER BY u.at DESC LIMIT 20', tg).toArray()
      .map((x) => ({ code: String(x.code), at: Number(x.at) }));
    // Everything the player holds, with item ids, so a single thing can be taken away.
    const items = this.sql.exec("SELECT id, kind, idx, src, status, at FROM items WHERE tg_id = ? AND status IN ('own', 'pending') ORDER BY id DESC LIMIT 100", tg).toArray()
      .map((x) => ({ id: Number(x.id), kind: String(x.kind), idx: Number(x.idx), src: String(x.src ?? ''), at: Number(x.at), status: String(x.status) }));
    return { ok: true, state: st, items, nc: Number(r.nc_until ?? 0) > Date.now() ? String(r.nc ?? '') : '', ncUntil: Number(r.nc_until ?? 0), log, promos };
  }

  async adminGive(by: number, byNick: string, tg: number, raw: unknown, reason: string): Promise<Res<{ text: string }>> {
    if (!this.row(tg)) return { ok: false, error: 'not_registered' };
    const r = cleanReward(raw, (id) => !!ncById(id));
    if (!r) return { ok: false, error: 'bad_reward' };
    if ((r.t === 'frame' || r.t === 'banner') && this.ownsItem(tg, r.t, r.i!)) return { ok: false, error: 'owned' };
    const text = rewardText(r, ncName);
    this.ctx.storage.transactionSync(() => {
      this.grantRewards(tg, [r], `Администрация (${byNick}) · ${reason}`);
      this.logAction(by, byNick, 'give', tg, `${text} · ${reason}`);
      this.sql.exec('INSERT INTO notifs (tg_id, kind, title, body, at) VALUES (?, ?, ?, ?, ?)', tg, 'shop', `Администрация выдала: ${text}`, `Причина: ${reason}`, Date.now());
    });
    return { ok: true, text };
  }

  /** Takes coins, spins, free case opens, «купоны», the colour nick or one frame/banner/skin away. */
  async adminTake(by: number, byNick: string, tg: number, body: Record<string, unknown>, reason: string): Promise<Res<{ text: string }>> {
    const p = this.row(tg);
    if (!p) return { ok: false, error: 'not_registered' };
    this.econEnsure(tg);
    const t = String(body.t ?? ''), n = Math.floor(Number(body.n));
    let text = '';
    this.ctx.storage.transactionSync(() => {
      const r = this.row(tg)!;
      if (t === 'coins' && n > 0) {
        const take = Math.min(n, Number(r.bal));
        if (!take) return;
        this.sql.exec('UPDATE players SET bal = bal - ? WHERE tg_id = ?', take, tg);
        this.elog(tg, 'admin', -take, `Списано администрацией (${byNick}) · ${reason}`);
        text = `${take} Clutch Coins`;
      } else if (t === 'spins' && n > 0) {
        const take = Math.min(n, Number(r.spins));
        if (!take) return;
        this.sql.exec('UPDATE players SET spins = spins - ? WHERE tg_id = ?', take, tg);
        text = `${take} попыт. рулетки`;
      } else if (t === 'case' && n > 0) {
        const ci = Math.floor(Number(body.ci));
        if (!CAT.cases[ci]) return;
        const have = this.keysOf(r)[ci], take = Math.min(n, have);
        if (!take) return;
        for (let k = 0; k < take; k++) this.useKey(tg, ci);
        text = `Кейс ${CAT.cases[ci][1]} ×${take}`;
      } else if (t === 'item') {
        const it = this.sql.exec("SELECT * FROM items WHERE id = ? AND tg_id = ? AND status IN ('own', 'pending')", Math.floor(Number(body.id)), tg).toArray()[0];
        if (!it) return;
        this.sql.exec("UPDATE items SET status = 'revoked', done_at = ?, done_by = ? WHERE id = ?", Date.now(), byNick, Number(it.id));
        text = itemName(String(it.kind) as 'skin', Number(it.idx));
      } else if (t in VOUCHERS && n > 0) {
        const v = this.vouchOf(r), k = VOUCHERS[t], take = Math.min(n, v[k] || 0);
        if (!take) return;
        v[k] = (v[k] || 0) - take;
        this.sql.exec('UPDATE players SET vouch = ? WHERE tg_id = ?', JSON.stringify(v), tg);
        text = `${rewardText({ t: t as Reward['t'], n: take })} (купон)`;
      } else if (t === 'nc') {
        this.sql.exec('UPDATE players SET nc_until = 0 WHERE tg_id = ?', tg);
        text = 'Цветной ник';
      }
      if (!text) return;
      if (t !== 'coins') this.elog(tg, 'admin', 0, `Забрано администрацией (${byNick}): ${text} · ${reason}`);
      this.logAction(by, byNick, 'take', tg, `${text} · ${reason}`);
      this.sql.exec('INSERT INTO notifs (tg_id, kind, title, body, at) VALUES (?, ?, ?, ?, ?)', tg, 'shop', `Администрация забрала: ${text}`, `Причина: ${reason}`, Date.now());
    });
    return text ? { ok: true, text } : { ok: false, error: 'nothing' };
  }

  /* ---------- statistics for the admin panel ---------- */

  async adminStats(days: number): Promise<Record<string, unknown>> {
    const n = Math.max(1, Math.min(90, Math.floor(days) || 7));
    const one = (q: string, ...a: SqlStorageValue[]) => Number(this.sql.exec(q, ...a).one().n ?? 0);
    const dayStart = (ts: number) => Date.parse(mskDay(ts) + 'T00:00:00+03:00');
    const today = dayStart(Date.now());
    const series: { day: string; regs: number; active: number; matches: number; stars: number; coinsIn: number; coinsOut: number; cases: number; promo: number }[] = [];
    for (let i = n - 1; i >= 0; i--) {
      const from = today - i * 86_400_000, to = from + 86_400_000, day = mskDay(from);
      series.push({
        day,
        regs: one('SELECT COUNT(*) AS n FROM players WHERE created_at >= ? AND created_at < ?', from, to),
        active: one('SELECT COUNT(*) AS n FROM activity WHERE day = ?', day),
        matches: one('SELECT COUNT(DISTINCT match_id) AS n FROM elo_log WHERE created_at >= ? AND created_at < ?', from, to),
        stars: one("SELECT COALESCE(SUM(stars), 0) AS n FROM orders WHERE status = 'done' AND paid_at >= ? AND paid_at < ?", from, to),
        coinsIn: one('SELECT COALESCE(SUM(coins), 0) AS n FROM econ_log WHERE coins > 0 AND at >= ? AND at < ?', from, to),
        coinsOut: -one('SELECT COALESCE(SUM(coins), 0) AS n FROM econ_log WHERE coins < 0 AND at >= ? AND at < ?', from, to),
        cases: one("SELECT COUNT(*) AS n FROM econ_log WHERE kind = 'case' AND at >= ? AND at < ?", from, to),
        promo: one('SELECT COUNT(*) AS n FROM promo_uses WHERE at >= ? AND at < ?', from, to),
      });
    }
    const from = today - (n - 1) * 86_400_000, prevFrom = from - n * 86_400_000;
    return {
      days: n, series,
      totals: {
        players: one('SELECT COUNT(*) AS n FROM players'),
        botUsers: one('SELECT COUNT(*) AS n FROM bot_users'),
        online: one('SELECT COUNT(*) AS n FROM players WHERE seen_at > ?', Date.now() - ONLINE_MS),
        ranked: one('SELECT COUNT(*) AS n FROM players WHERE played >= 10'),
        coins: one('SELECT COALESCE(SUM(bal), 0) AS n FROM players'),
        withdrawals: one("SELECT COUNT(*) AS n FROM items WHERE kind = 'skin' AND status = 'pending'"),
        starsAll: one("SELECT COALESCE(SUM(stars), 0) AS n FROM orders WHERE status = 'done'"),
        matchesAll: one("SELECT COUNT(*) AS n FROM matches WHERE status = 'done'"),
        promosOn: this.sql.exec('SELECT * FROM promos WHERE active = 1').toArray().filter((r) => this.promoRow(r).status === 'on').length,
      },
      prev: {
        regs: one('SELECT COUNT(*) AS n FROM players WHERE created_at >= ? AND created_at < ?', prevFrom, from),
        matches: one('SELECT COUNT(DISTINCT match_id) AS n FROM elo_log WHERE created_at >= ? AND created_at < ?', prevFrom, from),
        stars: one("SELECT COALESCE(SUM(stars), 0) AS n FROM orders WHERE status = 'done' AND paid_at >= ? AND paid_at < ?", prevFrom, from),
        active: one('SELECT COUNT(DISTINCT tg_id) AS n FROM activity WHERE day >= ? AND day < ?', mskDay(prevFrom), mskDay(from)),
      },
      activeAll: one('SELECT COUNT(DISTINCT tg_id) AS n FROM activity WHERE day >= ?', mskDay(from)),
      topCoins: this.sql.exec('SELECT tg_id, nick, bal FROM players ORDER BY bal DESC LIMIT 5').toArray().map((x) => ({ id: Number(x.tg_id), nick: String(x.nick), n: Number(x.bal) })),
    };
  }

  /** True only the first time a key is seen (one staff post per match and so on). */
  async once(key: string): Promise<boolean> {
    this.sql.exec('INSERT OR IGNORE INTO once_keys (k, at) VALUES (?, ?)', key, Date.now());
    return Number(this.sql.exec('SELECT changes() AS n').one().n) > 0;
  }

  /** Numbers for the daily and weekly report in the staff group. */
  async reportData(from: number, to: number, last: number): Promise<{ regs: number; matches: number; orders: number; stars: number; players: number; total: number; recent: { nick: string; at: number }[] }> {
    const one = (q: string, ...a: SqlStorageValue[]) => Number(this.sql.exec(q, ...a).one().n ?? 0);
    return {
      regs: one('SELECT COUNT(*) AS n FROM players WHERE created_at >= ? AND created_at < ?', from, to),
      matches: one('SELECT COUNT(DISTINCT match_id) AS n FROM elo_log WHERE created_at >= ? AND created_at < ?', from, to),
      orders: one("SELECT COUNT(*) AS n FROM orders WHERE status = 'done' AND paid_at >= ? AND paid_at < ?", from, to),
      stars: one("SELECT COALESCE(SUM(stars), 0) AS n FROM orders WHERE status = 'done' AND paid_at >= ? AND paid_at < ?", from, to),
      players: one('SELECT COUNT(*) AS n FROM players'),
      total: one("SELECT COUNT(*) AS n FROM matches WHERE status = 'done'"),
      recent: this.sql.exec('SELECT nick, created_at FROM players WHERE created_at >= ? AND created_at < ? ORDER BY created_at DESC LIMIT ?', from, to, last).toArray()
        .map((r) => ({ nick: String(r.nick), at: Number(r.created_at) })),
    };
  }

  async unpunish(by: number, byNick: string, id: number, owner = false): Promise<Res<{ p: Punishment }>> {
    const r = this.sql.exec('SELECT * FROM punishments WHERE id = ?', id).toArray()[0];
    if (!r || r.lifted_at != null) return { ok: false, error: 'no_punishment' };
    if (Number(r.tg_id) === by && !owner) return { ok: false, error: 'self' }; // nobody lifts their own
    this.sql.exec('UPDATE punishments SET lifted_at = ?, lifted_by = ? WHERE id = ?', Date.now(), byNick, id);
    if (r.type === 'ban') {
      this.banMap = null; this.liveBroadcast();
      const c = this.checkRows("c.ban_id = ? AND c.st != 'done'", id)[0]; // the ban «до проверки» lifted by hand: the check is off
      if (c) await this.checkDone(c.id, [c.st], 'void', by, byNick);
    }
    this.logAction(by, byNick, 'unpunish', Number(r.tg_id), `${r.type} #${id}`);
    return { ok: true, p: this.punRow(this.sql.exec('SELECT * FROM punishments WHERE id = ?', id).one()) };
  }

  /** Punishments that still act now (warns always count, they have no end). */
  /* ---------- tournaments (tourhub.ts) ---------- */
  private toursIt: Tours | null = null;
  private get tours(): Tours { return (this.toursIt ??= new Tours(this.tourHost())); }
  private tourHost(): TourHost {
    return {
      sql: this.sql, players: (ids) => this.players([...new Set(ids)].filter((x) => x > 0)), banned: (tg) => this.isBanned(tg),
      user: (tg) => String(this.sql.exec('SELECT tg_username FROM players WHERE tg_id = ?', tg).toArray()[0]?.tg_username ?? ''),
      push: (id, v, tgs) => {
        const msg = JSON.stringify({ t: 'tr', id, v }), re = JSON.stringify({ t: 're' }), mine = new Set(tgs);
        for (const ws of this.ctx.getWebSockets()) { const a = ws.deserializeAttachment() as { tg?: number } | null; try { ws.send(msg); if (a?.tg && mine.has(a.tg)) ws.send(re); } catch { /* closed */ } }
      },
      arm: () => this.ctx.waitUntil(this.armAlarm()),
      card: (id, what, key) => this.ctx.waitUntil(this.postAdd('tour', { id, what }, key).then(() => undefined)),
      log: (by, nick, what) => this.logAction(by, nick, 'tour', null, what),
    };
  }
  async tourPub(id: number): Promise<Json> { return this.tours.pub(id); }
  async tourList(): Promise<Json> { return this.tours.list(); }
  async tourMine(tg: number, id: number, staff: boolean): Promise<Json> { return this.tours.mine(tg, id, staff); }
  async tourAct(u: Who, route: string, body: Record<string, unknown>): Promise<Json> { return this.tours.act(u, route, body); }
  async tourTap(u: Who, what: string, team: number): Promise<Json> { return this.tours.tap(u, what, team); }
  async tourAdm(u: Who, act: string, body: Record<string, unknown>): Promise<Json> { return this.tours.adm(u, act, body); }
  async tourReply(u: Who, chat: string, msg: number, nums: [number, number][]): Promise<Json | null> { return this.tours.reply(u, chat, msg, nums); }
  async tourAdminTeam(u: Who, team: number, st: string): Promise<Json> { return this.tours.adm(u, 'team', { id: Number(this.sql.exec('SELECT tour FROM tour_teams WHERE id = ?', team).toArray()[0]?.tour ?? 0), team, st }); }
  /** What the bot has to say, up to ten messages at a time; the groups go through the common line. */
  private async tourStep(): Promise<void> {
    await Promise.all(this.tours.outTake().map(async (x) => {
      let wait = 0; try { wait = await sendTour(this.env, this, x.m, (team, chat, msg) => this.tours.staffMsg(team, chat, msg), (id, chat, msg) => this.tours.shotMsg(id, chat, msg)); } catch (e) { console.error('tour message', String(e)); wait = 5000; }
      this.tours.outDone(x.id, x.tries < 8 ? wait : 0);
    }));
  }
  private async tourPost(j: { id: number; what: 'open' | 'grid' | 'win' }, textOnly: boolean): Promise<void> {
    const t = this.tours.get(j.id); if (!t || t.st === 'cancel' || t.st === 'draft') return;
    const host = await appHost(this), S = t.S, L = this.tours.teams(j.id).filter((x) => S && S.seeds[x.id]), P = new Map(this.players(L.flatMap((x) => x.mem.map((m) => m.tg))).map((p) => [p.key, p])), av = (tg: number) => (P.get('u' + tg)?.av ? `https://${host}/api/av/u${tg}` : null);
    const d: CardTour = { teams: L.map((x) => ({ id: x.id, name: x.name, av: av(x.cap), who: x.mem.map((m) => ({ nick: P.get('u' + m.tg)?.nick ?? '—', av: av(m.tg) })) })), top: S ? podium(S) : [] };
    await postTour(this.env, this, j.what, t, d, textOnly);
  }

  /* ---------- limits against spam and floods (guard.ts) ---------- */
  private cool = new Cool();
  /** Every POST of a player: is he banned, and how long he has to wait (ms, 0 = go on). */
  async gate(tg: number, route: string): Promise<{ ban: boolean; wait: number }> {
    const wait = this.cool.take(tg, ruleOf(route));
    if (wait) { this.refused(tg, route); return { ban: false, wait }; }
    return { ban: !!(await this.activePunish(tg)).ban, wait: 0 };
  }
  /** Counts a refusal; a flood is told to the staff, once in six hours about one player. */
  private refused(tg: number, what: string): void {
    if (!this.cool.refused(tg)) return;
    console.warn('flood', tg, what);
    this.ctx.waitUntil((async () => {
      if (!(await this.once(`flood:${tg}:${Math.floor(Date.now() / 21_600_000)}`))) return;
      const r = this.row(tg);
      await staffSend(this.env, this, 'logs', `🚨 <b>Похоже на спам-скрипт</b>\n${r ? `Игрок <b>${escHtml(String(r.nick))}</b>, ` : ''}Telegram ID <code>${tg}</code>\nЗа минуту больше ${FLOOD} лишних запросов подряд (${escHtml(what)}). Сервер их не пропускает. Если повторится, забань в админ-панели.`);
    })().catch((e) => console.error('flood note', String(e))));
  }
  /** What others see (avatars, banners): 0 = go on, otherwise ms to wait; -1 = enough for today. Counted by turnDone after a success. */
  private turnWait(k: string, day: number, now = Date.now()): number {
    const x = this.sql.exec('SELECT day, n, at FROM turns WHERE k = ?', k).toArray()[0];
    if (!x) return 0;
    if (now - Number(x.at) < TURNS.gap) return Number(x.at) + TURNS.gap - now;
    return String(x.day) === mskDay(now) && Number(x.n) >= day ? -1 : 0;
  }
  private turnDone(k: string, now = Date.now()): void {
    const d = mskDay(now);
    this.sql.exec('INSERT INTO turns (k, day, n, at) VALUES (?, ?, 1, ?) ON CONFLICT(k) DO UPDATE SET n = CASE WHEN day = excluded.day THEN n + 1 ELSE 1 END, day = excluded.day, at = excluded.at', k, d, now);
  }

  async activePunish(tgId: number): Promise<ActivePunish> {
    const now = Date.now();
    const act = this.sql.exec('SELECT * FROM punishments WHERE tg_id = ? AND lifted_at IS NULL AND (until IS NULL OR until > ?) ORDER BY id DESC', tgId, now).toArray().map((r) => this.punRow(r));
    // several at once: the one that ends last (or never) is the one that counts
    const last = (type: string) => act.filter((p) => p.type === type).sort((a, b) => (b.until ?? Infinity) - (a.until ?? Infinity) || b.id - a.id)[0] ?? null;
    return { ban: last('ban'), mm: last('mm'), warns: act.filter((p) => p.type === 'warn').length, qw: act.filter((p) => p.type === 'qwarn').length };
  }

  async punishList(tgId: number): Promise<Punishment[]> {
    return this.sql.exec('SELECT * FROM punishments WHERE tg_id = ? ORDER BY id DESC LIMIT 30', tgId).toArray().map((r) => this.punRow(r));
  }

  async activeBans(): Promise<(Punishment & { nick: string })[]> {
    return this.sql.exec(`SELECT p.*, pl.nick FROM punishments p LEFT JOIN players pl ON pl.tg_id = p.tg_id
      WHERE p.lifted_at IS NULL AND p.type IN ('ban', 'mm') AND (p.until IS NULL OR p.until > ?) ORDER BY p.id DESC LIMIT 100`, Date.now()).toArray()
      .map((r) => ({ ...this.punRow(r), nick: String(r.nick ?? r.tg_id) }));
  }

  async notify(tgId: number, kind: string, title: string, body: string): Promise<void> {
    this.sql.exec('INSERT INTO notifs (tg_id, kind, title, body, at) VALUES (?, ?, ?, ?, ?)', tgId, kind, title.slice(0, 120), body.slice(0, 600), Date.now());
    this.sql.exec('DELETE FROM notifs WHERE tg_id = ? AND id <= (SELECT MAX(id) - 60 FROM notifs WHERE tg_id = ?)', tgId, tgId);
  }

  async notifs(tgId: number): Promise<{ id: number; kind: string; title: string; body: string; at: number; read: boolean }[]> {
    return this.sql.exec('SELECT * FROM notifs WHERE tg_id = ? ORDER BY id DESC LIMIT 40', tgId).toArray()
      .map((r) => ({ id: Number(r.id), kind: String(r.kind), title: String(r.title), body: String(r.body ?? ''), at: Number(r.at), read: !!Number(r.read) }));
  }

  async notifsRead(tgId: number): Promise<void> {
    this.sql.exec('UPDATE notifs SET read = 1 WHERE tg_id = ? AND read = 0', tgId);
  }

  private unread(tgId: number): number {
    return Number(this.sql.exec('SELECT COUNT(*) AS n FROM notifs WHERE tg_id = ? AND read = 0', tgId).one().n);
  }

  async ticketCreate(tgId: number, topic: string, matchId: number | null, text: string): Promise<Res<{ id: number }>> {
    if (!this.row(tgId)) return { ok: false, error: 'not_registered' };
    // Only what still waits for the staff counts: answered questions and complaints from matches don't.
    const open = Number(this.sql.exec("SELECT COUNT(*) AS n FROM tickets WHERE tg_id = ? AND status = 'open' AND auto = 0", tgId).one().n);
    if (open >= TICKETS_OPEN) return { ok: false, error: 'too_many_tickets' };
    const now = Date.now();
    this.sql.exec("INSERT INTO tickets (tg_id, topic, match_id, status, at, updated) VALUES (?, ?, ?, 'open', ?, ?)", tgId, topic, matchId, now, now);
    const id = Number(this.sql.exec('SELECT last_insert_rowid() AS id').one().id);
    this.sql.exec('INSERT INTO ticket_msgs (ticket_id, tg_id, staff, text, at) VALUES (?, ?, 0, ?, ?)', id, tgId, text, now);
    return { ok: true, id };
  }

  /** The player writes on in an own ticket: it waits for the staff again (a closed one opens for a week). */
  async ticketSay(tgId: number, id: number, text: string): Promise<Res> {
    const t = this.sql.exec('SELECT * FROM tickets WHERE id = ? AND tg_id = ?', id, tgId).toArray()[0], now = Date.now();
    if (!t) return { ok: false, error: 'no_ticket' };
    if (t.status === 'closed' && now - Number(t.updated) > 7 * DAY) return { ok: false, error: 'ticket_old' };
    let run = 0; // messages in a row without an answer
    for (const m of this.sql.exec('SELECT staff FROM ticket_msgs WHERE ticket_id = ? ORDER BY id DESC LIMIT 6', id).toArray()) { if (Number(m.staff)) break; run++; }
    if (run >= 5) return { ok: false, error: 'ticket_wait' };
    this.sql.exec('INSERT INTO ticket_msgs (ticket_id, tg_id, staff, text, at) VALUES (?, ?, 0, ?, ?)', id, tgId, text, now);
    this.sql.exec("UPDATE tickets SET status = 'open', updated = ? WHERE id = ?", now, id);
    return { ok: true };
  }
  async ticketClose(tgId: number, id: number): Promise<Res> {
    const t = this.sql.exec('SELECT status FROM tickets WHERE id = ? AND tg_id = ?', id, tgId).toArray()[0];
    if (!t) return { ok: false, error: 'no_ticket' };
    this.sql.exec("UPDATE tickets SET status = 'closed', updated = ? WHERE id = ?", Date.now(), id);
    return { ok: true };
  }

  private ticketOut(r: Record<string, SqlStorageValue>): Ticket {
    const msgs = this.sql.exec('SELECT m.*, p.nick FROM ticket_msgs m LEFT JOIN players p ON p.tg_id = m.tg_id WHERE ticket_id = ? ORDER BY m.id', Number(r.id)).toArray()
      .map((m) => ({ staff: !!Number(m.staff), nick: String(m.nick ?? ''), text: String(m.text), at: Number(m.at) }));
    return { id: Number(r.id), tg: Number(r.tg_id), nick: String(r.nick ?? ''), topic: String(r.topic), match: r.match_id == null ? null : Number(r.match_id), status: String(r.status), at: Number(r.at), updated: Number(r.updated), msgs };
  }

  async myTickets(tgId: number): Promise<Ticket[]> {
    return this.sql.exec('SELECT t.*, p.nick FROM tickets t LEFT JOIN players p ON p.tg_id = t.tg_id WHERE t.tg_id = ? ORDER BY t.updated DESC LIMIT 20', tgId).toArray().map((r) => this.ticketOut(r));
  }

  async staffTickets(status: string): Promise<Ticket[]> {
    const q = status === 'all' ? '' : status === 'closed' ? "WHERE t.status = 'closed'" : "WHERE t.status != 'closed'";
    return this.sql.exec(`SELECT t.*, p.nick FROM tickets t LEFT JOIN players p ON p.tg_id = t.tg_id ${q} ORDER BY t.updated DESC LIMIT 40`).toArray().map((r) => this.ticketOut(r));
  }

  async ticketReply(staffId: number, staffNick: string, id: number, text: string, close: boolean): Promise<Res<{ owner: number }>> {
    const t = this.sql.exec('SELECT * FROM tickets WHERE id = ?', id).toArray()[0];
    if (!t) return { ok: false, error: 'no_ticket' };
    const now = Date.now();
    if (text) this.sql.exec('INSERT INTO ticket_msgs (ticket_id, tg_id, staff, text, at) VALUES (?, ?, 1, ?, ?)', id, staffId, text, now);
    this.sql.exec('UPDATE tickets SET status = ?, updated = ? WHERE id = ?', close ? 'closed' : text ? 'answered' : String(t.status), now, id);
    this.logAction(staffId, staffNick, close ? 'ticket_close' : 'ticket_reply', Number(t.tg_id), `#${id}`);
    return { ok: true, owner: Number(t.tg_id) };
  }

  logAction(by: number, byNick: string, action: string, target: number | null, details: string): void {
    this.sql.exec('INSERT INTO admin_log (by, by_nick, action, target, details, at) VALUES (?, ?, ?, ?, ?, ?)', by, byNick, action, target, details.slice(0, 300), Date.now());
  }

  async logs(): Promise<{ by: string; action: string; target: string; details: string; at: number }[]> {
    return this.sql.exec('SELECT l.*, p.nick FROM admin_log l LEFT JOIN players p ON p.tg_id = l.target ORDER BY l.id DESC LIMIT 60').toArray()
      .map((r) => ({ by: String(r.by_nick ?? r.by), action: String(r.action), target: r.target == null ? '' : String(r.nick ?? r.target), details: String(r.details ?? ''), at: Number(r.at) }));
  }

  async adminFind(raw: string): Promise<AdminRow[]> {
    const q = String(raw || '').normalize('NFKC').trim().replace(/^[#@]/, '').toLowerCase().slice(0, 32);
    const like = q.replace(/[\\%_]/g, (c) => '\\' + c);
    const rows = q
      ? this.sql.exec(`SELECT p.*, r.role FROM players p LEFT JOIN roles r ON r.tg_id = p.tg_id
          WHERE CAST(p.tg_id AS TEXT) = ? OR p.gid_key LIKE ? ESCAPE '\\' OR p.nick_key LIKE ? ESCAPE '\\' OR LOWER(COALESCE(p.tg_username, '')) LIKE ? ESCAPE '\\'
          ORDER BY p.seen_at DESC LIMIT 30`, q, like + '%', '%' + like + '%', like + '%').toArray()
      : this.sql.exec('SELECT p.*, r.role FROM players p LEFT JOIN roles r ON r.tg_id = p.tg_id ORDER BY p.seen_at DESC LIMIT 30').toArray();
    const now = Date.now();
    return rows.map((r) => {
      const act = this.sql.exec("SELECT type FROM punishments WHERE tg_id = ? AND lifted_at IS NULL AND type IN ('ban', 'mm') AND (until IS NULL OR until > ?)", Number(r.tg_id), now).toArray().map((x) => String(x.type));
      return { id: Number(r.tg_id), nick: String(r.nick), gid: String(r.gid), user: String(r.tg_username ?? ''), elo: Number(r.elo), played: Number(r.played),
        role: r.role == null ? '' : String(r.role), banned: act.includes('ban'), mmBan: act.includes('mm'), online: now - Number(r.seen_at) < ONLINE_MS, av: !!r.avatar };
    });
  }

  async adminPlayer(id: number): Promise<Res<{ player: AdminRow & { st: Statuses; ab: number; name: string; device: string; created: number; seen: number; wins: number; kills: number; deaths: number; refBy: number | null; invited: number }; punishments: Punishment[]; check: Check | null; checks: Check[]; reps: { people: number; total: number }; hist: MatchHist[]; clan: { id: number; name: string; tag: string; lead: boolean; av: boolean } | null; q: { on: boolean; elo: number; played: number; warns: number } }>> {
    const r = this.row(id);
    if (!r) return { ok: false, error: 'no_player' };
    const [row] = await this.adminFind(String(id));
    const m = this.memberOf(id), c = m ? this.clanBrief(m.clan) : null;
    return {
      ok: true,
      clan: c ? { id: c.id, name: c.name, tag: c.tag, lead: c.leader === id, av: !!c.av || c.bn >= 0 } : null,
      q: { on: qualOn(r), elo: Number(r.q_elo ?? 1000), played: Number(r.q_played ?? 0), warns: this.activeWarns(id, 'qwarn') },
      player: { ...row, st: this.stOf(r), ab: this.abOf(id).id, name: String(r.tg_name ?? ''), device: String(r.device), created: Number(r.created_at), seen: Number(r.seen_at), wins: Number(r.wins), kills: Number(r.kills), deaths: Number(r.deaths),
        refBy: r.ref_by == null ? null : Number(r.ref_by), invited: Number(this.sql.exec('SELECT COUNT(*) AS n FROM players WHERE ref_by = ?', id).one().n) },
      punishments: await this.punishList(id),
      check: this.checkNow(id), checks: this.checkRows("c.tg_id = ? AND c.st = 'done' AND c.verdict != 'void' ORDER BY c.id DESC LIMIT 5", id), reps: this.repSum(id),
      hist: this.hist(id),
    };
  }

  /** Gives or takes a status. days: 0 takes it away; QUAL and Premium add the days to a term that still runs; FPL has no term. */
  async setStatus(by: number, byNick: string, id: number, st: string, days: number, url = ''): Promise<Res<{ st: Statuses; until: number; same?: boolean }>> {
    const r = this.row(id);
    if (!r) return { ok: false, error: 'no_player' };
    const now = Date.now();
    // Nothing would change (taking away what is not there, giving what is there for good): no messages.
    const has = st === 'f' ? !!Number(r.st_fpl) : st === 'v' ? !!Number(r.st_v) : st === 'y' ? !!r.st_yt : st === 't' ? !!r.st_tt : Number((st === 'q' ? r.st_ql : r.st_pr) ?? 0) > now;
    if (days ? has && (st === 'f' || st === 'v' || ((st === 'y' || st === 't') && String(st === 'y' ? r.st_yt : r.st_tt) === url)) : !has) return { ok: true, st: this.stOf(r), until: 0, same: true };
    let until = 0;
    if (st === 'f') this.sql.exec('UPDATE players SET st_fpl = ? WHERE tg_id = ?', days ? now : 0, id);
    else if (st === 'v') this.sql.exec('UPDATE players SET st_v = ? WHERE tg_id = ?', days ? now : 0, id);
    else if (st === 'y' || st === 't') this.sql.exec(`UPDATE players SET ${st === 'y' ? 'st_yt' : 'st_tt'} = ? WHERE tg_id = ?`, days ? url : null, id);
    else if (st === 'q') {
      if (days) until = this.qualAdd(id, days);
      else this.sql.exec('UPDATE players SET st_ql = 0, ql_from = 0, ql_end = 0, ql_warn = 0 WHERE tg_id = ?', id);
    } else {
      until = days ? Math.max(now, Number(r.st_pr ?? 0)) + days * 86_400_000 : 0;
      this.sql.exec('UPDATE players SET st_pr = ? WHERE tg_id = ?', until, id);
      if (!(Number(r.st_pr ?? 0) > now && days)) this.sql.exec('UPDATE players SET pr_nc = NULL WHERE tg_id = ?', id); // a new term: the colour is picked again
    }
    this.logAction(by, byNick, days ? 'status' : 'unstatus', id, STATUS_NAME[st] + (until ? ' · до ' + msk(until) : '') + (url ? ' · ' + url : ''));
    this.liveBroadcast(); // the lobby shows it at once
    return { ok: true, st: this.stOf(this.row(id)!), until };
  }

  async setElo(by: number, byNick: string, id: number, elo: number, reason: string, lg: League = ''): Promise<Res<{ before: number }>> {
    const r = this.row(id);
    if (!r) return { ok: false, error: 'no_player' };
    if (lg) {
      this.sql.exec('UPDATE players SET q_elo = ? WHERE tg_id = ?', elo, id);
      this.logAction(by, byNick, 'elo', id, `QUAL: ${r.q_elo} → ${elo} · ${reason}`);
      return { ok: true, before: Number(r.q_elo) };
    }
    this.sql.exec('UPDATE players SET elo = ? WHERE tg_id = ?', elo, id);
    this.achSync(id); this.achKick(id);
    this.logAction(by, byNick, 'elo', id, `${r.elo} → ${elo} · ${reason}`);
    return { ok: true, before: Number(r.elo) };
  }

  async recentMatches(): Promise<{ id: number; status: string; taker: string; map: string; at: number; players: number; real: number; lg: string; url: string; wait: boolean }[]> {
    const list = this.sql.exec('SELECT * FROM matches ORDER BY created_at DESC LIMIT 60').toArray().map((r) => {
      const roster = JSON.parse(String(r.roster)) as RosterPlayer[], c = Number(r.cancelled ?? 0);
      return { id: Number(r.id), status: String(r.status) === 'done' ? 'done' : c === 1 ? 'cancel' : c === 2 ? 'void' : String(r.status), taker: String(r.taker_name ?? ''), map: String(r.map ?? ''), at: Number(r.created_at), players: roster.length, real: roster.filter((p) => p.tg).length,
        lg: String(r.lg ?? ''), url: String(r.status) === 'done' ? '' : tgLink(String(r.chat), Number(r.topic)), wait: !!Number(r.fwait ?? 0) };
    });
    // and the ones that ended without any screenshot
    const more = this.sql.exec("SELECT * FROM mlog WHERE st IN ('cancel', 'noshot') AND id NOT IN (SELECT id FROM matches) ORDER BY id DESC LIMIT 30").toArray().map((r) => {
      const roster = JSON.parse(String(r.roster)) as RosterPlayer[];
      return { id: Number(r.id), status: String(r.st), taker: '', map: String(r.map ?? ''), at: Number(r.at), players: roster.length, real: roster.filter((p) => p.tg).length, lg: String(r.lg ?? ''), url: '', wait: false };
    });
    return [...list, ...more].sort((a, b) => b.at - a.at).slice(0, 60);
  }

  async overview(): Promise<Record<string, number>> {
    const one = (q: string, ...a: SqlStorageValue[]) => Number(this.sql.exec(q, ...a).one().n);
    const day = Date.now() - 86_400_000;
    return {
      players: one('SELECT COUNT(*) AS n FROM players'),
      online: one('SELECT COUNT(*) AS n FROM players WHERE seen_at > ?', Date.now() - ONLINE_MS),
      newDay: one('SELECT COUNT(*) AS n FROM players WHERE created_at > ?', day),
      botUsers: one('SELECT COUNT(*) AS n FROM bot_users'),
      matches: one('SELECT COUNT(*) AS n FROM matches'),
      matchesWait: one("SELECT COUNT(*) AS n FROM matches WHERE status != 'done' AND cancelled = 0"),
      tickets: one("SELECT COUNT(*) AS n FROM tickets WHERE status = 'open'"),
      bans: one("SELECT COUNT(*) AS n FROM punishments WHERE lifted_at IS NULL AND type IN ('ban', 'mm') AND (until IS NULL OR until > ?)", Date.now()),
    };
  }

  /** Everyone who wrote to the bot, except players who switched off «Новости проекта». */
  async botUserIds(): Promise<number[]> {
    return this.sql.exec(`SELECT b.tg_id, p.prefs FROM bot_users b LEFT JOIN players p ON p.tg_id = b.tg_id`).toArray()
      .filter((r) => { try { return !r.prefs || JSON.parse(String(r.prefs)).ntfNews !== false; } catch { return true; } })
      .map((r) => Number(r.tg_id));
  }

  /* ---------- settings, referrals, daily reward ---------- */

  async setPrefs(tgId: number, raw: unknown): Promise<Res<{ prefs: Prefs }>> {
    if (!this.row(tgId)) return { ok: false, error: 'not_registered' };
    const p = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
    const prefs: Prefs = { ...DEFAULT_PREFS };
    for (const k of Object.keys(DEFAULT_PREFS) as (keyof Prefs)[]) if (typeof p[k] === 'boolean') prefs[k] = p[k] as boolean;
    this.sql.exec('UPDATE players SET prefs = ? WHERE tg_id = ?', JSON.stringify(prefs), tgId);
    return { ok: true, prefs };
  }

  async prefsOf(tgId: number): Promise<Prefs> {
    const r = this.row(tgId);
    let p: Partial<Prefs> = {};
    try { p = r && r.prefs ? JSON.parse(String(r.prefs)) : {}; } catch { p = {}; }
    return { ...DEFAULT_PREFS, ...p };
  }

  /** /start ref_<id>: remember who invited this Telegram user (only before registration). */
  async botRef(tgId: number, ref: number): Promise<void> {
    if (ref === tgId || this.row(tgId)) return;
    this.sql.exec('UPDATE bot_users SET ref = COALESCE(ref, ?) WHERE tg_id = ?', ref, tgId);
  }

  /** The invited player finished their matches: coins for the one who invited them, once. */
  private refPay(tg: number): void {
    const r = this.row(tg);
    if (!r || r.ref_by == null || Number(r.ref_paid) || Number(r.played) + Number(r.q_played) < REF_MATCHES) return;
    const by = Number(r.ref_by);
    if (!this.row(by)) return;
    this.econEnsure(by);
    this.sql.exec('UPDATE players SET ref_paid = 1 WHERE tg_id = ?', tg);
    this.sql.exec('UPDATE players SET bal = bal + ? WHERE tg_id = ?', REF_COINS, by);
    this.elog(by, 'ref', REF_COINS, `За друга ${String(r.nick)}: сыграл ${REF_MATCHES} матчей`);
    this.ctx.waitUntil((async () => {
      await this.notify(by, 'shop', `+${REF_COINS} монет за друга`, `${String(r.nick)} сыграл ${REF_MATCHES} матчей. Спасибо, что зовёшь друзей!`);
      if (this.env.BOT_TOKEN && (await this.prefsOf(by)).ntfFriends)
        await dm(this.env.BOT_TOKEN, await appHost(this), by, `🎁 <b>+${REF_COINS} Clutch Coins за друга</b>\n${escHtml(String(r.nick))} сыграл ${REF_MATCHES} матчей.`, { text: 'Открыть Clutch', icon: 'game' });
    })().catch(() => undefined));
  }

  async refInfo(tgId: number): Promise<{ coins: number; matches: number; invited: { nick: string; played: number; at: number; paid: boolean }[] }> {
    return { coins: REF_COINS, matches: REF_MATCHES, invited: this.sql.exec('SELECT nick, played, created_at, ref_paid FROM players WHERE ref_by = ? ORDER BY created_at DESC LIMIT 50', tgId).toArray()
      .map((r) => ({ nick: String(r.nick), played: Number(r.played), at: Number(r.created_at), paid: !!Number(r.ref_paid) })) };
  }

  /** One daily reward per calendar day (Moscow time). */
  async dailyClaim(tgId: number, today: string): Promise<Res> {
    const r = this.row(tgId);
    if (!r) return { ok: false, error: 'not_registered' };
    if (String(r.daily_at ?? '') === today) return { ok: false, error: 'already' };
    this.sql.exec('UPDATE players SET daily_at = ? WHERE tg_id = ?', today, tgId);
    return { ok: true };
  }

  /* ---------- clans ---------- */

  private clanSchema(): void {
    this.sql.exec(`CREATE TABLE IF NOT EXISTS clans (
      id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, name_key TEXT NOT NULL UNIQUE, tag TEXT NOT NULL, tag_key TEXT NOT NULL UNIQUE,
      leader INTEGER NOT NULL, descr TEXT NOT NULL DEFAULT '', avatar TEXT, av_ver INTEGER NOT NULL DEFAULT 0, slots INTEGER NOT NULL,
      open INTEGER NOT NULL DEFAULT 1, min_elo INTEGER NOT NULL DEFAULT 0, color TEXT NOT NULL DEFAULT '', colors TEXT NOT NULL DEFAULT '[]', created_at INTEGER NOT NULL)`);
    this.sql.exec('CREATE TABLE IF NOT EXISTS clan_members (tg_id INTEGER PRIMARY KEY, clan_id INTEGER NOT NULL, role TEXT NOT NULL, joined_at INTEGER NOT NULL)');
    this.sql.exec('CREATE INDEX IF NOT EXISTS clan_members_clan ON clan_members (clan_id)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS clan_reqs (clan_id INTEGER NOT NULL, tg_id INTEGER NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (clan_id, tg_id))');
    // 30.12: the banner (-1 = none, AB + id = its own, kept in abanners with tg_id = -clan), the link's code, invitations (st: 'w' waits, 'n' refused)
    const cols = new Set(this.sql.exec('PRAGMA table_info(clans)').toArray().map((c) => String(c.name)));
    if (!cols.has('bn')) this.sql.exec('ALTER TABLE clans ADD COLUMN bn INTEGER NOT NULL DEFAULT -1');
    this.sql.exec('UPDATE clans SET bn = -1 WHERE bn >= 0 AND bn < ?', AB); // 30.12, the owner: a clan's banner is only its own file, not one of the shop's
    if (!cols.has('code')) this.sql.exec('ALTER TABLE clans ADD COLUMN code TEXT');
    this.sql.exec("CREATE TABLE IF NOT EXISTS clan_invs (clan_id INTEGER NOT NULL, tg_id INTEGER NOT NULL, by_id INTEGER NOT NULL, st TEXT NOT NULL DEFAULT 'w', at INTEGER NOT NULL, PRIMARY KEY (clan_id, tg_id))");
    this.sql.exec('CREATE INDEX IF NOT EXISTS clan_invs_tg ON clan_invs (tg_id)');
  }

  /** Every clan with its members' ELO sum, best first (the clan top). */
  private clanRows(): ClanBrief[] {
    return this.sql.exec(`SELECT c.id, c.name, c.tag, c.color, c.av_ver, c.slots, c.open, c.min_elo, c.leader, c.bn,
        COUNT(m.tg_id) AS n, COALESCE(SUM(p.elo), 0) AS s, MAX(CASE WHEN p.tg_id = c.leader THEN p.st_pr ELSE 0 END) AS st_pr
      FROM clans c LEFT JOIN clan_members m ON m.clan_id = c.id LEFT JOIN players p ON p.tg_id = m.tg_id
      GROUP BY c.id ORDER BY s DESC, c.id ASC`).toArray().map((r, i) => ({
      id: Number(r.id), name: String(r.name), tag: String(r.tag), color: String(r.color ?? ''), av: Number(r.av_ver ?? 0),
      members: Number(r.n), slots: Number(r.slots), elo: Number(r.s), open: !!Number(r.open), minElo: Number(r.min_elo), rank: i + 1, leader: Number(r.leader), bn: Number(r.bn ?? -1), mv: premOn(r),
    }));
  }

  private clanBrief(id: number): ClanBrief | null {
    return this.clanRows().find((c) => c.id === id) ?? null;
  }

  private memberOf(tg: number): { clan: number; role: string } | null {
    const r = this.sql.exec('SELECT clan_id, role FROM clan_members WHERE tg_id = ?', tg).toArray()[0];
    return r ? { clan: Number(r.clan_id), role: String(r.role) } : null;
  }

  /** Tag and colour of each player's clan (lists of players). */
  private clanTags(ids: number[]): Map<number, { t: string; c: string }> {
    const out = new Map<number, { t: string; c: string }>();
    if (!ids.length) return out;
    for (const part of chunks(ids)) this.sql.exec(`SELECT m.tg_id, c.tag, c.color FROM clan_members m JOIN clans c ON c.id = m.clan_id WHERE m.tg_id IN (${part.map(() => '?').join(',')})`, ...part)
      .toArray().forEach((r) => out.set(Number(r.tg_id), { t: String(r.tag), c: String(r.color ?? '') }));
    return out;
  }

  /** Clan tags of players, for cards and captions: { tgId: { t: tag, c: colour id } }. */
  async clanTagMap(ids: number[]): Promise<Record<number, { t: string; c: string }>> {
    const out: Record<number, { t: string; c: string }> = {};
    this.clanTags(ids.filter((x) => Number.isSafeInteger(x))).forEach((v, k) => { out[k] = v; });
    return out;
  }

  /** My clan for the profile: the clan, my role, how many requests wait (leader and deputies), where I asked to join, who calls me. */
  myClan(tg: number): { clan: ClanBrief | null; role: string; reqs: number; asked: number[]; invs: ClanInv[] } {
    const m = this.memberOf(tg);
    const asked = this.sql.exec('SELECT clan_id FROM clan_reqs WHERE tg_id = ?', tg).toArray().map((r) => Number(r.clan_id));
    if (!m) return { clan: null, role: '', reqs: 0, asked, invs: this.clanInvs(tg) };
    const reqs = clanHelps(m.role) ? Number(this.sql.exec('SELECT COUNT(*) AS n FROM clan_reqs WHERE clan_id = ?', m.clan).one().n) : 0;
    return { clan: this.clanBrief(m.clan), role: m.role, reqs, asked, invs: [] };
  }

  /* invitations: from the page of a player (leader, deputies) or by the clan's link; both let in past the requests and the minimum ELO */
  private clanInvs(tg: number): ClanInv[] {
    const L = this.sql.exec("SELECT i.clan_id, i.by_id, p.nick FROM clan_invs i LEFT JOIN players p ON p.tg_id = i.by_id WHERE i.tg_id = ? AND i.st = 'w' AND i.at > ? ORDER BY i.at DESC LIMIT 10", tg, Date.now() - CLAN.invDays * DAY).toArray();
    if (!L.length) return [];
    const all = this.clanRows();
    return L.flatMap((x) => { const c = all.find((y) => y.id === Number(x.clan_id)); return c ? [{ id: c.id, name: c.name, tag: c.tag, color: c.color, av: c.av, bn: c.bn, members: c.members, slots: c.slots, elo: c.elo, rank: c.rank, by: x.nick == null ? '' : String(x.nick) }] : []; });
  }
  private clanInvited(clan: number, tg: number): boolean {
    return this.sql.exec("SELECT 1 FROM clan_invs WHERE clan_id = ? AND tg_id = ? AND st = 'w' AND at > ?", clan, tg, Date.now() - CLAN.invDays * DAY).toArray().length > 0;
  }
  /** The leader and the deputies hear about requests and newcomers. */
  private async clanTell(clan: number, title: string, text: string, but = 0): Promise<void> {
    for (const r of this.sql.exec("SELECT tg_id FROM clan_members WHERE clan_id = ? AND role IN ('leader', 'deputy') AND tg_id != ?", clan, but).toArray()) { await this.notify(Number(r.tg_id), 'clan', title, text); this.liveTell(Number(r.tg_id)); }
  }
  /** Puts a player into the clan: requests and invitations of his are over. */
  private clanAdd(clan: number, tg: number): void {
    this.sql.exec("INSERT INTO clan_members (tg_id, clan_id, role, joined_at) VALUES (?, ?, 'member', ?)", tg, clan, Date.now());
    this.sql.exec('DELETE FROM clan_reqs WHERE tg_id = ?', tg);
    this.sql.exec('DELETE FROM clan_invs WHERE tg_id = ?', tg);
    this.achKick(tg);
  }
  /** Everything a clan leaves behind. */
  private clanWipe(id: number): void {
    this.ctx.storage.transactionSync(() => {
      for (const q of ['DELETE FROM clan_members WHERE clan_id = ?', 'DELETE FROM clan_reqs WHERE clan_id = ?', 'DELETE FROM clan_invs WHERE clan_id = ?', 'DELETE FROM clans WHERE id = ?']) this.sql.exec(q, id);
      for (const q of ['DELETE FROM abanners WHERE tg_id = ?', 'DELETE FROM ab_meta WHERE tg_id = ?']) this.sql.exec(q, -id);
    });
  }

  async clanInvite(user: TgUser, key: unknown): Promise<Res<{ joined: boolean; tell: { tg: number; by: string; clan: ClanBrief } | null }>> {
    const m = this.memberOf(user.id);
    if (!m || !clanHelps(m.role)) return { ok: false, error: 'not_helper' };
    const tg = this.targetOf(key), who = tg ? this.row(tg) : null, b = this.clanBrief(m.clan)!, now = Date.now();
    if (!tg || !who || tg === user.id) return { ok: false, error: 'no_player' };
    const tm = this.memberOf(tg);
    if (tm) return { ok: false, error: tm.clan === b.id ? 'in_this_clan' : 'in_other_clan' };
    if (this.blockedBy(tg, user.id)) return { ok: false, error: 'inv_closed' };
    if (b.members >= b.slots) return { ok: false, error: 'clan_full' };
    const nick = String(this.row(user.id)?.nick ?? ''), name = `[${b.tag}] ${b.name}`;
    if (this.sql.exec('SELECT 1 FROM clan_reqs WHERE clan_id = ? AND tg_id = ?', b.id, tg).toArray().length) { // he has asked himself: the answer is yes
      this.clanAdd(b.id, tg); await this.notify(tg, 'clan', 'Ты в клане', `Тебя приняли в ${name}.`); this.liveTell(tg);
      return { ok: true, joined: true, tell: null };
    }
    const old = this.sql.exec('SELECT st, at FROM clan_invs WHERE clan_id = ? AND tg_id = ?', b.id, tg).toArray()[0];
    if (old && String(old.st) === 'w' && Number(old.at) > now - CLAN.invDays * DAY) return { ok: false, error: 'inv_waits' };
    if (old && String(old.st) === 'n' && Number(old.at) > now - CLAN.invAgain) return { ok: false, error: 'inv_refused' };
    if (Number(this.sql.exec('SELECT COUNT(*) AS n FROM clan_invs WHERE clan_id = ? AND by_id > 0 AND at > ?', b.id, now - DAY).one().n) >= CLAN.invPerDay) return { ok: false, error: 'inv_day' };
    this.sql.exec("INSERT INTO clan_invs (clan_id, tg_id, by_id, st, at) VALUES (?, ?, ?, 'w', ?) ON CONFLICT(clan_id, tg_id) DO UPDATE SET by_id = excluded.by_id, st = 'w', at = excluded.at", b.id, tg, user.id, now);
    await this.notify(tg, 'clan', 'Тебя зовут в клан', `${nick} зовёт тебя в ${name}. Ответить можно в разделе «Клан».`);
    this.liveTell(tg);
    return { ok: true, joined: false, tell: (await this.prefsOf(tg)).ntfFriends ? { tg, by: nick, clan: b } : null };
  }

  /** The invited player answers: in the app or under the bot's message. */
  async clanAnswer(tg: number, id: unknown, yes: boolean): Promise<Res<{ clan: string }>> {
    const cid = Number(id), b = Number.isSafeInteger(cid) ? this.clanBrief(cid) : null, r = this.row(tg);
    if (!r) return { ok: false, error: 'not_registered' };
    if (!b) return { ok: false, error: 'no_clan' };
    const name = `[${b.tag}] ${b.name}`, m = this.memberOf(tg);
    if (yes && m) return m.clan === b.id ? { ok: true, clan: name } : { ok: false, error: 'in_clan' };
    if (!this.clanInvited(b.id, tg)) return { ok: false, error: 'no_inv' };
    if (!yes) { this.sql.exec("UPDATE clan_invs SET st = 'n', at = ? WHERE clan_id = ? AND tg_id = ?", Date.now(), b.id, tg); return { ok: true, clan: name }; }
    if (b.members >= b.slots) return { ok: false, error: 'clan_full' };
    this.clanAdd(b.id, tg);
    await this.clanTell(b.id, 'Новый участник клана', `${String(r.nick)} вступил в ${name} по приглашению.`);
    this.liveTell(tg);
    return { ok: true, clan: name };
  }

  /** The code of the clan's link; reset = a new one, the old link stops working. */
  async clanLink(tg: number, reset: boolean): Promise<Res<{ code: string }>> {
    const m = this.memberOf(tg);
    if (!m || !clanHelps(m.role)) return { ok: false, error: 'not_helper' };
    let code = String(this.sql.exec('SELECT code FROM clans WHERE id = ?', m.clan).one().code ?? '');
    if (!code || reset) { code = clanCode(); this.sql.exec('UPDATE clans SET code = ? WHERE id = ?', code, m.clan); }
    return { ok: true, code };
  }
  /** Somebody opened the clan's link in the bot: an invitation waits for him, also before he has registered. */
  async clanByCode(tg: number, code: string): Promise<Res<{ clan: ClanBrief; reg: boolean }>> {
    const c = this.sql.exec('SELECT id FROM clans WHERE code = ?', code).toArray()[0], b = c ? this.clanBrief(Number(c.id)) : null;
    if (!b) return { ok: false, error: 'bad_link' };
    const m = this.memberOf(tg);
    if (m) return { ok: false, error: m.clan === b.id ? 'in_this_clan' : 'in_clan' };
    if (b.members >= b.slots) return { ok: false, error: 'clan_full' };
    this.sql.exec("INSERT INTO clan_invs (clan_id, tg_id, by_id, st, at) VALUES (?, ?, 0, 'w', ?) ON CONFLICT(clan_id, tg_id) DO UPDATE SET st = 'w', at = excluded.at", b.id, tg, Date.now());
    this.liveTell(tg);
    return { ok: true, clan: b, reg: !!this.row(tg) };
  }

  /** What every member has won for the clan since Monday (МСК), counted from the day he joined. Calibration: matches, no ELO. */
  private clanWork(clan: number): Record<string, ClanWork> {
    const from = weekStart(Date.now()), out: Record<string, ClanWork> = {}, cal = new Map<string, Set<number>>();
    for (const x of this.sql.exec('SELECT m.tg_id, (SELECT MAX(l.created_at) FROM elo_log l WHERE l.tg_id = m.tg_id) AS last FROM clan_members m WHERE m.clan_id = ?', clan).toArray()) out['u' + Number(x.tg_id)] = { d: 0, n: 0, w: 0, last: Number(x.last ?? 0) };
    for (const x of this.sql.exec('SELECT l.tg_id, l.match_id, l.win, l.before, l.after, l.lg FROM clan_members m JOIN elo_log l ON l.tg_id = m.tg_id WHERE m.clan_id = ? AND l.created_at >= ? AND l.created_at >= m.joined_at', clan, from).toArray()) {
      const tg = Number(x.tg_id), w = out['u' + tg]; w.n++; w.w += Number(x.win);
      const lg: League = x.lg === 'q' ? 'q' : '', ck = tg + ':' + lg; if (!cal.has(ck)) cal.set(ck, this.calSet(tg, lg)); if (cal.get(ck)!.has(Number(x.match_id))) continue;
      w.d += Number(x.after) - Number(x.before);
    }
    return out;
  }

  async clanList(tg: number, q: unknown): Promise<Res<{ list: ClanBrief[]; cfg: typeof CLAN; mine: ReturnType<Hub['myClan']> }>> {
    const s = typeof q === 'string' ? clanKey(q.trim()).slice(0, 20) : '';
    let list = this.clanRows();
    if (s) list = list.filter((c) => clanKey(c.name).includes(s) || clanKey(c.tag).includes(s));
    return { ok: true, list: list.slice(0, 100), cfg: CLAN, mine: this.myClan(tg) };
  }

  async clanGet(tg: number, id: unknown): Promise<Res<{ clan: ClanBrief & { descr: string; colors: string[] }; members: (PublicPlayer & { role: string; joined: number })[]; reqs: PublicPlayer[]; me: { role: string; asked: boolean; inv: boolean; key: string }; work: Record<string, ClanWork> | null; week: number; cfg: typeof CLAN; state?: EconState }>> {
    const cid = Number(id);
    const b = Number.isSafeInteger(cid) ? this.clanBrief(cid) : null;
    if (!b) return { ok: false, error: 'no_clan' };
    const r = this.sql.exec('SELECT descr, colors FROM clans WHERE id = ?', cid).one();
    let colors: string[] = [];
    try { colors = JSON.parse(String(r.colors ?? '[]')); } catch { colors = []; }
    const mem = this.sql.exec('SELECT tg_id, role, joined_at FROM clan_members WHERE clan_id = ?', cid).toArray();
    const info = new Map(mem.map((x) => [Number(x.tg_id), { role: String(x.role), joined: Number(x.joined_at) }]));
    const members = this.players([...info.keys()]).map((p) => ({ ...p, ...info.get(Number(p.key.slice(1)))! }))
      .sort((a, b2) => b2.elo - a.elo);
    const my = info.get(tg);
    const leader = my?.role === 'leader';
    const reqs = clanHelps(my?.role) ? this.players(this.sql.exec('SELECT tg_id FROM clan_reqs WHERE clan_id = ? ORDER BY at', cid).toArray().map((x) => Number(x.tg_id))) : [];
    const asked = !!this.sql.exec('SELECT 1 FROM clan_reqs WHERE clan_id = ? AND tg_id = ?', cid, tg).toArray().length;
    return { ok: true, clan: { ...b, descr: String(r.descr ?? ''), colors: leader ? colors : [] }, members, reqs, me: { role: my?.role ?? '', asked, inv: !my && this.clanInvited(cid, tg), key: 'u' + tg },
      work: my ? this.clanWork(cid) : null, week: weekStart(Date.now()), cfg: CLAN, state: this.econState(tg) ?? undefined };
  }

  /** Takes coins for a clan action (inside a transaction). */
  private clanPay(tg: number, price: number, detail: string): boolean {
    this.econEnsure(tg);
    const r = this.row(tg);
    if (!r || Number(r.bal) < price) return false;
    if (price > 0) {
      this.sql.exec('UPDATE players SET bal = bal - ? WHERE tg_id = ?', price, tg);
      this.elog(tg, 'clan', -price, detail);
    }
    return true;
  }

  async clanCreate(user: TgUser, b: Record<string, unknown>): Promise<Res<{ id: number; state: EconState }>> {
    const r = this.row(user.id);
    if (!r) return { ok: false, error: 'not_registered' };
    if (this.memberOf(user.id)) return { ok: false, error: 'in_clan' };
    const name = cleanClanName(b.name), tag = cleanTag(b.tag), color = cleanColor(b.color);
    if (!name) return { ok: false, error: 'bad_clan_name' };
    if (!tag) return { ok: false, error: 'bad_tag' };
    if (color === null) return { ok: false, error: 'bad_color' };
    if (this.sql.exec('SELECT 1 FROM clans WHERE name_key = ?', clanKey(name)).toArray().length) return { ok: false, error: 'clan_name_taken' };
    if (this.sql.exec('SELECT 1 FROM clans WHERE tag_key = ?', clanKey(tag)).toArray().length) return { ok: false, error: 'tag_taken' };
    const price = CLAN.create + (color ? CLAN.color : 0);
    let id = 0, paid = false;
    this.ctx.storage.transactionSync(() => {
      if (!this.clanPay(user.id, price, `Создание клана [${tag}] ${name}${color ? ' с цветным тегом' : ''}`)) return;
      paid = true;
      const now = Date.now();
      id = Number(this.sql.exec(`INSERT INTO clans (name, name_key, tag, tag_key, leader, slots, color, colors, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id`,
        name, clanKey(name), tag, clanKey(tag), user.id, CLAN.startSlots, color, JSON.stringify(color ? [color] : []), now).one().id);
      this.sql.exec('INSERT INTO clan_members (tg_id, clan_id, role, joined_at) VALUES (?, ?, ?, ?)', user.id, id, 'leader', now);
      this.sql.exec('DELETE FROM clan_reqs WHERE tg_id = ?', user.id);
      this.sql.exec('DELETE FROM clan_invs WHERE tg_id = ?', user.id);
    });
    if (paid) this.achKick(user.id);
    if (!paid) return { ok: false, error: 'no_coins' };
    return { ok: true, id, state: this.econState(user.id)! };
  }

  /** Open recruiting or an invitation: joins at once; closed: leaves a request for the leader and the deputies. */
  async clanJoin(user: TgUser, id: unknown): Promise<Res<{ joined: boolean }>> {
    const r = this.row(user.id);
    if (!r) return { ok: false, error: 'not_registered' };
    if (this.memberOf(user.id)) return { ok: false, error: 'in_clan' };
    const b = this.clanBrief(Number(id));
    if (!b) return { ok: false, error: 'no_clan' };
    const inv = this.clanInvited(b.id, user.id);
    if (!inv && Number(r.elo ?? 1000) < b.minElo) return { ok: false, error: 'low_elo' };
    if (b.members >= b.slots) return { ok: false, error: 'clan_full' };
    const nick = String(r.nick);
    if (b.open || inv) {
      this.clanAdd(b.id, user.id);
      await this.clanTell(b.id, 'Новый участник клана', `${nick} вступил в [${b.tag}] ${b.name}${inv ? ' по приглашению' : ''}.`);
      return { ok: true, joined: true };
    }
    if (this.sql.exec('SELECT 1 FROM clan_reqs WHERE clan_id = ? AND tg_id = ?', b.id, user.id).toArray().length) return { ok: true, joined: false };
    if (Number(this.sql.exec('SELECT COUNT(*) AS n FROM clan_reqs WHERE tg_id = ?', user.id).one().n) >= CLAN.maxReqs) return { ok: false, error: 'too_many_reqs' };
    this.sql.exec('INSERT INTO clan_reqs (clan_id, tg_id, at) VALUES (?, ?, ?)', b.id, user.id, Date.now());
    await this.clanTell(b.id, 'Заявка в клан', `${nick} хочет вступить в [${b.tag}] ${b.name}. Ответь в клане → «Заявки».`);
    return { ok: true, joined: false };
  }

  async clanUnask(user: TgUser, id: unknown): Promise<Res> {
    this.sql.exec('DELETE FROM clan_reqs WHERE clan_id = ? AND tg_id = ?', Number(id), user.id);
    return { ok: true };
  }

  async clanLeave(user: TgUser): Promise<Res> {
    const m = this.memberOf(user.id);
    if (!m) return { ok: false, error: 'no_clan' };
    if (m.role === 'leader') {
      const n = Number(this.sql.exec('SELECT COUNT(*) AS n FROM clan_members WHERE clan_id = ?', m.clan).one().n);
      if (n > 1) return { ok: false, error: 'leader_leave' };
      return this.clanDelete(user);
    }
    const b = this.clanBrief(m.clan);
    this.sql.exec('DELETE FROM clan_members WHERE tg_id = ?', user.id);
    const nick = String(this.row(user.id)?.nick ?? '');
    if (b) await this.clanTell(b.id, 'Участник покинул клан', `${nick} вышел из [${b.tag}] ${b.name}.`);
    return { ok: true };
  }

  /** Actions on one player. The leader and the deputies: accept / decline a request. The leader alone: kick, a deputy (dep / undep), the leadership. */
  async clanMember(user: TgUser, act: unknown, key: unknown): Promise<Res> {
    const m = this.memberOf(user.id);
    if (!m || !clanHelps(m.role)) return { ok: false, error: 'not_leader' };
    const tg = this.targetOf(key);
    const b = this.clanBrief(m.clan)!;
    if (!tg || tg === user.id) return { ok: false, error: 'no_player' };
    const who = this.row(tg);
    if (!who) return { ok: false, error: 'no_player' };
    const tagName = `[${b.tag}] ${b.name}`;
    if (act === 'accept' || act === 'decline') {
      if (!this.sql.exec('SELECT 1 FROM clan_reqs WHERE clan_id = ? AND tg_id = ?', b.id, tg).toArray().length) return { ok: false, error: 'no_req' };
      if (act === 'decline') {
        this.sql.exec('DELETE FROM clan_reqs WHERE clan_id = ? AND tg_id = ?', b.id, tg);
        await this.notify(tg, 'clan', 'Заявка отклонена', `Клан ${tagName} отклонил твою заявку.`);
        return { ok: true };
      }
      if (this.memberOf(tg)) { this.sql.exec('DELETE FROM clan_reqs WHERE tg_id = ?', tg); return { ok: false, error: 'in_other_clan' }; }
      if (b.members >= b.slots) return { ok: false, error: 'clan_full' };
      this.clanAdd(b.id, tg);
      await this.notify(tg, 'clan', 'Ты в клане', `Тебя приняли в ${tagName}.`);
      this.liveTell(tg);
      return { ok: true };
    }
    if (m.role !== 'leader') return { ok: false, error: 'not_leader' };
    const tm = this.memberOf(tg);
    if (!tm || tm.clan !== b.id) return { ok: false, error: 'not_member' };
    if (act === 'kick') {
      this.sql.exec('DELETE FROM clan_members WHERE tg_id = ?', tg);
      await this.notify(tg, 'clan', 'Ты больше не в клане', `Лидер исключил тебя из ${tagName}.`);
      this.liveTell(tg);
      return { ok: true };
    }
    if (act === 'dep' || act === 'undep') {
      const on = act === 'dep';
      if ((tm.role === 'deputy') === on) return { ok: false, error: 'same' };
      if (on && Number(this.sql.exec("SELECT COUNT(*) AS n FROM clan_members WHERE clan_id = ? AND role = 'deputy'", b.id).one().n) >= CLAN.deputies) return { ok: false, error: 'many_deputies' };
      this.sql.exec('UPDATE clan_members SET role = ? WHERE tg_id = ?', on ? 'deputy' : 'member', tg);
      await this.notify(tg, 'clan', on ? 'Ты заместитель лидера' : 'Ты больше не заместитель', on ? `Теперь ты можешь принимать заявки и звать игроков в ${tagName}.` : `В клане ${tagName} ты снова обычный участник.`);
      this.liveTell(tg);
      return { ok: true };
    }
    if (act === 'lead') {
      this.ctx.storage.transactionSync(() => {
        this.sql.exec("UPDATE clan_members SET role = 'member' WHERE tg_id = ?", user.id);
        this.sql.exec("UPDATE clan_members SET role = 'leader' WHERE tg_id = ?", tg);
        this.sql.exec('UPDATE clans SET leader = ? WHERE id = ?', tg, b.id);
      });
      await this.notify(tg, 'clan', 'Ты лидер клана', `Тебе передали лидерство в ${tagName}.`);
      this.liveTell(tg);
      return { ok: true };
    }
    return { ok: false, error: 'bad_act' };
  }

  /** Leader changes one setting. Free: avatar, taking the banner off (the file comes to clanBanner), description, recruiting, minimum ELO, an owned tag colour.
   *  Paid: name, tag (CLAN.rename each), a new tag colour (CLAN.color), places (CLAN.slot each). */
  async clanSet(user: TgUser, b: Record<string, unknown>): Promise<Res<{ state: EconState }>> {
    const m = this.memberOf(user.id);
    if (!m || m.role !== 'leader') return { ok: false, error: 'not_leader' };
    const id = m.clan, c = this.sql.exec('SELECT name, tag, slots, colors FROM clans WHERE id = ?', id).one();
    const f = b.f, v = b.v;
    let err = '';
    const paid = (price: number, detail: string, apply: () => void) => {
      this.ctx.storage.transactionSync(() => { if (!this.clanPay(user.id, price, detail)) { err = 'no_coins'; return; } apply(); });
    };
    if (f === 'descr') { const d = cleanDescr(v); if (d === null) return { ok: false, error: 'bad_descr' }; this.sql.exec('UPDATE clans SET descr = ? WHERE id = ?', d, id); }
    else if (f === 'open') this.sql.exec('UPDATE clans SET open = ? WHERE id = ?', v ? 1 : 0, id);
    else if (f === 'minElo') { const n = Math.floor(Number(v)); if (!Number.isFinite(n) || n < 0 || n > 5000) return { ok: false, error: 'bad_elo' }; this.sql.exec('UPDATE clans SET min_elo = ? WHERE id = ?', n, id); }
    else if (f === 'avatar') {
      if (v === '' || v == null) this.sql.exec('UPDATE clans SET avatar = NULL, av_ver = 0 WHERE id = ?', id);
      else {
        if (typeof v !== 'string' || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v) || v.length > MAX_AVATAR) return { ok: false, error: 'bad_avatar' };
        const w = this.turnWait('av:c' + id, TURNS.clanAvatar);
        if (w) return w < 0 ? { ok: false, error: 'av_day' } : { ok: false, error: 'cool', wait: secs(w) };
        this.turnDone('av:c' + id);
        this.sql.exec('UPDATE clans SET avatar = ?, av_ver = MAX(av_ver + 1, ?) WHERE id = ?', v, Math.floor(Date.now() / 1000) - 1_790_000_000, id);
      }
    } else if (f === 'bn') { // only off: a banner comes as a file
      if (Number(v) !== -1) return { ok: false, error: 'bad_banner' };
      this.sql.exec('UPDATE clans SET bn = -1 WHERE id = ?', id); this.sql.exec('DELETE FROM abanners WHERE tg_id = ?', -id);
    } else if (f === 'name') {
      const n = cleanClanName(v);
      if (!n) return { ok: false, error: 'bad_clan_name' };
      if (n === String(c.name)) return { ok: false, error: 'same' };
      if (this.sql.exec('SELECT 1 FROM clans WHERE name_key = ? AND id != ?', clanKey(n), id).toArray().length) return { ok: false, error: 'clan_name_taken' };
      paid(CLAN.rename, `Клан: новое название «${n}»`, () => this.sql.exec('UPDATE clans SET name = ?, name_key = ? WHERE id = ?', n, clanKey(n), id));
    } else if (f === 'tag') {
      const t = cleanTag(v);
      if (!t) return { ok: false, error: 'bad_tag' };
      if (t === String(c.tag)) return { ok: false, error: 'same' };
      if (this.sql.exec('SELECT 1 FROM clans WHERE tag_key = ? AND id != ?', clanKey(t), id).toArray().length) return { ok: false, error: 'tag_taken' };
      paid(CLAN.rename, `Клан: новый тег [${t}]`, () => this.sql.exec('UPDATE clans SET tag = ?, tag_key = ? WHERE id = ?', t, clanKey(t), id));
    } else if (f === 'color') {
      const col = cleanColor(v);
      if (col === null) return { ok: false, error: 'bad_color' };
      let owned: string[] = [];
      try { owned = JSON.parse(String(c.colors ?? '[]')); } catch { owned = []; }
      if (!col || owned.includes(col)) this.sql.exec('UPDATE clans SET color = ? WHERE id = ?', col, id);
      else paid(CLAN.color, `Клан: цвет тега «${ncById(col)?.name ?? col}»`, () => this.sql.exec('UPDATE clans SET color = ?, colors = ? WHERE id = ?', col, JSON.stringify([...owned, col]), id));
    } else if (f === 'slots') {
      const n = Math.floor(Number(v)), cur = Number(c.slots);
      if (!Number.isFinite(n) || n < 1 || cur + n > CLAN.maxSlots) return { ok: false, error: 'bad_slots' };
      paid(CLAN.slot * n, `Клан: +${n} мест (${cur + n})`, () => this.sql.exec('UPDATE clans SET slots = slots + ? WHERE id = ?', n, id));
    } else return { ok: false, error: 'bad_field' };
    if (err) return { ok: false, error: err };
    return { ok: true, state: this.econState(user.id)! };
  }

  async clanDelete(user: TgUser): Promise<Res> {
    const m = this.memberOf(user.id);
    if (!m || m.role !== 'leader') return { ok: false, error: 'not_leader' };
    const b = this.clanBrief(m.clan);
    const others = this.sql.exec('SELECT tg_id FROM clan_members WHERE clan_id = ? AND tg_id != ?', m.clan, user.id).toArray().map((r) => Number(r.tg_id));
    this.clanWipe(m.clan);
    for (const tg of others) await this.notify(tg, 'clan', 'Клан распущен', `Лидер распустил клан${b ? ` [${b.tag}] ${b.name}` : ''}.`);
    return { ok: true };
  }

  /** The clan's own banner: a picture for everybody, a GIF or a video while the leader has Premium (without it the others see the still picture: ClanBrief.mv). The file comes from the app like a player's one (abanner.ts). */
  async clanBanner(user: TgUser, raw: Uint8Array): Promise<Res<{ id: number }>> {
    const m = this.memberOf(user.id), now = Date.now(), day = mskDay(now);
    if (!m || m.role !== 'leader') return { ok: false, error: 'not_leader' };
    const own = -m.clan, x = this.sql.exec('SELECT day, n, off_until FROM ab_meta WHERE tg_id = ?', own).toArray()[0];
    if (x && Number(x.off_until) > now) return { ok: false, error: 'ab_off' };
    const n = x && String(x.day) === day ? Number(x.n) : 0;
    if (n >= AB_DAY) return { ok: false, error: 'ab_day' };
    const w = this.turnWait('bn:c' + m.clan, Infinity);
    if (w > 0) return { ok: false, error: 'cool', wait: secs(w) };
    const f = readUpload(raw, 1);
    if (!f) return { ok: false, error: 'bad_banner' };
    if (f.big.frames.length > 1 && !premOn(this.row(user.id)!)) return { ok: false, error: 'no_prem' };
    this.turnDone('bn:c' + m.clan);
    const a = f.big, ms = a.frames.length > 1 ? a.ms : 0, buf = (u: Uint8Array) => u.buffer.slice(u.byteOffset, u.byteOffset + u.byteLength) as ArrayBuffer;
    let id = 0;
    this.ctx.storage.transactionSync(() => {
      this.sql.exec('DELETE FROM abanners WHERE tg_id = ?', own);
      id = Number(this.sql.exec('INSERT INTO abanners (tg_id, data, still, mini, ms, at) VALUES (?, ?, ?, ?, ?, ?) RETURNING id', own, buf(packOf(a)), buf(coverOf(a)), f.mini ? buf(packOf(f.mini)) : null, ms, now).one().id);
      this.sql.exec('INSERT INTO ab_meta (tg_id, day, n) VALUES (?, ?, 1) ON CONFLICT(tg_id) DO UPDATE SET day = excluded.day, n = ?', own, day, n + 1);
      this.sql.exec('UPDATE clans SET bn = ? WHERE id = ?', AB + id, m.clan);
    });
    const b = this.clanBrief(m.clan)!, job: BannerJob = { id, tg: own, nick: `[${b.tag}] ${b.name}`, user: null, ms, again: false, by: { nick: String(this.row(user.id)?.nick ?? ''), tg: user.id, user: user.username ?? null } };
    this.sql.exec("DELETE FROM post_queue WHERE kind = 'banner' AND data LIKE ?", `%"tg":${own},%`);
    if (await this.getSetting('staff_logs')) this.sql.exec('INSERT INTO post_queue (kind, data, key, at) VALUES (?, ?, NULL, ?)', 'banner', JSON.stringify(job), now);
    await this.armAlarm();
    return { ok: true, id };
  }
  /** «Снять» under the picture in the staff's logs. ver = the version that was posted: a newer picture is not touched. */
  async clanAvOff(id: number, ver: number, byNick: string, by: number): Promise<Res<{ clan: string }>> {
    const b = this.clanBrief(id);
    if (!b || !b.av || b.av !== ver) return { ok: false, error: 'no_avatar' };
    this.sql.exec('UPDATE clans SET avatar = NULL WHERE id = ?', id); this.sql.exec('UPDATE clans SET av_ver = 0 WHERE id = ?', id);
    const name = `[${b.tag}] ${b.name}`;
    this.logAction(by, byNick, 'clan', null, `${name}: аватарка снята`);
    await this.notify(b.leader, 'clan', `Аватарка клана ${name} снята`, 'На ней нельзя 18+, рекламу и оскорбления. Можешь поставить другую.');
    this.liveTell(b.leader);
    return { ok: true, clan: name };
  }

  clanAvatar(id: number): string | null {
    const r = this.sql.exec('SELECT avatar FROM clans WHERE id = ?', id).toArray()[0];
    return r && r.avatar ? String(r.avatar) : null;
  }

  /* ================= live parties and lobbies (src/live.ts) ================= */
  private liveS?: Lv.Live;
  private liveGet(): Lv.Live {
    if (!this.liveS) {
      const r = this.sql.exec("SELECT v FROM live_kv WHERE k = 'state'").toArray()[0];
      try { this.liveS = r ? (JSON.parse(String(r.v)) as Lv.Live) : Lv.newLive(); } catch { this.liveS = Lv.newLive(); }
    }
    return this.liveS;
  }
  private liveSave(): void {
    this.sql.exec("INSERT OR REPLACE INTO live_kv (k, v) VALUES ('state', ?)", JSON.stringify(this.liveGet()));
    this.voiceSync();
  }
  async liveBotsOn(): Promise<boolean> { return (await this.getSetting('live_bots')) === '1'; }
  async liveBotsSet(on: boolean): Promise<void> { await this.setSetting('live_bots', on ? '1' : null); this.liveBroadcast(); }

  /** Everything the app shows about one player of a lobby or a party. */
  private livePeople(keys: Lv.Key[], qual: Set<Lv.Key> = new Set()): Record<string, Record<string, unknown>> {
    const L = this.liveGet(), out: Record<string, Record<string, unknown>> = {};
    const ids = [...new Set(keys.filter((k) => !Lv.isBot(k)).map((k) => Number(k.slice(1))).filter((x) => Number.isSafeInteger(x)))];
    const avg: Record<number, string> = {}, Q: Record<number, { elo: number; played: number; kd: string; avg: string; wr: number }> = {};
    for (const part of chunks(ids)) for (const r of this.sql.exec(`SELECT tg_id, kills, played, base_played, q_elo, q_played, q_wins, q_kills, q_deaths FROM players WHERE tg_id IN (${part.map(() => '?').join(',')})`, ...part).toArray()) {
      const n = Number(r.q_played), sp = spOf(r); // since the last stats reset
      avg[Number(r.tg_id)] = sp ? (Number(r.kills) / sp).toFixed(1) : '—';
      Q[Number(r.tg_id)] = { elo: n < CALIB_MATCHES ? START_ELO : Number(r.q_elo), played: n, kd: n ? kdOf(Number(r.q_kills), Number(r.q_deaths)) : '—', avg: n ? (Number(r.q_kills) / n).toFixed(1) : '—', wr: n ? Math.round((Number(r.q_wins) / n) * 100) : 0 };
    }
    for (const p of this.players(ids)) {
      const tg = Number(p.key.slice(1));
      out[p.key] = { k: p.key, nick: p.nick, elo: p.elo, played: p.played, kd: p.kd, avg: avg[tg] ?? '—', wr: p.sp ? Math.round((p.wins / p.sp) * 100) : 0, ct: p.ct || '', cc: p.cc || '', nc: p.nc || '', vs: p.vs, yt: p.yt, tt: p.tt, av: p.av, fEq: p.fEq, bEq: p.bEq, on: this.liveOnline(tg), bot: false, q: Q[tg], ...(qual.has(p.key) ? Q[tg] : {}) };
    }
    for (const k of keys) if (Lv.isBot(k) && L.bots[k]) { const b = L.bots[k]; out[k] = { k, nick: b.nick, elo: b.elo, played: b.played, kd: b.kd, avg: b.avg, wr: b.wr, ct: 'BOT', cc: '', nc: '', av: false, fEq: b.fEq, bEq: b.bEq, on: true, bot: true }; }
    return out;
  }
  /** The ban screen: average kills and winrate of each team on every map, from the registered matches of the players there. */
  private mapStats(l: Lv.Lobby): Lv.MapStat[] {
    const slug = (s: string) => s.toLowerCase().replace(/\s+/g, '');
    const of = (team: Lv.Key[]): Map<string, [number, number]> => {
      const ids = team.filter((k) => !Lv.isBot(k)).map((k) => Number(k.slice(1))), out = new Map<string, [number, number]>();
      if (!ids.length) return out;
      for (const r of this.sql.exec(`SELECT m.map AS m, COUNT(*) AS n, SUM(l.win) AS w, SUM(l.k) AS k FROM elo_log l JOIN matches m ON m.id = l.match_id
        WHERE l.tg_id IN (${ids.map(() => '?').join(',')}) AND l.lg = ? AND m.map IS NOT NULL GROUP BY m.map`, ...ids, l.lg ?? '').toArray()) out.set(slug(String(r.m)), [Math.round((Number(r.k) / Number(r.n)) * 10) / 10, Math.round((Number(r.w) / Number(r.n)) * 100)]);
      return out;
    };
    const a = of(l.tA), b = of(l.tB);
    return Lv.MAPS.map((m) => ({ a: a.get(slug(m)) ?? null, b: b.get(slug(m)) ?? null }));
  }
  private liveOnline(tg: number): boolean { return this.ctx.getWebSockets('u' + tg).length > 0; }

  /** What one player sees: the party, invites to them, the lobby list and their lobby. */
  private liveSnap(tg: number, bots: boolean): Record<string, unknown> {
    const L = this.liveGet(), me = 'u' + tg, now = Date.now();
    const party = Lv.partyOf(L, me), lob = Lv.lobbyOf(L, me);
    const keys = new Set<Lv.Key>([me]);
    party?.mem.forEach((k) => keys.add(k)); party?.inv.forEach((i) => keys.add(i.k));
    const list = L.lobbies.filter((l) => l.st !== 'room').sort((a, b) => (a.st === 'wait' ? 0 : 1) - (b.st === 'wait' ? 0 : 1) || b.pl.length - a.pl.length || a.id - b.id);
    const ql = this.hasQual(tg), shown = [...list.filter((l) => !l.lg).slice(0, Lv.LV.shown), ...(ql ? list.filter((l) => l.lg).slice(0, Lv.LV.shown) : [])];
    const inQ = new Set<Lv.Key>(); for (const l of [...shown, ...(lob ? [lob] : [])]) if (l.lg) l.pl.forEach((k) => inQ.add(k));
    shown.forEach((l) => l.pl.forEach((k) => keys.add(k)));
    lob?.pl.forEach((k) => keys.add(k));
    const invites = L.parties.filter((p) => p.lead && p.inv.some((i) => i.k === me && now - i.at < Lv.LV.invTtl)).map((p) => { keys.add(p.lead); return { id: p.id, from: p.lead, till: p.inv.find((i) => i.k === me)!.at + Lv.LV.invTtl }; });
    if (lob && lob.st === 'ban' && !lob.ms) lob.ms = this.mapStats(lob);
    lob?.chat.forEach((c) => keys.add(c[0]));
    return {
      now, me, bots, ql, people: this.livePeople([...keys], inQ),
      party: party ? { id: party.id, lead: party.lead, mem: party.mem, inv: party.inv.map((i) => i.k) } : null,
      invites,
      lobbies: shown.map((l) => ({ id: l.id, st: l.st, pl: l.pl, ...(l.lg ? { lg: l.lg } : {}) })),
      lobby: lob ? { id: lob.id, lg: lob.lg ?? '', st: lob.st, due: lob.due, at: lob.at, pl: lob.pl, acc: lob.acc, grp: lob.grp, caps: lob.caps, tA: lob.tA, tB: lob.tB, picks: lob.picks, bans: lob.bans, map: lob.map, host: lob.host, sid: lob.sid, match: lob.match, chat: lob.chat, cv: lob.cv, cr: lob.cr ?? {}, done: lob.done, due2: lob.st === 'draft' ? Lv.dueTeam(lob) : '', eta: Lv.eta(L, lob, now), ...(lob.st === 'ban' ? { ms: lob.ms } : {}), ...(lob.st === 'room' && lob.lg ? { vc: this.voiceOf(lob, me) } : {}) } : null,
    };
  }

  private liveBroadcast(): void {
    const socks = this.ctx.getWebSockets();
    if (!socks.length) return;
    this.getSetting('live_bots').then((v) => {
      const bots = v === '1', cache = new Map<number, string>();
      for (const ws of socks) {
        const a = ws.deserializeAttachment() as { tg?: number } | null;
        if (!a?.tg) continue;
        let msg = cache.get(a.tg);
        if (!msg) { msg = JSON.stringify({ t: 's', v: this.liveSnap(a.tg, bots) }); cache.set(a.tg, msg); }
        try { ws.send(msg); } catch { /* closed */ }
      }
    });
  }

  /** WebSocket from the app (the Worker checked the Telegram login and passes the user). */
  async fetch(req: Request): Promise<Response> {
    const tg = Number(req.headers.get('X-Live-User'));
    if (req.headers.get('Upgrade') !== 'websocket' || !Number.isSafeInteger(tg) || tg <= 0) return new Response('expected websocket', { status: 426 });
    if (!this.sql.exec('SELECT 1 FROM players WHERE tg_id = ?', tg).toArray().length) return new Response('not registered', { status: 403 });
    if (this.cool.flooding(tg) || this.cool.take(tg, 'dial')) { this.refused(tg, 'подключения'); return new Response('slow down', { status: 429 }); }
    const open = this.ctx.getWebSockets('u' + tg);
    if (open.length >= 6) for (const old of open.slice(0, open.length - 5)) { try { old.close(4008, 'too many'); } catch { /* closed */ } }
    const pair = new WebSocketPair();
    this.ctx.acceptWebSocket(pair[1], ['u' + tg]);
    pair[1].serializeAttachment({ tg, host: req.headers.get('X-Live-Host') || '' });
    const L = this.liveGet(); Lv.keepOpen(L, Date.now()); this.liveSave();
    pair[1].send(JSON.stringify({ t: 's', v: this.liveSnap(tg, await this.liveBotsOn()) }));
    this.liveBroadcast(); // friends see me online
    return new Response(null, { status: 101, webSocket: pair[0] });
  }

  async webSocketMessage(ws: WebSocket, raw: string | ArrayBuffer): Promise<void> {
    const a = ws.deserializeAttachment() as { tg: number; host: string } | null;
    if (!a?.tg) return;
    // counted before anything is read; a script loses its connection and cannot come back until it is quiet for a minute
    const busy = this.cool.take(a.tg, 'ws');
    if (busy) { this.refused(a.tg, 'лобби и чат'); if (this.cool.flooding(a.tg)) { try { ws.close(4008, 'flood'); } catch { /* closed */ } } }
    if (typeof raw !== 'string' || raw.length > 2000) return;
    let m: Record<string, unknown>;
    try { m = JSON.parse(raw); } catch { return; }
    if (busy) { ws.send(JSON.stringify({ t: 'err', e: 'cool', w: secs(busy), q: m.q ?? null })); return; }
    if (m.a === 'ping') { ws.send('{"t":"pong"}'); return; }
    const rule = LIVE_RULE[String(m.a)], hold = rule ? this.cool.take(a.tg, rule) : 0;
    if (hold) { this.refused(a.tg, 'лобби и пати'); ws.send(JSON.stringify({ t: 'err', e: 'cool', w: secs(hold), q: m.q ?? null })); return; }
    const L = this.liveGet(), me = 'u' + a.tg, now = Date.now(), bots = await this.liveBotsOn();
    const key = (v: unknown) => String(v ?? '').slice(0, 24), num = (v: unknown) => Math.floor(Number(v)) || 0;
    const nickOf = () => String(this.sql.exec('SELECT nick FROM players WHERE tg_id = ?', a.tg).toArray()[0]?.nick ?? 'Игрок');
    const err = (e: string) => ws.send(JSON.stringify({ t: 'err', e, q: m.q ?? null }));
    const pun = await this.activePunish(a.tg);
    if (pun.ban) { err('banned'); try { ws.send('{"t":"bye","e":"banned"}'); ws.close(4003, 'banned'); } catch { /* closed */ } return; }
    if (pun.mm && ['l_join', 'l_bots', 'p_acc', 'm_acc'].includes(String(m.a))) { err('mm_ban'); return; }
    if (['l_join', 'l_bots', 'p_acc'].includes(String(m.a)) && this.checkBlocks(a.tg)) { err('check'); return; }
    if (m.a === 'l_join') for (const k of Lv.partyOf(L, me)?.mem || []) if (k !== me && !Lv.isBot(k)) {
      const q = await this.activePunish(Number(k.slice(1)));
      if (q.mm || q.ban || this.checkBlocks(Number(k.slice(1)))) { err('mate_ban'); return; }
    }
    const had = Lv.partyOf(L, me), was = had && { id: had.id, lead: had.lead, mem: had.mem.slice() }; // for the party's news
    let r: Lv.Res;
    const can = (k: Lv.Key) => this.hasQual(Number(k.slice(1)));
    switch (m.a) {
      case 'p_inv': {
        const who = key(m.k), lim = this.invLimit(a.tg, Number(who.slice(1)));
        if (lim) { r = { ok: false, error: lim }; break; }
        if (!/^u\d+$/.test(who) || !this.sql.exec('SELECT 1 FROM players WHERE tg_id = ?', Number(who.slice(1))).toArray().length) { r = { ok: false, error: 'no_player' }; break; }
        if (this.blockedBy(Number(who.slice(1)), a.tg)) { r = { ok: false, error: 'inv_closed' }; break; }
        if (this.blockedBy(a.tg, Number(who.slice(1)))) { r = { ok: false, error: 'you_blocked' }; break; }
        r = Lv.invite(L, me, who, now, nickOf());
        if (r.ok && r.notify) this.sql.exec('INSERT INTO inv_log (from_id, to_id, at) VALUES (?, ?, ?)', a.tg, Number(who.slice(1)), now);
        break;
      }
      case 'p_bot': r = bots ? Lv.addBotToParty(L, me, now) : { ok: false, error: 'bots_off' }; break;
      case 'p_acc': r = Lv.acceptInvite(L, me, num(m.id), now, can); break;
      case 'p_dec': {
        const lead = L.parties.find((x) => x.id === num(m.id) && x.inv.some((i) => i.k === me))?.lead;
        if (lead) this.sql.exec('UPDATE inv_log SET no = ? WHERE from_id = ? AND to_id = ? AND at > ?', now, Number(lead.slice(1)), a.tg, now - Lv.LV.invTtl - 5000);
        r = Lv.declineInvite(L, me, num(m.id)); break;
      }
      case 'p_kick': r = Lv.kick(L, me, key(m.k)); break;
      case 'p_leave': r = Lv.leave(L, me); break;
      case 'l_join': r = Lv.join(L, me, num(m.id), now, can); break;
      case 'l_leave': r = Lv.leaveLobby(L, me); break;
      case 'l_bots': r = bots ? Lv.fillBots(L, me, now) : { ok: false, error: 'bots_off' }; break;
      case 'm_acc': r = Lv.acceptMatch(L, me, now, (k, lg) => this.liveElo(k, lg)); break;
      case 'm_pick': r = Lv.pick(L, me, key(m.k), now); break;
      case 'm_ban': r = Lv.ban(L, me, num(m.m), now); break;
      case 'm_chat': r = Lv.chat(L, me, String(m.t ?? ''), now); break;
      case 'm_cancel': {
        const lob = Lv.lobbyOf(L, me);
        if (lob?.match && (await this.matchGet(lob.match))?.status === 'done') { r = { ok: false, error: 'registered' }; break; }
        r = Lv.cancelVote(L, me, !!m.on, num(m.r));
        if (r.ok && lob?.done === 'cancel') this.ctx.waitUntil(this.liveCancelNote(lob.match, Lv.cancelReasons(lob)).catch((e) => console.error('cancel note', String(e))));
        break;
      }
      case 'm_voice': r = this.voiceAgain(Lv.lobbyOf(L, me)); break;
      case 'm_leave': r = Lv.leaveRoom(L, me); break;
      case 'm_skip': { const lob = Lv.lobbyOf(L, me); r = Lv.skipRoom(L, me, now); if (r.ok && lob && !lob.done) { const over = !lob.pl.some((k) => !Lv.isBot(k) && !lob.left.includes(k)); this.ctx.waitUntil(this.liveSkipNote(lob.match, a.tg, over).catch((e) => console.error('skip note', String(e)))); } break; }
      default: return;
    }
    if (r.ok && (m.a === 'm_acc' || m.a === 'm_pick' || m.a === 'm_ban')) await Lv.tick(L, (k, lg) => this.liveElo(k, lg), now, { room: (l) => this.liveRoom(l, a.host) });
    if (r.ok) { Lv.cleanup(L, now); this.liveSave(); await this.armAlarm(); this.liveBroadcast(); }
    if (r.ok) this.partyNews(String(m.a), L, me, nickOf, was, key(m.k));
    ws.send(JSON.stringify({ t: 'r', q: m.q ?? null, ok: r.ok, e: r.error ?? null, w: r.wait ? secs(r.wait) : undefined, joined: r.joined ?? null })); // q: the app's request number (id is the party / lobby id)
    if (r.ok && ['l_join', 'l_bots', 'p_acc', 'p_bot'].includes(String(m.a))) await this.liveFound(a.host);
    // invitations also come as a message from the bot
    for (const n of r.notify || []) if (n.inv) {
      const tg = Number(n.k.slice(1));
      // the card in the app comes every time, the bot's message to the same player at most once in 10 minutes
      if (this.sql.exec('SELECT 1 FROM inv_log WHERE from_id = ? AND to_id = ? AND dm > ?', a.tg, tg, now - 600_000).toArray().length) continue;
      this.sql.exec('UPDATE inv_log SET dm = ? WHERE from_id = ? AND to_id = ? AND at = ?', now, a.tg, tg, now);
      await this.notify(tg, 'friend', n.text, '');
      if (this.env.BOT_TOKEN && a.host && (await this.prefsOf(tg)).ntfFriends) await dm(this.env.BOT_TOKEN, a.host, tg, inviteText(n.text), { text: 'Открыть пати', icon: 'party' }).catch(() => false);
    }
  }
  /** A line on the screens of the others in the party: who came, who left, who leads now. */
  private partyNews(a: string, L: Lv.Live, me: Lv.Key, nickOf: () => string, was: { id: number; lead: Lv.Key; mem: Lv.Key[] } | undefined, who: Lv.Key): void {
    const say = (k: Lv.Key, m: string) => { if (!Lv.isBot(k)) for (const ws of this.ctx.getWebSockets('u' + k.slice(1))) { try { ws.send(JSON.stringify({ t: 'say', m })); } catch { /* closed */ } } };
    const nick = (k: Lv.Key) => (Lv.isBot(k) ? L.bots[k]?.nick : String(this.sql.exec('SELECT nick FROM players WHERE tg_id = ?', Number(k.slice(1))).toArray()[0]?.nick ?? '')) || 'Игрок';
    if (a === 'p_kick') {
      if (!was || !was.mem.includes(who)) return;
      say(who, 'Лидер убрал тебя из пати');
      for (const k of was.mem) if (k !== me && k !== who) say(k, nick(who) + ' больше не в пати');
      return;
    }
    const now = Lv.partyOf(L, me), out = was && was.mem.length > 1 && now?.id !== was.id;
    if (out) {
      const left = L.parties.find((p) => p.id === was.id), rest = was.mem.filter((k) => k !== me), lead = left && left.mem.length > 1 && left.lead !== was.lead ? left.lead : '';
      for (const k of rest) say(k, nickOf() + ' вышел из пати' + (!lead ? '' : lead === k ? '. Теперь лидер ты' : '. Новый лидер: ' + nick(lead)));
    }
    if (a === 'p_acc' && now) for (const k of now.mem) if (k !== me) say(k, nickOf() + ' зашёл в пати');
  }
  async webSocketClose(): Promise<void> { this.liveBroadcast(); }
  async webSocketError(): Promise<void> { this.liveBroadcast(); }

  private liveElo(k: Lv.Key, lg = ''): { elo: number; prem?: boolean } | null {
    if (Lv.isBot(k)) return null;
    const r = this.sql.exec('SELECT elo, q_elo, st_pr FROM players WHERE tg_id = ?', Number(k.slice(1))).toArray()[0];
    return r ? { elo: Number(lg ? r.q_elo : r.elo), prem: premOn(r) } : null;
  }

  private async liveTick(): Promise<void> {
    const L = this.liveGet();
    // nobody may have the app open: the host then comes from the settings, so the messages and cards still go out
    const host = (this.ctx.getWebSockets()[0]?.deserializeAttachment() as { host?: string } | null)?.host || (await appHost(this));
    const late = L.lobbies.filter((l) => l.st === 'room' && l.due && l.due <= Date.now() && !l.done).map((l) => l.match);
    if (await Lv.tick(L, (k, lg) => this.liveElo(k, lg), Date.now(), { room: (l) => this.liveRoom(l, host) })) { this.liveSave(); this.liveBroadcast(); await this.liveFound(host); }
    for (const id of late) if (!(await this.matchGet(id))) await this.liveNoShot(id, 'время матча вышло').catch(() => undefined);
  }

  /** «Матч найден» from the bot when a live lobby fills (the app may be minimised): once per fill, real players who haven't accepted. */
  private foundSent = new Set<string>();
  private async liveFound(host: string): Promise<void> {
    if (!this.env.BOT_TOKEN) return;
    host = host || (await appHost(this));
    for (const l of this.liveGet().lobbies) {
      if (l.st !== 'acc') continue;
      const key = l.id + ':' + l.due;
      if (this.foundSent.has(key)) continue;
      this.foundSent.add(key);
      for (const k of l.pl) {
        if (Lv.isBot(k) || l.acc.includes(k)) continue;
        const tg = Number(k.slice(1));
        if (!(await this.prefsOf(tg)).ntfMatch) continue;
        await dm(this.env.BOT_TOKEN, host, tg, foundText(), { text: 'Принять матч', icon: 'yes' }).catch(() => false);
      }
    }
    if (this.foundSent.size > 500) this.foundSent.clear();
  }

  /** The room starts: a match number, the Ranked card in the public group and «Пики» for the staff. */
  private async liveRoom(l: Lv.Lobby, host: string): Promise<void> {
    l.match = await this.nextMatchNo();
    const hostTg = Number(l.host.slice(1));
    if (!Lv.isBot(l.host)) {
      await this.matchIssue(l.match, hostTg);
      // the room is made in the game by the host: their own WalkerX ID
      const g = this.sql.exec('SELECT gid FROM players WHERE tg_id = ?', hostTg).toArray()[0]?.gid;
      if (g) l.sid = String(g);
    }
    const P = this.livePeople(l.pl, new Set(l.lg ? l.pl : []));
    for (const k of l.pl) {
      if (Lv.isBot(k)) continue;
      const g = l.grp[k], party = g != null && l.pl.filter((x) => x !== k && !Lv.isBot(x) && l.grp[x] === g).length > 0;
      this.sql.exec('INSERT OR REPLACE INTO match_meta (match_id, tg_id, host, cap, party) VALUES (?, ?, ?, ?, ?)', l.match, Number(k.slice(1)), k === l.host ? 1 : 0, l.caps.includes(k) ? 1 : 0, party ? g + 1 : 0); // > 1: the number of the party, to know who played with whom
    }
    // the match goes into everybody's history from this moment
    let demo = 0;
    const seat = (k: Lv.Key, q: number, side: 'ct' | 't'): RosterPlayer => ({ key: Lv.isBot(k) ? 'd' + ++demo : k.slice(1), tg: Lv.isBot(k) ? null : Number(k.slice(1)), nick: String(P[k]?.nick ?? '—'), side, cap: l.caps[q] === k, ...(k === l.host ? { host: true } : {}), ...(Lv.isBot(k) ? { elo: Number(P[k]?.elo ?? 1000) } : {}) });
    this.sql.exec("INSERT OR REPLACE INTO mlog (id, lg, map, roster, st, at) VALUES (?, ?, ?, ?, 'live', ?)", l.match, l.lg ?? '', Lv.MAPS[l.map] || '', JSON.stringify([...l.tA.map((k) => seat(k, 0, 'ct')), ...l.tB.map((k) => seat(k, 1, 't'))]), Date.now());
    await this.voiceNew(l);
    const row = (k: Lv.Key, q: number) => { const p = P[k] || {}; return { nick: p.nick, me: k === l.host, cap: l.caps[q] === k, elo: p.elo, played: p.played, kd: p.kd, avg: p.avg, wr: p.wr, tag: p.ct, tc: p.cc, nc: p.nc, bEq: p.bEq }; };
    const body = { id: l.match, lg: l.lg ?? '', map: Lv.MAPS[l.map] || '', host: String(P[l.host]?.nick ?? ''), sid: l.sid, ct: l.tA.map((k) => row(k, 0)), t: l.tB.map((k) => row(k, 1)) };
    if (Lv.isBot(l.host)) return;
    host = host || (await appHost(this));
    const me = await this.cardStats(hostTg, l.lg ?? '');
    const card = me && buildRanked(host, { id: hostTg } as TgUser, me, body);
    // «Матч готов» with the same Ranked picture to every real player who wants match messages.
    const dms: DmTarget[] = [];
    if (card) for (const k of l.pl) {
      if (Lv.isBot(k)) continue;
      const tg = Number(k.slice(1));
      if ((await this.prefsOf(tg)).ntfMatch) dms.push({ tg, text: readyText(l.match, body.map, body.host, l.sid), button: { text: 'Открыть матч', icon: 'game' } });
    }
    if (card) await this.postAdd('ranked', { card, dms, host }, 'ranked:' + l.match);
    if (await this.once('picks:' + l.match)) {
      const rows = (t: Lv.Key[], q: number): PickRow[] => t.map((k) => { const p = P[k] || {}; return { nick: String(p.nick ?? '—'), tg: Lv.isBot(k) ? null : Number(k.slice(1)), elo: Number(p.elo ?? 1000), played: Lv.isBot(k) ? null : Number(p.played ?? 0), cap: l.caps[q] === k }; });
      await postPicks(this.env, this as unknown as DurableObjectStub<Hub>, l.match, Lv.MAPS[l.map] || '', rows(l.tA, 0), rows(l.tB, 1), String(P[l.host]?.nick ?? ''), l.sid, l.lg ?? '').catch((e) => console.error('picks', String(e)));
    }
  }

  /* ---------- team voice in Discord for the Qual League (voice.ts) ---------- */
  private voiceMode(): VoiceMode { const m = this.setting('voice_mode'); return m === 'off' || m === 'open' ? m : 'hid'; }
  private dcGet(): DcServer | null { const s = this.setting('dc_srv'); return s ? (JSON.parse(s) as DcServer) : null; }
  private dcPut(s: DcServer | null): void { if (s) this.sql.exec("INSERT INTO settings (k, v) VALUES ('dc_srv', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v", JSON.stringify(s)); else this.sql.exec("DELETE FROM settings WHERE k = 'dc_srv'"); }
  /** The bot's server, found by itself while the bot stands on one server only. */
  private async dcServer(): Promise<{ ok: true; srv: DcServer } | { ok: false; err: string; wait?: number }> {
    if (!this.env.DISCORD_TOKEN) return { ok: false, err: 'no_token' };
    const have = this.dcGet();
    if (have) return { ok: true, srv: have };
    const r = await findServer(this.env.DISCORD_TOKEN, this.setting('dc_want') || '');
    if (!r.ok) return r;
    if (!r.srv) return { ok: false, err: r.all.length ? 'many_guilds' : 'no_guild' };
    this.dcPut(r.srv);
    return { ok: true, srv: r.srv };
  }
  /** The room of a Qual match has opened: its own category with the channels CT and T. */
  private async voiceNew(l: Lv.Lobby): Promise<void> {
    const mode = this.voiceMode();
    if (!l.lg || !this.env.DISCORD_TOKEN || mode === 'off') return;
    const n = (t: Lv.Key[]) => t.filter((k) => !Lv.isBot(k)).length, d: VoiceData = { mode, A: { n: n(l.tA) }, B: { n: n(l.tB) } }; // both, also when a team is all test bots
    this.sql.exec("INSERT OR IGNORE INTO voices (match_id, st, data, next_at, at) VALUES (?, 'make', ?, ?, ?)", l.match, JSON.stringify(d), Date.now(), Date.now());
    await this.armAlarm();
  }
  /** What a player sees in the room: only the link of the own team. */
  private voiceOf(l: Lv.Lobby, me: Lv.Key): { s: 'make' | 'on' | 'fail'; u: string } | null {
    const r = this.sql.exec('SELECT st, data FROM voices WHERE match_id = ?', l.match).toArray()[0];
    if (!r) return null;
    const t = (JSON.parse(String(r.data)) as VoiceData)[l.tA.includes(me) ? 'A' : 'B'], st = String(r.st);
    if (!t) return null;
    return t.url ? { s: 'on', u: t.url } : { s: st === 'make' ? 'make' : 'fail', u: '' };
  }
  private voiceAgain(l: Lv.Lobby | undefined): Lv.Res {
    if (!l || l.st !== 'room' || l.done) return { ok: false, error: 'no_room' };
    this.sql.exec("UPDATE voices SET st = 'make', tries = 0, next_at = ? WHERE match_id = ? AND st = 'fail' AND kill_at IS NULL", Date.now(), l.match);
    return { ok: true };
  }
  /** Matches that are over: their channels go in VOICE.keep. Runs with every change of the live state. */
  private voiceSync(): void {
    const rows = this.sql.exec('SELECT match_id, st FROM voices WHERE kill_at IS NULL').toArray();
    if (!rows.length) return;
    const now = Date.now(), L = this.liveGet();
    for (const r of rows) {
      const l = L.lobbies.find((x) => x.st === 'room' && x.match === Number(r.match_id));
      if (l && !l.done && l.pl.some((k) => !Lv.isBot(k) && !l.left.includes(k))) continue;
      if (r.st === 'on') this.sql.exec('UPDATE voices SET kill_at = ? WHERE match_id = ?', now + VOICE.keep, r.match_id);
      else this.sql.exec("UPDATE voices SET st = 'stop', kill_at = ? WHERE match_id = ?", now, r.match_id);
      this.ctx.waitUntil(this.armAlarm());
    }
  }
  private voiceDue(): number {
    const r = this.sql.exec("SELECT MIN(CASE WHEN st = 'make' THEN next_at END) AS a, MIN(kill_at) AS b FROM voices").one();
    return Math.min(r.a == null ? Infinity : Number(r.a), r.b == null ? Infinity : Number(r.b));
  }
  private async voiceStep(): Promise<void> {
    const now = Date.now() + 100;
    const r = this.sql.exec("SELECT * FROM voices WHERE kill_at <= ? OR (st = 'make' AND next_at <= ?) ORDER BY CASE WHEN st = 'make' AND kill_at IS NULL THEN 0 ELSE 1 END, at LIMIT 1", now, now).toArray()[0];
    if (!r) return;
    const no = Number(r.match_id);
    if (r.kill_at != null && Number(r.kill_at) <= now) return this.voiceDrop(no, JSON.parse(String(r.data)) as VoiceData, Number(r.tries));
    const d = JSON.parse(String(r.data)) as VoiceData, e = await this.voiceMake(no, d);
    if (!e) { await this.voiceTell(no, d); return; }
    const tries = Number(r.tries) + 1, dead = fatal(e.err) || tries > VOICE.back.length;
    this.sql.exec("UPDATE voices SET st = CASE WHEN st = 'make' THEN ? ELSE st END, tries = ?, next_at = ?, err = ? WHERE match_id = ?", dead ? 'fail' : 'make', tries, Date.now() + Math.max(e.wait ?? 0, VOICE.back[Math.min(tries, VOICE.back.length) - 1]), e.err, no);
    if (!dead) return;
    this.liveBroadcast();
    if (await this.once('voicefail:' + no)) await staffSend(this.env, this, 'logs', `🎧 <b>Войс для матча #${no} не создался</b>\n${escHtml(DC_ERR[e.err] || 'Discord отказал')}\nИгроки видят кнопку «Создать ещё раз».`);
  }
  /** Asks Discord for everything the match still lacks. null = ready. */
  private async voiceMake(no: number, d: VoiceData): Promise<{ err: string; wait?: number } | null> {
    const s = await this.dcServer();
    if (!s.ok) return s;
    const save = () => { this.dcPut(s.srv); this.sql.exec('UPDATE voices SET data = ? WHERE match_id = ?', JSON.stringify(d), no); };
    const e = await makeVoice(this.env.DISCORD_TOKEN!, s.srv, no, d, save);
    if (e) {
      if (e.err !== 'gone' && e.err !== 'no_rights') return e;
      const f = await findServer(this.env.DISCORD_TOKEN!, s.srv.guild); // the bot may have been moved to another server
      if (!f.ok || f.srv?.guild === s.srv.guild) return e;
      this.dcPut(f.srv);
      return f.srv ? { err: 'net', wait: 500 } : { err: f.all.length ? 'many_guilds' : 'no_guild' };
    }
    this.sql.exec("UPDATE voices SET st = CASE WHEN st = 'make' THEN 'on' ELSE st END, err = NULL WHERE match_id = ?", no);
    this.liveBroadcast();
    return null;
  }
  private async voiceDrop(no: number, d: VoiceData, tries: number): Promise<void> {
    const e = this.env.DISCORD_TOKEN ? await dropVoice(this.env.DISCORD_TOKEN, this.dcGet(), d, () => this.sql.exec('UPDATE voices SET data = ? WHERE match_id = ?', JSON.stringify(d), no)) : null;
    if (!e) { this.sql.exec('DELETE FROM voices WHERE match_id = ?', no); return; }
    if (tries < VOICE.killTries && e.err !== 'bad_token') { this.sql.exec("UPDATE voices SET st = 'stop', tries = ?, kill_at = ? WHERE match_id = ?", tries + 1, Date.now() + Math.max(e.wait ?? 0, Math.min(10 * 60_000, 5_000 * 2 ** Math.min(tries, 7))), no); return; }
    this.sql.exec('DELETE FROM voices WHERE match_id = ?', no);
    await staffSend(this.env, this, 'logs', `🎧 <b>Войс матча #${no} не удалился сам</b>\n${escHtml(DC_ERR[e.err] || 'Discord отказал')}\nУдали категорию и роли «Матч #${no}» в Discord руками.`);
  }
  /** The link of the own team in a private message, to the players who are still in the room. */
  private async voiceTell(no: number, d: VoiceData): Promise<void> {
    const l = this.liveGet().lobbies.find((x) => x.st === 'room' && x.match === no);
    if (!l || l.done || !this.env.BOT_TOKEN || !(await this.once('voice:' + no))) return;
    const host = await appHost(this);
    for (const s of ['A', 'B'] as Side[]) for (const k of s === 'A' ? l.tA : l.tB) {
      const url = d[s]?.url, tg = Number(k.slice(1));
      if (!url || Lv.isBot(k) || l.left.includes(k) || !(await this.prefsOf(tg)).ntfMatch) continue;
      await dm(this.env.BOT_TOKEN, host, tg, voiceText(no, s), { text: 'Зайти в войс', icon: 'support', url }).catch(() => false);
    }
  }
  /* the owner's page */
  async voiceInfo(): Promise<{ mode: VoiceMode; token: boolean; now: number; srv: { id: string; name: string } | null; all: { id: string; name: string }[]; err: string }> {
    const base = { mode: this.voiceMode(), token: !!this.env.DISCORD_TOKEN, now: Number(this.sql.exec("SELECT COUNT(*) AS n FROM voices WHERE st = 'on'").one().n) };
    if (!this.env.DISCORD_TOKEN) return { ...base, srv: null, all: [], err: DC_ERR.no_token };
    const r = await findServer(this.env.DISCORD_TOKEN, this.dcGet()?.guild || this.setting('dc_want') || '');
    if (!r.ok) return { ...base, srv: null, all: [], err: DC_ERR[r.err] || 'Discord отказал' };
    const old = this.dcGet();
    if (r.srv && old?.guild !== r.srv.guild) this.dcPut(r.srv);
    if (!r.srv && old) this.dcPut(null);
    return { ...base, srv: r.srv ? { id: r.srv.guild, name: r.srv.name } : null, all: r.all, err: r.srv ? '' : DC_ERR[r.all.length ? 'many_guilds' : 'no_guild'] };
  }
  async voiceSet(p: { mode?: string; guild?: string }): Promise<Res> {
    if (p.mode !== undefined) { if (!['hid', 'open', 'off'].includes(p.mode)) return { ok: false, error: 'bad' }; await this.setSetting('voice_mode', p.mode); }
    if (p.guild !== undefined) { if (!/^\d{5,25}$/.test(p.guild)) return { ok: false, error: 'bad' }; await this.setSetting('dc_want', p.guild); this.dcPut(null); }
    return { ok: true };
  }
  /** «Проверить»: a channel exactly like the one of a match, for the owner alone, gone in ten minutes. */
  async voiceTest(tg: number): Promise<{ ok: true; url: string } | { ok: false; error: string; text: string }> {
    if (this.busyWith.has('voice')) return { ok: false, error: 'busy', text: 'Discord занят, попробуй через минуту' };
    const mode = this.voiceMode() === 'open' ? 'open' : 'hid', no = -Math.floor(Date.now() / 1000), d: VoiceData = { mode, A: { n: 1 }, test: tg };
    this.busyWith.add('voice');
    try {
      this.sql.exec("INSERT INTO voices (match_id, st, data, next_at, kill_at, at) VALUES (?, 'test', ?, 0, ?, ?)", no, JSON.stringify(d), Date.now() + VOICE.test, Date.now());
      const e = await this.voiceMake(no, d);
      if (!e) return { ok: true, url: d.A!.url! };
      this.sql.exec('UPDATE voices SET kill_at = ? WHERE match_id = ?', Date.now(), no);
      return { ok: false, error: e.err, text: DC_ERR[e.err] || 'Discord отказал' };
    } finally { this.busyWith.delete('voice'); await this.armAlarm(); }
  }

  /* ---------- the welcome in Discord (hello.ts): the role «player clutch Faceit» and a picture in «прив» ---------- */
  private helloOn(): boolean { return this.setting('hello_mode') !== 'off'; }
  private helloAt = 0; // when the server was last looked over
  /** For the Worker's one-minute cron: where to look for newcomers. null = off or something is missing. */
  async helloCfg(): Promise<HelloCfg | null> {
    if (!this.env.DISCORD_TOKEN || !this.helloOn()) return null;
    const c = this.setting('hello_cfg');
    if (c) return JSON.parse(c) as HelloCfg;
    if (Date.now() - this.helloAt < 5 * 60_000) return null;
    return (await this.helloLook()).cfg;
  }
  /** Finds the channel and the role by their names, checks the rights. */
  private async helloLook(): Promise<{ cfg: HelloCfg | null; list: HelloCheck[]; rights: boolean; bot: string }> {
    this.helloAt = Date.now();
    const s = await this.dcServer();
    if (!s.ok) return { cfg: null, list: [{ ok: false, t: DC_ERR[s.err] || 'Discord отказал' }], rights: true, bot: '' };
    const r = await helloSetup(this.env.DISCORD_TOKEN!, s.srv), old = this.setting('hello_cfg');
    if (!r.ok) return { cfg: null, list: [{ ok: false, t: DC_ERR[r.err] || 'Discord отказал' }], rights: true, bot: s.srv.bot };
    if (!r.cfg) { await this.setSetting('hello_cfg', null); return { cfg: null, list: r.list, rights: r.rights, bot: s.srv.bot }; }
    const o = old ? (JSON.parse(old) as HelloCfg) : null, cfg: HelloCfg = { ...r.cfg, since: o && o.ch === r.cfg.ch ? o.since : Date.now() }; // whoever came before that is not greeted
    await this.setSetting('hello_cfg', JSON.stringify(cfg));
    return { cfg, list: r.list, rights: r.rights, bot: s.srv.bot };
  }
  /** The cron could not read the channel: the server is looked over again (a renamed channel, rights taken away). */
  async helloLost(): Promise<void> { if (Date.now() - this.helloAt > 5 * 60_000) { await this.setSetting('hello_cfg', null); await this.helloLook(); } }
  async helloJoin(list: Join[]): Promise<void> {
    const now = Date.now();
    this.sql.exec('DELETE FROM dc_joins WHERE at < ?', now - 2 * HELLO.again);
    for (const j of list) this.sql.exec('INSERT OR IGNORE INTO dc_joins (msg, id, nick, av, at) VALUES (?, ?, ?, ?, ?)', j.msg, j.id, j.nick, j.av, now);
    if (this.helloDue() <= now) this.beside('hello', () => this.helloStep());
  }
  private helloDue(): number { const r = this.sql.exec('SELECT MIN(next_at) AS a FROM dc_joins WHERE role = 0 OR post = 0').one(); return r.a == null ? Infinity : Number(r.a); }
  private async helloStep(): Promise<void> {
    const c = await this.helloCfg(), token = this.env.DISCORD_TOKEN;
    for (let i = 0; i < 20; i++) {
      const r = this.sql.exec('SELECT * FROM dc_joins WHERE (role = 0 OR post = 0) AND next_at <= ? ORDER BY role, at, msg LIMIT 1', Date.now() + 100).toArray()[0];
      if (!r) return;
      const msg = String(r.msg), id = String(r.id);
      if (!c || !token) { this.sql.exec('UPDATE dc_joins SET role = 2, post = 2 WHERE msg = ?', msg); continue; } // switched off meanwhile
      const later = (wait: number) => this.sql.exec('UPDATE dc_joins SET tries = tries + 1, next_at = ? WHERE msg = ?', Date.now() + wait, msg);
      if (!Number(r.role)) {
        const e = await giveRole(token, c, id);
        if (e && e.err === 'gone') { this.sql.exec('UPDATE dc_joins SET role = 2, post = 2 WHERE msg = ?', msg); await dropLine(token, c.ch, msg); continue; } // already left
        if (e && !fatal(e.err) && Number(r.tries) < HELLO.tries) { later(e.wait ?? 3_000); continue; }
        this.sql.exec('UPDATE dc_joins SET role = ?, tries = 0 WHERE msg = ?', e ? 2 : 1, msg);
        if (e) { console.error('discord role', e.err); if (await this.once('dcrole:' + mskDayNo(Date.now()))) await staffSend(this.env, this, 'logs', `👋 <b>Роль новичку в Discord не выдалась</b>\n${escHtml(DC_ERR[e.err] || 'Discord отказал')}\nПроверь: Админ-панель → Настройки → «Новички в Discord».`); }
        continue;
      }
      // somebody who goes out and comes in again is greeted once a day
      if (this.sql.exec('SELECT 1 FROM dc_joins WHERE id = ? AND msg <> ? AND post = 1', id, msg).toArray().length) { this.sql.exec('UPDATE dc_joins SET post = 2 WHERE msg = ?', msg); await dropLine(token, c.ch, msg); continue; }
      const day = String(mskDayNo(Date.now())), used = this.setting('hello_day').startsWith(day + ':') ? Number(this.setting('hello_day').split(':')[1]) : 0;
      const wait = Number(this.sql.exec("SELECT COUNT(*) AS n FROM post_queue WHERE kind = 'hello'").one().n);
      if (used < HELLO.draws && wait < HELLO.line) {
        // his own picture: through the queue of the group's cards (one drawing in 11 seconds)
        this.sql.exec("INSERT INTO post_queue (kind, data, key, at) VALUES ('hello', ?, ?, ?)", JSON.stringify({ msg, id, nick: String(r.nick), av: String(r.av) }), 'hello:' + msg, Date.now());
        await this.setSetting('hello_day', `${day}:${used + 1}`);
        this.sql.exec('UPDATE dc_joins SET post = 1 WHERE msg = ?', msg);
        continue;
      }
      const e = await postHello(token, c.ch, id, String(r.nick), await this.helloFile());
      if (e && !fatal(e.err) && Number(r.tries) < HELLO.tries) { later(e.wait ?? 3_000); continue; }
      this.sql.exec('UPDATE dc_joins SET post = ? WHERE msg = ?', e ? 2 : 1, msg);
      if (!e) await dropLine(token, c.ch, msg);
    }
  }
  /** The same picture for everybody: when many come at once or the day's drawings are over. */
  private async helloFile(): Promise<Uint8Array> { const r = await this.env.ASSETS.fetch(new Request('https://app.clutchfaceit.com/card/hello.jpg')); if (!r.ok) throw new Error('no hello.jpg'); return new Uint8Array(await r.arrayBuffer()); }
  /** From the queue of cards: draws and posts one welcome. An empty id = the owner's example. */
  private async helloPost(j: { msg: string; id: string; nick: string; av: string }, drawIt: boolean): Promise<void> {
    const c = await this.helloCfg(), token = this.env.DISCORD_TOKEN;
    if (!c || !token) return;
    const n = await headCount(token, c.guild), host = await appHost(this), seed = [...(j.id || j.nick)].reduce((a, x) => (a * 31 + x.charCodeAt(0)) % 2147483647, 7);
    const img = (drawIt ? await draw(this.env, this, () => ({ html: helloCard(`https://${host}/`, { nick: j.nick, av: j.av, n, seed }), size: HELLO_SIZE })) : null) ?? (await this.helloFile());
    const e = await postHello(token, c.ch, j.id, j.nick, img);
    if (e) throw new Error('discord welcome: ' + e.err);
    if (j.msg) await dropLine(token, c.ch, j.msg);
  }
  /* the owner's section */
  async helloInfo(): Promise<{ on: boolean; good: boolean; list: HelloCheck[]; add: string; n: number }> {
    const on = this.helloOn(), n = Number(this.sql.exec('SELECT COUNT(*) AS n FROM dc_joins WHERE role = 1 AND at > ?', Date.now() - 86_400_000).one().n);
    const r = await this.helloLook();
    return { on, good: !!r.cfg, list: r.list, add: r.rights || !r.bot ? '' : addLink(r.bot), n };
  }
  async helloSet(on: boolean): Promise<void> { await this.setSetting('hello_mode', on ? 'on' : 'off'); if (on) { await this.setSetting('hello_cfg', null); this.helloAt = 0; } }
  async helloTest(tg: number): Promise<Res> {
    const c = await this.helloCfg();
    if (!c) return { ok: false, error: 'not_ready' };
    if (this.sql.exec("SELECT 1 FROM post_queue WHERE kind = 'hello' AND key LIKE 'hello:test%'").toArray().length) return { ok: false, error: 'busy' };
    const r = this.sql.exec('SELECT nick, avatar IS NOT NULL AS a FROM players WHERE tg_id = ?', tg).toArray()[0], host = await appHost(this);
    this.sql.exec("INSERT INTO post_queue (kind, data, key, at) VALUES ('hello', ?, ?, ?)", JSON.stringify({ msg: '', id: '', nick: String(r?.nick ?? 'Игрок'), av: r?.a ? `https://${host}/api/av/u${tg}` : `https://${host}/card/logo-w.png` }), 'hello:test' + Date.now(), Date.now());
    await this.armAlarm();
    return { ok: true };
  }

  /** The teams of a live match, for the result the players send (real players linked by Telegram id). */
  async liveRoster(match: number): Promise<{ ct: { tg: number | null; nick: string; cap: boolean; elo: number }[]; t: { tg: number | null; nick: string; cap: boolean; elo: number }[]; map: string; lg: League } | null> {
    const l = this.liveGet().lobbies.find((x) => x.match === match && x.st === 'room');
    if (!l) {
      const g = this.sql.exec("SELECT * FROM mlog WHERE id = ? AND st IN ('live', 'noshot') AND at > ? AND NOT EXISTS (SELECT 1 FROM matches WHERE id = mlog.id)", match, Date.now() - DAY).toArray()[0];
      if (!g) return null;
      const R = JSON.parse(String(g.roster)) as RosterPlayer[], of = (s: string) => R.filter((p) => p.side === s).map((p) => ({ tg: p.tg, nick: p.nick, cap: p.cap, elo: p.elo ?? START_ELO }));
      return { ct: of('ct'), t: of('t'), map: String(g.map ?? ''), lg: g.lg === 'q' ? 'q' : '' };
    }
    const P = this.livePeople(l.pl, new Set(l.lg ? l.pl : []));
    const side = (t: Lv.Key[], q: number) => t.map((k) => ({ tg: Lv.isBot(k) ? null : Number(k.slice(1)), nick: String(P[k]?.nick ?? '—'), cap: l.caps[q] === k, elo: Number(P[k]?.elo ?? 1000) }));
    return { ct: side(l.tA, 0), t: side(l.tB, 1), map: Lv.MAPS[l.map] || '', lg: l.lg ?? '' };
  }
  async liveSent(match: number, tg: number): Promise<void> {
    if (Lv.matchSent(this.liveGet(), match, 'u' + tg)) { this.liveSave(); this.liveBroadcast(); }
  }

  /** «Без скрина»: a line in the match's topic in the registrars' group (when the topic is there). */
  private async liveSkipNote(match: number, tg: number, over: boolean): Promise<void> {
    const m = await this.matchGet(match), r = this.row(tg);
    if (!m) {
      // no topic yet: remembered, the first screenshot brings the list; if everybody left, the staff hears about it now
      this.sql.exec('INSERT OR IGNORE INTO match_skips (match_id, tg_id, at) VALUES (?, ?, ?)', match, tg, Date.now());
      if (over) await this.liveNoShot(match, 'все вышли без скрина');
      return;
    }
    if (!this.env.BOT_TOKEN) return;
    const nick = String(r?.nick ?? tg).replace(/[<>&]/g, '');
    await botApi(this.env.BOT_TOKEN, 'sendMessage', { chat_id: m.chat, message_thread_id: m.topic, parse_mode: 'HTML', text: `🚪 <b>${nick}</b> [<code>${tg}</code>] вышел из матча без скрина` });
  }

  /** Who left the match without a screenshot before its topic appeared. */
  async liveSkips(match: number): Promise<{ tg: number; nick: string }[]> {
    return this.sql.exec('SELECT s.tg_id, p.nick FROM match_skips s LEFT JOIN players p ON p.tg_id = s.tg_id WHERE s.match_id = ? ORDER BY s.at', match).toArray()
      .map((x) => ({ tg: Number(x.tg_id), nick: String(x.nick ?? x.tg_id) }));
  }

  /** A match that ended with no screenshot at all: one line for the staff (or for the registrars' chat). */
  private async liveNoShot(match: number, why: string): Promise<void> {
    if (!(await this.once('noshot:' + match))) return;
    this.sql.exec("UPDATE mlog SET st = 'noshot', note = ? WHERE id = ? AND st = 'live'", why, match);
    const people = this.sql.exec('SELECT m.tg_id, p.nick FROM match_meta m LEFT JOIN players p ON p.tg_id = m.tg_id WHERE m.match_id = ?', match).toArray();
    const text = `🚪 <b>Матч #${match} закрыт без скрина</b> · ${why}\nELO не начислен. Живые игроки:\n` + people.map((p) => `• ${escHtml(String(p.nick ?? '—'))} [<code>${p.tg_id}</code>]`).join('\n');
    if (await staffSend(this.env, this, 'cancelled', text)) return;
    const chat = await this.getSetting('games_chat');
    if (chat && this.env.BOT_TOKEN) await botApi(this.env.BOT_TOKEN, 'sendMessage', { chat_id: chat, parse_mode: 'HTML', text });
  }

  /** The players voted the game off (7/10): a screenshot that already came must not turn into ELO. */
  private async liveCancelNote(match: number, why: string): Promise<void> {
    await this.once('mcancel:' + match);
    this.sql.exec("UPDATE mlog SET st = 'cancel', note = ? WHERE id = ?", why, match);
    const m = await this.matchGet(match), g = this.sql.exec('SELECT * FROM mlog WHERE id = ?', match).toArray()[0];
    if (m && m.status === 'done') return;
    // the staff always hears about it, with the reasons, even when no screenshot came
    const R = g ? (JSON.parse(String(g.roster)) as RosterPlayer[]) : m?.roster ?? [], line = (p: RosterPlayer) => `• ${escHtml(p.nick)}${p.host ? ' (хост)' : ''}${p.tg ? ` [<code>${p.tg}</code>]` : ' [бот]'}`;
    await staffSend(this.env, this, 'cancelled', `⛔ <b>Матч #${match} отменён голосованием</b> · 7 из 10\n🎮 Лига: ${g?.lg === 'q' || m?.lg === 'q' ? 'Qual League' : 'Default'} · Карта: ${escHtml(String(g?.map ?? m?.map ?? '—'))}\n📝 Причины: <b>${escHtml(why || 'не указаны')}</b>\n\n🔵 CT\n${R.filter((p) => p.side === 'ct').map(line).join('\n')}\n🔴 T\n${R.filter((p) => p.side === 't').map(line).join('\n')}\n\nELO не менялся.`);
    if (!m) return;
    this.sql.exec('UPDATE matches SET cancelled = 1, updated_at = ? WHERE id = ?', Date.now(), match);
    const token = this.env.BOT_TOKEN;
    if (!token) return;
    await botApi(token, 'editForumTopic', { chat_id: m.chat, message_thread_id: m.topic, name: `⛔ Матч #${match} отменён` });
    await botApi(token, 'sendMessage', { chat_id: m.chat, message_thread_id: m.topic, parse_mode: 'HTML', text: `⛔ <b>Игроки отменили матч голосованием (7 из 10).</b>\nПричины: ${escHtml(why || 'не указаны')}\nELO не начисляется. Если отмена нечестная, зарегистрировать матч может админ или владелец.` });
  }
  async isOnce(key: string): Promise<boolean> { return this.sql.exec('SELECT 1 FROM once_keys WHERE k = ?', key).toArray().length > 0; }

  /** Punished: out of the party and the lobby now; a blocked player's app is cut off too. */
  private async liveExpel(tg: number, blocked: boolean): Promise<void> {
    const L = this.liveGet();
    if (Lv.expel(L, 'u' + tg, blocked)) { Lv.cleanup(L, Date.now()); this.liveSave(); await this.armAlarm(); }
    if (blocked) for (const ws of this.ctx.getWebSockets('u' + tg)) { try { ws.send('{"t":"bye","e":"banned"}'); ws.close(4003, 'banned'); } catch { /* closed */ } }
    this.liveBroadcast();
  }

  /** Party invitations: 20 an hour from one player, and a minute of rest after a refusal. */
  private invLimit(from: number, to: number): string {
    const now = Date.now();
    this.sql.exec('DELETE FROM inv_log WHERE at < ?', now - 86_400_000);
    if (Number(this.sql.exec('SELECT COUNT(*) AS n FROM inv_log WHERE from_id = ? AND at > ?', from, now - 3600_000).one().n) >= 20) return 'inv_many';
    if (this.sql.exec('SELECT 1 FROM inv_log WHERE from_id = ? AND to_id = ? AND no > ?', from, to, now - 60_000).toArray().length) return 'inv_no';
    return '';
  }

  /** A picture in the match chat: kept for a day, the chat carries only its id. */
  async chatImg(tg: number, data: unknown): Promise<Res> {
    if (typeof data !== 'string' || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(data) || data.length > 700_000) return { ok: false, error: 'bad_image' };
    const L = this.liveGet(), me = 'u' + tg, l = Lv.lobbyOf(L, me), now = Date.now();
    if (!l || l.st !== 'room') return { ok: false, error: 'no_room' };
    this.sql.exec('DELETE FROM chat_imgs WHERE at < ?', now - 86_400_000);
    if (Number(this.sql.exec('SELECT COUNT(*) AS n FROM chat_imgs WHERE match_id = ? AND tg_id = ?', l.match, tg).one().n) >= 10) return { ok: false, error: 'img_many' };
    const id = [...crypto.getRandomValues(new Uint8Array(12))].map((x) => x.toString(16).padStart(2, '0')).join('');
    const sent = Lv.chat(L, me, '', now, id);
    if (!sent.ok) return sent.wait ? { ok: false, error: 'cool', wait: secs(sent.wait) } : { ok: false, error: sent.error || 'no_room' };
    this.sql.exec('INSERT INTO chat_imgs (id, match_id, tg_id, data, at) VALUES (?, ?, ?, ?, ?)', id, l.match, tg, data, now);
    this.liveSave(); this.liveBroadcast();
    return { ok: true };
  }
  async chatImgGet(id: string): Promise<string | null> {
    const r = this.sql.exec('SELECT data FROM chat_imgs WHERE id = ?', id).toArray()[0];
    return r ? String(r.data) : null;
  }

  /** A complaint from the match room: a ticket for the admins, one per player and match. */
  /** match = 0: from the room of the match that goes on now; otherwise from the page of a played match (its players, a week after it). */
  async matchReport(tg: number, key: string, reason: string, note: string, match = 0): Promise<Res<{ id: number; text: string; rep?: { tg: number; match: number; note: string; people: number; total: number } }>> {
    const why = REPORT_REASONS[reason];
    if (!why) return { ok: false, error: 'bad_reason' };
    let no = 0, map = '';
    if (match) {
      const x = this.matchRow(match);
      if (!x) return { ok: false, error: 'no_match' };
      if (!x.R.some((p) => p.tg === tg)) return { ok: false, error: 'not_yours' };
      if (Date.now() - x.at > REPORT_DAYS * DAY) return { ok: false, error: 'late' };
      if (key === 'u' + tg || !x.R.some((p) => p.tg && 'u' + p.tg === key)) return { ok: false, error: 'bot' };
      no = match; map = x.map;
    } else {
      const l = Lv.lobbyOf(this.liveGet(), 'u' + tg);
      if (!l || l.st !== 'room' || !l.pl.includes(key) || key === 'u' + tg) return { ok: false, error: 'no_room' };
      if (Lv.isBot(key)) return { ok: false, error: 'bot' };
      no = l.match; map = Lv.MAPS[l.map] || '';
    }
    const who = Number(key.slice(1)), r = this.row(who);
    if (!r) return { ok: false, error: 'no_player' };
    if (!(await this.once(`rep:${no}:${tg}:${who}`))) return { ok: false, error: 'already' };
    // cheats go straight to the anti-cheat's topic, everything else (or no staff group yet) is a ticket
    if (reason === 'cheat') {
      const n = await this.repAdd(who, tg, no, 'cheat', note);
      if (await this.getSetting('staff_chat')) return { ok: true, id: 0, text: '', rep: { tg: who, match: no, note, ...n } };
    }
    const text = `Жалоба на ${String(r.nick)} [${who}] · WalkerX ID ${String(r.gid)}\nМатч #${no} · ${map || '—'}\nПричина: ${why}` + (note ? `\nКомментарий: ${note}` : '');
    const now = Date.now();
    this.sql.exec("INSERT INTO tickets (tg_id, topic, match_id, status, at, updated, auto) VALUES (?, 'player', ?, 'open', ?, ?, 1)", tg, no, now, now);
    const id = Number(this.sql.exec('SELECT last_insert_rowid() AS id').one().id);
    this.sql.exec('INSERT INTO ticket_msgs (ticket_id, tg_id, staff, text, at) VALUES (?, ?, 0, ?, ?)', id, tg, text, now);
    return { ok: true, id, text };
  }

  /* ---------- match history and the page of a match ---------- */

  /** Matches of the player's calibration: their ELO stays «?» for good. */
  private calSet(tg: number, lg: League = ''): Set<number> {
    const played = this.playedOf(tg, lg);
    const ids = this.sql.exec('SELECT match_id FROM elo_log WHERE tg_id = ? AND lg = ? ORDER BY created_at, match_id', tg, lg).toArray().map((x) => Number(x.match_id));
    return new Set(ids.slice(0, Math.max(0, CALIB_MATCHES - Math.max(0, played - ids.length))));
  }
  /** What became of a match, from its rows in «matches» and «mlog». */
  private matchSt(m: { status?: unknown; cancelled?: unknown } | null, g: { st?: unknown; id?: unknown } | null, rejected: boolean): MatchSt {
    if (m && m.status != null) return m.status === 'done' ? 'done' : Number(m.cancelled) === 1 ? 'cancel' : Number(m.cancelled) === 2 ? 'void' : rejected ? 'rej' : 'wait';
    if (g && g.st === 'live') return this.liveGet().lobbies.some((l) => l.st === 'room' && !l.done && l.match === Number(g.id)) ? 'live' : 'noshot';
    return g && g.st === 'cancel' ? 'cancel' : 'noshot';
  }

  /** Every match of a player in one league, newest first, 20 at a time (before = the last id the app has). */
  async matchList(viewer: number, key: string, lg: League, before: number): Promise<Res<{ list: MatchRowOut[]; more: boolean; nick: string }>> {
    const tg = key ? this.targetOf(key) : viewer, r0 = tg ? this.row(tg) : null;
    if (!tg || !r0) return { ok: false, error: 'no_player' };
    const cal = this.calSet(tg, lg), mine = tg === viewer;
    const rows = this.sql.exec(`SELECT x.id, COALESCE(m.map, g.map) AS map, m.status, m.cancelled, m.score, m.created_at AS mat, g.id AS gid, g.st, g.at AS gat, e.win, e.k, e.a, e.d, e.before, e.after, e.rt, e.created_at AS eat, j.why
      FROM (SELECT match_id AS id FROM match_meta WHERE tg_id = ? UNION SELECT match_id FROM elo_log WHERE tg_id = ?) x
      LEFT JOIN matches m ON m.id = x.id LEFT JOIN mlog g ON g.id = x.id LEFT JOIN elo_log e ON e.match_id = x.id AND e.tg_id = ? LEFT JOIN match_rej j ON j.match_id = x.id AND j.tg_id = ?
      WHERE x.id < ? AND (m.id IS NOT NULL OR g.id IS NOT NULL) AND COALESCE(m.lg, g.lg, '') = ? ORDER BY x.id DESC LIMIT 21`, tg, tg, tg, tg, before > 0 ? before : 1e12, lg).toArray();
    const list = rows.slice(0, 20).map((r): MatchRowOut => {
      const has = r.win != null, win = !!Number(r.win), c = cal.has(Number(r.id)), s = scoreOf(r.score);
      return { id: Number(r.id), map: String(r.map ?? ''), lg, st: this.matchSt(r, { st: r.st, id: r.gid }, mine && r.why != null), win, k: Number(r.k ?? 0), a: Number(r.a ?? 0), d: Number(r.d ?? 0),
        delta: has && !c ? Number(r.after) - Number(r.before) : null, cal: c, score: s && has ? (win ? s : [s[1], s[0]]) : null, rt: r.rt == null ? null : Math.round(Number(r.rt) * 100) / 100, at: Number(r.mat ?? r.gat ?? r.eat ?? 0) };
    });
    return { ok: true, list, more: rows.length > 20, nick: String(r0.nick) };
  }

  /** One player's registered matches on one map: the totals and the rows, newest first, 20 at a time. */
  async mapList(key: string, viewer: number, lg: League, map: string, before: number): Promise<Res<{ nick: string; sum: MapSum; list: MapRowOut[]; more: boolean }>> {
    const tg = key ? this.targetOf(key) : viewer, r0 = tg ? this.row(tg) : null;
    if (!tg || !r0) return { ok: false, error: 'no_player' };
    if (!map) return { ok: false, error: 'no_map' };
    const cal = this.calSet(tg, lg);
    const all = this.sql.exec('SELECT e.match_id AS id, e.win, e.k, e.a, e.d, e.before, e.after FROM elo_log e JOIN matches m ON m.id = e.match_id WHERE e.tg_id = ? AND e.lg = ? AND m.map = ?', tg, lg, map).toArray();
    const sum: MapSum = { n: 0, w: 0, k: 0, a: 0, d: 0, elo: null };
    for (const x of all) {
      sum.n++; sum.w += Number(x.win) ? 1 : 0; sum.k += Number(x.k); sum.a += Number(x.a); sum.d += Number(x.d);
      if (!cal.has(Number(x.id))) sum.elo = (sum.elo ?? 0) + Number(x.after) - Number(x.before); // calibration stays hidden
    }
    const rows = this.sql.exec(`SELECT e.match_id AS id, e.win, e.k, e.a, e.d, e.before, e.after, e.created_at AS eat, m.roster, m.stats, m.score, m.winner, m.created_at AS mat
      FROM elo_log e JOIN matches m ON m.id = e.match_id WHERE e.tg_id = ? AND e.lg = ? AND m.map = ? AND e.match_id < ? ORDER BY e.match_id DESC LIMIT 21`, tg, lg, map, before > 0 ? before : 1e12).toArray();
    const list = rows.slice(0, 20).map((r): MapRowOut => {
      const id = Number(r.id), win = !!Number(r.win), c = cal.has(id), s = scoreOf(r.score);
      let R: RosterPlayer[] = [], st: Record<string, number[]> = {};
      try { R = JSON.parse(String(r.roster)) as RosterPlayer[]; st = r.stats ? JSON.parse(String(r.stats)) as Record<string, number[]> : {}; } catch { /* unreadable: no side, no MVP */ }
      const side = R.find((p) => p.tg === tg)?.side ?? '';
      return { id, side, win, k: Number(r.k), a: Number(r.a), d: Number(r.d), delta: c ? null : Number(r.after) - Number(r.before), mvp: !!r.winner && mvpTg(R, st, s ? s[0] + s[1] : 24) === tg, at: Number(r.mat ?? r.eat ?? 0) };
    });
    return { ok: true, nick: String(r0.nick), sum, list, more: rows.length > 20 };
  }

  /** Who played a match, whatever became of it. */
  private matchRow(id: number): { R: RosterPlayer[]; map: string; at: number } | null {
    const m = this.sql.exec('SELECT roster, map, created_at AS at FROM matches WHERE id = ?', id).toArray()[0] ?? this.sql.exec('SELECT roster, map, at FROM mlog WHERE id = ?', id).toArray()[0];
    return m ? { R: JSON.parse(String(m.roster)) as RosterPlayer[], map: String(m.map ?? ''), at: Number(m.at) } : null;
  }

  /** One match: the score, both teams with their numbers, or what it waits for. */
  async matchPage(viewer: number, id: number): Promise<Res<{ m: MatchPage }>> {
    const m = this.sql.exec('SELECT * FROM matches WHERE id = ?', id).toArray()[0] ?? null, g = this.sql.exec('SELECT * FROM mlog WHERE id = ?', id).toArray()[0] ?? null;
    if (!m && !g) return { ok: false, error: 'no_match' };
    const R = JSON.parse(String((m ?? g)!.roster)) as RosterPlayer[], done = !!m && m.status === 'done', lg: League = (m ?? g)!.lg === 'q' ? 'q' : '';
    const stats: Record<string, number[]> = done && m!.stats ? JSON.parse(String(m!.stats)) : {}, s = done ? scoreOf(m!.score) : null, winner = done && m!.winner ? (m!.winner as 'ct' | 't') : '';
    const log = new Map(this.sql.exec('SELECT * FROM elo_log WHERE match_id = ?', id).toArray().map((x) => [Number(x.tg_id), x]));
    const P = new Map(this.players(R.filter((p) => p.tg).map((p) => p.tg!)).map((p) => [p.key, p]));
    const hostTg = g ? (JSON.parse(String(g.roster)) as RosterPlayer[]).find((p) => p.host)?.key : undefined;
    // complaints: the players of the match, about each other, once each, for a week
    const at = Number(m?.created_at ?? g?.at ?? 0), can = R.some((p) => p.tg === viewer) && Date.now() - at <= REPORT_DAYS * DAY, pre = `rep:${id}:${viewer}:`;
    const sentReps = can ? new Set(this.sql.exec('SELECT k FROM once_keys WHERE k >= ? AND k < ?', pre, pre + ';').toArray().map((x) => String(x.k).slice(pre.length))) : new Set<string>();
    const seat = (p: RosterPlayer): MatchSeat => {
      const u = p.tg ? P.get('u' + p.tg) : undefined, l = p.tg ? log.get(p.tg) : undefined, st = stats[p.key], now = !done && !lg && u ? u : null, cal = !p.tg ? false : done ? this.calSet(p.tg, lg).has(id) : this.playedOf(p.tg, lg) < CALIB_MATCHES; // no result yet: what they have today
      const kad: [number, number, number] | null = st && st.length === 3 ? [st[0], st[1], st[2]] : null;
      return { k: u ? u.key : '', nick: u?.nick ?? p.nick, tag: u?.ct ?? '', tc: u?.cc ?? '', nc: u?.nc ?? '', av: !!u?.av, cap: p.cap, host: hostTg !== undefined && p.key === hostTg, bot: !p.tg, kad,
        rt: kad ? Math.round(cardRating(kad[0], kad[1], kad[2], s ? s[0] + s[1] : 24) * 100) / 100 : null, elo: cal ? null : l ? Number(l.after) : now ? now.elo : p.tg ? null : p.elo ?? null, delta: l && !cal ? Number(l.after) - Number(l.before) : null, cal, mvp: false,
        fEq: u?.fEq ?? -1, bEq: u?.bEq ?? -1, vs: u?.vs ?? '', bn: !!u?.bn, rep: !can || !u || p.tg === viewer ? 0 : sentReps.has(String(p.tg)) ? 2 : 1 };
    };
    const ct = R.filter((p) => p.side === 'ct').map(seat), t = R.filter((p) => p.side === 't').map(seat);
    const all = [...ct, ...t], mv = winner ? mvpOf(all.flatMap((p, i) => (p.kad ? [{ key: String(i), k: p.kad[0], a: p.kad[1], d: p.kad[2] }] : [])), s ? s[0] + s[1] : 24) : null;
    if (mv !== null) all[Number(mv)].mvp = true;
    const me = R.find((p) => p.tg === viewer), why = me ? await this.rejOf(id, viewer) : '', st = this.matchSt(m, g, !!why && !done);
    const sent = this.sql.exec('SELECT 1 FROM match_reports WHERE match_id = ? AND tg_id = ?', id, viewer).toArray().length > 0;
    // another screenshot: mine was turned down, or nobody has registered the match yet and I have not sent one (a day at most)
    const send = !!me && !sent && (st === 'rej' || (st === 'wait' && !!m) || (st === 'noshot' && !!g && Number(g.at) > Date.now() - DAY));
    return { ok: true, m: { id, map: String((m ?? g)!.map ?? ''), lg, st, why: st === 'rej' ? why : st === 'cancel' ? String(g?.note ?? '') : '', at, score: s && winner ? (winner === 'ct' ? s : [s[1], s[0]]) : null, winner, mine: me ? me.side : '', ct, t, send, rep: can } };
  }

  /* ---------- messages held back by Telegram's limits ---------- */

  /** True while older messages to this chat still wait: a new one gets in line behind them. */
  async tgWaiting(chat: string): Promise<boolean> { return this.sql.exec('SELECT 1 FROM tgq WHERE chat = ? LIMIT 1', chat).toArray().length > 0; }
  async tgPush(chat: string, method: string, body: Record<string, unknown>, after: string, sec = 0): Promise<void> {
    const now = Date.now(), last = Number(this.sql.exec('SELECT MAX(due) AS d FROM tgq WHERE chat = ?', chat).one().d ?? 0);
    this.sql.exec('INSERT INTO tgq (chat, method, body, after, at, due) VALUES (?, ?, ?, ?, ?, ?)', chat, method, JSON.stringify(body), after, now, Math.max(last, now + sec * 1000 + 200));
    this.sql.exec('DELETE FROM tgq WHERE id <= (SELECT MAX(id) - 2000 FROM tgq)');
    await this.armAlarm();
  }
  private tgDue(): number { const d = this.sql.exec('SELECT MIN(due) AS d FROM tgq').one().d; return d == null ? Infinity : Number(d); }
  /** One message to each chat that is due; a group takes about 20 a minute, so the next one goes 3 seconds later. */
  private async tgStep(): Promise<void> {
    const token = this.env.BOT_TOKEN, seen = new Set<string>();
    for (const q of this.sql.exec('SELECT * FROM tgq WHERE due <= ? ORDER BY id LIMIT 200', Date.now() + 100).toArray()) {
      const chat = String(q.chat), id = Number(q.id);
      if (seen.has(chat)) continue;
      seen.add(chat);
      if (!token) { this.sql.exec('DELETE FROM tgq WHERE id = ?', id); continue; }
      const body = JSON.parse(String(q.body)) as Record<string, unknown>;
      let r = await botApi<{ message_id: number }>(token, String(q.method), body);
      let wait = waitAsked(r) || (!r.ok && /^network|HTTP 5/.test(r.description || '') ? 5 : 0);
      if (!r.ok && !wait) { // refused: the same without the animated emoji
        for (const k of ['text', 'caption']) if (typeof body[k] === 'string') body[k] = plainHtml(body[k] as string);
        r = await botApi<{ message_id: number }>(token, String(q.method), body); wait = waitAsked(r);
      }
      if (wait && Number(q.tries) < 30) { this.sql.exec('UPDATE tgq SET tries = tries + 1 WHERE id = ?', id); this.sql.exec('UPDATE tgq SET due = ? WHERE chat = ?', Date.now() + wait * 1000 + 300, chat); continue; }
      this.sql.exec('DELETE FROM tgq WHERE id = ?', id);
      this.sql.exec('UPDATE tgq SET due = ? WHERE chat = ?', Date.now() + 3100, chat);
      if (!r.ok) { console.warn('held message refused', q.method, r.description); continue; }
      const [what, arg] = String(q.after).split(':');
      if (what === 'pay') await this.econPayMsg(Number(arg), chat, r.result!.message_id);
      else if (what === 'chk') await this.checkMsg(chat, r.result!.message_id, Number(arg), 'card');
      else if (what === 'shot') await this.setSetting('shot_msg:' + arg, `${chat}:${r.result!.message_id}`);
    }
  }

  /* ---------- broadcasts: a dozen people a second, from the alarm ---------- */

  async bcastNew(text: string, host: string, byNick: string): Promise<{ count: number }> {
    const count = (await this.botUserIds()).length, now = Date.now();
    this.sql.exec('INSERT INTO bcasts (text, host, by_nick, total, at) VALUES (?, ?, ?, ?, ?)', text, host, byNick, count, now);
    this.sql.exec("INSERT INTO notifs (tg_id, kind, title, body, at) SELECT tg_id, 'news', 'Новости Clutch', ?, ? FROM players", text.slice(0, 600), now); // everybody sees it in the app
    this.liveBroadcast();
    await this.armAlarm();
    return { count };
  }
  async bcastLast(): Promise<{ total: number; sent: number; failed: number; done: boolean; at: number; text: string } | null> {
    const b = this.sql.exec('SELECT * FROM bcasts ORDER BY id DESC LIMIT 1').toArray()[0];
    return b ? { total: Number(b.total), sent: Number(b.sent), failed: Number(b.failed), done: b.done_at != null, at: Number(b.at), text: String(b.text).slice(0, 120) } : null;
  }
  private bcastNext = 0;
  private bcastDue(): number { return this.sql.exec('SELECT 1 FROM bcasts WHERE done_at IS NULL LIMIT 1').toArray().length ? this.bcastNext : Infinity; }
  private async bcastStep(): Promise<void> {
    const b = this.sql.exec('SELECT * FROM bcasts WHERE done_at IS NULL ORDER BY id LIMIT 1').toArray()[0], token = this.env.BOT_TOKEN;
    if (!b) return;
    const id = Number(b.id), ids = this.sql.exec('SELECT tg_id FROM bot_users WHERE tg_id > ? ORDER BY tg_id LIMIT 12', Number(b.cur)).toArray().map((x) => Number(x.tg_id));
    if (!ids.length || !token) {
      this.sql.exec('UPDATE bcasts SET done_at = ? WHERE id = ?', Date.now(), id);
      await logBroadcastDone(this.env, this, String(b.by_nick ?? ''), Number(b.sent), Number(b.failed), String(b.text)).catch(() => undefined);
      return;
    }
    // the place is kept first: a restart in the middle skips a few people instead of writing to them twice
    this.sql.exec('UPDATE bcasts SET cur = ? WHERE id = ?', ids[ids.length - 1], id);
    const want: number[] = [];
    for (const x of ids) if ((await this.prefsOf(x)).ntfNews !== false) want.push(x);
    const got = await Promise.all(want.map((x) => dm(token, String(b.host), x, `<blockquote>${em('mega')} <b>CLUTCH FACEIT</b></blockquote>\n${escHtml(String(b.text))}`, { text: 'Открыть Clutch', icon: 'game' }).catch(() => false)));
    const n = got.filter(Boolean).length;
    this.sql.exec('UPDATE bcasts SET sent = sent + ?, failed = failed + ? WHERE id = ?', n, got.length - n, id);
    this.bcastNext = Date.now() + 1000;
  }

  /* ---------- the staff changes a player, a clan ---------- */

  /** A new nick or WalkerX ID, no avatar. The lists of forbidden words do not bind the staff, somebody else's nick does. */
  async adminEdit(by: number, byNick: string, tg: number, f: string, v: unknown, reason: string): Promise<Res<{ before: string; after: string }>> {
    const r = this.row(tg), now = Date.now();
    if (!r) return { ok: false, error: 'no_player' };
    let before = '', after = '';
    if (f === 'nick') {
      const nick = cleanNick(v);
      if (!nick) return { ok: false, error: 'bad_nick' };
      if (nick === String(r.nick)) return { ok: false, error: 'same_nick' };
      if (this.nickUsed(nick, tg)) return { ok: false, error: 'nick_taken' };
      this.sql.exec('UPDATE players SET nick = ?, nick_key = ?, nick_sk = ?, updated_at = ? WHERE tg_id = ?', nick, nickKey(nick), skeleton(nick), now, tg);
      before = String(r.nick); after = nick;
    } else if (f === 'gid') {
      const gid = cleanGid(v);
      if (!gid) return { ok: false, error: 'bad_gid' };
      if (gid === String(r.gid)) return { ok: false, error: 'same' };
      if (this.sql.exec('SELECT 1 FROM players WHERE gid_key = ? AND tg_id != ?', gid.toLowerCase(), tg).toArray().length) return { ok: false, error: 'gid_taken' };
      this.sql.exec('UPDATE players SET gid = ?, gid_key = ?, updated_at = ? WHERE tg_id = ?', gid, gid.toLowerCase(), now, tg);
      before = String(r.gid); after = gid;
    } else if (f === 'avatar') {
      if (!r.avatar) return { ok: false, error: 'no_avatar' };
      this.sql.exec('UPDATE players SET avatar = NULL, updated_at = ? WHERE tg_id = ?', now, tg);
      before = 'своя аватарка'; after = 'стандартная';
    } else return { ok: false, error: 'bad_field' };
    this.logAction(by, byNick, 'edit', tg, `${EDIT_NAME[f]}: ${before} → ${after} · ${reason}`);
    this.liveBroadcast();
    return { ok: true, before, after };
  }

  /** Deletes an account: the person can register again from zero. Matches keep the nick, punishments stay with the Telegram id. */
  async adminDelete(by: number, byNick: string, tg: number, reason: string): Promise<Res<{ nick: string }>> {
    const r = this.row(tg);
    if (!r) return { ok: false, error: 'no_player' };
    const own = await this.getSetting('owner_id');
    if (own && Number(own) === tg) return { ok: false, error: 'owner' };
    const l = Lv.lobbyOf(this.liveGet(), 'u' + tg);
    if (l && l.st !== 'wait') return { ok: false, error: 'in_match' };
    await this.liveExpel(tg, false);
    const m = this.memberOf(tg);
    if (m && m.role === 'leader') { // the clan goes to a deputy or its strongest member, or away with the leader
      const next = this.sql.exec('SELECT m.tg_id FROM clan_members m JOIN players p ON p.tg_id = m.tg_id WHERE m.clan_id = ? AND m.tg_id != ? ORDER BY m.role = \'deputy\' DESC, p.elo DESC LIMIT 1', m.clan, tg).toArray()[0];
      if (next) { this.clanLead(m.clan, Number(next.tg_id)); await this.notify(Number(next.tg_id), 'clan', 'Ты лидер клана', 'Аккаунт прежнего лидера удалён, лидерство перешло к тебе.'); }
      else this.clanWipe(m.clan);
    }
    this.ctx.storage.transactionSync(() => {
      for (const [t, c] of [['site_sess', 'tg_id'], ['site_pass', 'tg_id'], ['friends', 'a'], ['friends', 'b'], ['friend_reqs', 'from_id'], ['friend_reqs', 'to_id'], ['blocks', 'a'], ['blocks', 'b'], ['clan_members', 'tg_id'], ['clan_reqs', 'tg_id'], ['clan_invs', 'tg_id'], ['items', 'tg_id'], ['notifs', 'tg_id'],
        ['ach_claims', 'tg_id'], ['ach_seen', 'tg_id'], ['elo_log', 'tg_id'], ['match_meta', 'tg_id'], ['match_rej', 'tg_id'], ['roles', 'tg_id'], ['econ_log', 'tg_id'], ['checks', 'tg_id'], ['cheat_reps', 'tg_id'], ['abanners', 'tg_id'], ['ab_meta', 'tg_id'], ['players', 'tg_id']]) this.sql.exec(`DELETE FROM ${t} WHERE ${c} = ?`, tg);
      this.sql.exec("UPDATE tickets SET status = 'closed' WHERE tg_id = ?", tg);
      this.sql.exec('UPDATE players SET ref_by = NULL WHERE ref_by = ?', tg);
    });
    this.staffIds = null;
    this.logAction(by, byNick, 'delete', tg, `${r.nick} · WalkerX ID ${r.gid} · ${r.elo} ELO, матчей ${r.played} · ${reason}`);
    for (const ws of this.ctx.getWebSockets('u' + tg)) { try { ws.close(4004, 'deleted'); } catch { /* closed */ } }
    this.liveBroadcast();
    return { ok: true, nick: String(r.nick) };
  }

  private clanLead(clan: number, tg: number): void {
    this.sql.exec("UPDATE clan_members SET role = 'member' WHERE clan_id = ? AND role = 'leader'", clan);
    this.sql.exec("UPDATE clan_members SET role = 'leader' WHERE tg_id = ? AND clan_id = ?", tg, clan);
    this.sql.exec('UPDATE clans SET leader = ? WHERE id = ?', tg, clan);
  }
  /** The staff and a clan: another name or tag, no avatar, another leader (the old one is blocked or gone), delete. Costs nothing. */
  async clanAdmin(by: number, byNick: string, id: number, act: string, v: unknown, reason: string): Promise<Res<{ clan: string; text: string; tell: number[] }>> {
    const b = this.clanBrief(id);
    if (!b) return { ok: false, error: 'no_clan' };
    const name = `[${b.tag}] ${b.name}`, all = this.sql.exec('SELECT tg_id FROM clan_members WHERE clan_id = ?', id).toArray().map((x) => Number(x.tg_id));
    let text = '', tell = [b.leader];
    if (act === 'name') {
      const n = cleanClanName(v);
      if (!n) return { ok: false, error: 'bad_clan_name' };
      if (this.sql.exec('SELECT 1 FROM clans WHERE name_key = ? AND id != ?', clanKey(n), id).toArray().length) return { ok: false, error: 'clan_name_taken' };
      this.sql.exec('UPDATE clans SET name = ?, name_key = ? WHERE id = ?', n, clanKey(n), id); text = `Новое название: ${n}`;
    } else if (act === 'tag') {
      const t = cleanTag(v);
      if (!t) return { ok: false, error: 'bad_tag' };
      if (this.sql.exec('SELECT 1 FROM clans WHERE tag_key = ? AND id != ?', clanKey(t), id).toArray().length) return { ok: false, error: 'tag_taken' };
      this.sql.exec('UPDATE clans SET tag = ?, tag_key = ? WHERE id = ?', t, clanKey(t), id); text = `Новый тег: [${t}]`;
    } else if (act === 'avatar') { this.sql.exec("UPDATE clans SET avatar = NULL, av_ver = 0, descr = '' WHERE id = ?", id); this.sql.exec('UPDATE clans SET bn = -1 WHERE id = ?', id); this.sql.exec('DELETE FROM abanners WHERE tg_id = ?', -id); text = 'Аватарка, баннер и описание убраны'; }
    else if (act === 'leader') {
      const tg = this.targetOf(v);
      if (!tg || !all.includes(tg)) return { ok: false, error: 'not_member' };
      if (tg === b.leader) return { ok: false, error: 'same' };
      this.clanLead(id, tg); text = `Новый лидер: ${String(this.row(tg)?.nick ?? tg)}`; tell = [b.leader, tg];
    } else if (act === 'delete') {
      this.clanWipe(id);
      text = 'Клан удалён'; tell = all;
    } else return { ok: false, error: 'bad_act' };
    this.logAction(by, byNick, 'clan', null, `${name}: ${text} · ${reason}`);
    for (const tg of tell) await this.notify(tg, 'clan', `Клан ${name}: решение администрации`, `${text}.\nПричина: ${reason}`);
    this.liveBroadcast();
    return { ok: true, clan: name, text, tell };
  }

  /* ---------- player rating ---------- */
  private avgOf(tg: number): string {
    const r = this.sql.exec('SELECT kills, played, base_played FROM players WHERE tg_id = ?', tg).one(), sp = Number(r.played) - Number(r.base_played ?? 0);
    return sp > 0 ? (Number(r.kills) / sp).toFixed(1) : '—';
  }
  private topRow(p: PublicPlayer, n: number, me: boolean, lg: League = ''): Record<string, unknown> {
    if (lg) {
      const r = this.row(Number(p.key.slice(1)))!, m = Number(r.q_played);
      return { ...p, base: p, n, me, elo: Number(r.q_elo), played: m, sp: m, wins: Number(r.q_wins), kd: kdOf(Number(r.q_kills), Number(r.q_deaths)), avg: m ? (Number(r.q_kills) / m).toFixed(1) : '—', wr: m ? Math.round((Number(r.q_wins) / m) * 100) : 0 };
    }
    return { ...p, n, me, avg: this.avgOf(Number(p.key.slice(1))), wr: p.sp ? Math.round((p.wins / p.sp) * 100) : 0 };
  }
  /** Top 100 calibrated players by ELO; my neighbours when I am further down. Same ELO = same place, like in the profile. */
  async top(tg: number, lg: League = ''): Promise<{ list: Record<string, unknown>[]; near: Record<string, unknown>[]; total: number }> {
    const out = this.outSql();
    const rows = (lg ? this.sql.exec(`SELECT tg_id, q_elo AS elo FROM players WHERE (st_fpl > 0 OR st_ql > ?) AND q_played >= ?${out} ORDER BY q_elo DESC, q_wins DESC, tg_id`, Date.now(), CALIB_MATCHES)
      : this.sql.exec(`SELECT tg_id, elo FROM players WHERE played >= ?${out} ORDER BY elo DESC, wins DESC, tg_id`, CALIB_MATCHES)).toArray().map((r) => ({ tg: Number(r.tg_id), elo: Number(r.elo) }));
    const place: number[] = []; rows.forEach((r, i) => { place[i] = i && rows[i - 1].elo === r.elo ? place[i - 1] : i + 1; });
    const cut = (a: number, b: number) => { const part = rows.slice(a, b), P = new Map<string, PublicPlayer>(); for (let i = 0; i < part.length; i += 50) for (const p of this.players(part.slice(i, i + 50).map((x) => x.tg))) P.set(p.key, p);
      return part.map((x, i) => { const p = P.get('u' + x.tg); return p ? this.topRow(p, place[a + i], x.tg === tg, lg) : null; }).filter((x): x is Record<string, unknown> => !!x); };
    const at = rows.findIndex((r) => r.tg === tg);
    return { list: cut(0, 100), near: at >= 100 ? cut(at - 1, at + 2) : [], total: rows.length };
  }

  /** Another player's page: the last matches. During calibration only won or lost, never the numbers. */
  /** Letters of the patches the player claimed, in the profile order. */
  private patchesOf(tg: number): string {
    const got = new Set(this.sql.exec("SELECT id FROM ach_claims WHERE tg_id = ? AND id LIKE 'pt!_%' ESCAPE '!'", tg).toArray().map((x) => String(x.id)));
    return PATCHES.filter(([id]) => got.has(id)).map(([, l]) => l).join('');
  }

  async playerPage(key: string, viewer = 0): Promise<Res<{ player: PublicPlayer; avg: string; hist: MatchHist[]; q: QualProfile | null; pts: Record<string, [number, number]>; blocked: boolean; maps: MapStat[] }>> {
    const tg = /^u\d+$/.test(key) ? Number(key.slice(1)) : 0, p = tg ? this.players([tg])[0] : null;
    if (!p) return { ok: false, error: 'no_player' };
    const r = this.row(tg)!, q = qualOn(r) ? this.hideCal({ ...this.qualOf(r), std: null, until: 0 }) : null, S = this.achStats(tg), pts: Record<string, [number, number]> = {};
    if (S) for (const a of achList(S, new Map())) if (a.pt) pts[a.pt] = [a.have, a.goal];
    return { ok: true, q, pts, maps: p.played < CALIB_MATCHES ? [] : this.pstats(tg).maps, blocked: this.blockedBy(viewer, tg), player: { ...p, pt: this.patchesOf(tg) }, avg: this.avgOf(tg), hist: this.hist(tg).map(hideMatch) };
  }
  /** What others see of a league profile while its owner is calibrating: matches won or lost, no ELO, no maps. */
  private hideCal(q: QualProfile): QualProfile { return { ...q, hist: q.hist.map(hideMatch), ...(q.played < CALIB_MATCHES ? { elo: START_ELO, maps: [], chart: [] } : {}) }; }

  /** Extra screenshots of a match (the first one is matches.file_id): the registrar can pick which one the bot reads. */
  async shotAdd(match: number, tg: number, fileId: string): Promise<number> {
    const n = Number(this.sql.exec('SELECT COUNT(*) AS n FROM match_shots WHERE match_id = ?', match).one().n) + 1;
    this.sql.exec('INSERT INTO match_shots (match_id, n, tg_id, file_id, at) VALUES (?, ?, ?, ?, ?)', match, n, tg, fileId, Date.now());
    return n;
  }
  async shotGet(match: number, n: number): Promise<string | null> {
    const r = this.sql.exec('SELECT file_id FROM match_shots WHERE match_id = ? AND n = ?', match, n).toArray()[0];
    return r ? String(r.file_id) : null;
  }
  async onceDel(key: string): Promise<void> {
    this.sql.exec('DELETE FROM once_keys WHERE k = ?', key);
  }

  /* ================= achievements (src/ach.ts, src/achievements.json) ================= */

  /** Keeps the level banner in step with the level: the banner of the current level (current season set),
   *  plus every level 10 banner ever reached. A worn level banner that goes is replaced by the new one. */
  achSync(tg: number): { cur: number | null } {
    const r = this.row(tg);
    if (!r) return { cur: null };
    this.econEnsure(tg);
    const cur = levelBanner(Number(r.elo), Number(r.played));
    if (cur != null && Number(r.elo) > Number(r.ach_maxelo ?? 0)) this.sql.exec('UPDATE players SET ach_maxelo = ? WHERE tg_id = ?', Number(r.elo), tg);
    const lv = [...LEVEL_ALL];
    const rows = this.sql.exec(`SELECT id, idx, status FROM items WHERE tg_id = ? AND kind = 'banner' AND idx IN (${lv.map(() => '?').join(',')})`, tg, ...lv).toArray();
    const own = rows.filter((x) => x.status === 'own'), first = !rows.length;
    const drop = own.filter((x) => Number(x.idx) !== cur && !LEVEL_TEN.has(Number(x.idx)));
    const has = own.some((x) => Number(x.idx) === cur);
    if (!drop.length && (cur == null || has)) return { cur };
    let p: Record<string, unknown> = {};
    try { p = r.progress ? JSON.parse(String(r.progress)) : {}; } catch { p = {}; }
    const key = typeof p.bEq === 'number' && p.bEq >= AB ? 'pB' : 'bEq'; // what lies under an animated banner changes, not the banner itself
    const worn = typeof p[key] === 'number' ? p[key] as number : -1;
    const now = Date.now();
    this.ctx.storage.transactionSync(() => {
      for (const x of drop) this.sql.exec("UPDATE items SET status = 'gone', done_at = ? WHERE id = ?", now, Number(x.id));
      if (cur != null && !has) {
        const old = rows.find((x) => Number(x.idx) === cur);
        if (old) this.sql.exec("UPDATE items SET status = 'own', done_at = NULL, at = ? WHERE id = ?", now, Number(old.id));
        else this.sql.exec("INSERT INTO items (tg_id, kind, idx, src, at) VALUES (?, 'banner', ?, 'Уровень', ?)", tg, cur, now);
      }
      const wornGone = drop.some((x) => Number(x.idx) === worn);
      if (cur != null && (wornGone || (first && worn < 0))) p[key] = cur;
      else if (wornGone) p[key] = -1;
      if (p[key] !== worn) this.sql.exec('UPDATE players SET progress = ? WHERE tg_id = ?', JSON.stringify(p), tg);
    });
    return { cur };
  }

  /** Every counter the achievements look at, from the match log and the other tables (counts the past too). */
  private achStats(tg: number): AchStats | null {
    const r = this.row(tg);
    if (!r) return null;
    const played = Number(r.played), elo = Number(r.elo);
    const rows = this.sql.exec(`SELECT e.match_id AS id, e.win, e.k, e.a, e.d, e.after, e.lg, e.created_at AS at, m.map, m.score, m.roster, m.stats, m.winner, m.created_at AS mat
      FROM elo_log e LEFT JOIN matches m ON m.id = e.match_id WHERE e.tg_id = ? ORDER BY e.created_at, e.match_id`, tg).toArray();
    const meta = new Map(this.sql.exec('SELECT match_id, host, party FROM match_meta WHERE tg_id = ?', tg).toArray().map((x) => [Number(x.match_id), x]));
    const off = Math.max(0, played - rows.filter((x) => !x.lg).length); // matches older than the log
    const S: AchStats = { played: Math.max(played + Number(r.q_played), rows.length), wins: 0, calibrated: played >= 10, calWins: 0, calFail: off > 0, maxElo: played >= 10 ? Math.max(elo, Number(r.ach_maxelo ?? 0)) : 0,
      streak: 0, kills: 0, assists: 0, maxK: 0, k30: 0, kd2: 0, kd3: 0, zen: false, mvp: 0, maps: 0, close: 0, clean: 0, day: 0, week: 0, night: 0,
      friends: 0, clan: 0, party: 0, mates: 0, cap: 0, host: 0, cases: 0, lucky: false, daily: 0, spins: 0 };
    const pun = Number(this.sql.exec('SELECT MAX(at) AS t FROM punishments WHERE tg_id = ? AND lifted_at IS NULL', tg).one().t ?? 0);
    const maps = new Map<string, number>(), perDay = new Map<number, number>();
    let run = 0, dn = off;
    rows.forEach((x) => {
      const win = !!Number(x.win), k = Number(x.k), d = Number(x.d), t = Number(x.mat ?? x.at) || Number(x.at);
      const n = x.lg ? 0 : ++dn; // match number in Default: the calibration and the levels are only there
      if (n && n <= 10 && !off) { if (win) S.calWins++; else S.calFail = true; }
      if (n >= 10) S.maxElo = Math.max(S.maxElo, Number(x.after));
      if (win) S.wins++;
      run = win ? run + 1 : 0; S.streak = Math.max(S.streak, run);
      S.kills += k; S.assists += Number(x.a); S.maxK = Math.max(S.maxK, k);
      if (k >= 30) S.k30++;
      if (k >= 15 && k >= 2 * Math.max(1, d)) S.kd2++;
      if (k >= 20 && k >= 3 * Math.max(1, d)) S.kd3++;
      if (win && d === 0 && k >= 10) S.zen = true;
      if (Number(x.at) > pun) S.clean++;
      const day = mskDayNo(t); perDay.set(day, (perDay.get(day) ?? 0) + 1);
      if (win && mskHour(t) < 6) S.night++;
      const mm = meta.get(Number(x.id));
      if (mm && Number(mm.host)) S.host++;
      if (win && mm && Number(mm.party)) S.party++;
      let sc: number[] | null = null; try { sc = x.score ? JSON.parse(String(x.score)) : null; } catch { sc = null; }
      let roster: { key: string; tg: number | null; side: string; cap: boolean }[] = [], stats: Record<string, number[]> = {};
      try { roster = x.roster ? JSON.parse(String(x.roster)) : []; stats = x.stats ? JSON.parse(String(x.stats)) : {}; } catch { roster = []; }
      if (mvpTg(roster, stats, sc && sc.length === 2 ? sc[0] + sc[1] : 24) === tg) S.mvp++; // whoever won
      if (!win) return;
      if (x.map) { const sl = String(x.map).toLowerCase().replace(/\s+/g, ''); if (sl) maps.set(sl, (maps.get(sl) ?? 0) + 1); }
      if (sc && sc.length === 2 && Math.min(sc[0], sc[1]) >= 11) S.close++;
      const me = roster.find((p) => p.tg === tg);
      if (me && me.cap) S.cap++;
    });
    for (const n of maps.values()) S.maps += Math.min(5, n);
    S.day = Math.max(0, ...perDay.values());
    S.week = longestRun([...perDay.keys()].sort((a, b) => a - b));
    const one = (q: string, ...a: SqlStorageValue[]) => Number(this.sql.exec(q, ...a).one().n ?? 0);
    S.friends = one('SELECT COUNT(*) AS n FROM friends WHERE a = ?', tg);
    const since = one('SELECT MAX(joined_at) AS n FROM clan_members WHERE tg_id = ?', tg);
    S.clan = since ? Math.max(0, Math.floor((Date.now() - since) / DAY)) : 0;
    S.mates = this.partyMates(tg, rows.length);
    S.cases = one("SELECT COUNT(*) AS n FROM econ_log WHERE tg_id = ? AND kind = 'case'", tg);
    S.spins = one("SELECT COUNT(*) AS n FROM econ_log WHERE tg_id = ? AND kind = 'spin'", tg);
    S.daily = longestRun([...new Set(this.sql.exec("SELECT at FROM econ_log WHERE tg_id = ? AND kind = 'daily'", tg).toArray().map((x) => mskDayNo(Number(x.at))))].sort((a, b) => a - b));
    S.lucky = one("SELECT COUNT(*) AS n FROM once_keys WHERE k = ?", 'achlg:' + tg) > 0 ||
      this.sql.exec("SELECT kind, idx FROM items WHERE tg_id = ? AND src LIKE 'Кейс%'", tg).toArray().some((it) => {
        const L = it.kind === 'frame' ? CAT.frames : it.kind === 'banner' ? CAT.banners : it.kind === 'skin' ? CAT.skins : null;
        return !!L && L[Number(it.idx)]?.[1] === 'legend';
      });
    return S;
  }

  /** Different people from my parties in registered matches. Kept until my number of matches changes: /api/me asks every half a minute. */
  private mates = new Map<number, [number, number]>();
  private partyMates(tg: number, n: number): number {
    const c = this.mates.get(tg);
    if (c && c[0] === n) return c[1];
    const v = Number(this.sql.exec(`SELECT COUNT(DISTINCT y.tg_id) AS n FROM match_meta x JOIN elo_log e ON e.match_id = x.match_id AND e.tg_id = x.tg_id
      JOIN match_meta y ON y.match_id = x.match_id AND y.party = x.party AND y.tg_id != x.tg_id WHERE x.tg_id = ? AND x.party > 1`, tg).one().n);
    this.mates.set(tg, [n, v]);
    return v;
  }

  /** The achievements page: every task with its progress, and the level banner. */
  achState(tg: number, sync = true): AchState | null {
    if (sync) this.achSync(tg);
    const r = this.row(tg), S = this.achStats(tg);
    if (!r || !S) return null;
    const claimed = new Map(this.sql.exec('SELECT id, at FROM ach_claims WHERE tg_id = ?', tg).toArray().map((x) => [String(x.id), Number(x.at)]));
    const list = achList(S, claimed);
    const got = list.filter((a) => a.st === 'got');
    const cur = levelBanner(Number(r.elo), Number(r.played));
    const ten = LEVEL_TEN.size ? !!this.sql.exec(`SELECT 1 FROM items WHERE tg_id = ? AND kind = 'banner' AND status = 'own' AND idx IN (${[...LEVEL_TEN].map(() => '?').join(',')})`, tg, ...LEVEL_TEN).toArray().length : false;
    return {
      list, done: got.length, total: list.length, ready: list.filter((a) => a.st === 'ready').length, coins: got.reduce((n, a) => n + a.coins, 0),
      lv: { cur: cur ?? -1, level: S.calibrated ? levelOf(Number(r.elo)) : 0, set: LEVEL_SET, ten },
    };
  }

  /** Finished tasks nobody was told about yet; marks them told. The first time for a player everything done so far is marked silently. */
  private achFresh(tg: number, A: AchState): AchItem[] {
    const r = this.row(tg);
    if (!r) return [];
    const seen = new Set(this.sql.exec('SELECT id FROM ach_seen WHERE tg_id = ?', tg).toArray().map((x) => String(x.id)));
    const fresh = A.list.filter((a) => (a.st === 'ready' || a.st === 'got') && !seen.has(a.id));
    const first = !Number(r.ach_seeded);
    if (!fresh.length && !first) return [];
    const now = Date.now();
    for (const a of fresh) this.sql.exec('INSERT OR IGNORE INTO ach_seen (tg_id, id, at) VALUES (?, ?, ?)', tg, a.id, now);
    if (first) { this.sql.exec('UPDATE players SET ach_seeded = 1 WHERE tg_id = ?', tg); return []; }
    return fresh;
  }

  private achKick(tg: number): void {
    this.ctx.waitUntil(this.achAnnounce(tg).catch((e) => console.error('ach dm', String(e))));
  }

  /** The bot tells the player about newly finished tasks: the picture of the best one (design/assets/card/ach) and the list. */
  async achAnnounce(tg: number): Promise<{ sent: string[] }> {
    const A = this.achState(tg);
    if (!A) return { sent: [] };
    const fresh = this.achFresh(tg, A);
    if (!fresh.length) return { sent: [] };
    const ids = fresh.map((a) => a.id);
    if (!(await this.prefsOf(tg)).ntfResult) return { sent: [] };
    // one message per task, each with its own picture (the owner wants them apart, not a list)
    const host = await appHost(this);
    console.log('ach dm', tg, ids.join(','));
    if (!this.env.BOT_TOKEN) return { sent: ids };
    for (const a of fresh) {
      const img = a.id === 'cal' ? 'cal_' + Math.max(1, A.lv.level) : a.id;
      const key = 'achimg:' + ACH_IMG_V + ':' + img, fileId = await this.getSetting(key);
      const r = await dmPhoto(this.env.BOT_TOKEN, host, tg, fileId || `https://${host}/card/ach/${img}.jpg?v=${ACH_IMG_V}`, achDmText([a]), { text: 'Забрать награду', icon: 'trophy' });
      if (r.ok && r.fileId && !fileId) await this.setSetting(key, r.fileId);
      if (!r.ok) break;
      await new Promise((res) => setTimeout(res, 400));
    }
    return { sent: ids };
  }

  /** Takes the reward of one finished task (or of all of them): coins, and the banner if it has one. */
  async achClaim(tg: number, id: string): Promise<Res<{ got: { id: string; t: string; tier: string; coins: number; bn: number | null }[]; coins: number; state: EconState; ach: AchState }>> {
    const A = this.achState(tg);
    if (!A) return { ok: false, error: 'not_registered' };
    const take = A.list.filter((a) => a.st === 'ready' && (id === 'all' || a.id === id));
    if (!take.length) return { ok: false, error: A.list.some((a) => a.id === id && a.st === 'got') ? 'already' : 'not_ready' };
    const now = Date.now();
    let coins = 0;
    this.ctx.storage.transactionSync(() => {
      for (const a of take) {
        this.sql.exec('INSERT OR IGNORE INTO ach_claims (tg_id, id, at) VALUES (?, ?, ?)', tg, a.id, now);
        if (!Number(this.sql.exec('SELECT changes() AS n').one().n)) continue;
        coins += a.coins;
        this.sql.exec('UPDATE players SET bal = bal + ? WHERE tg_id = ?', a.coins, tg);
        if (a.bn != null && !this.ownsItem(tg, 'banner', a.bn)) this.sql.exec("INSERT INTO items (tg_id, kind, idx, src, at) VALUES (?, 'banner', ?, 'Достижение', ?)", tg, a.bn, now);
        this.elog(tg, 'ach', a.coins, `Достижение «${a.t}»${a.bn != null ? ' + баннер' : a.pt ? ' + нашивка' : ''}`);
      }
    });
    return { ok: true, got: take.map((a) => ({ id: a.id, t: a.t, tier: a.tier, coins: a.coins, bn: a.bn })), coins, state: this.econState(tg)!, ach: this.achState(tg, false)! };
  }

  /* ---------- anti-cheat: checks by a call with screen sharing (anticheat.ts) ---------- */

  private checkRows(where: string, ...a: SqlStorageValue[]): Check[] {
    return this.sql.exec(`SELECT c.*, p.nick, p.gid, p.device, p.tg_username, p.tg_name FROM checks c LEFT JOIN players p ON p.tg_id = c.tg_id WHERE ${where}`, ...a).toArray().map(toCheck);
  }
  async checkGet(id: number): Promise<Check | null> { return this.checkRows('c.id = ?', id)[0] ?? null; }
  /** The player's check that is not over yet (also the one behind a ban «до проверки»). */
  private checkNow(tg: number): Check | null { return this.checkRows("c.tg_id = ? AND c.st != 'done' ORDER BY c.id DESC LIMIT 1", tg)[0] ?? null; }
  async checkOf(tg: number): Promise<Check | null> { return this.checkNow(tg); }
  /** Called for a check: no matches until it is over. «hold» is not told to the player: the call comes after the match. */
  private checkBlocks(tg: number): boolean { return this.sql.exec("SELECT 1 FROM checks WHERE tg_id = ? AND st IN ('wait', 'seen', 'later', 'ready', 'call') LIMIT 1", tg).toArray().length > 0; }
  private inMatch(tg: number): boolean { const l = Lv.lobbyOf(this.liveGet(), 'u' + tg); return !!l && l.st !== 'wait'; }
  /** What the app shows to the player. */
  private checkMe(tg: number): CheckMe | undefined {
    const c = this.checkNow(tg);
    if (!c || c.st === 'hold') return undefined;
    return { id: c.id, st: c.st, why: CHECK_WHY[c.why] ?? CHECK_WHY.sus, match: c.match, left: c.due && c.st !== 'call' ? Math.max(0, c.due - Date.now()) : 0, link: c.st === 'call' ? c.link : '', later: c.later, ask: c.ask, ban: c.ban };
  }
  /** The player's app asks for /api/me again right now. */
  private liveTell(tg: number): void { for (const ws of this.ctx.getWebSockets('u' + tg)) { try { ws.send('{"t":"re"}'); } catch { /* closed */ } } }

  async checkMsg(chat: string, msg: number, id: number, kind: 'card' | 'note' | 'proof'): Promise<void> {
    this.sql.exec('INSERT OR REPLACE INTO check_msgs (chat, msg, check_id, kind) VALUES (?, ?, ?, ?)', chat, msg, id, kind);
    if (kind === 'card') this.sql.exec('UPDATE checks SET chat = ?, msg = ? WHERE id = ?', chat, msg, id);
  }
  async checkByMsg(chat: string, msg: number): Promise<{ c: Check; kind: string } | null> {
    const r = this.sql.exec('SELECT check_id, kind FROM check_msgs WHERE chat = ? AND msg = ?', chat, msg).toArray()[0];
    const c = r ? await this.checkGet(Number(r.check_id)) : null;
    return c ? { c, kind: String(r.kind) } : null;
  }
  /** The only check that waits for a link (somebody sent it without «Ответить»). */
  async checkWaiting(): Promise<Check | null> { const L = this.checkRows("c.st = 'ready'"); return L.length === 1 ? L[0] : null; }

  async checkNew(p: { by: number; byNick: string; byUser: string; byRole: string; tg: number; why: string; note: string; match: number | null }): Promise<Res<{ c: Check }>> {
    if (!this.row(p.tg)) return { ok: false, error: 'no_player' };
    if (p.tg === p.by) return { ok: false, error: 'self' };
    const role = await this.roleOf(p.tg), own = Number((await this.getSetting('owner_id')) || 0);
    if (p.tg === own || (role === 'admin' && p.byRole !== 'owner') || (role && p.byRole === 'anticheat')) return { ok: false, error: 'ck_staff' };
    if (this.checkNow(p.tg)) return { ok: false, error: 'ck_active' };
    if (this.isBanned(p.tg)) return { ok: false, error: 'ck_banned' };
    const now = Date.now(), last = this.sql.exec("SELECT done_at FROM checks WHERE tg_id = ? AND verdict = 'clean' ORDER BY id DESC LIMIT 1", p.tg).toArray()[0];
    if (last && Number(last.done_at) > now - CK.clean && p.byRole === 'anticheat' && !this.sql.exec('SELECT 1 FROM cheat_reps WHERE tg_id = ? AND done = 0 LIMIT 1', p.tg).toArray().length) return { ok: false, error: 'ck_clean' };
    const hold = this.inMatch(p.tg);
    this.sql.exec('INSERT INTO checks (tg_id, st, by_id, by_nick, by_user, why, note, match_id, at, sent_at, due) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      p.tg, hold ? 'hold' : 'wait', p.by, p.byNick, p.byUser, CHECK_WHY[p.why] ? p.why : 'sus', p.note.slice(0, 200), p.match, now, hold ? null : now, hold ? now + CK.poll : 0);
    const id = Number(this.sql.exec('SELECT last_insert_rowid() AS id').one().id);
    this.logAction(p.by, p.byNick, 'check', p.tg, `Проверка #${id} · ${CHECK_WHY[p.why] ?? CHECK_WHY.sus}${p.note ? ' · ' + p.note : ''}`);
    if (!hold) { await this.liveExpel(p.tg, false); this.liveTell(p.tg); }
    await this.armAlarm();
    return { ok: true, c: (await this.checkGet(id))! };
  }

  /** Moves a check on, only from the states given: two people can press at once. */
  async checkSet(id: number, from: CheckSt[], set: CheckPatch): Promise<Check | null> {
    const cur = await this.checkGet(id);
    if (!cur || !from.includes(cur.st)) return null;
    const col: Record<keyof CheckPatch, string> = { st: 'st', due: 'due', warned: 'warned', seen: 'seen_at', ready: 'ready_at', taker: 'taker', takerNick: 'taker_nick', takerUser: 'taker_user', link: 'link', callAt: 'call_at', later: 'later', ask: 'ask', joined: 'joined', proof: 'proof', nodm: 'nodm', verdict: 'verdict', done: 'done_at' };
    const ks = Object.keys(set) as (keyof CheckPatch)[];
    if (ks.length) this.sql.exec(`UPDATE checks SET ${ks.map((k) => col[k] + ' = ?').join(', ')} WHERE id = ?`, ...ks.map((k) => (set[k] ?? null) as SqlStorageValue), id);
    this.liveTell(cur.tg);
    await this.armAlarm();
    return this.checkGet(id);
  }

  /** Did not answer, refused or left: a ban that ends with the check itself. */
  async checkRefuse(id: number, by: number, byNick: string): Promise<{ c: Check; p: Punishment } | null> {
    const c = await this.checkGet(id);
    if (!c || !['wait', 'seen', 'later', 'ready', 'call'].includes(c.st)) return null;
    if (c.ban) { const n = await this.checkSet(id, [c.st], { st: 'ref', due: 0, warned: 0, link: '' }); return n ? { c: n, p: this.punRow(this.sql.exec('SELECT * FROM punishments WHERE id = ?', c.ban).one()) } : null; }
    this.sql.exec("UPDATE checks SET st = 'ref', due = 0, warned = 0, link = '' WHERE id = ?", id);
    const r = await this.punish(by, byNick, c.tg, 'ban', null, checkBanText(id), true);
    if (!r.ok) return null;
    this.sql.exec('UPDATE checks SET ban_id = ? WHERE id = ?', r.p.id, id);
    this.liveTell(c.tg);
    return { c: (await this.checkGet(id))!, p: r.p };
  }

  /** The check is over. clean and void open everything again, cheat takes the ban «до проверки» away because a real one follows. */
  async checkDone(id: number, from: CheckSt[], verdict: CheckVerdict, by: number, byNick: string): Promise<Check | null> {
    const c = await this.checkGet(id);
    if (!c || !from.includes(c.st)) return null;
    if (c.ban) { this.sql.exec('UPDATE punishments SET lifted_at = ?, lifted_by = ? WHERE id = ? AND lifted_at IS NULL', Date.now(), verdict === 'cheat' ? 'Проверка #' + id : byNick, c.ban); this.banMap = null; }
    this.sql.exec("UPDATE checks SET st = 'done', verdict = ?, due = 0, link = '', done_at = ?, done_by = ? WHERE id = ?", verdict, Date.now(), byNick, id);
    if (verdict === 'clean') this.sql.exec('UPDATE cheat_reps SET done = 1 WHERE tg_id = ?', c.tg);
    if (by || verdict !== 'void') this.logAction(by, byNick, 'check_' + verdict, c.tg, `Проверка #${id}`);
    this.liveTell(c.tg); this.liveBroadcast();
    return this.checkGet(id);
  }

  /** What the clock of the checks has to do now (hub alarm). */
  async checkJobs(): Promise<{ what: CheckJob; c: Check }[]> {
    const now = Date.now(), out: { what: CheckJob; c: Check }[] = [];
    for (const c of this.checkRows("c.st IN ('hold', 'seen', 'later', 'ready', 'call')")) {
      const n = checkStep(c);
      if (!n || n.at > now) continue;
      let what: CheckJob | null = n.what;
      if (what === 'start') {
        if (this.inMatch(c.tg)) { this.sql.exec('UPDATE checks SET due = ? WHERE id = ?', now + CK.poll, c.id); what = null; }
        else { this.sql.exec("UPDATE checks SET st = 'wait', sent_at = ?, due = 0 WHERE id = ?", now, c.id); await this.liveExpel(c.tg, false); this.liveTell(c.tg); }
      } else if (what === 'time') { this.sql.exec("UPDATE checks SET st = 'seen', due = ?, warned = 0 WHERE id = ?", now + CK.answer, c.id); this.liveTell(c.tg); }
      else if (what === 'warn' || what === 'ping' || what === 'long') this.sql.exec('UPDATE checks SET warned = 1 WHERE id = ?', c.id);
      if (what) out.push({ what, c: (await this.checkGet(c.id))! });
    }
    return out;
  }
  private checkDue(): number {
    let t = Infinity;
    for (const r of this.sql.exec("SELECT st, due, warned, ready_at, call_at FROM checks WHERE st IN ('hold', 'seen', 'later', 'ready', 'call')").toArray()) { const n = checkStep({ st: String(r.st) as CheckSt, due: Number(r.due), warned: !!Number(r.warned), ready: Number(r.ready_at ?? 0), callAt: Number(r.call_at ?? 0) }); if (n) t = Math.min(t, n.at); }
    return t;
  }

  /** A complaint about cheats or a suspicious result. Returns how many different players complained in the last 7 days. */
  async repAdd(tg: number, by: number, match: number | null, kind: 'cheat' | 'stat', note: string): Promise<{ id: number; people: number; total: number }> {
    this.sql.exec('INSERT INTO cheat_reps (tg_id, by_id, match_id, kind, note, at) VALUES (?, ?, ?, ?, ?, ?)', tg, by, match, kind, note.slice(0, 300), Date.now());
    const id = Number(this.sql.exec('SELECT last_insert_rowid() AS id').one().id);
    return { id, ...this.repSum(tg) };
  }
  private repSum(tg: number): { people: number; total: number } {
    const r = this.sql.exec("SELECT COUNT(DISTINCT by_id) AS p, COUNT(*) AS n FROM cheat_reps WHERE tg_id = ? AND kind = 'cheat' AND done = 0 AND at > ?", tg, Date.now() - 7 * DAY).one();
    return { people: Number(r.p), total: Number(r.n) };
  }
  /** The staff looked and calls nobody: these complaints don't count any more. */
  async repClose(tg: number): Promise<number> { this.sql.exec('UPDATE cheat_reps SET done = 1 WHERE tg_id = ? AND done = 0', tg); return Number(this.sql.exec('SELECT changes() AS n').one().n); }
  /** Whoever complained about this player and was right. */
  async repAuthors(tg: number): Promise<number[]> {
    const L = this.sql.exec("SELECT DISTINCT by_id FROM cheat_reps WHERE tg_id = ? AND kind = 'cheat' AND done = 0 AND at > ?", tg, Date.now() - 30 * DAY).toArray().map((x) => Number(x.by_id)).filter((x) => x > 0 && this.row(x));
    this.sql.exec('UPDATE cheat_reps SET done = 1 WHERE tg_id = ?', tg);
    return L;
  }

  /** Everything the inspector wants to see before the call. */
  async checkCard(tg: number): Promise<CheckCard | null> {
    const r = this.row(tg);
    if (!r) return null;
    const sp = spOf(r), k = Number(r.kills), d = Number(r.deaths), now = Date.now();
    const pun = this.sql.exec('SELECT type, COUNT(*) AS n FROM punishments WHERE tg_id = ? GROUP BY type', tg).toArray();
    return {
      tg, nick: String(r.nick), gid: String(r.gid), user: String(r.tg_username ?? ''), device: String(r.device), elo: Number(r.elo), played: Number(r.played), kd: kdOf(k, d), avg: sp ? (k / sp).toFixed(1) : '—', wr: sp ? Math.round((winsOf(r) / sp) * 100) : 0,
      created: Number(r.created_at), online: now - Number(r.seen_at) < ONLINE_MS, busy: this.inMatch(tg), banned: this.isBanned(tg), ...this.repSum(tg),
      past: this.sql.exec("SELECT id, verdict, done_at FROM checks WHERE tg_id = ? AND st = 'done' AND verdict != 'void' ORDER BY id DESC LIMIT 3", tg).toArray().map((x) => ({ id: Number(x.id), verdict: String(x.verdict), at: Number(x.done_at) })),
      // party numbers are kept from 27.12 on (before that only «was in a party» = 1)
      mates: this.sql.exec(`SELECT y.tg_id, p.nick, COUNT(*) AS n FROM match_meta x JOIN match_meta y ON y.match_id = x.match_id AND y.party = x.party AND y.tg_id != x.tg_id JOIN players p ON p.tg_id = y.tg_id
        WHERE x.tg_id = ? AND x.party > 1 GROUP BY y.tg_id ORDER BY n DESC LIMIT 3`, tg).toArray().map((x) => ({ tg: Number(x.tg_id), nick: String(x.nick), n: Number(x.n) })),
      warns: Number(pun.find((x) => x.type === 'warn')?.n ?? 0), bans: Number(pun.find((x) => x.type === 'ban')?.n ?? 0),
    };
  }
  /** The last match of the past 3 days where these two played against each other (0 = none): the inspector may want revenge. */
  async checkFaced(a: number, b: number): Promise<number> {
    const r = this.sql.exec('SELECT x.match_id FROM elo_log x JOIN elo_log y ON y.match_id = x.match_id AND y.tg_id = ? WHERE x.tg_id = ? AND x.win != y.win AND x.created_at > ? ORDER BY x.created_at DESC LIMIT 1', b, a, Date.now() - 3 * DAY).toArray()[0];
    return r ? Number(r.match_id) : 0;
  }

  /** A cheater is caught: whoever lost to them in the last 7 days gets the lost ELO back, once per match. Their teammates keep what they won. */
  async checkRefund(tg: number): Promise<{ tg: number; sum: number; lg: League; matches: number[]; cal: boolean }[]> {
    const now = Date.now(), out = new Map<string, { tg: number; sum: number; lg: League; matches: number[]; cal: boolean }>();
    this.ctx.storage.transactionSync(() => {
      for (const m of this.sql.exec('SELECT match_id, lg FROM elo_log WHERE tg_id = ? AND win = 1 AND created_at > ?', tg, now - 7 * DAY).toArray()) {
        const id = Number(m.match_id), lg: League = m.lg === 'q' ? 'q' : '';
        for (const l of this.sql.exec('SELECT tg_id, before, after FROM elo_log WHERE match_id = ? AND win = 0 AND after < before', id).toArray()) {
          const who = Number(l.tg_id), n = Number(l.before) - Number(l.after), r = this.row(who);
          if (!r || this.isBanned(who)) continue;
          this.sql.exec('INSERT OR IGNORE INTO elo_back (match_id, tg_id, n, lg, at) VALUES (?, ?, ?, ?, ?)', id, who, n, lg, now);
          if (!Number(this.sql.exec('SELECT changes() AS n').one().n)) continue;
          this.sql.exec(`UPDATE players SET ${lg ? 'q_elo = q_elo' : 'elo = elo'} + ? WHERE tg_id = ?`, n, who);
          const key = who + ':' + lg, o = out.get(key) ?? { tg: who, sum: 0, lg, matches: [], cal: Number(lg ? r.q_played : r.played) < CALIB_MATCHES };
          o.sum += n; o.matches.push(id); out.set(key, o);
        }
      }
    });
    for (const o of out.values()) { this.achSync(o.tg); this.achKick(o.tg); this.liveTell(o.tg); }
    if (out.size) this.liveBroadcast();
    return [...out.values()];
  }

  /** After a registered match: results far above what people play are shown to the anti-cheat, once a week per player. Matches with test bots don't count. */
  private async cheatSignals(m: MatchRow, changes: { tg: number; win: boolean; k: number; a: number; d: number }[]): Promise<void> {
    if (m.roster.some((p) => !p.tg)) return;
    const rounds = m.score && m.score.length === 2 ? m.score[0] + m.score[1] : 24, now = Date.now();
    for (const c of changes) {
      const r = this.row(c.tg);
      if (!r) continue;
      const lvl = levelOf(Number(m.lg ? r.q_elo : r.elo)), top = lvl >= 8 ? 1.3 : 1, kd = c.k / Math.max(1, c.d);
      const L = this.sql.exec('SELECT k, d FROM elo_log WHERE tg_id = ? ORDER BY created_at DESC LIMIT 5', c.tg).toArray(), sk = L.reduce((x, y) => x + Number(y.k), 0), sd = L.reduce((x, y) => x + Number(y.d), 0);
      const one = c.k >= 25 && kd >= 3 * top && c.k / rounds >= 1.2, run = L.length === 5 && sk / 5 >= 18 && sk / Math.max(1, sd) >= 2.5 * top;
      if ((!one && !run) || this.checkNow(c.tg)) continue;
      if (this.sql.exec("SELECT 1 FROM cheat_reps WHERE tg_id = ? AND kind = 'stat' AND at > ? LIMIT 1", c.tg, now - 7 * DAY).toArray().length) continue;
      if (this.sql.exec("SELECT 1 FROM checks WHERE tg_id = ? AND verdict = 'clean' AND done_at > ? LIMIT 1", c.tg, now - CK.clean).toArray().length) continue;
      const text = one ? `Матч #${m.id}: ${c.k}/${c.a}/${c.d}, K/D ${kd.toFixed(2)} за ${rounds} раундов` : `Последние 5 матчей: K/D ${(sk / Math.max(1, sd)).toFixed(2)}, в среднем ${(sk / 5).toFixed(1)} убийств`;
      await this.repAdd(c.tg, 0, m.id, 'stat', text);
      await postSignal(this.env, this as unknown as DurableObjectStub<Hub>, c.tg, text, m.id);
    }
  }

  /** The admin panel: checks that go on, the last ones, and whom people complain about. */
  async checkList(): Promise<{ act: Check[]; past: Check[]; reps: { tg: number; nick: string; people: number; total: number; stat: string; at: number }[] }> {
    const reps = this.sql.exec(`SELECT r.tg_id, p.nick, COUNT(DISTINCT CASE WHEN r.kind = 'cheat' THEN r.by_id END) AS n, SUM(r.kind = 'cheat') AS t, MAX(CASE WHEN r.kind = 'stat' THEN r.note END) AS s, MAX(r.at) AS at FROM cheat_reps r JOIN players p ON p.tg_id = r.tg_id
      WHERE r.done = 0 AND r.at > ? GROUP BY r.tg_id ORDER BY n DESC, at DESC LIMIT 30`, Date.now() - 7 * DAY).toArray()
      .map((r) => ({ tg: Number(r.tg_id), nick: String(r.nick), people: Number(r.n), total: Number(r.t), stat: String(r.s ?? ''), at: Number(r.at) })).filter((r) => !this.isBanned(r.tg) && !this.checkNow(r.tg));
    return { act: this.checkRows("c.st != 'done' ORDER BY c.id DESC LIMIT 40"), past: this.checkRows("c.st = 'done' ORDER BY c.done_at DESC LIMIT 30"), reps };
  }
  /** Who runs checks: the Anti-Cheat role (admins if nobody has it). */
  async checkPeople(): Promise<{ tg: number; nick: string }[]> {
    const all = await this.staff(), g = all.filter((x) => x.role === 'anticheat' && !this.isBanned(x.id));
    return (g.length ? g : all.filter((x) => x.role === 'admin')).slice(0, 8).map((x) => ({ tg: x.id, nick: x.nick }));
  }
  /** One player by nick, WalkerX ID, Telegram id or @username (the /check command). */
  async checkFind(raw: string): Promise<number> {
    const q = String(raw || '').normalize('NFKC').trim().replace(/^[#@]/, '').toLowerCase().slice(0, 32);
    if (!q) return 0;
    const r = this.sql.exec("SELECT tg_id FROM players WHERE nick_key = ? OR gid_key = ? OR CAST(tg_id AS TEXT) = ? OR LOWER(COALESCE(tg_username, '')) = ? ORDER BY nick_key = ? DESC LIMIT 1", nickKey(q) || q, q, q, q, nickKey(q) || q).toArray()[0];
    return r ? Number(r.tg_id) : 0;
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

/** Version of the achievement pictures (design/assets/card/ach): bump it after drawing them again. */
const ACH_IMG_V = 4;

export interface Punishment { id: number; tg: number; type: string; reason: string; until: number | null; by: string; at: number; lifted: boolean; liftedBy: string }
export interface ActivePunish { ban: Punishment | null; mm: Punishment | null; warns: number; qw: number }
export interface Ticket { id: number; tg: number; nick: string; topic: string; match: number | null; status: string; at: number; updated: number; msgs: { staff: boolean; nick: string; text: string; at: number }[] }
export interface AdminRow { id: number; nick: string; gid: string; user: string; elo: number; played: number; role: string; banned: boolean; mmBan: boolean; online: boolean; av: boolean }
export interface Prefs { ntfMatch: boolean; ntfResult: boolean; ntfFriends: boolean; ntfNews: boolean; sound: boolean; vibro: boolean }
export const DEFAULT_PREFS: Prefs = { ntfMatch: true, ntfResult: true, ntfFriends: true, ntfNews: true, sound: true, vibro: true };

/** One player of an undone registration: what went back. */
/** A calibration match for other people's eyes: only won or lost. */
const hideMatch = (m: MatchHist): MatchHist => (m.cal ? { ...m, before: 0, after: Math.sign(m.after - m.before) } : m);
export interface UndoRow { tg: number; delta: number; coins: number; cal: boolean; played: number; took: string[] }
/** The registrars' clock: nobody took the match for 30 minutes, then 3 hours → a call; taken and silent for 20 minutes → a reminder, for 30 → the match is free again. */
function regStep(r: Record<string, SqlStorageValue>): { what: 'nobody' | 'warn' | 'free'; at: number } | null {
  const at = Number(r.updated_at), rem = Number(r.rem ?? 0), min = 60_000;
  if (r.status === 'new') return rem >= 2 ? null : { what: 'nobody', at: at + (rem ? 180 : 30) * min };
  return rem ? { what: 'free', at: at + 30 * min } : { what: 'warn', at: at + 20 * min };
}

export type MatchStatus = 'new' | 'taken' | 'reg' | 'side' | 'confirm' | 'done';

export interface MatchRowOut { id: number; map: string; lg: League; st: MatchSt; win: boolean; k: number; a: number; d: number; delta: number | null; cal: boolean; score: [number, number] | null; rt: number | null; at: number }
/** done: registered; wait: at the registrars; rej: my screenshot was turned down; live: being played; cancel: voted off; void: closed by the staff; noshot: nobody sent a screenshot. */
export type MatchSt = 'done' | 'wait' | 'rej' | 'live' | 'cancel' | 'void' | 'noshot';
/** The banner a player is seen with: an animated one only while Premium runs, else what he wore before it. */
export function wornBanner(p: Record<string, unknown>, r: Record<string, SqlStorageValue>): number {
  const b = typeof p.bEq === 'number' && Number.isInteger(p.bEq) ? p.bEq : -1;
  return b < AB || premOn(r) ? b : underOf(p);
}
/** The ordinary banner under it. */
const underOf = (p: Record<string, unknown>): number => { const b = Number(p.bEq), u = Number(p.pB); return Number.isInteger(b) && b < AB ? b : p.pB != null && Number.isInteger(u) && u < AB ? u : -1; };
export interface MapStat { m: string; n: number; w: number; k: number; d: number }
export interface MapSum { n: number; w: number; k: number; a: number; d: number; elo: number | null } // elo null = only calibration matches
export interface MapRowOut { id: number; side: string; win: boolean; k: number; a: number; d: number; delta: number | null; mvp: boolean; at: number }
/** The MVP of a registered match (cards.ts mvpOf); null = a test bot or no numbers. */
function mvpTg(roster: { key: string; tg: number | null }[], stats: Record<string, number[]>, rounds: number): number | null {
  const key = mvpOf(roster.flatMap((p) => { const st = stats[p.key]; return st ? [{ key: p.key, k: st[0], a: st[1], d: st[2] }] : []; }), rounds);
  return key === null ? null : roster.find((p) => p.key === key)?.tg ?? null;
}
export interface MatchSeat { k: string; nick: string; tag: string; tc: string; nc: string; av: boolean; cap: boolean; host: boolean; bot: boolean; kad: [number, number, number] | null; rt: number | null; elo: number | null; delta: number | null; cal: boolean; mvp: boolean; fEq: number; bEq: number; vs: string; bn: boolean; rep: 0 | 1 | 2 } // rep: 1 = can complain, 2 = already did
export interface MatchPage { id: number; map: string; lg: League; st: MatchSt; why: string; at: number; score: [number, number] | null; winner: 'ct' | 't' | ''; mine: 'ct' | 't' | ''; ct: MatchSeat[]; t: MatchSeat[]; send: boolean; rep: boolean }

export interface RosterPlayer {
  key: string; // Telegram id for real players, d1..d9 for demo players
  tg: number | null;
  nick: string;
  side: 'ct' | 't'; // side the player started on
  cap: boolean;
  host?: boolean; // only in mlog
  elo?: number; // demo players: their ELO from the app, for the level on the result card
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
  score: number[] | null; // [winners, losers]
  cancelled?: boolean; // voted off by the players
  closed?: boolean; // closed by the staff without ELO
  wait?: boolean; // its screenshot was turned down, a new one is awaited
  sender: number | null; // who sent the first screenshot
  lg: League;
}

function toCheck(r: Record<string, SqlStorageValue>): Check {
  const n = (v: unknown) => (v == null ? 0 : Number(v)), t = (v: unknown) => (v == null ? '' : String(v));
  return { id: n(r.id), tg: n(r.tg_id), nick: t(r.nick) || String(r.tg_id), gid: t(r.gid), user: t(r.tg_username), device: t(r.device), st: String(r.st) as CheckSt, by: n(r.by_id), byNick: t(r.by_nick), byUser: t(r.by_user), why: t(r.why), note: t(r.note), match: n(r.match_id),
    at: n(r.at), sent: n(r.sent_at), seen: n(r.seen_at), due: n(r.due), warned: !!n(r.warned), ready: n(r.ready_at), taker: n(r.taker), takerNick: t(r.taker_nick), takerUser: t(r.taker_user), link: t(r.link), callAt: n(r.call_at), later: n(r.later), ask: n(r.ask),
    joined: n(r.joined), chat: t(r.chat), msg: n(r.msg), proof: t(r.proof), ban: n(r.ban_id), nodm: !!n(r.nodm), verdict: t(r.verdict) as CheckVerdict | '', done: n(r.done_at), doneBy: t(r.done_by) };
}

function toMatch(r: Record<string, SqlStorageValue>): MatchRow {
  return {
    id: Number(r.id), chat: String(r.chat), topic: Number(r.topic), msg: Number(r.msg), caption: String(r.caption),
    roster: JSON.parse(String(r.roster)), map: String(r.map ?? ''), fileId: (r.file_id as string | null) ?? null,
    status: String(r.status) as MatchStatus, taker: r.taker == null ? null : Number(r.taker), takerName: String(r.taker_name ?? ''),
    tmplMsg: r.tmpl_msg == null ? null : Number(r.tmpl_msg), stats: r.stats ? JSON.parse(String(r.stats)) : null,
    winner: (r.winner as 'ct' | 't' | null) ?? null, score: r.score ? JSON.parse(String(r.score)) : null,
    cancelled: Number(r.cancelled ?? 0) === 1, closed: Number(r.cancelled ?? 0) === 2, wait: !!Number(r.fwait ?? 0), sender: r.sender == null ? null : Number(r.sender), lg: r.lg === 'q' ? 'q' : '',
  };
}

/** What the staff may change in an account. */
export const EDIT_NAME: Record<string, string> = { nick: 'Ник', gid: 'WalkerX ID', avatar: 'Аватарка' };
/** [winners, losers] from a match row. */
function scoreOf(v: unknown): [number, number] | null { try { const a = v ? JSON.parse(String(v)) : null; return Array.isArray(a) && a.length === 2 ? [Number(a[0]), Number(a[1])] : null; } catch { return null; } }
/** SQLite in a Durable Object takes at most 100 values in one query. */
function chunks<T>(a: T[], n = 90): T[][] { const out: T[][] = []; for (let i = 0; i < a.length; i += n) out.push(a.slice(i, i + n)); return out; }

function kdOf(k: number, d: number): string {
  if (!k && !d) return '—';
  return (k / Math.max(1, d)).toFixed(2);
}

/** What a session of the site keeps of the Telegram user. */
const siteUsr = (u: TgUser) => JSON.stringify({ id: u.id, first_name: u.first_name, last_name: u.last_name, username: u.username });

function tgName(u: TgUser): string {
  return [u.first_name, u.last_name].filter(Boolean).join(' ').slice(0, 64);
}
