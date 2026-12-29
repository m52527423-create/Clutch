// /emoji in the private chat of the project's owner: makes or refreshes the emoji pack out of our own files (see ownemoji.ts).
// The pack is too big for one webhook (a minute, 50 requests): the first pictures make the set at once, the Hub's alarm sends the rest
// a few at a time (setting «emoji_job») and tells the owner how far it is.
import type { Env } from './worker';
import type { Hub } from './hub';
import { botApi, botApiFiles, waitAsked } from './telegram';
import { PACK, packKey, setOwn } from './ownemoji';
import { em, esc, dm, type EmojiKey } from './botui';
import { appHost, foundText, inviteText, readyText } from './hubposts';
import { resultText } from './matchreg';
type HubStub = DurableObjectStub<Hub>;
type StickerSet = { stickers: { file_id: string; emoji?: string; custom_emoji_id?: string }[] };
/** at = when the next step is due, redo = replace the pictures that are already there, try = refusals of the picture at the head of the queue. */
export interface EmojiJob { to: number; name: string; origin: string; left: string[]; n: number; redo: boolean; made: boolean; fail: string[]; msg: number; at: number; try: number }
const STEP = 8, FIRST = 20;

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
const progress = (j: Pick<EmojiJob, 'n' | 'left' | 'redo'>) => `${j.redo ? 'Обновляю' : 'Собираю'} набор: <b>${j.n - j.left.length} из ${j.n}</b>\nЭто займёт пару минут, чат можно закрыть. Напишу, когда всё будет готово.`;

/** The answer with the whole pack; stores the ids. False = Telegram has not given the ids yet. */
async function finish(token: string, h: Pick<Hub, 'setSetting'>, to: number, name: string, made: boolean, fail: string[]): Promise<boolean> {
  const set = await readSet(token, name), ids: Record<string, string> = {}, link = `https://t.me/addemoji/${name}`;
  for (const s of set.result?.stickers || []) { const k = packKey(s.emoji || ''); if (k && s.custom_emoji_id && !ids[k]) ids[k] = s.custom_emoji_id; }
  if (!Object.keys(ids).length) { await say(token, to, 'Набор есть, но Telegram пока не отдал его эмодзи. Отправь /emoji ещё раз через минуту.'); return false; }
  const json = JSON.stringify(ids); await h.setSetting('emoji_own', json); setOwn(json); readAt = Date.now();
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
  const job: EmojiJob = { to: owner, name, origin, left, n: left.length, redo, made: !set.ok, fail: [], msg: 0, at: Date.now(), try: 0 };
  job.msg = (await say(token, owner, progress(job))).result?.message_id || 0;
  if (!set.ok) {
    const first = left.slice(0, FIRST), files: Record<string, { name: string; type: string; data: Uint8Array }> = {};
    for (const k of first) files[k] = await fileOf(env, origin, k);
    const r = await botApiFiles(token, 'createNewStickerSet', { user_id: String(owner), name, title: 'Clutch Faceit', sticker_type: 'custom_emoji', stickers: JSON.stringify(first.map(sticker)) }, files);
    if (!r.ok) { await say(token, owner, `Telegram не принял набор: <code>${esc(r.description || 'без причины')}</code>`); return; }
    job.left = left.slice(FIRST);
  }
  await h.emojiJob(job);
}

/** One step of the Hub's alarm. Returns what is left to do, or null when the pack is ready. */
export async function emojiStep(env: Env, h: Pick<Hub, 'setSetting'>, j: EmojiJob): Promise<EmojiJob | null> {
  const token = env.BOT_TOKEN!, set = await readSet(token, j.name);
  if (!set.ok) { if (++j.try > 5) { await say(token, j.to, `Не вышло собрать набор: <code>${esc(set.description || '')}</code>. Отправь /emoji ещё раз, продолжу с того же места.`); return null; } j.at = Date.now() + 15_000; return j; }
  const old = new Map(set.result!.stickers.map((s) => [packKey(s.emoji || ''), s.file_id]));
  for (let i = 0; i < STEP && j.left.length; i++) {
    const k = j.left[0], was = old.get(k);
    if (!j.redo && was) { j.left.shift(); continue; } // an earlier try did get through
    const F = { [k]: await fileOf(env, j.origin, k) }, f = { user_id: String(j.to), name: j.name, sticker: JSON.stringify(sticker(k)) };
    const r = was ? await botApiFiles(token, 'replaceStickerInSet', { ...f, old_sticker: was }, F) : await botApiFiles(token, 'addStickerToSet', f, F);
    if (r.ok) { j.left.shift(); j.try = 0; continue; }
    const wait = waitAsked(r);
    if (wait || (!r.error_code || r.error_code >= 500) && ++j.try <= 3) { j.at = Date.now() + Math.max(3, wait || 0) * 1000 + 500; return j; }
    j.fail.push(`${row(k)[2]} ${r.description || ''}`); j.left.shift(); j.try = 0;
  }
  if (j.left.length) {
    if (j.msg) await botApi(token, 'editMessageText', { chat_id: j.to, message_id: j.msg, text: progress(j), parse_mode: 'HTML' });
    j.at = Date.now() + 1000; return j;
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
