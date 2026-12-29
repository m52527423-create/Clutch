// Team voice channels in the project's Discord for matches of the Qual League.
// No bot is online anywhere: the Hub asks Discord's HTTP API when a room opens (one hidden channel + one role + one
// invite per team) and takes everything down after the match. The invite itself gives the role, also to somebody who is
// already on the server, and the role opens the channel, so no Discord account has to be linked to a profile.
import { em } from './botui';

const API = 'https://discord.com/api/v10';
/** Telegram-side texts and the app use the team's name, Discord shows it in the channel list. */
export const SIDE = { A: 'Спецназ', B: 'Террористы' } as const;
export type Side = keyof typeof SIDE;
/** hid = only the team sees its channel (role by the invite), open = everybody on the server sees it, off = no voice. */
export type VoiceMode = 'hid' | 'open' | 'off';
export const VOICE = {
  seats: 5, uses: 10, invSec: 4 * 3600,
  keep: 15 * 60_000, // a voice goes 15 minutes after the match is over
  test: 10 * 60_000,
  back: [2_000, 4_000, 8_000, 15_000, 30_000, 60_000, 90_000], // pauses between the tries when Discord does not answer
  killTries: 30,
};
const P = { invite: 1n, view: 1n << 10n, stream: 1n << 9n, connect: 1n << 20n, speak: 1n << 21n, vad: 1n << 25n };

export interface VoiceTeam { n: number; role?: string; ch?: string; url?: string }
export interface VoiceData { mode: 'hid' | 'open'; A?: VoiceTeam; B?: VoiceTeam; test?: number }
export interface DcServer { bot: string; guild: string; name: string; cat?: string }
export type DcFail = { ok: false; err: string; wait?: number };
type Got<T> = { ok: true; data: T } | DcFail;

/** What went wrong, in words for the owner. */
export const DC_ERR: Record<string, string> = {
  no_token: 'В Cloudflare нет секрета DISCORD_TOKEN',
  bad_token: 'Discord не принял токен. Сделай Reset Token и обнови DISCORD_TOKEN в Cloudflare',
  no_guild: 'Бот не добавлен ни на один сервер Discord',
  many_guilds: 'Бот стоит на нескольких серверах, выбери нужный',
  no_rights: 'Боту не хватает прав в Discord: управление каналами, управление ролями, создание приглашений',
  limit: 'На сервере Discord кончилось место для каналов или ролей',
  blocked: 'Discord временно не принимает запросы с нашего сервера',
  rate: 'Discord просит подождать: слишком много запросов',
  net: 'Discord не ответил',
};
/** Waiting does not help with these: the owner has to do something. */
const FATAL = ['no_token', 'bad_token', 'no_guild', 'many_guilds', 'no_rights', 'limit'];
export const fatal = (err: string) => FATAL.includes(err);

async function dc<T>(token: string, method: string, path: string, body?: unknown, why?: string): Promise<Got<T>> {
  let r: Response;
  try {
    r = await fetch(API + path, {
      method, signal: AbortSignal.timeout(10_000),
      headers: { Authorization: 'Bot ' + token, 'User-Agent': 'DiscordBot (https://clutchfaceit.com, 1.0)', ...(body === undefined ? {} : { 'Content-Type': 'application/json' }), ...(why ? { 'X-Audit-Log-Reason': encodeURIComponent(why) } : {}) },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch { return { ok: false, err: 'net' }; }
  if (r.status === 204) return { ok: true, data: undefined as T };
  let j: { code?: number; retry_after?: number; errors?: Record<string, unknown> } | null = null;
  try { j = await r.json(); } catch { /* an HTML page of Cloudflare: the shared address is blocked for a while */ }
  if (r.ok && j) return { ok: true, data: j as T };
  const code = Number(j?.code ?? 0);
  console.warn('discord', method, path.replace(/\d{6,}/g, '#'), r.status, code || (j ? '' : 'not json'));
  if (r.status === 429) return j ? { ok: false, err: 'rate', wait: Math.ceil(Number(j.retry_after ?? r.headers.get('Retry-After') ?? 5) * 1000) } : { ok: false, err: 'blocked', wait: 30_000 };
  if (!j) return { ok: false, err: r.status === 403 ? 'blocked' : 'net' };
  if (r.status === 401) return { ok: false, err: 'bad_token' };
  if (r.status === 404 || code === 10003 || code === 10011 || code === 10004) return { ok: false, err: 'gone' };
  if (code === 30013 || code === 30005 || code === 30016) return { ok: false, err: 'limit' };
  if (code === 50001 || code === 50013 || r.status === 403) return { ok: false, err: 'no_rights' };
  if (r.status === 400 && j.errors && 'parent_id' in j.errors) return { ok: false, err: 'parent' };
  return { ok: false, err: r.status >= 500 ? 'net' : 'refused' };
}

/** Who the bot is and where it stands. `want` = the server the owner picked, when there are several. */
export async function findServer(token: string, want = ''): Promise<{ ok: true; srv: DcServer | null; all: { id: string; name: string }[] } | DcFail> {
  const me = await dc<{ id: string }>(token, 'GET', '/users/@me');
  if (!me.ok) return me;
  const gs = await dc<{ id: string; name: string }[]>(token, 'GET', '/users/@me/guilds');
  if (!gs.ok) return gs;
  const all = gs.data.map((g) => ({ id: String(g.id), name: String(g.name) }));
  const g = all.find((x) => x.id === want) ?? (all.length === 1 ? all[0] : null);
  return { ok: true, srv: g ? { bot: String(me.data.id), guild: g.id, name: g.name } : null, all };
}

async function category(token: string, srv: DcServer): Promise<DcFail | null> {
  if (srv.cat) return null;
  const r = await dc<{ id: string }>(token, 'POST', `/guilds/${srv.guild}/channels`, { name: 'QUAL · войсы матчей', type: 4 }, 'Clutch: войсы матчей');
  if (!r.ok) return r;
  srv.cat = String(r.data.id);
  return null;
}

/** Makes what is still missing for one team; `save` is called after every step, so a retry goes on where it stopped. */
async function makeTeam(token: string, srv: DcServer, d: VoiceData, t: VoiceTeam, name: string, icon: string, save: () => void): Promise<DcFail | null> {
  const why = 'Clutch: ' + name;
  if (d.mode === 'hid' && !t.role && !t.ch) {
    const r = await dc<{ id: string }>(token, 'POST', `/guilds/${srv.guild}/roles`, { name, permissions: '0', hoist: false, mentionable: false }, why);
    if (r.ok) { t.role = String(r.data.id); save(); }
    else if (r.err === 'rate' && (r.wait ?? 0) > 60_000) d.mode = 'open'; // Discord's daily limit of new roles: this match gets an open channel
    else return r;
  }
  if (!t.ch) {
    const body = {
      name: `${icon} ${name}`, type: 2, user_limit: VOICE.seats, parent_id: srv.cat,
      ...(t.role ? { permission_overwrites: [
        { id: srv.guild, type: 0, deny: String(P.view | P.connect) },
        { id: t.role, type: 0, allow: String(P.view | P.connect | P.speak | P.vad | P.stream) },
        { id: srv.bot, type: 1, allow: String(P.view | P.connect | P.invite) }, // or the bot itself could not make the invite
      ] } : {}),
    };
    const r = await dc<{ id: string }>(token, 'POST', `/guilds/${srv.guild}/channels`, body, why);
    if (!r.ok) return r;
    t.ch = String(r.data.id); save();
  }
  if (!t.url) {
    const r = await dc<{ code: string }>(token, 'POST', `/channels/${t.ch}/invites`, { max_age: VOICE.invSec, max_uses: VOICE.uses, unique: true, ...(t.role ? { role_ids: [t.role] } : {}) }, why);
    if (!r.ok) { if (r.err === 'gone') { t.ch = undefined; save(); } return r; }
    t.url = 'https://discord.gg/' + r.data.code; save();
  }
  return null;
}

/** Both teams of a match (or the one channel of a test). null = everything is there. */
export async function makeVoice(token: string, srv: DcServer, no: number, d: VoiceData, save: () => void): Promise<DcFail | null> {
  for (const s of ['A', 'B'] as Side[]) {
    const t = d[s];
    if (!t || t.url) continue;
    const name = d.test ? 'Проверка войса' : `Матч #${no} · ${SIDE[s]}`;
    for (let again = 0; ; again++) {
      const c = await category(token, srv); save();
      if (c) return c;
      const r = await makeTeam(token, srv, d, t, name, s === 'A' ? '🔵' : '🔴', save);
      if (!r) break;
      // the category was deleted by hand or is full (50 channels): a new one, once
      if (r.err === 'parent' && !again) { srv.cat = undefined; continue; }
      return r.err === 'parent' ? { ok: false, err: 'limit' } : r;
    }
  }
  return null;
}

/** Takes the channels and roles down; what is gone already counts as done. */
export async function dropVoice(token: string, srv: DcServer | null, d: VoiceData, save: () => void): Promise<DcFail | null> {
  for (const s of ['A', 'B'] as Side[]) {
    const t = d[s];
    if (!t) continue;
    if (t.ch) { const r = await dc(token, 'DELETE', '/channels/' + t.ch); if (!r.ok && r.err !== 'gone') return r; t.ch = t.url = undefined; save(); }
    if (t.role && srv) { const r = await dc(token, 'DELETE', `/guilds/${srv.guild}/roles/${t.role}`); if (!r.ok && r.err !== 'gone') return r; t.role = undefined; save(); }
  }
  return null;
}

/** The bot's message with the link of one's own team. */
export function voiceText(no: number, side: Side): string {
  return `<blockquote>${em('support')} <b>ВОЙС КОМАНДЫ · МАТЧ #${no}</b></blockquote>\n` +
    `Канал в Discord для команды «${SIDE[side]}» готов. Заходи, пока собирается лобби.\n\n` +
    `Ссылка только для твоей команды, не кидай её соперникам.`;
}
