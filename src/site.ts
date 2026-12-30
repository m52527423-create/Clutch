// The site in an ordinary browser (31.12, the owner: a PC version with two ways in). Telegram: the browser shows a link and a QR to
// t.me/<bot>?start=login_<id> and a number; the bot shows three numbers and the player taps his (so a link sent by a stranger gives him
// nothing). Or WalkerX ID and a password, which is set from inside (Telegram or the site). A session is a cookie the page's scripts
// cannot read; the Hub keeps the list (tables site_*), so «Выйти везде» works at once. In Telegram nothing changes: initData goes first.
import type { Env } from './worker';
import type { Hub } from './hub';
import type { CbQuery } from './matchreg';
import { botApi, checkInitData, type TgUser } from './telegram';
import { appUrl, dm, em, esc } from './botui';

type HubStub = DurableObjectStub<Hub>;
export const SITE = {
  wait: 5 * 60_000, // a login waits so long for the answer in the bot
  days: 30, // a session lives so long after the last visit
  sess: 10, // so many devices at once: the oldest goes
  passMin: 8, passMax: 64,
  tries: 5, lock: 15 * 60_000, // wrong passwords in a row for one ID, and the pause
  ipTries: 20, ipWin: 60 * 60_000, // wrong passwords from one address
  perMin: 90, // password checks a minute for everybody together
  fresh: 15 * 60_000, // after a login through Telegram the old password is not asked
  iter: 100_000, // PBKDF2, the most Workers allow
};
export interface SiteMeta { ua: string; place: string }
export interface SiteUser { user: TgUser; sid: string; via: 't' | 'p'; at: number }

const enc = new TextEncoder();
const b64u = (b: Uint8Array) => btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export const rnd = (n: number) => b64u(crypto.getRandomValues(new Uint8Array(n)));
const same = (a: string, b: string) => { if (a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; };

async function sign(token: string, data: string): Promise<string> {
  const k = await crypto.subtle.importKey('raw', enc.encode('clutch-site:' + token), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64u(new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode(data))));
}
/** The password as it is stored: first mixed with a key that is not in the database, then PBKDF2 with a salt of its own. Runs in the Hub. */
export async function passHash(token: string, salt: string, pass: string): Promise<string> {
  const pep = await sign(token, 'pw:' + pass.normalize('NFC'));
  const k = await crypto.subtle.importKey('raw', enc.encode(pep), 'PBKDF2', false, ['deriveBits']);
  return b64u(new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: SITE.iter }, k, 256)));
}
export const passSame = same;
const WEAK = ['12345678', '123456789', '1234567890', 'qwertyui', 'qwerty123', 'qwertyuiop', 'password', 'password1', '11111111', '00000000', 'йцукенгш', '87654321', 'standoff2', 'walkerx1'];
/** '' = fine, otherwise the error. */
export function passBad(pass: unknown, gid: string, nick: string): string {
  if (typeof pass !== 'string' || pass.length < SITE.passMin || pass.length > SITE.passMax) return 'pass_len';
  const p = pass.toLowerCase();
  return WEAK.includes(p) || /^(.)\1+$/.test(p) || p === gid.toLowerCase() || p === nick.toLowerCase() ? 'pass_weak' : '';
}

/* ---------- the cookie ---------- */
const cookieName = (url: URL) => (url.protocol === 'https:' ? '__Host-cl' : 'cl_dev');
export async function cookieOf(token: string, url: URL, sid: string): Promise<string> {
  return `${cookieName(url)}=${sid}.${await sign(token, 'sid:' + sid)}; Path=/; Max-Age=${SITE.days * 86400}; HttpOnly; SameSite=Lax${url.protocol === 'https:' ? '; Secure' : ''}`;
}
export const noCookie = (url: URL) => `${cookieName(url)}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax${url.protocol === 'https:' ? '; Secure' : ''}`;
async function sidOf(req: Request, url: URL, token: string): Promise<string> {
  const m = (req.headers.get('Cookie') || '').split(/;\s*/).find((x) => x.startsWith(cookieName(url) + '=')), v = m ? m.slice(m.indexOf('=') + 1) : '', i = v.lastIndexOf('.');
  if (i < 10) return '';
  const sid = v.slice(0, i);
  return same(v.slice(i + 1), await sign(token, 'sid:' + sid)) ? sid : '';
}

// Every request asks who it is; the answer is kept here for half a minute, so the Hub is asked once.
const seen = new Map<string, { at: number; u: SiteUser | null }>();
export const forget = (sid?: string) => { if (sid) seen.delete(sid); else seen.clear(); };

/** Another site cannot act for the player: the cookie does not travel (SameSite), and a change needs our own header and our own origin. */
function own(req: Request, url: URL, ws: boolean): boolean {
  const o = req.headers.get('Origin');
  if (ws) return o === url.origin;
  if (req.method === 'GET' || req.method === 'HEAD') return true;
  return req.headers.get('X-Site') === '1' && (!o || o === url.origin);
}
/** Telegram's data first, then the site's session. */
export async function whoIs(req: Request, env: Env, url: URL, h: () => HubStub, init: string, ws = false): Promise<{ user: TgUser; site: SiteUser | null } | null> {
  if (init) { const u = await checkInitData(init, env.BOT_TOKEN!); return u ? { user: u, site: null } : null; }
  if (!own(req, url, ws)) return null;
  const sid = await sidOf(req, url, env.BOT_TOKEN!);
  if (!sid) return null;
  const now = Date.now(), k = seen.get(sid);
  let u = k && now - k.at < 30_000 ? k.u : undefined;
  if (u === undefined) { u = await h().siteUser(sid); if (seen.size > 2000) seen.clear(); seen.set(sid, { at: now, u }); }
  return u ? { user: u.user, site: u } : null;
}

/** «Chrome, Windows» and «Рига, LV»: what the player sees about a login. */
export function metaOf(req: Request): SiteMeta {
  const a = req.headers.get('User-Agent') || '', cf = (req as { cf?: { city?: string; country?: string } }).cf;
  const b = /YaBrowser/.test(a) ? 'Яндекс Браузер' : /Edg\//.test(a) ? 'Edge' : /OPR\/|Opera/.test(a) ? 'Opera' : /Firefox\//.test(a) ? 'Firefox' : /Chrome\//.test(a) ? 'Chrome' : /Safari\//.test(a) ? 'Safari' : 'Браузер';
  const o = /Windows/.test(a) ? 'Windows' : /Android/.test(a) ? 'Android' : /iPhone|iPad/.test(a) ? 'iOS' : /Mac OS/.test(a) ? 'macOS' : /Linux|CrOS/.test(a) ? 'Linux' : '';
  return { ua: o ? `${b}, ${o}` : b, place: [cf?.city, cf?.country].filter(Boolean).join(', ').slice(0, 60) };
}

/* ---------- the bot ---------- */
const where = (m: SiteMeta) => `💻 ${esc(m.ua)}${m.place ? `\n📍 ${esc(m.place)}` : ''}`;
/** /start login_<id>: which of three numbers stands on the site? */
export async function loginStart(env: Env, h: HubStub, host: string, from: TgUser, id: string): Promise<void> {
  const r = await h.siteLook(id, from);
  if (!r) { await dm(env.BOT_TOKEN!, host, from.id, `${em('hourglass')} Эта ссылка для входа уже не действует. Обнови страницу сайта и попробуй ещё раз.`); return; }
  await botApi(env.BOT_TOKEN!, 'sendMessage', {
    chat_id: from.id, parse_mode: 'HTML',
    text: `<blockquote>${em('shield')} <b>ВХОД НА САЙТ</b></blockquote>\n${where(r)}\n\nНажми число, которое видишь на сайте. Если сайт открывал не ты, жми «Это не я».`,
    reply_markup: { inline_keyboard: [r.nums.map((n) => ({ text: String(n), callback_data: `sl:${n}:${id}` })), [{ text: 'Это не я', callback_data: `sl:0:${id}` }]] },
  });
}
export async function onLoginButton(env: Env, h: HubStub, cb: CbQuery): Promise<void> {
  const token = env.BOT_TOKEN!, d = String(cb.data);
  const say = (text: string, show_alert = false) => botApi(token, 'answerCallbackQuery', { callback_query_id: cb.id, text, show_alert });
  const over = (text: string, kb?: unknown[]) => (cb.message ? botApi(token, 'editMessageText', { chat_id: cb.message.chat.id, message_id: cb.message.message_id, text, parse_mode: 'HTML', reply_markup: { inline_keyboard: kb ? [kb] : [] } }) : null);
  if (d === 'so:all') {
    await h.siteOutAll(cb.from.id, ''); forget();
    await say('Готово'); await over(`${em('yes')} Все сеансы на сайте закрыты. Если пароль мог узнать кто-то ещё, поменяй его: сайт или приложение, «Вход на сайт».`);
    return;
  }
  const m = /^sl:(\d{1,2}):([A-Za-z0-9_-]{16,40})$/.exec(d);
  if (!m) { await say('Кнопка устарела'); return; }
  const r = await h.siteAnswer(m[2], cb.from as TgUser, Number(m[1]));
  if (r === 'ok') { await say('Вход выполнен'); await over(`${em('yes')} <b>Ты вошёл на сайт.</b> Вернись в браузер, страница откроется сама.\n\nНе ты? Закрой все сеансы кнопкой ниже.`, [{ text: 'Выйти везде', callback_data: 'so:all' }]); }
  else if (r === 'no') { await say('Вход отклонён'); await over(`${em('no')} Вход отклонён. Никто не вошёл в твой аккаунт.`); }
  else if (r === 'wrong') { await say('Не то число', true); await over(`${em('no')} Не то число, вход отклонён. Обнови страницу сайта и попробуй ещё раз.`); }
  else { await say('Ссылка уже не действует', true); await over(`${em('hourglass')} Эта ссылка для входа уже не действует. Обнови страницу сайта.`); }
}
/** A login with the password, a new password, somebody guessing it: the player is told at once. */
export async function siteNote(env: Env, tg: number, what: 'in' | 'pass' | 'guess', m: SiteMeta): Promise<void> {
  const T = {
    in: `<blockquote>${em('shield')} <b>ВХОД НА САЙТ ПО ПАРОЛЮ</b></blockquote>\n${where(m)}\n\nНе ты? Нажми «Выйти везде» и поменяй пароль.`,
    pass: `<blockquote>${em('shield')} <b>ПАРОЛЬ ДЛЯ САЙТА ИЗМЕНЁН</b></blockquote>\n${where(m)}\n\nНа других устройствах сайт попросит войти заново. Не ты? Нажми «Выйти везде» и задай новый пароль в приложении.`,
    guess: `<blockquote>${em('warn')} <b>КТО-ТО ПОДБИРАЕТ ПАРОЛЬ</b></blockquote>\n${where(m)}\n\nПять раз подряд ввели неверный пароль от твоего аккаунта. Вход по паролю закрыт на 15 минут, через Telegram войти можно.`,
  };
  await botApi(env.BOT_TOKEN!, 'sendMessage', { chat_id: tg, text: T[what], parse_mode: 'HTML', reply_markup: { inline_keyboard: [[{ text: 'Выйти везде', callback_data: 'so:all' }]] } });
}
export const siteUrl = (host: string) => appUrl(host).replace(/\?.*$/, '');
