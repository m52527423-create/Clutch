// Match registration in the game-registrars' group.
//
// Flow (one forum topic per match):
//   photo + players + [🙋 Беру]  →  registrar takes it: [📝 Зарегистрировать] [↩️ Отказаться]
//   Зарегистрировать → the bot reads the screenshot (Workers AI) and posts a template "nick — [id] K A D"
//   registrar checks it against the screenshot and sends it back → bot asks which side the winners STARTED on
//   → preview of every ELO change → ✅ Подтвердить → ratings written, players notified, [↩️ Отменить регистрацию].
// Only the registrar who pressed «Беру» or the group owner (creator) can press the buttons after «Беру».
import { leagueName } from './qual';
import type { Env } from './worker';
import type { Hub, MatchRow, RosterPlayer, UndoRow } from './hub';
import { botApi, type TgUser } from './telegram';
import { CALIB_MATCHES, levelOf, matchChanges, nextLevelAt, START_ELO, type EloChange } from './elo';
import { roleFor } from './admin';
import { buildResult, appHost, mapEm, type DmTarget } from './hubposts';
import { dm, em, lvEm } from './botui';
import { type Actor, actor, cancelText, logOwnMatch, personLink, shotCaption, staffPhoto, staffSend, staffTopic, who } from './staff';

export const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

type HubStub = DurableObjectStub<Hub>;

export interface CbQuery {
  id: string;
  from: TgUser;
  data?: string;
  message?: { message_id: number; message_thread_id?: number; chat: { id: number } };
}

export interface GroupMsg {
  message_id: number;
  message_thread_id?: number;
  chat: { id: number; type: string };
  from?: TgUser;
  text?: string;
}

const OCR_MODEL = '@cf/qwen/qwen3.8-27b';

function nameOf(u: TgUser): string {
  return u.username ? '@' + u.username : [u.first_name, u.last_name].filter(Boolean).join(' ') || String(u.id);
}

/* ---------------- photo message: caption and buttons ---------------- */

function captionOf(m: MatchRow): string {
  let tail = '';
  if (m.status === 'done') tail = `\n\n✅ Зарегистрировал: <b>${esc(m.takerName)}</b>`;
  else if (m.closed) tail = '\n\n🚫 Закрыт без ELO';
  else if (m.wait) tail = `${m.takerName ? `\n\n🙋 Регистрирует: <b>${esc(m.takerName)}</b>` : ''}\n❌ Скрин не подошёл, ждём новый`;
  else if (m.status !== 'new') tail = `\n\n🙋 Регистрирует: <b>${esc(m.takerName)}</b>`;
  return m.caption + tail; // nicks are ≤ 24 chars, so this stays under Telegram's 1024
}

function buttonsOf(m: MatchRow) {
  if (m.closed) return { inline_keyboard: [] };
  if (m.status === 'new') return { inline_keyboard: [[{ text: '🙋 Беру', callback_data: 'take:' + m.id }]] };
  if (m.status === 'done') return { inline_keyboard: [[{ text: '↩️ Отменить регистрацию', callback_data: 'undo:' + m.id }]] };
  return { inline_keyboard: [
    [{ text: '📝 Зарегистрировать', callback_data: 'reg:' + m.id }],
    ...(m.wait ? [] : [[{ text: '❌ Скрин не подошёл', callback_data: `rej:${m.id}:0` }]]),
    [{ text: '🚫 Закрыть без ELO', callback_data: 'cls:' + m.id }, { text: '↩️ Отказаться', callback_data: 'rel:' + m.id }],
  ] };
}

/** Buttons under another player's screenshot. */
export const shotButtons = (id: number, n: number) => ({ inline_keyboard: [[{ text: '🤖 Читать этот скрин', callback_data: `shot:${id}:${n}` }], [{ text: '❌ Скрин не подошёл', callback_data: `rej:${id}:${n}` }]] });

/** Why a screenshot is turned down: for the buttons, for the player. */
const REJ: Record<string, [string, string]> = {
  blur: ['Размыто', 'цифры не видно, скрин размыт'],
  other: ['Не тот матч', 'это скрин другого матча'],
  crop: ['Не все игроки', 'на скрине видно не всех игроков'],
  end: ['Матч не закончен', 'на скрине матч ещё не закончен'],
};

async function refreshPhoto(token: string, m: MatchRow): Promise<void> {
  await botApi(token, 'editMessageCaption', { chat_id: m.chat, message_id: m.msg, caption: captionOf(m), parse_mode: 'HTML', reply_markup: buttonsOf(m) });
}

export function firstButtons(id: number) {
  return { inline_keyboard: [[{ text: '🙋 Беру', callback_data: 'take:' + id }]] };
}

async function say(token: string, m: MatchRow, text: string, extra: Record<string, unknown> = {}) {
  return botApi<{ message_id: number }>(token, 'sendMessage', {
    chat_id: m.chat, message_thread_id: m.topic, text, parse_mode: 'HTML', link_preview_options: { is_disabled: true }, ...extra,
  });
}

/** Who may work on a taken match: its registrar (while the role is there), the project's admins and owner, the group's creator. */
async function mayWork(env: Env, h: HubStub, m: MatchRow, userId: number): Promise<boolean> {
  const role = await roleFor(env, h, userId);
  if (role === 'owner' || role === 'admin' || (role === 'game_reg' && m.taker === userId)) return true;
  return isOwner(env.BOT_TOKEN!, m.chat, userId);
}

async function isOwner(token: string, chat: string | number, userId: number): Promise<boolean> {
  const r = await botApi<{ status: string }>(token, 'getChatMember', { chat_id: chat, user_id: userId });
  return !!r.ok && r.result!.status === 'creator';
}

/* ---------------- callbacks ---------------- */

export async function onCallback(env: Env, h: HubStub, cb: CbQuery): Promise<void> {
  const token = env.BOT_TOKEN!;
  const answer = (text: string, alert = false) => botApi(token, 'answerCallbackQuery', { callback_query_id: cb.id, text, show_alert: alert });
  const [act, idStr, arg, arg2] = String(cb.data || '').split(':');
  if (act === 'noop') { await answer(''); return; }
  const id = Number(idStr);
  const m = Number.isSafeInteger(id) ? await h.matchGet(id) : null;
  if (!m) { await answer('Это старый тестовый матч — отправь результат заново из мини-аппа.', true); return; }

  // Voted off by the players: no ELO, unless an admin decides the vote was dishonest.
  if (m.closed && !['su', 'rr'].includes(act)) { await answer('Матч закрыт без ELO. Вернуть его можно кнопкой «Перерегистрировать» в стафф-группе.', true); return; }
  if (m.cancelled && ['take', 'reg', 'shot', 'ocr', 'win', 'ok'].includes(act)) {
    const role = await roleFor(env, h, cb.from.id);
    if (!role || !['admin', 'owner'].includes(role)) { await answer('Игроки отменили этот матч голосованием (7 из 10). Зарегистрировать его может только админ или владелец.', true); return; }
  }

  if (act === 'take') {
    // Only staff with the Game Reg role (or admins and the owner) take matches.
    const role = await roleFor(env, h, cb.from.id);
    if (!role || !['game_reg', 'admin', 'owner'].includes(role)) { await answer('Регистрировать матчи может только Game Reg. Роль выдаёт админ в админ-панели.', true); return; }
    const t = await h.matchUpdate(id, ['new'], { status: 'taken', taker: cb.from.id, takerName: nameOf(cb.from) });
    if (!t) { await answer(`Игру уже взял ${m.takerName}`, true); return; }
    await answer('Игра твоя. Жми «Зарегистрировать».');
    await refreshPhoto(token, t);
    return;
  }

  // Buttons in the staff group: undo a registration, send an undone match back to the registrars.
  if (act === 'su' || act === 'rr') { await staffAction(env, h, cb, act, m, answer); return; }

  // Everything else: only the registrar who took the match, the project's admins and the owner.
  const allowed = await mayWork(env, h, m, cb.from.id);
  if (!allowed) { await answer(m.taker ? `Эту игру регистрирует ${m.takerName}` : 'Сначала нажми «Беру»', true); return; }

  if (act === 'rel') {
    const t = await h.matchUpdate(id, ['taken', 'reg', 'side', 'confirm'], { status: 'new', taker: null, takerName: null, tmplMsg: null, stats: null, score: null, winner: null });
    if (!t) { await answer('Уже нельзя', true); return; }
    await answer(m.taker === cb.from.id ? 'Ты отказался от игры' : 'Матч снова свободен');
    await refreshPhoto(token, t);
    if (m.taker !== cb.from.id) await say(token, t, `🔓 <b>${esc(nameOf(cb.from))}</b> освободил матч, его можно взять кнопкой «Беру».`);
    return;
  }

  // A bad screenshot: the reason, then its sender is asked for another one.
  if (act === 'rej' || act === 'rjb' || act === 'rjx') {
    const n = Number(arg) || 0, mid = cb.message?.message_id;
    if (m.status === 'done') { await answer('Матч уже зарегистрирован', true); return; }
    const markup = (kb: unknown) => botApi(token, 'editMessageReplyMarkup', { chat_id: m.chat, message_id: mid, reply_markup: kb });
    if (act === 'rjb') { await answer(''); await markup(n ? shotButtons(id, n) : buttonsOf(m)); return; }
    if (act === 'rej') {
      await answer('Почему не подошёл?');
      const b = Object.entries(REJ).map(([k, v]) => ({ text: v[0], callback_data: `rjx:${id}:${n}:${k}` }));
      await markup({ inline_keyboard: [b.slice(0, 2), b.slice(2), [{ text: '↩️ Назад', callback_data: `rjb:${id}:${n}` }]] });
      return;
    }
    const why = REJ[arg2];
    if (!why) { await answer('?'); return; }
    const r = await h.shotReject(id, n, why[1]);
    if (!r) { await answer('Не нашёл, кто прислал этот скрин', true); return; }
    await answer('Игрок получит сообщение и пришлёт новый скрин');
    if (n) await markup({ inline_keyboard: [[{ text: `❌ Не подошёл: ${why[0].toLowerCase()}`, callback_data: 'noop' }]] });
    if (!n || r.m.wait) await refreshPhoto(token, r.m);
    await say(token, r.m, `❌ Скрин от <b>${esc(r.nick)}</b> [<code>${r.tg}</code>] не подошёл: ${esc(why[1])}.\nБот попросил прислать новый, он придёт в эту ветку.`);
    await h.notify(r.tg, 'match', `Матч #${id}: пришли новый скрин`, `Скрин не подошёл: ${why[1]}. Открой матч в истории и отправь другой.`);
    await dm(token, await appHost(h), r.tg, `📸 <b>Пришли новый скрин матча #${id}</b>\nПрошлый не подошёл: <b>${esc(why[1])}</b>.\n\nБез скрина матч не засчитают. Открой приложение, там уже есть кнопка для нового скрина.`, { text: 'Отправить новый скрин', icon: 'game' });
    return;
  }

  if (act === 'cls' || act === 'clsb' || act === 'clsy') {
    if (m.status === 'done') { await answer('Матч уже зарегистрирован', true); return; }
    if (act === 'clsy') { await answer((await closeMatch(env, h, id, { nick: nameOf(cb.from), tg: cb.from.id, user: cb.from.username })) ? 'Матч закрыт без ELO' : 'Уже нельзя', true); return; }
    await answer(act === 'cls' ? 'Точно? ELO никто не получит.' : '');
    await botApi(token, 'editMessageReplyMarkup', { chat_id: m.chat, message_id: m.msg, reply_markup: act === 'clsb' ? buttonsOf(m) : { inline_keyboard: [[{ text: '🚫 Да, закрыть без ELO', callback_data: 'clsy:' + id }], [{ text: '↩️ Назад', callback_data: 'clsb:' + id }]] } });
    return;
  }

  if (act === 'reg') {
    let t = await h.matchUpdate(id, ['taken'], { status: 'reg' });
    // a read that never finished (no template yet): the button starts it again, at most once a minute
    if (!t && m.status === 'reg' && !m.tmplMsg && await h.once(`ocrrun:${id}:${Math.floor(Date.now() / 60_000)}`)) t = m;
    if (!t) { await answer(m.status === 'done' ? 'Матч уже зарегистрирован' : 'Шаблон уже в ветке ниже ⬇️', true); return; }
    await answer('Читаю скриншот…');
    await sendTemplate(env, h, t);
    return;
  }

  if (act === 'shot') {
    // another player's screenshot: the bot reads that one instead
    const f = await h.shotGet(id, Number(arg));
    if (!f || !['taken', 'reg'].includes(m.status)) { await answer(m.status === 'new' ? 'Сначала нажми «Беру»' : 'Уже нельзя', true); return; }
    await h.matchUpdate(id, [m.status], { fileId: f });
    if (m.status === 'reg' && m.tmplMsg) {
      if (!(await h.once(`ocrrun:${id}:${Math.floor(Date.now() / 60_000)}`))) { await answer('Уже читаю, подожди немного', true); return; }
      await answer('Читаю этот скрин…');
      await sendTemplate(env, h, { ...m, fileId: f }, m.tmplMsg);
      return;
    }
    await answer('Бот прочитает этот скрин, когда нажмёшь «Зарегистрировать»', true);
    return;
  }

  if (act === 'ocr') {
    if (m.status !== 'reg' || !m.tmplMsg) { await answer('Уже нельзя', true); return; }
    if (!(await h.once(`ocrrun:${id}:${Math.floor(Date.now() / 60_000)}`))) { await answer('Уже читаю, подожди немного', true); return; }
    await answer('Читаю скриншот ещё раз…');
    await sendTemplate(env, h, m, m.tmplMsg);
    return;
  }

  if (act === 'win') {
    const side = arg === 'ct' || arg === 't' ? arg : null;
    if (!side) { await answer('?'); return; }
    const t = await h.matchUpdate(id, ['side', 'confirm'], { status: 'confirm', winner: side });
    if (!t) { await answer('Сначала отправь статистику', true); return; }
    await answer(side === 'ct' ? 'Победители начинали за CT' : 'Победители начинали за T');
    const changes = await computeChanges(h, t);
    await botApi(token, 'editMessageText', {
      chat_id: m.chat, message_id: cb.message?.message_id, parse_mode: 'HTML', text: previewText(t, changes),
      reply_markup: { inline_keyboard: [
        [{ text: '✅ Подтвердить', callback_data: 'ok:' + id }],
        [{ text: '🔄 Сменить сторону', callback_data: `win:${id}:${side === 'ct' ? 't' : 'ct'}` }, { text: '✏️ Исправить K A D', callback_data: 'fix:' + id }],
      ] },
    });
    return;
  }

  if (act === 'fix') {
    const t = await h.matchUpdate(id, ['side', 'confirm'], { status: 'reg', winner: null });
    if (!t) { await answer('Уже нельзя', true); return; }
    await answer('Отправь исправленный текст');
    await botApi(token, 'editMessageText', { chat_id: m.chat, message_id: cb.message?.message_id, text: '✏️ Исправь цифры в шаблоне выше и отправь его снова.' });
    return;
  }

  if (act === 'ok') {
    if (m.status !== 'confirm') { await answer(m.status === 'done' ? 'Уже зарегистрирован' : 'Сначала выбери сторону', true); return; }
    const changes = await computeChanges(h, m);
    const stats = m.stats || {};
    const rows = changes.map((c) => {
      const s = stats[c.key] || [0, 0, 0];
      return { tg: Number(c.key), win: c.win, k: s[0], a: s[1], d: s[2], before: c.before, after: c.after };
    });
    if (!(await h.matchApply(id, rows))) { await answer('Уже зарегистрирован', true); return; }
    await answer('Матч зарегистрирован ✅');
    const done = (await h.matchGet(id))!;
    // With the staff group bound: the result goes to «Скрины матчей» and the registrars' topic is deleted.
    const own = done.roster.some((p) => p.tg === cb.from.id); // allowed, but everybody sees it
    const posted = (await staffTopic(h, 'shots')) ? await postShot(env, h, done, changes, own) : false;
    if (own) await logOwnMatch(env, h, id, { nick: nameOf(cb.from), tg: cb.from.id, user: cb.from.username }, changes.find((c) => Number(c.key) === cb.from.id)?.delta ?? 0);
    if (posted) {
      const del = await botApi(token, 'deleteForumTopic', { chat_id: m.chat, message_thread_id: m.topic });
      if (!del.ok) {
        console.warn('deleteForumTopic', del.description);
        await botApi(token, 'editMessageText', { chat_id: m.chat, message_id: cb.message?.message_id, parse_mode: 'HTML', text: doneText(done, changes) + '\n\n📸 Матч в стафф-группе («Скрины матчей»). Ветку не удалось удалить: дай боту право «Удалять сообщения».' });
        await botApi(token, 'editMessageCaption', { chat_id: m.chat, message_id: m.msg, caption: captionOf(done), parse_mode: 'HTML' });
        await botApi(token, 'closeForumTopic', { chat_id: m.chat, message_thread_id: m.topic });
        await botApi(token, 'editForumTopic', { chat_id: m.chat, message_thread_id: m.topic, name: `✅ Матч #${id}` });
      }
    } else {
      await botApi(token, 'editMessageText', { chat_id: m.chat, message_id: cb.message?.message_id, parse_mode: 'HTML', text: doneText(done, changes) });
      await refreshPhoto(token, done);
      await botApi(token, 'editForumTopic', { chat_id: m.chat, message_thread_id: m.topic, name: `✅ Матч #${id}` });
    }
    // The result card goes to «История игр» and, with each player's own caption, to their private chat.
    const dms = await notifyPlayers(h, done, changes);
    const nc = await h.nickColors(done.roster.filter((p) => p.tg).map((p) => p.tg!));
    const bn = await h.bannersOf(done.roster.filter((p) => p.tg).map((p) => p.tg!));
    const tg = await h.clanTagMap(done.roster.filter((p) => p.tg).map((p) => p.tg!));
    const queued = await h.postAdd('history', { card: buildResult(done, changes, nc, bn, tg), dms, host: await appHost(h) }, 'history:' + id);
    if (!queued) for (const d of dms) await botApi(token, 'sendMessage', { chat_id: d.tg, parse_mode: 'HTML', text: d.text });
    return;
  }

  if (act === 'undo') {
    const back = await h.matchUndo(id);
    if (!back) { await answer('Нечего отменять', true); return; }
    await answer('Регистрация отменена, ELO возвращён');
    const card = await h.postForget('history:' + id); // the result card in the public group goes too
    if (card) await botApi(token, 'deleteMessage', { chat_id: card.chat, message_id: card.msg });
    const t = (await h.matchGet(id))!;
    await refreshPhoto(token, t);
    await botApi(token, 'editForumTopic', { chat_id: m.chat, message_thread_id: m.topic, name: `Матч #${id} · ${leagueName(m.lg)}` });
    await say(token, t, `↩️ <b>${esc(nameOf(cb.from))}</b> отменил регистрацию. ELO игрокам возвращён, можно регистрировать заново.`);
    await tellUndo(h, token, id, back);
    return;
  }
  await answer('?');
}

/** «Регистрация отменена» to every player: in the app's bell and from the bot. The ELO of a calibration stays hidden. */
async function tellUndo(h: HubStub, token: string, id: number, back: UndoRow[]): Promise<void> {
  for (const b of back) {
    const lines = [b.cal ? `Матч калибровки не засчитан, сейчас ${b.played}/${CALIB_MATCHES}.` : `ELO возвращён (${b.delta > 0 ? '−' + b.delta : '+' + -b.delta}).`];
    if (b.coins) lines.push(`Монеты за матч (${b.coins}) списаны.`);
    if (b.took.length) lines.push(`Больше не выполнено: ${b.took.map((t) => `«${t}»`).join(', ')}. Награда списана, её можно получить снова.`);
    await h.notify(b.tg, 'match', `Матч #${id}: регистрация отменена`, lines.join('\n'));
    await botApi(token, 'sendMessage', { chat_id: b.tg, parse_mode: 'HTML', text: `↩️ Регистрация матча <b>#${id}</b> отменена модератором. ${esc(lines.join('\n'))}` });
  }
}

/** A match closed without ELO (no good screenshot): the topic is closed, the players and the staff hear about it. */
export async function closeMatch(env: Env, h: HubStub, id: number, by: Actor): Promise<boolean> {
  const token = env.BOT_TOKEN!, was = await h.matchGet(id), t = await h.matchVoid(id);
  if (!t) return false;
  await refreshPhoto(token, t);
  await say(token, t, `🚫 <b>Матч закрыт без ELO</b> · ${actor(by)}`);
  await botApi(token, 'editForumTopic', { chat_id: t.chat, message_thread_id: t.topic, name: `🚫 Матч #${id} закрыт` });
  await botApi(token, 'closeForumTopic', { chat_id: t.chat, message_thread_id: t.topic });
  const people = t.roster.filter((p) => p.tg).map((p) => p.tg!);
  await staffSend(env, h, 'cancelled', cancelText(t, was?.score ?? null, 'Закрыт без ELO: нет подходящего скрина', by, await h.ratingOf(people, t.lg)), { inline_keyboard: [[{ text: '🔄 Перерегистрировать', callback_data: 'rr:' + id }]] });
  for (const tg of people) {
    await h.notify(tg, 'match', `Матч #${id} закрыт без ELO`, 'Нет подходящего скрина результата. ELO и статистика не изменились.');
    if ((await h.prefsOf(tg)).ntfResult) await botApi(token, 'sendMessage', { chat_id: tg, parse_mode: 'HTML', text: `🚫 Матч <b>#${id}</b> закрыт без ELO: нет подходящего скрина результата.` });
  }
  return true;
}

/** An admin frees a match from the panel: its registrar is gone. */
export async function freeMatch(env: Env, h: HubStub, id: number, by: Actor): Promise<boolean> {
  const t = await h.matchUpdate(id, ['taken', 'reg', 'side', 'confirm'], { status: 'new', taker: null, takerName: null, tmplMsg: null, stats: null, score: null, winner: null });
  if (!t) return false;
  await refreshPhoto(env.BOT_TOKEN!, t);
  await say(env.BOT_TOKEN!, t, `🔓 ${actor(by)} освободил матч, его можно взять кнопкой «Беру».`);
  return true;
}

const minutes = (n: number) => (n < 90 ? `${n} мин` : n < 36 * 60 ? `${Math.round(n / 60)} ч` : `${Math.round(n / 1440)} д`);
/** The registrars' clock (Hub alarm): calls for matches nobody takes, reminds the one who took it, gives the match back after 30 minutes. */
export async function regSweep(env: Env, h: HubStub): Promise<void> {
  const jobs = await h.regJobs(), token = env.BOT_TOKEN;
  if (!token) return;
  for (const { what, m, min } of jobs) {
    if (what === 'nobody') {
      const call = (await h.regPeople()).map((p) => personLink(p.nick, p.tg)).join(', ');
      await say(token, m, `⏰ Матч ждёт гейм-рега уже <b>${minutes(min)}</b>.${call ? '\n' + call : ''}`);
    } else if (what === 'warn') await say(token, m, `⏰ ${personLink(m.takerName, m.taker)}, матч ждёт регистрации уже <b>${minutes(min)}</b>. Через 10 минут его сможет взять другой.`);
    else {
      const t = await h.matchGet(m.id);
      if (t) await refreshPhoto(token, t);
      await say(token, m, `🔓 Матч снова свободен: ${personLink(m.takerName, m.taker)} не зарегистрировал его за 30 минут. Взять может любой гейм-рег, кнопка «Беру» под скрином.`);
    }
  }
}

/* ---------------- template with stats read from the screenshot ---------------- */

const SIDE_HEAD = { ct: '🔵 CT', t: '🔴 T' } as const;

// Telegram gives a webhook about a minute: the read stops at OCR_WAIT and the template goes out anyway,
// with a button to read the screenshot again.
const OCR_WAIT = 40_000;
async function sendTemplate(env: Env, h: HubStub, m: MatchRow, editId: number | null = null): Promise<void> {
  const token = env.BOT_TOKEN!;
  const wait = editId
    ? await botApi<{ message_id: number }>(token, 'editMessageText', { chat_id: m.chat, message_id: editId, text: '⏳ Читаю скриншот ещё раз…', parse_mode: 'HTML' }).then((r) => ({ ...r, ok: true, result: { message_id: editId } }))
    : await say(token, m, '⏳ Читаю скриншот, это займёт до минуты…');
  let read: Record<string, number[]> = {};
  let score: number[] | null = null;
  let note = '';
  try {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const { rows, score: sc } = await Promise.race([
      ocrScoreboard(env, m.fileId),
      new Promise<never>((_, rej) => { timer = setTimeout(() => rej(new Error('timeout')), OCR_WAIT); }),
    ]).finally(() => clearTimeout(timer ?? null));
    read = matchRows(m.roster, rows);
    score = sc;
    const n = Object.keys(read).length;
    note = n === m.roster.length
      ? `🤖 Прочитал со скрина всех ${n} игроков — <b>сверь цифры со скрином</b>.`
      : `🤖 Прочитал со скрина ${n} из ${m.roster.length} игроков. Где <code>? ? ?</code> — впиши сам и сверь остальное.`;
  } catch (e) {
    console.warn('ocr failed', m.id, String(e));
    note = /timeout/.test(String(e))
      ? '🤖 Скрин читался слишком долго — впиши цифры сам или нажми «Прочитать скрин ещё раз».'
      : '🤖 Скрин прочитать не получилось — впиши цифры сам или нажми «Прочитать скрин ещё раз».';
  }
  const lines = (side: 'ct' | 't') => m.roster.filter((p) => p.side === side)
    .map((p) => `${p.nick} — [${p.key}] ${read[p.key] ? read[p.key].join(' ') : '? ? ?'}`).join('\n');
  const tmpl = `Счёт: ${score ? score.join(' ') : '? ?'}\n${SIDE_HEAD.ct}\n${lines('ct')}\n${SIDE_HEAD.t}\n${lines('t')}`;
  const text =
    `📝 <b>Регистрация матча #${m.id}</b>${m.map ? ' · ' + esc(m.map) : ''}\n${note}\n\n` +
    `<pre>${esc(tmpl)}</pre>\n\n` +
    `Скопируй шаблон (нажми на него), поправь цифры в формате <b>K A D</b> — убийства, помощи, смерти — и отправь сюда ответом.\n` +
    `<b>Счёт</b> — сначала раунды победителей, потом проигравших (например <code>Счёт: 13 11</code>).`;
  const all = Object.keys(read).length === m.roster.length && !!score;
  const kb = all ? undefined : { inline_keyboard: [[{ text: '🔁 Прочитать скрин ещё раз', callback_data: 'ocr:' + m.id }]] };
  const sent = wait.ok
    ? await botApi<{ message_id: number }>(token, 'editMessageText', { chat_id: m.chat, message_id: wait.result!.message_id, text, parse_mode: 'HTML', ...(kb ? { reply_markup: kb } : {}) })
    : await say(token, m, text, kb ? { reply_markup: kb } : {});
  const msgId = wait.ok ? wait.result!.message_id : sent.result?.message_id ?? null;
  await h.matchUpdate(m.id, ['reg'], { tmplMsg: msgId });
}

interface OcrRow { name: string; k: number; a: number; d: number }

async function ocrScoreboard(env: Env, fileId: string | null): Promise<{ rows: OcrRow[]; score: number[] | null }> {
  if (!env.AI) throw new Error('no AI binding');
  if (!fileId) throw new Error('no screenshot');
  const token = env.BOT_TOKEN!;
  const f = await botApi<{ file_path: string }>(token, 'getFile', { file_id: fileId });
  if (!f.ok) throw new Error('getFile ' + f.description);
  const img = await fetch(`https://api.telegram.org/file/bot${token}/${f.result!.file_path}`);
  if (!img.ok) throw new Error('download ' + img.status);
  const bytes = new Uint8Array(await img.arrayBuffer());
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  const prompt =
    'This is the end-of-match scoreboard of the mobile shooter Standoff 2 (two teams, up to 5 players each). ' +
    'For every player row, read the nickname exactly as written and the numbers of kills (K), assists (A) and deaths (D). ' +
    'Ignore score/points, ping and money columns. Also read the final match score: the two numbers of rounds won by the teams, shown big at the top. ' +
    'Answer with JSON only: {"score":[13,11],"players":[{"name":"...","k":0,"a":0,"d":0}]}.';
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const out: any = await (env.AI as any).run(OCR_MODEL, {
    messages: [{ role: 'user', content: [
      { type: 'text', text: prompt },
      { type: 'image_url', image_url: { url: 'data:image/jpeg;base64,' + btoa(bin) } },
    ] }],
    reasoning_effort: 'low',
    max_completion_tokens: 2000,
    response_format: { type: 'json_object' },
  });
  let raw: unknown = out?.response ?? out?.choices?.[0]?.message?.content ?? out;
  if (typeof raw === 'string') {
    const j = raw.match(/\{[\s\S]*\}/);
    raw = j ? JSON.parse(j[0]) : null;
  }
  const players = (raw as { players?: unknown[] } | null)?.players;
  if (!Array.isArray(players)) throw new Error('no players in answer');
  const num = (v: unknown) => { const n = Math.round(Number(v)); return Number.isFinite(n) && n >= 0 && n < 200 ? n : -1; };
  const rows = players.map((p) => p as Record<string, unknown>)
    .map((p) => ({ name: String(p.name ?? ''), k: num(p.k), a: num(p.a), d: num(p.d) }))
    .filter((p) => p.name && p.k >= 0 && p.a >= 0 && p.d >= 0);
  const sc = (raw as { score?: unknown[] } | null)?.score;
  const score = Array.isArray(sc) && sc.length === 2 ? sc.map((v) => num(v)) : null;
  return { rows, score: score && score.every((n) => n >= 0 && n <= 40) ? [Math.max(score[0], score[1]), Math.min(score[0], score[1])] : null };
}

const norm = (s: string) => s.toLowerCase().replace(/\[[^\]]*\]/g, '').replace(/[^\p{L}\p{N}]/gu, '');

function similarity(a: string, b: string): number {
  if (!a || !b) return 0;
  if (a === b) return 1;
  if (a.includes(b) || b.includes(a)) return 0.9;
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return 1 - dp[a.length][b.length] / Math.max(a.length, b.length);
}

/** Pairs screenshot rows with the match roster by nickname; unsure pairs are left out. */
export function matchRows(roster: RosterPlayer[], rows: OcrRow[]): Record<string, number[]> {
  const pairs: { key: string; row: number; s: number }[] = [];
  roster.forEach((p) => rows.forEach((r, i) => pairs.push({ key: p.key, row: i, s: similarity(norm(p.nick), norm(r.name)) })));
  pairs.sort((x, y) => y.s - x.s);
  const out: Record<string, number[]> = {}, used = new Set<number>();
  for (const q of pairs) {
    if (q.s < 0.6 || out[q.key] || used.has(q.row)) continue;
    out[q.key] = [rows[q.row].k, rows[q.row].a, rows[q.row].d];
    used.add(q.row);
  }
  return out;
}

/* ---------------- registrar sends the filled template ---------------- */

export function parseStats(text: string, roster: RosterPlayer[]): { stats: Record<string, number[]>; missing: string[]; score: number[] | null } {
  const stats: Record<string, number[]> = {};
  let score: number[] | null = null;
  for (const line of text.split('\n')) {
    const sc = /^\s*сч[её]т\D*?(\d{1,2})\D+(\d{1,2})\s*$/i.exec(line);
    if (sc) { const a = Number(sc[1]), b = Number(sc[2]); score = [Math.max(a, b), Math.min(a, b)]; continue; }
    const r = /\[([^\]\s]+)\]\s*(\d{1,3})\s+(\d{1,3})\s+(\d{1,3})\s*$/.exec(line.trim());
    if (r) stats[r[1]] = [Number(r[2]), Number(r[3]), Number(r[4])];
  }
  const missing = roster.filter((p) => !stats[p.key]).map((p) => p.nick);
  for (const k of Object.keys(stats)) if (!roster.some((p) => p.key === k)) delete stats[k];
  return { stats, missing, score };
}

/** Numbers that can't be true stop the registration; doubtful ones are shown to the registrar. MR12: 13 wins, 25 rounds at most. */
export function checkStats(roster: RosterPlayer[], stats: Record<string, number[]>, score: number[] | null): { bad: string[]; doubt: string[] } {
  const bad: string[] = [], doubt: string[] = [];
  if (!score) return { bad: ['Нет счёта. Первая строка должна быть такой: <code>Счёт: 13 7</code>, сначала раунды победителей.'], doubt };
  if (score[0] !== 13 || score[1] > 12) return { bad: [`Счёт ${score.join(':')} не подходит. По правилам игра идёт до 13 побед, это от 13:0 до 13:12.`], doubt };
  const rounds = score[0] + score[1], sum = { ct: [0, 0], t: [0, 0] };
  for (const p of roster) {
    const [k, a, d] = stats[p.key] || [0, 0, 0];
    if (d > rounds) bad.push(`<b>${esc(p.nick)}</b>: ${d} смертей, а раундов было ${rounds}.`);
    if (k > rounds * 5) bad.push(`<b>${esc(p.nick)}</b>: ${k} убийств за ${rounds} раундов не бывает.`);
    else if (k > 60) doubt.push(`${esc(p.nick)}: ${k} убийств`);
    if (a > rounds * 5) bad.push(`<b>${esc(p.nick)}</b>: ${a} помощей за ${rounds} раундов не бывает.`);
    sum[p.side][0] += k; sum[p.side][1] += d;
  }
  for (const [s, o] of [['ct', 't'], ['t', 'ct']] as const) if (sum[s][0] > sum[o][1]) doubt.push(`у ${s.toUpperCase()} убийств ${sum[s][0]}, а смертей у ${o.toUpperCase()} только ${sum[o][1]}`);
  return { bad, doubt };
}

/** A message in a match topic. Returns true if it was handled. */
export async function onGroupText(env: Env, h: HubStub, msg: GroupMsg): Promise<boolean> {
  if (!msg.message_thread_id || !msg.from || !(msg.text || '').includes('[')) return false;
  const m = await h.matchByTopic(String(msg.chat.id), msg.message_thread_id);
  if (!m || !['reg', 'side', 'confirm'].includes(m.status)) return false;
  const token = env.BOT_TOKEN!;
  if (!(await mayWork(env, h, m, msg.from.id))) return false;
  const reply = (text: string, extra: Record<string, unknown> = {}) => botApi(token, 'sendMessage', {
    chat_id: m.chat, message_thread_id: m.topic, text, parse_mode: 'HTML',
    reply_parameters: { message_id: msg.message_id, allow_sending_without_reply: true }, ...extra,
  });
  const { stats, missing, score } = parseStats(msg.text!, m.roster);
  if (missing.length) {
    await reply(`⚠️ Не вижу цифр у: <b>${missing.map(esc).join(', ')}</b>.\nУ каждого игрока в конце строки должно быть три числа: <b>K A D</b>, например <code>[123456] 12 3 8</code>.`);
    return true;
  }
  const { bad, doubt } = checkStats(m.roster, stats, score);
  if (bad.length) { await reply(`⚠️ <b>Проверь цифры:</b>\n${bad.slice(0, 6).map((x) => '• ' + x).join('\n')}\n\nИсправь и отправь ещё раз.`); return true; }
  const t = await h.matchUpdate(m.id, ['reg', 'side', 'confirm'], { status: 'side', stats, score, winner: null });
  if (!t) return true;
  await reply(
    `✅ Статистика принята, счёт ${score!.join(':')}.${doubt.length ? `\n⚠️ Сверь со скрином: ${doubt.join('; ')}.` : ''}\n\n` +
    '❓ <b>За какую сторону НАЧИНАЛА игру команда-победитель?</b>\n' +
    'Смотри по списку игроков в начале ветки, а не по скрину: на скрине победители могут быть уже за другую сторону.',
    { reply_markup: { inline_keyboard: [[{ text: '🔵 CT', callback_data: `win:${m.id}:ct` }, { text: '🔴 T', callback_data: `win:${m.id}:t` }]] } },
  );
  return true;
}

/* ---------------- ELO ---------------- */

async function computeChanges(h: HubStub, m: MatchRow): Promise<EloChange[]> {
  const ids = m.roster.filter((p) => p.tg).map((p) => p.tg!) ;
  const rating = await h.ratingOf(ids, m.lg);
  const stats = m.stats || {};
  return matchChanges(m.roster.map((p) => {
    const r = p.tg ? rating[p.tg] : undefined;
    const s = stats[p.key] || [0, 0, 0];
    return { key: p.key, side: p.side, elo: r ? r.elo : START_ELO, played: r ? r.played : 0, k: s[0], a: s[1], d: s[2], real: !!r };
  }), m.winner || 'ct');
}

const sign = (n: number) => (n > 0 ? '+' + n : n < 0 ? '−' + -n : '0');

function changeLines(m: MatchRow, changes: EloChange[]): string {
  const byKey = new Map(changes.map((c) => [c.key, c]));
  const stats = m.stats || {};
  const block = (side: 'ct' | 't') => m.roster.filter((p) => p.side === side).map((p) => {
    const c = byKey.get(p.key), s = stats[p.key] || [0, 0, 0];
    const tail = c ? `${c.before} → <b>${c.after}</b> (${sign(c.delta)})${c.calib ? ' · калибр.' : ''}` : 'без ELO (демо)';
    return `${c ? lvEm(c.after, c.calib ? 0 : null, m.lg) + ' ' : ''}${esc(p.nick)} · ${s.join('/')} · ${tail}`;
  }).join('\n');
  const won = m.winner;
  return `${em('ct')} CT ${won === 'ct' ? '🏆 ПОБЕДА' : 'поражение'}\n${block('ct')}\n\n${em('t')} T ${won === 't' ? '🏆 ПОБЕДА' : 'поражение'}\n${block('t')}`;
}

function previewText(m: MatchRow, changes: EloChange[]): string {
  return `🧮 <b>Проверь итог матча #${m.id}</b> (K/A/D · ELO)\nСчёт: <b>${m.score ? m.score.join(':') : 'не указан'}</b>\n\n${changeLines(m, changes)}\n\nВсё верно — жми «Подтвердить».`;
}

function doneText(m: MatchRow, changes: EloChange[]): string {
  return `✅ <b>Матч #${m.id} зарегистрирован</b> · ${esc(m.takerName)}\n\n${changeLines(m, changes)}`;
}

export interface ResultOf { win: boolean; calib: boolean; before: number; after: number; delta: number; kad: number[]; played: number; coins: number; prem: boolean; std?: { games: number; need: number; rate: number; min: number } }
/** The player's private message after a match: who won, the score from his side, his numbers and his level badge. */
export function resultText(m: Pick<MatchRow, 'id' | 'map' | 'score' | 'lg'>, r: ResultOf): string {
  const L = [`<blockquote>${em(r.win ? 'win' : 'lose')} <b>${r.win ? 'ПОБЕДА' : 'ПОРАЖЕНИЕ'}</b>${m.score ? ` · <b>${(r.win ? m.score : [...m.score].reverse()).join(':')}</b>` : ''}</blockquote>`];
  L.push(`${em('game')} Матч <b>#${m.id}</b>${m.lg === 'q' ? ' · QUAL' : ''}`);
  if (m.map) L.push(`${mapEm(m.map)} Карта: <b>${esc(m.map)}</b>`);
  L.push(`${em('target')} K/A/D: <b>${r.kad.join('/')}</b>`);
  if (r.coins) L.push(`${em('coin')} +<b>${r.coins}</b> Clutch Coins${r.prem ? ' (Premium ×2)' : ''}`);
  if (!r.calib) L.push(`${em(r.delta < 0 ? 'fall' : 'elo')} ELO${m.lg === 'q' ? ' QUAL' : ''}: ${r.before} → <b>${r.after}</b> (${sign(r.delta)})`);
  const lv = levelOf(r.after), was = levelOf(r.before), b = lvEm(r.after, null, m.lg);
  if (r.played < CALIB_MATCHES) L.push(`${em('lv0')} Калибровка${m.lg === 'q' ? ' QUAL' : ''} <b>${r.played}/${CALIB_MATCHES}</b>`);
  else if (r.calib && r.played === CALIB_MATCHES) L.push(`\n${b} <b>Калибровка${m.lg === 'q' ? ' QUAL' : ''} пройдена!</b> Твой уровень: <b>${lv}</b> · ${r.after} ELO`);
  else {
    const next = nextLevelAt(r.after);
    L.push(lv > was ? `\n${b} <b>Новый уровень: ${lv}</b>${next ? ` · до следующего ${next - r.after} ELO` : ''}` : `${b} Уровень <b>${lv}</b>${lv < was ? ` (был ${was})` : ''}${next ? ` · до следующего ${next - r.after} ELO` : ''}`);
  }
  if (r.std) L.push(`${em('medal')} Стандарт QUAL: <b>${r.std.games}/${r.std.need}</b> игр · рейтинг <b>${r.std.rate.toFixed(2)}</b> (нужно от ${r.std.min.toFixed(2)})`);
  return L.join('\n');
}

/** In-app notices for every player; returns the private messages to send (with the result card). */
async function notifyPlayers(h: HubStub, m: MatchRow, changes: EloChange[]): Promise<DmTarget[]> {
  const dms: DmTarget[] = [];
  const ids = changes.map((c) => Number(c.key));
  const rating = await h.ratingOf(ids, m.lg);
  const coins = await h.matchCoinsOf(m.id), std = m.lg === 'q' ? await h.qualStds(ids) : {};
  for (const c of changes) {
    const r = rating[c.key];
    const s = (m.stats || {})[c.key] || [0, 0, 0];
    // During calibration ELO is hidden, so the messages don't mention it at all.
    await h.notify(Number(c.key), 'match', `${c.win ? 'Победа' : 'Поражение'} · матч #${m.id}${m.map ? ' · ' + m.map : ''}`,
      `K/A/D ${s.join('/')}` + (c.calib ? '' : ` · ELO ${c.delta > 0 ? '+' : ''}${c.delta}`));
    if (!(await h.prefsOf(Number(c.key))).ntfResult) continue;
    const got = coins[Number(c.key)];
    dms.push({ tg: Number(c.key), text: resultText(m, { win: c.win, calib: c.calib, before: c.before, after: c.after, delta: c.delta, kad: s, played: r ? r.played : CALIB_MATCHES + 1, coins: got?.n || 0, prem: !!got?.prem, std: std[c.key] }) });
  }
  return dms;
}


/* ---------------- staff group: registered and cancelled matches ---------------- */

async function senderOf(h: HubStub, m: MatchRow): Promise<string> {
  const all = await h.matchReporters(m.id), ids = m.sender ? [m.sender, ...all] : all;
  const b = ids.length ? (await h.brief([ids[0]]))[ids[0]] : null;
  return b ? who(b.nick, ids[0], b.user) : '—';
}

/** «Скрины матчей»: the screenshot with the result and an undo button. */
async function postShot(env: Env, h: HubStub, m: MatchRow, changes: EloChange[], own = false): Promise<boolean> {
  const elo: Record<string, { after: number; delta: number; calib: boolean }> = {};
  for (const c of changes) elo[c.key] = { after: c.after, delta: c.delta, calib: c.calib };
  const caption = shotCaption(m, await senderOf(h, m), elo) + (own ? '\n\n⚠️ <b>Гейм-рег сам играл в этом матче</b>' : '');
  const markup = { inline_keyboard: [[{ text: '↩️ Отменить регистрацию', callback_data: 'su:' + m.id }]] };
  const r = m.fileId ? await staffPhoto(env, h, 'shots', m.fileId, caption, markup, 'shot:' + m.id) : await staffSend(env, h, 'shots', caption, markup, 'shot:' + m.id);
  if (r && r.msg) await h.setSetting('shot_msg:' + m.id, `${r.chat}:${r.msg}`);
  return !!r;
}

async function staffAction(env: Env, h: HubStub, cb: CbQuery, act: string, m: MatchRow, answer: (t: string, alert?: boolean) => Promise<unknown>): Promise<void> {
  const token = env.BOT_TOKEN!;
  const role = await roleFor(env, h, cb.from.id);
  const by = nameOf(cb.from);
  const me: Actor = { nick: by, tg: cb.from.id, user: cb.from.username };
  if (act === 'su') {
    if (!role || !['admin', 'owner'].includes(role) && !(role === 'game_reg' && m.taker === cb.from.id)) { await answer('Отменить регистрацию может админ или гейм-рег, который её сделал.', true); return; }
    const score = m.score;
    const back = await h.matchUndo(m.id);
    if (!back) { await answer('Нечего отменять', true); return; }
    await answer('Регистрация отменена, ELO возвращён');
    const card = await h.postForget('history:' + m.id);
    if (card) await botApi(token, 'deleteMessage', { chat_id: card.chat, message_id: card.msg });
    if (cb.message) await botApi(token, 'editMessageReplyMarkup', { chat_id: cb.message.chat.id, message_id: cb.message.message_id, reply_markup: { inline_keyboard: [[{ text: `↩️ Отменено · ${by}`.slice(0, 60), callback_data: 'noop' }]] } });
    const t = (await h.matchGet(m.id))!;
    const players = await h.ratingOf(t.roster.filter((p) => p.tg).map((p) => p.tg!), t.lg);
    await staffSend(env, h, 'cancelled', cancelText(t, score, 'Регистрация отменена — ELO возвращён', me, players),
      { inline_keyboard: [[{ text: '🔄 Перерегистрировать', callback_data: 'rr:' + m.id }]] });
    await tellUndo(h, token, m.id, back);
    return;
  }
  // rr: a new topic in the registrars' group, the match starts over from «Беру».
  if (!role || !['game_reg', 'admin', 'owner'].includes(role)) { await answer('Перерегистрировать может Game Reg или админ.', true); return; }
  if (m.status === 'done') { await answer('Матч уже зарегистрирован', true); return; }
  const chat = await h.getSetting('games_chat');
  if (!chat) { await answer('Беседа гейм-регов не привязана', true); return; }
  const topic = await botApi<{ message_thread_id: number }>(token, 'createForumTopic', { chat_id: chat, name: `🔄 Матч #${m.id} · ${leagueName(m.lg)}`, icon_color: 16478047 });
  if (!topic.ok) { await answer('Не получилось создать ветку: ' + (topic.description || '?'), true); return; }
  const thread = topic.result!.message_thread_id;
  const caption = m.caption + `\n\n🔄 <b>Перерегистрация</b> · ${actor(me)}`;
  const sent = m.fileId
    ? await botApi<{ message_id: number }>(token, 'sendPhoto', { chat_id: chat, message_thread_id: thread, photo: m.fileId, caption, parse_mode: 'HTML', reply_markup: firstButtons(m.id) })
    : await botApi<{ message_id: number }>(token, 'sendMessage', { chat_id: chat, message_thread_id: thread, text: caption, parse_mode: 'HTML', reply_markup: firstButtons(m.id) });
  if (!sent.ok) { await answer('Не получилось отправить в ветку', true); return; }
  const t = await h.matchReopen(m.id, chat, thread, sent.result!.message_id);
  if (!t) { await answer('Уже нельзя', true); return; }
  await answer('Матч снова у гейм-регов');
  if (cb.message) await botApi(token, 'editMessageReplyMarkup', { chat_id: cb.message.chat.id, message_id: cb.message.message_id, reply_markup: { inline_keyboard: [[{ text: `🔄 Отправлен на перерегистрацию · ${by}`.slice(0, 60), callback_data: 'noop' }]] } });
}
