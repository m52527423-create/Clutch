// Discord's HTTP API for the project's bot (voice.ts, hello.ts). Nothing of ours is online there: the server only asks.
export const API = 'https://discord.com/api/v10';
export const P = { invite: 1n, channels: 1n << 4n, server: 1n << 5n, view: 1n << 10n, stream: 1n << 9n, send: 1n << 11n, clean: 1n << 13n, embed: 1n << 14n, files: 1n << 15n, history: 1n << 16n, connect: 1n << 20n, speak: 1n << 21n, vad: 1n << 25n, roles: 1n << 28n, admin: 1n << 3n };
/** Everything the bot asks for when it is added (or added again to get more). */
export const BOT_RIGHTS = P.invite | P.channels | P.server | P.view | P.stream | P.send | P.clean | P.embed | P.files | P.history | P.connect | P.speak | P.vad | P.roles;
export const addLink = (bot: string) => `https://discord.com/oauth2/authorize?client_id=${bot}&scope=bot&permissions=${BOT_RIGHTS}`;
export interface DcServer { bot: string; guild: string; name: string; cat?: string }
export type DcFail = { ok: false; err: string; wait?: number };
export type Got<T> = { ok: true; data: T } | DcFail;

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

export async function dc<T>(token: string, method: string, path: string, body?: unknown, why?: string): Promise<Got<T>> {
  let r: Response;
  try {
    r = await fetch(API + path, {
      method, signal: AbortSignal.timeout(10_000),
      headers: { Authorization: 'Bot ' + token, 'User-Agent': 'DiscordBot (https://clutchfaceit.com, 1.0)', ...(body === undefined || body instanceof FormData ? {} : { 'Content-Type': 'application/json' }), ...(why ? { 'X-Audit-Log-Reason': encodeURIComponent(why) } : {}) },
      body: body === undefined ? undefined : body instanceof FormData ? body : JSON.stringify(body),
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
  if (r.status === 404 || code === 10003 || code === 10011 || code === 10004 || code === 10007) return { ok: false, err: 'gone' };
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
