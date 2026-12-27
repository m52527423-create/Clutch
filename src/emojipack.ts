// /emoji in the private chat of the project's owner: makes or refreshes the emoji pack out of our own files (see ownemoji.ts).
import type { Env } from './worker';
import type { Hub } from './hub';
import { botApi, botApiFiles } from './telegram';
import { PACK, packKey, setOwn } from './ownemoji';
import { em, esc, type EmojiKey } from './botui';
type HubStub = DurableObjectStub<Hub>;
type StickerSet = { stickers: { file_id: string; emoji?: string; custom_emoji_id?: string }[] };

let readAt = 0;
/** The ids live in the Hub; every worker isolate reads them again once a minute. */
export async function loadOwn(h: HubStub): Promise<void> {
  if (Date.now() - readAt < 60_000) return;
  readAt = Date.now(); setOwn(await h.getSetting('emoji_own'));
}

export async function emojiCommand(env: Env, h: HubStub, origin: string, owner: number, arg: string): Promise<void> {
  const token = env.BOT_TOKEN!, say = (text: string, kb?: unknown) => botApi(token, 'sendMessage', { chat_id: owner, text, parse_mode: 'HTML', link_preview_options: { is_disabled: true }, ...(kb ? { reply_markup: kb } : {}) });
  const store = async (v: string | null) => { await h.setSetting('emoji_own', v); setOwn(v); readAt = Date.now(); };
  if (/^(off|выкл)/i.test(arg)) { await store(null); await say('Готово: бот снова ставит прежние эмодзи. Набор остался у тебя, вернуть его в сообщения: /emoji'); return; }
  const me = await botApi<{ username?: string }>(token, 'getMe', {}); const bot = me.result?.username;
  if (!bot) { await say('Telegram не ответил, попробуй ещё раз через минуту.'); return; }
  const name = `clutch_by_${bot}`, link = `https://t.me/addemoji/${name}`;
  const file = async (f: string) => { const r = await env.ASSETS.fetch(new Request(`${origin}/card/emoji/${f}.tgs`)); if (!r.ok) throw new Error('no file ' + f); return { name: f + '.tgs', type: 'application/x-tgsticker', data: new Uint8Array(await r.arrayBuffer()) }; };
  const sticker = (field: string, c: string) => ({ sticker: 'attach://' + field, format: 'animated', emoji_list: [c] });
  const read = () => botApi<StickerSet>(token, 'getStickerSet', { name });
  let set = await read(), made = false; const fail: string[] = [];
  if (!set.ok) {
    await say('Собираю набор, это займёт до минуты…');
    const files: Record<string, { name: string; type: string; data: Uint8Array }> = {}; for (const [k, f] of PACK) files[k] = await file(f);
    const r = await botApiFiles(token, 'createNewStickerSet', { user_id: String(owner), name, title: 'Clutch Faceit', sticker_type: 'custom_emoji', stickers: JSON.stringify(PACK.map(([k, , c]) => sticker(k, c))) }, files);
    if (!r.ok) { await say(`Telegram не принял набор: <code>${esc(r.description || 'без причины')}</code>`); return; }
    made = true; set = await read();
  } else if (/^(new|обнов)/i.test(arg)) { // the pictures were redrawn: each one changes in its place, its id stays valid in old messages
    await say('Обновляю картинки в наборе…');
    for (const [k, f, c] of PACK) {
      const old = set.result!.stickers.find((s) => packKey(s.emoji || '') === k), F = { [k]: await file(f) }, S = JSON.stringify(sticker(k, c));
      const r = old ? await botApiFiles(token, 'replaceStickerInSet', { user_id: String(owner), name, old_sticker: old.file_id, sticker: S }, F) : await botApiFiles(token, 'addStickerToSet', { user_id: String(owner), name, sticker: S }, F);
      if (!r.ok) fail.push(`${c} ${r.description || ''}`);
    }
    set = await read();
  }
  const ids: Record<string, string> = {};
  for (const s of set.result?.stickers || []) { const k = packKey(s.emoji || ''); if (k && s.custom_emoji_id && !ids[k]) ids[k] = s.custom_emoji_id; }
  if (!Object.keys(ids).length) { await say('Набор есть, но Telegram пока не отдал его эмодзи. Отправь /emoji ещё раз через минуту.'); return; }
  await store(JSON.stringify(ids));
  await say(`${em('logo')} <b>${made ? 'Набор готов' : 'Набор Clutch Faceit'} · ${Object.keys(ids).length} эмодзи</b>\n\n${PACK.map(([k]) => em(k as EmojiKey)).join(' ')}\n\nНажми кнопку, чтобы добавить его себе. Дальше бот сам ставит эти эмодзи в свои сообщения.\n\n` +
    `Обновить картинки: <code>/emoji обновить</code>\nВернуть прежние эмодзи в сообщения: <code>/emoji выкл</code>` + (fail.length ? `\n\nНе обновились: ${esc(fail.join('; '))}` : ''),
    { inline_keyboard: [[{ text: 'Добавить эмодзи', url: link }], [{ text: 'Поделиться набором', url: `https://t.me/share/url?url=${encodeURIComponent(link)}` }]] });
}
