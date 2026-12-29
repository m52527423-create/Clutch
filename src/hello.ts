// The welcome in the project's Discord: whoever joins gets the role «player clutch Faceit» and a picture in the channel «прив».
// The bot is not online, so it cannot be told about a join. Discord itself writes a line about every newcomer into the server's
// system channel: the bot makes «прив» that channel, looks there every POLL_MS (a cron of one minute with a loop inside), and
// puts its own post in place of Discord's line.
import { esc, fonts } from './cards';
import { P, dc, type DcFail, type DcServer } from './discord';

export const HELLO = { poll: 12_000, run: 50_000, draws: 35, line: 3, again: 86_400_000, tries: 6 };
/** Found by their names, so the owner has nothing to copy. */
const CHANNEL = 'прив', ROLE = 'player clutch faceit';
export const PLAY_URL = 'https://t.me/clutchfaceit_bot';

export interface HelloCfg { guild: string; ch: string; role: string; since: number }
export interface Join { msg: string; id: string; nick: string; av: string; at: number }
/** One line of the owner's checklist. */
export interface HelloCheck { ok: boolean; t: string }

interface Role { id: string; name: string; permissions: string; position: number }
interface Over { id: string; type: number; allow: string; deny: string }
interface Channel { id: string; name: string; type: number; permission_overwrites?: Over[] }
interface User { id: string; username: string; global_name?: string | null; avatar?: string | null; bot?: boolean }

const plain = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const best = <T extends { name: string }>(L: T[], want: string): T | undefined => L.find((x) => plain(x.name) === want) ?? L.find((x) => plain(x.name).startsWith(want)) ?? L.find((x) => plain(x.name).includes(want));

/** Looks at the server, puts right what the bot can put right itself, and says in words what is left for the owner. */
export async function helloSetup(token: string, srv: DcServer): Promise<{ ok: true; cfg: { guild: string; ch: string; role: string } | null; list: HelloCheck[]; rights: boolean } | DcFail> {
  const G = '/guilds/' + srv.guild, why = 'Clutch: приветствие новичков';
  const roles = await dc<Role[]>(token, 'GET', G + '/roles'); if (!roles.ok) return roles;
  const me = await dc<{ roles: string[] }>(token, 'GET', `${G}/members/${srv.bot}`); if (!me.ok) return me;
  const chans = await dc<Channel[]>(token, 'GET', G + '/channels'); if (!chans.ok) return chans;
  const g = await dc<{ system_channel_id: string | null; system_channel_flags: number; owner_id: string }>(token, 'GET', G); if (!g.ok) return g;
  const mine = roles.data.filter((r) => me.data.roles.includes(r.id)), every = roles.data.find((r) => r.id === srv.guild);
  const has = [every, ...mine].reduce((n, r) => n | BigInt(r?.permissions ?? 0), 0n), all = (has & P.admin) !== 0n, may = (p: bigint) => all || (has & p) === p;
  const NEED: [bigint, string][] = [[P.roles, 'роли'], [P.server, 'управление сервером'], [P.send, 'сообщения'], [P.files, 'файлы'], [P.history, 'история сообщений'], [P.clean, 'удаление сообщений']];
  const miss = NEED.filter(([p]) => !may(p)).map((x) => x[1]), list: HelloCheck[] = [];
  list.push(miss.length ? { ok: false, t: 'Боту не хватает прав: ' + miss.join(', ') } : { ok: true, t: 'Права у бота есть' });
  // the channel
  const ch = best(chans.data.filter((c) => c.type === 0 || c.type === 5), CHANNEL);
  list.push(ch ? { ok: true, t: `Канал #${ch.name}` } : { ok: false, t: 'Не вижу канал «прив». Если он закрытый, добавь бота в его права' });
  // the role: the bot gives only roles that stand under its own
  const role = best(roles.data.filter((r) => r.id !== srv.guild && !mine.includes(r)), ROLE);
  const top = mine.reduce<Role | null>((a, r) => (!a || r.position > a.position || (r.position === a.position && BigInt(r.id) < BigInt(a.id)) ? r : a), null);
  const under = !!role && !!top && (role.position < top.position || (role.position === top.position && BigInt(role.id) > BigInt(top.id)));
  list.push(!role ? { ok: false, t: 'Не вижу роль «player clutch Faceit»' } : !under ? { ok: false, t: `Роль бота стоит ниже роли «${role.name}». Настройки сервера → Роли: перетащи роль бота выше неё` } : { ok: true, t: `Роль «${role.name}»` });
  if (ch && !miss.length) {
    // a channel where nobody may write: the bot lets itself in
    const o = ch.permission_overwrites ?? [], want = P.view | P.send | P.files | P.embed | P.history | P.clean;
    let r = has; const put = (x?: Over) => { if (x) r = (r & ~BigInt(x.deny)) | BigInt(x.allow); };
    put(o.find((x) => x.id === srv.guild)); const R = o.filter((x) => mine.some((m) => m.id === x.id));
    put(R.length ? { id: '', type: 0, allow: String(R.reduce((n, x) => n | BigInt(x.allow), 0n)), deny: String(R.reduce((n, x) => n | BigInt(x.deny), 0n)) } : undefined); put(o.find((x) => x.id === srv.bot));
    if (!all && (r & want) !== want) { const w = await dc(token, 'PUT', `/channels/${ch.id}/permissions/${srv.bot}`, { type: 1, allow: String(want), deny: '0' }, why); if (!w.ok) { if (w.err !== 'no_rights') return w; list.push({ ok: false, t: `Бот не может писать в #${ch.name}. Добавь его в права канала` }); } }
    // Discord's own lines about newcomers go here
    if (g.data.system_channel_id !== ch.id || (g.data.system_channel_flags & 1)) {
      const w = await dc(token, 'PATCH', G, { system_channel_id: ch.id, system_channel_flags: g.data.system_channel_flags & ~1 }, why);
      if (!w.ok) { if (w.err !== 'no_rights') return w; list.push({ ok: false, t: 'Не получилось включить сообщения о новичках' }); }
    }
  }
  const good = list.every((x) => x.ok);
  return { ok: true, cfg: good && ch && role ? { guild: srv.guild, ch: ch.id, role: role.id } : null, list, rights: !miss.length };
}

export const avatarOf = (u: { id: string; avatar?: string | null }) => (u.avatar ? `https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.png?size=256` : `https://cdn.discordapp.com/embed/avatars/${(BigInt(u.id) >> 22n) % 6n}.png`);

/** Discord's lines about newcomers that are still in the channel (type 7), the oldest first. */
export async function newcomers(token: string, c: HelloCfg): Promise<{ ok: true; list: Join[] } | DcFail> {
  const r = await dc<{ id: string; type: number; timestamp: string; author: User }[]>(token, 'GET', `/channels/${c.ch}/messages?limit=30`);
  if (!r.ok) return r;
  return { ok: true, list: r.data.filter((m) => m.type === 7 && !m.author.bot && Date.parse(m.timestamp) >= c.since).map((m) => ({ msg: m.id, id: m.author.id, nick: (m.author.global_name || m.author.username).slice(0, 32), av: avatarOf(m.author), at: Date.parse(m.timestamp) })).reverse() };
}

export async function giveRole(token: string, c: HelloCfg, user: string): Promise<DcFail | null> {
  const r = await dc(token, 'PUT', `/guilds/${c.guild}/members/${user}/roles/${c.role}`, undefined, 'Clutch: новичок');
  return r.ok ? null : r;
}
export async function headCount(token: string, guild: string): Promise<number> {
  const r = await dc<{ approximate_member_count?: number }>(token, 'GET', `/guilds/${guild}?with_counts=true`);
  return r.ok ? Number(r.data.approximate_member_count ?? 0) : 0;
}

/** The post itself: a line with the mention, the picture, a button to the bot. `who` = a Discord id, '' = an example without a mention. */
export async function postHello(token: string, ch: string, who: string, nick: string, img: Uint8Array): Promise<DcFail | null> {
  const f = new FormData();
  f.append('payload_json', JSON.stringify({
    content: `${who ? `<@${who}>` : `**${nick.replace(/([\\*_~`|>])/g, '\\$1')}**`}, добро пожаловать в **Clutch Faceit**!`,
    allowed_mentions: { parse: [], users: who ? [who] : [] },
    attachments: [{ id: 0, filename: 'welcome.jpg', description: `${nick} теперь в Clutch Faceit` }],
    components: [{ type: 1, components: [{ type: 2, style: 5, label: 'Играть', url: PLAY_URL }] }],
  }));
  f.append('files[0]', new Blob([img as Uint8Array<ArrayBuffer>], { type: 'image/jpeg' }), 'welcome.jpg');
  const r = await dc(token, 'POST', `/channels/${ch}/messages`, f);
  return r.ok ? null : r;
}
export async function dropLine(token: string, ch: string, msg: string): Promise<void> { await dc(token, 'DELETE', `/channels/${ch}/messages/${msg}`, undefined, 'Clutch: вместо неё своё приветствие'); }

/* ---------- the picture (the owner's choice of 29.12: our own dark ground with embers) ---------- */
export const HELLO_SIZE = { width: 1200, height: 520, scale: 1 };
const W = HELLO_SIZE.width, H = HELLO_SIZE.height;
/** The width of a nick in Exo 900 italic, in ems; signs the font lacks (kanji, emoji) are full width. */
const ems = (s: string) => [...s].reduce((n, c) => n + (/[\u2E80-\uFFEF]|\p{Extended_Pictographic}/u.test(c) ? 1.06 : /[MWМШЩЖЮФЫ@]/.test(c) ? 0.9 : /[ilI1jt.,'|!:;]/.test(c) ? 0.38 : /[A-ZА-ЯЁ0-9]/.test(c) ? 0.7 : 0.6), 0);
function embers(seed: number): string {
  let s = (seed % 2147483646) + 1, o = '';
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 46; i++) {
    const x = r() * W, y = H - r() * r() * H * 0.95, z = 2 + r() * 4;
    o += `<i class="a" style="left:${x.toFixed(0)}px;top:${y.toFixed(0)}px;width:${z.toFixed(1)}px;height:${(z * (1 + r() * 2.6)).toFixed(1)}px;border-radius:4px;background:#FF9A4A;opacity:${(0.35 + r() * 0.6).toFixed(2)};transform:rotate(${(r() * 40 - 20).toFixed(0)}deg);box-shadow:0 0 12px 2px rgba(255,110,30,.55)"></i>`;
  }
  return o;
}
export function helloCard(base: string, p: { nick: string; av: string; n: number; seed: number } | null): string {
  const nick = p ? p.nick : 'Новый игрок', size = Math.min(112, Math.floor(1080 / ems(nick)));
  const face = p
    ? `<img src="${esc(p.av)}" alt="" style="width:196px;height:196px;border-radius:24px;object-fit:cover;display:block;border:5px solid #fff;background:#0B0B0C;box-shadow:0 18px 60px rgba(0,0,0,.65)">`
    : `<img src="${base}card/logo-w.png" alt="" style="width:210px;height:210px;display:block;margin:-7px 0">`;
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${fonts(base)}*{box-sizing:border-box;margin:0;padding:0}html,body{width:${W}px;height:${H}px;overflow:hidden;background:#0B0A0A}body{font-family:'ExoL','ExoC','Noto Sans CJK JP','Noto Color Emoji',sans-serif;color:#fff;position:relative;-webkit-font-smoothing:antialiased}.a{position:absolute}</style></head><body>
<div class="a" style="inset:0;background:radial-gradient(ellipse 74% 92% at 50% 118%,#FF5A10 0,rgba(214,66,8,.62) 34%,rgba(90,28,6,.34) 62%,transparent 84%),#0B0A0A"></div><img class="a" src="${base}card/logo-w.png" alt="" style="left:50%;top:-150px;width:820px;margin-left:-410px;opacity:.055">${embers(p ? p.seed : 77)}
<div class="a" style="left:0;right:0;top:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center">${face}<div style="margin-top:20px;font-weight:900;font-style:italic;font-size:${size}px;line-height:1.08;letter-spacing:-.02em;white-space:nowrap">${esc(nick)}</div><div style="font-size:32px;font-weight:600;margin-top:8px;color:rgba(255,255,255,.92)">${p ? 'теперь в Clutch Faceit' + (p.n ? `, №${p.n}` : '') : 'теперь в Clutch Faceit'}</div></div></body></html>`;
}
