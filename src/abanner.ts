// Animated banners (28.12, the owner: only with Premium, the player's own GIF or video, worn at once, the staff can take it off).
// The app cuts and squeezes the file on the phone (web/src/anim.js) and sends an animated WebP made of whole opaque VP8 pictures, 4:1.
// Here it is checked piece by piece and written again from those pictures alone, so nothing else in the file is kept or served.
// A worn one is the banner number AB + id: lists show the still picture (/api/bn/<id>s), the big places the moving one (/api/bn/<id>).
import type { Env } from './worker';
import type { Hub } from './hub';
import type { CbQuery } from './matchreg';
import { botApi, botApiForm } from './telegram';
import { dm, em, esc } from './botui';
import { actor, head, staffTopic, who } from './staff';

type HubStub = DurableObjectStub<Hub>;

export const AB = 1000;
export const AB_MAX = 1_400_000; // a row of the database holds 2 MB
export const AB_MINI = 320_000; // the light copy for lists, sent right after the banner itself
export const AB_DAY = 6; // uploads a day
export const AB_PAUSE = 24 * 3600_000; // no uploads after the staff took one off
const N_MAX = 100, MS_MAX = 8000, W_MIN = 320, W_MAX = 1000;

export interface Anim { w: number; h: number; ms: number; frames: { vp8: Uint8Array; ms: number }[] }

const tag = (b: Uint8Array, i: number) => String.fromCharCode(b[i], b[i + 1], b[i + 2], b[i + 3]);
const u24 = (b: Uint8Array, i: number) => b[i] | (b[i + 1] << 8) | (b[i + 2] << 16);
const u32 = (b: Uint8Array, i: number) => (b[i] | (b[i + 1] << 8) | (b[i + 2] << 16)) + b[i + 3] * 0x1000000;

/** The body of an upload: the banner and, after it, its light copy (null = an old app sent none). */
export function readUpload(b: Uint8Array, min = 2): { big: Anim; mini: Anim | null } | null {
  const n = b.length > 60 ? u32(b, 4) + 8 : 0, big = n > 0 && n <= b.length ? readAnim(b.subarray(0, n), min) : null, rest = b.subarray(n);
  if (!big) return null;
  if (!rest.length) return { big, mini: null };
  const mini = rest.length <= AB_MINI ? readAnim(rest, min) : null;
  return mini && mini.w <= 480 && Math.abs(mini.ms - big.ms) < 400 ? { big, mini } : null;
}

/** Reads our own kind of animated WebP; null = anything else. min = 1 lets a still picture through (a clan's banner). */
export function readAnim(b: Uint8Array, min = 2): Anim | null {
  if (b.length < 60 || b.length > AB_MAX || tag(b, 0) !== 'RIFF' || tag(b, 8) !== 'WEBP' || tag(b, 12) !== 'VP8X') return null;
  const end = Math.min(b.length, u32(b, 4) + 8), w = u24(b, 24) + 1, h = u24(b, 27) + 1;
  if (!(b[20] & 2) || w < W_MIN || w > W_MAX || Math.abs(w / h - 4) > 0.06) return null;
  const frames: Anim['frames'] = []; let ms = 0;
  for (let i = 30; i + 8 <= end;) {
    const t = tag(b, i), n = u32(b, i + 4), s = i + 8;
    if (s + n > end) return null;
    if (t === 'ANMF') {
      if (n < 34 || u24(b, s) || u24(b, s + 3) || u24(b, s + 6) + 1 !== w || u24(b, s + 9) + 1 !== h || tag(b, s + 16) !== 'VP8 ') return null;
      const len = u32(b, s + 20), v = s + 24, d = u24(b, s + 12);
      if (v + len > s + n || len < 12 || d < 20 || d > 3000) return null;
      if (b[v] & 1 || b[v + 3] !== 0x9d || b[v + 4] !== 0x01 || b[v + 5] !== 0x2a || ((b[v + 6] | (b[v + 7] << 8)) & 0x3fff) !== w || ((b[v + 8] | (b[v + 9] << 8)) & 0x3fff) !== h) return null; // a whole picture of this size
      frames.push({ vp8: b.slice(v, v + len), ms: d }); ms += d;
    } else if (t !== 'ANIM') return null;
    i = s + n + (n & 1);
  }
  return frames.length >= min && frames.length <= N_MAX && ms <= MS_MAX ? { w, h, ms, frames } : null;
}

function riff(parts: { t: string; d: Uint8Array }[]): Uint8Array {
  const size = parts.reduce((a, p) => a + 8 + p.d.length + (p.d.length & 1), 4), o = new Uint8Array(size + 8), v = new DataView(o.buffer);
  const put = (i: number, s: string) => { for (let k = 0; k < 4; k++) o[i + k] = s.charCodeAt(k); };
  put(0, 'RIFF'); v.setUint32(4, size, true); put(8, 'WEBP'); let i = 12;
  for (const p of parts) { put(i, p.t); v.setUint32(i + 4, p.d.length, true); o.set(p.d, i + 8); i += 8 + p.d.length + (p.d.length & 1); }
  return o;
}
const w24 = (o: Uint8Array, i: number, n: number) => { o[i] = n & 255; o[i + 1] = (n >> 8) & 255; o[i + 2] = (n >> 16) & 255; };

/** One picture of it as an ordinary WebP. */
export const stillOf = (vp8: Uint8Array): Uint8Array => riff([{ t: 'VP8 ', d: vp8 }]);

export function writeAnim(a: Anim): Uint8Array {
  const x = new Uint8Array(10); x[0] = 2; w24(x, 4, a.w - 1); w24(x, 7, a.h - 1);
  return riff([{ t: 'VP8X', d: x }, { t: 'ANIM', d: new Uint8Array(6) }, ...a.frames.map((f) => {
    const d = new Uint8Array(24 + f.vp8.length + (f.vp8.length & 1));
    w24(d, 6, a.w - 1); w24(d, 9, a.h - 1); w24(d, 12, f.ms); d[15] = 2; // the picture replaces the one before it
    d.set([0x56, 0x50, 0x38, 0x20], 16); new DataView(d.buffer).setUint32(20, f.vp8.length, true); d.set(f.vp8, 24);
    return { t: 'ANMF', d };
  })]);
}

/** What is kept of an upload: one picture as a picture, more of them as a film. */
export const packOf = (a: Anim): Uint8Array => (a.frames.length > 1 ? writeAnim(a) : stillOf(a.frames[0].vp8));

/** The picture that stands for it where nothing moves: the fullest one (a video often starts or ends dark). */
export const coverOf = (a: Anim): Uint8Array => stillOf(a.frames.reduce((x, f) => (f.vp8.length > x.vp8.length ? f : x)).vp8);

/** Address of a banner's picture for the group cards. */
export const bannerUrl = (host: string, i: number) => (i >= AB ? `https://${host}/api/bn/${i - AB}s` : `https://${host}/img/banner${i}.webp`);

/* ---------- the staff: every new banner goes to «Логи» with eight pictures of it and the button «Снять» ---------- */

/** tg < 0 = the banner of the clan number -tg, nick = its name, by = who has put it. ms 0 = a still picture. */
export interface BannerJob { id: number; tg: number; nick: string; user: string | null; ms: number; again: boolean; by?: { nick: string; tg: number; user: string | null } }
export const SHEET = { width: 1000, height: 600, scale: 1.2 }; // eight pictures of the banner, four of its light copy under them

export function sheetHtml(host: string, id: number, still = false): string {
  const pic = (w: string, h: number) => `<img src="https://${host}/api/bn/${id}${w}" style="height:${h}px">`;
  const L = still ? `<div>${pic('', 245)}</div><div style="margin-top:10px;width:480px">${pic('m', 120)}</div>`
    : `<div style="grid-template-columns:1fr 1fr">${Array.from({ length: 8 }, (_, k) => pic('f' + k, 120)).join('')}</div><div style="grid-template-columns:repeat(4,1fr);margin-top:10px">${Array.from({ length: 4 }, (_, k) => pic('g' + k, 60)).join('')}</div>`;
  return `<!doctype html><html><body style="margin:0;width:${SHEET.width}px;height:${SHEET.height}px;background:#0B0B0C;padding:10px;box-sizing:border-box"><style>img{display:block;width:100%;border-radius:10px;object-fit:cover}div{display:grid;gap:10px}</style>${L}</body></html>`;
}

const BAN_RULE = 'уже виден всем. Если на нём 18+, реклама или оскорбления, жми «Снять».';
const bannerHead = (clan: boolean) => head(clan ? '🏰 <b>Баннер клана</b>' : '🎬 <b>Анимированный баннер</b>');
const bannerText = (j: BannerJob) => bannerHead(j.tg < 0) + (j.tg < 0
  ? `<blockquote>🏰 <b>Клан:</b> ${esc(j.nick)}\n👤 <b>Поставил:</b> ${j.by ? who(j.by.nick, j.by.tg, j.by.user ?? undefined) : '—'}\n🎬 <b>Что это:</b> ${j.ms ? `видео или гифка, ${(j.ms / 1000).toFixed(1).replace('.', ',')} с` : 'картинка'}\nБаннер ${BAN_RULE}</blockquote>`
  : `<blockquote>👤 <b>Игрок:</b> ${who(j.nick, j.tg, j.user ?? undefined)}\n⏱ <b>Длина:</b> ${(j.ms / 1000).toFixed(1).replace('.', ',')} с\nБаннер ${BAN_RULE}</blockquote>`);

/** A clan's new avatar: the picture with «Снять» goes to «Логи» at once, nothing has to be drawn. */
export async function postClanAvatar(env: Env, h: Pick<Hub, 'getSetting'>, clan: { id: number; name: string; av: number }, by: { nick: string; tg: number; user?: string }, dataUrl: string): Promise<void> {
  const t = await staffTopic(h, 'logs'), m = /^data:(image\/(jpeg|png|webp));base64,(.+)$/.exec(dataUrl);
  if (!t || !env.BOT_TOKEN || !m) return;
  const text = head('🏰 <b>Аватарка клана</b>') + `<blockquote>🏰 <b>Клан:</b> ${esc(clan.name)}\n👤 <b>Поставил:</b> ${who(by.nick, by.tg, by.user)}\nКартинка уже видна всем. Если на ней 18+, реклама или оскорбления, жми «Снять».</blockquote>`;
  const r = await botApiForm(env.BOT_TOKEN, 'sendPhoto', { chat_id: t.chat, message_thread_id: String(t.topic), caption: text, parse_mode: 'HTML', reply_markup: JSON.stringify({ inline_keyboard: [[{ text: '❌ Снять', callback_data: `bn:c${clan.id}:${clan.av}` }]] }) },
    { field: 'photo', name: 'clan.' + (m[2] === 'jpeg' ? 'jpg' : m[2]), type: m[1], data: Uint8Array.from(atob(m[3]), (c) => c.charCodeAt(0)) });
  if (!r.ok) console.warn('clan avatar log', r.description);
}

/** Posts it (from the Hub's queue of cards). img = the drawn sheet, null = no picture today. */
export async function postBanner(env: Env, h: Pick<Hub, 'getSetting'>, host: string, j: BannerJob, img: Uint8Array | null): Promise<{ chat: string; msg: number; text?: boolean } | null> {
  const t = await staffTopic(h, 'logs');
  if (!t || !env.BOT_TOKEN) return null;
  const markup = { inline_keyboard: [[{ text: '▶️ Посмотреть', url: `https://${host}/api/bn/${j.id}` }, { text: '❌ Снять', callback_data: 'bn:' + j.id }]] };
  if (img) {
    const r = await botApiForm<{ message_id: number }>(env.BOT_TOKEN, 'sendPhoto', { chat_id: t.chat, message_thread_id: String(t.topic), caption: bannerText(j), parse_mode: 'HTML', reply_markup: JSON.stringify(markup) }, { field: 'photo', name: 'banner.jpg', type: 'image/jpeg', data: img });
    if (r.ok) return { chat: t.chat, msg: r.result!.message_id };
    console.warn('banner sheet', r.description);
  }
  const r = await botApi<{ message_id: number }>(env.BOT_TOKEN, 'sendMessage', { chat_id: t.chat, message_thread_id: t.topic, text: bannerText(j), parse_mode: 'HTML', link_preview_options: { is_disabled: true }, reply_markup: markup });
  if (!r.ok) throw new Error('banner log: ' + r.description);
  return { chat: t.chat, msg: r.result!.message_id, text: true };
}

/** «Снять» under the post. */
export async function onBannerButton(env: Env, h: HubStub, host: string, cb: CbQuery & { message?: { message_id: number; chat: { id: number }; caption?: string; photo?: unknown } }, allowed: boolean, by: { nick: string; tg: number; user?: string }): Promise<void> {
  const token = env.BOT_TOKEN!, say = (text: string, show_alert = false) => botApi(token, 'answerCallbackQuery', { callback_query_id: cb.id, text, show_alert });
  if (!allowed) { await say('Снимать баннеры могут владелец и админы.', true); return; }
  const edit = async (text: string) => { if (cb.message) await botApi(token, cb.message.photo ? 'editMessageCaption' : 'editMessageText', { chat_id: cb.message.chat.id, message_id: cb.message.message_id, [cb.message.photo ? 'caption' : 'text']: text, parse_mode: 'HTML', link_preview_options: { is_disabled: true } }); };
  const av = /^bn:c(\d+):(\d+)$/.exec(String(cb.data));
  if (av) { // a clan's avatar
    const r = await h.clanAvOff(Number(av[1]), Number(av[2]), by.nick, by.tg), done = (line: string) => edit(head('🏰 <b>Аватарка клана</b>') + `<blockquote>${line}</blockquote>`);
    if (!r.ok) { await say('Этой картинки уже нет: её сняли или клан поставил другую.', true); await done('Картинки больше нет: её уже сняли, или клан поставил другую.'); return; }
    await say('Картинка снята, лидеру написал.'); await done(`🏰 <b>Клан:</b> ${esc(r.clan)}\n❌ <b>Снял:</b> ${actor(by)}`); return;
  }
  const id = Math.floor(Number(String(cb.data).slice(3))), r = await h.abOff(id, by.nick, by.tg, '');
  if (!r.ok) { await say('Этого баннера уже нет: его сняли или поставили другой.', true); await edit(bannerHead(false) + '<blockquote>Баннера больше нет: его уже сняли, или стоит другой.</blockquote>'); return; }
  const clan = r.tg < 0;
  await say(clan ? 'Баннер снят, лидеру написал.' : 'Баннер снят, игроку написал.');
  await edit(bannerHead(clan) + `<blockquote>${clan ? `🏰 <b>Клан:</b> ${esc(r.nick)}` : `👤 <b>Игрок:</b> ${who(r.nick, r.tg, r.user ?? undefined)}`}\n❌ <b>Снял:</b> ${actor(by)}\nНовый баннер ${clan ? 'клан' : 'игрок'} сможет загрузить через сутки.</blockquote>`);
  if (!clan) await tellOff(token, host, r.tg, '');
}

export async function tellOff(token: string, host: string, tg: number, reason: string): Promise<void> {
  await dm(token, host, tg, `${em('shield')} <b>Администрация сняла твой анимированный баннер</b>\n${reason ? `Причина: ${esc(reason)}` : 'На баннере нельзя 18+, рекламу и оскорбления.'}\nНовый можно загрузить через 24 часа.`, { text: 'Открыть Clutch', icon: 'game' });
}
