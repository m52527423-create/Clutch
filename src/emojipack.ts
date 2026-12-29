// /emoji in the private chat of the project's owner: makes or refreshes the emoji pack out of our own files (see ownemoji.ts).
// Telegram lets a bot upload only so many stickers in a row (30.12: 20 at once = «retry after 301»). So the Hub's alarm sends them one by one
// (setting «emoji_job»), waits as long as Telegram asks, then goes slower, and tells the owner how far it is.
import type { Env } from './worker';
import type { Hub } from './hub';
import { botApi, botApiFiles, waitAsked } from './telegram';
import { PACK, packKey, setOwn } from './ownemoji';
import { em, esc, dm, type EmojiKey } from './botui';
import { appHost, foundText, inviteText, readyText } from './hubposts';
import { resultText } from './matchreg';
type HubStub = DurableObjectStub<Hub>;
type StickerSet = { stickers: { file_id: string; emoji?: string; custom_emoji_id?: string }[] };
/** at = when the next step is due, gap = the pause between two pictures, redo = replace the pictures that are already there,
 *  try = failures and flood = waits in a row without a picture getting through. */
export interface EmojiJob { to: number; name: string; origin: string; left: string[]; n: number; redo: boolean; made: boolean; fail: string[]; msg: number; at: number; gap: number; try: number; flood: number }
const GAP = 3_000, GAP_MAX = 24_000;

let readAt = 0;
/** The ids live in the Hub; every worker isolate reads them again once a minute. */
export async function loadOwn(h: HubStub): Promise<void> {
  if (Date.now() - readAt < 60_000) return;
  readAt = Date.now(); setOwn(await h.getSetting('emoji_own'));
}

const row = (key: string) => PACK.find((p) => p[0] === key)!;
const sticker = (key: string) => ({ sticker: 'attach://' + key, format: /\.webm$/.test(row(key)[1]) ? 'video' : 'animated', emoji_list: [row(key)[2]] });
async function fileOf(env: Env, origin: string, key: string): Promise<{ name: string; type: string; data: Uint8Array }> {
  const f = row(key)[1], name = f.includes('.') ? f : f + '.tgs', r = await env.ASSETS.fetch(new Request(`${origin}/card/emoji/${name}`));
  if (!r.ok) throw new Error('no file ' + name);
  return { name, type: /\.webm$/.test(name) ? 'video/webm' : 'application/x-tgsticker', data: new Uint8Array(await r.arrayBuffer()) };
}
const readSet = (token: string, name: string) => botApi<StickerSet>(token, 'getStickerSet', { name });
const say = (token: string, to: number, text: string, kb?: unknown) => botApi<{ message_id: number }>(token, 'sendMessage', { chat_id: to, text, parse_mode: 'HTML', link_preview_options: { is_disabled: true }, ...(kb ? { reply_markup: kb } : {}) });
const progress = (j: Pick<EmojiJob, 'n' | 'left' | 'redo' | 'at'>) => {
  const w = Math.ceil((j.at - Date.now()) / 60_000), head = `${j.redo ? 'Обновляю' : 'Собираю'} набор: <b>${j.n - j.left.length} из ${j.n}</b>\n`;
  return head + (j.at - Date.now() > 45_000 ? `Telegram просит подождать ${w} мин: у него лимит на загрузку. Дальше продолжу сам, нажимать ничего не надо.` : 'Загружаю по одному, это займёт несколько минут, чат можно закрыть. Напишу, когда всё будет готово.');
};
/** Keeps the ids of what is in the set already: the messages use these at once, the rest stays as before. */
async function keep(h: Pick<Hub, 'setSetting'>, set: StickerSet | undefined): Promise<Record<string, string>> {
  const ids: Record<string, string> = {};
  for (const s of set?.stickers || []) { const k = packKey(s.emoji || ''); if (k && s.custom_emoji_id && !ids[k]) ids[k] = s.custom_emoji_id; }
  if (Object.keys(ids).length) { const json = JSON.stringify(ids); await h.setSetting('emoji_own', json); setOwn(json); readAt = Date.now(); }
  return ids;
}

/** The answer with the whole pack; stores the ids. False = Telegram has not given the ids yet. */
async function finish(token: string, h: Pick<Hub, 'setSetting'>, to: number, name: string, made: boolean, fail: string[]): Promise<boolean> {
  const ids = await keep(h, (await readSet(token, name)).result), link = `https://t.me/addemoji/${name}`;
  if (!Object.keys(ids).length) { await say(token, to, 'Набор есть, но Telegram пока не отдал его эмодзи. Отправь /emoji ещё раз через минуту.'); return false; }
  const has = PACK.filter(([k]) => ids[k]).map(([k]) => k as EmojiKey), lv = has.filter((k) => /^(lv|ql)\d/.test(k)), rest = has.filter((k) => !lv.includes(k));
  await say(token, to, `${em('logo')} <b>${made ? 'Набор готов' : 'Набор Clutch Faceit'} · ${has.length} эмодзи</b>\n\n${rest.map(em).join(' ')}` + (lv.length ? `\n\n<b>Уровни</b>\n${lv.map(em).join(' ')}` : '') +
    `\n\nБот уже ставит их в свои сообщения. Добавь набор и себе, кнопка ниже.\n\n` +
    `Посмотреть сообщения: <code>/emoji пример</code>\nОбновить картинки: <code>/emoji обновить</code>\nВернуть прежние эмодзи: <code>/emoji выкл</code>` + (fail.length ? `\n\nTelegram не принял: ${esc(fail.join('; ').slice(0, 700))}` : ''),
    { inline_keyboard: [[{ text: 'Добавить эмодзи', url: link }], [{ text: 'Поделиться набором', url: `https://t.me/share/url?url=${encodeURIComponent(link)}` }]] });
  return true;
}

export async function emojiCommand(env: Env, h: HubStub, origin: string, owner: number, arg: string): Promise<void> {
  const token = env.BOT_TOKEN!;
  if (/^(off|выкл)/i.test(arg)) { await h.emojiJob(null); await h.setSetting('emoji_own', null); setOwn(null); readAt = Date.now(); await say(token, owner, 'Готово: бот снова ставит прежние эмодзи. Набор остался у тебя, вернуть его в сообщения: /emoji'); return; }
  if (/^(пример|demo)/i.test(arg)) { await samples(env, h, owner); return; }
  const busy = await h.emojiBusy(); if (busy) { await say(token, owner, progress(busy)); return; }
  const me = await botApi<{ username?: string }>(token, 'getMe', {}); const bot = me.result?.username;
  if (!bot) { await say(token, owner, 'Telegram не ответил, попробуй ещё раз через минуту.'); return; }
  const name = `clutch_by_${bot}`, all = PACK.map(([k]) => k), set = await readSet(token, name), redo = /^(new|обнов)/i.test(arg) && set.ok;
  if (!set.ok && !/STICKERSET_INVALID|not found/i.test(set.description || '')) { await say(token, owner, `Telegram не ответил: <code>${esc(set.description || '')}</code>. Попробуй ещё раз через минуту.`); return; }
  const there = new Set((set.result?.stickers || []).map((s) => packKey(s.emoji || '')));
  const left = redo ? all : all.filter((k) => !there.has(k));
  if (!left.length) { await finish(token, h, owner, name, false, []); return; }
  const job: EmojiJob = { to: owner, name, origin, left, n: left.length, redo, made: !set.ok, fail: [], msg: 0, at: Date.now(), gap: GAP, try: 0, flood: 0 };
  job.msg = (await say(token, owner, progress(job))).result?.message_id || 0;
  await h.emojiJob(job);
}

/** One step of the Hub's alarm: one picture. Returns the job with the time of the next step, or null when it is over. */
export async function emojiStep(env: Env, h: Pick<Hub, 'setSetting'>, j: EmojiJob): Promise<EmojiJob | null> {
  const token = env.BOT_TOKEN!, tell = () => (j.msg ? botApi(token, 'editMessageText', { chat_id: j.to, message_id: j.msg, text: progress(j), parse_mode: 'HTML' }) : null);
  const stop = async (why = '') => { await say(token, j.to, `Не вышло собрать набор до конца: <code>${esc(why || 'без причины')}</code>. Отправь /emoji позже, продолжу с того же места.`); return null; };
  /** Telegram asks to wait or does not answer: later again. */
  const again = async (r: { ok: boolean; error_code?: number; description?: string; parameters?: { retry_after?: number } }, set?: StickerSet) => {
    const wait = waitAsked(r);
    if (wait) { if (++j.flood > 30) return stop(r.description); j.gap = Math.min(j.gap * 2, GAP_MAX); } else if (++j.try > 5) return stop(r.description);
    j.at = Date.now() + (wait ? wait * 1000 + 2_000 : 10_000);
    if (wait > 45) { await keep(h, set); await tell(); }
    return j;
  };
  const now = await readSet(token, j.name), none = !now.ok && /STICKERSET_INVALID|not found/i.test(now.description || ''), set = now.result;
  if (!now.ok && !none) return again(now);
  const old = new Map((set?.stickers || []).map((s) => [packKey(s.emoji || ''), s.file_id]));
  if (!j.redo) j.left = j.left.filter((k) => !old.has(k)); // an earlier try did get through
  if (j.left.length) {
    const k = j.left[0], was = old.get(k), F = { [k]: await fileOf(env, j.origin, k) }, f = { user_id: String(j.to), name: j.name };
    const r = none ? await botApiFiles(token, 'createNewStickerSet', { ...f, title: 'Clutch Faceit', sticker_type: 'custom_emoji', stickers: JSON.stringify([sticker(k)]) }, F)
      : was ? await botApiFiles(token, 'replaceStickerInSet', { ...f, old_sticker: was, sticker: JSON.stringify(sticker(k)) }, F)
        : await botApiFiles(token, 'addStickerToSet', { ...f, sticker: JSON.stringify(sticker(k)) }, F);
    if (r.ok) { j.left.shift(); j.try = j.flood = 0; }
    else if (waitAsked(r) || !r.error_code || r.error_code >= 500 || none) return again(r, set);
    else { j.fail.push(`${row(k)[2]} ${r.description || ''}`); j.left.shift(); j.try = 0; }
  }
  if (j.left.length) {
    j.at = Date.now() + j.gap;
    if ((j.n - j.left.length) % 5 === 0) await tell();
    return j;
  }
  if (j.msg) await botApi(token, 'deleteMessage', { chat_id: j.to, message_id: j.msg });
  await finish(token, h, j.to, j.name, j.made, j.fail);
  return null;
}

/** /emoji пример: the bot's usual messages with made-up numbers, to see how the emoji stand in them. */
async function samples(env: Env, h: HubStub, to: number): Promise<void> {
  const token = env.BOT_TOKEN!, host = await appHost(h), m = { id: 128, map: 'Sandstone', score: [13, 9], lg: '' as const };
  const L: [string, { text: string; icon: EmojiKey }][] = [
    [inviteText('Player зовёт тебя в пати'), { text: 'Открыть пати', icon: 'party' }],
    [foundText(), { text: 'Принять матч', icon: 'yes' }],
    [readyText(128, 'Sandstone', 'Player', '1024'), { text: 'Открыть матч', icon: 'game' }],
    [resultText(m, { win: true, calib: false, before: 1188, after: 1213, delta: 25, kad: [21, 4, 13], played: 34, coins: 41, prem: false }), { text: 'Открыть Clutch', icon: 'game' }],
    [resultText({ ...m, id: 129, lg: 'q' }, { win: false, calib: false, before: 1759, after: 1738, delta: -21, kad: [12, 6, 17], played: 12, coins: 32, prem: false, std: { games: 12, need: 20, rate: 0.97, min: 0.9 } }), { text: 'Открыть Clutch', icon: 'game' }],
  ];
  await say(token, to, `${em('eyes')} <b>Примеры</b>\nТак сообщения бота видят игроки. Матчи и цифры выдуманные.`);
  for (const [t, b] of L) await dm(token, host, to, t, b);
}
