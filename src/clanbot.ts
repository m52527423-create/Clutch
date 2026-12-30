// Clan invitations in the bot (30.12): the message with «Вступить» / «Отказаться» and the clan's link t.me/<bot>?start=clan_<code>.
import type { Env } from './worker';
import type { Hub } from './hub';
import type { CbQuery } from './matchreg';
import type { ClanBrief } from './clans';
import { botApi } from './telegram';
import { appUrl, dm, em, emId, esc } from './botui';

type HubStub = DurableObjectStub<Hub>;
const num = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
const nameOf = (c: Pick<ClanBrief, 'tag' | 'name'>) => `<b>[${esc(c.tag)}] ${esc(c.name)}</b>`;

export function clanInvText(c: ClanBrief, by: string): string {
  return `<blockquote>${em('clan')} <b>ПРИГЛАШЕНИЕ В КЛАН</b></blockquote>\n${by ? `<b>${esc(by)}</b> зовёт тебя в ${nameOf(c)}` : `Тебя зовут в ${nameOf(c)}`}\n\n` +
    `${em('party')} Состав: <b>${c.members} из ${c.slots}</b>\n${em('trophy')} Место в топе: <b>#${c.rank}</b>, <b>${num(c.elo)}</b> ELO`;
}

/** The invitation as a private message. The answer is given right here or in the app. */
export async function sendClanInv(env: Env, host: string, tg: number, c: ClanBrief, by: string): Promise<void> {
  const icon = (k: 'yes' | 'no' | 'clan') => (emId(k) ? { icon_custom_emoji_id: emId(k) } : {});
  const body = { chat_id: tg, text: clanInvText(c, by), parse_mode: 'HTML', link_preview_options: { is_disabled: true } };
  const kb = (fancy: boolean) => ({ inline_keyboard: [
    [{ text: 'Вступить', callback_data: 'ci:y:' + c.id, ...(fancy ? icon('yes') : {}) }, { text: 'Отказаться', callback_data: 'ci:n:' + c.id, ...(fancy ? icon('no') : {}) }],
    [{ text: 'Посмотреть клан', web_app: { url: appUrl(host) }, ...(fancy ? icon('clan') : {}) }]] });
  const r = await botApi(env.BOT_TOKEN!, 'sendMessage', { ...body, reply_markup: kb(true) });
  if (!r.ok && !/blocked|deactivated|chat not found/i.test(r.description || '')) await botApi(env.BOT_TOKEN!, 'sendMessage', { ...body, text: body.text.replace(/<\/?tg-emoji[^>]*>/g, ''), reply_markup: kb(false) });
}

const ERR: Record<string, string> = {
  not_registered: 'Сначала пройди регистрацию в приложении, приглашение подождёт.',
  no_clan: 'Этого клана больше нет.', in_clan: 'Ты уже в другом клане. Сначала выйди из него.',
  no_inv: 'Приглашение уже не действует.', clan_full: 'В клане сейчас нет свободных мест. Попробуй позже.',
};

export async function onClanButton(env: Env, h: HubStub, host: string, cb: CbQuery): Promise<void> {
  const token = env.BOT_TOKEN!, m = /^ci:([yn]):(\d+)$/.exec(String(cb.data)), yes = m?.[1] === 'y';
  const say = (text: string, show_alert = false) => botApi(token, 'answerCallbackQuery', { callback_query_id: cb.id, text, show_alert });
  if (!m) { await say('Кнопка устарела'); return; }
  const r = await h.clanAnswer(cb.from.id, Number(m[2]), yes);
  const over = async (text: string) => { if (cb.message) await botApi(token, 'editMessageText', { chat_id: cb.message.chat.id, message_id: cb.message.message_id, text, parse_mode: 'HTML', reply_markup: { inline_keyboard: [[{ text: yes && r.ok ? 'Открыть клан' : 'Открыть Clutch', web_app: { url: appUrl(host) } }]] } }); };
  if (!r.ok) {
    await say(ERR[r.error] || 'Не получилось, попробуй ещё раз.', true);
    if (r.error === 'no_inv' || r.error === 'no_clan') await over(`${em('hourglass')} ${ERR[r.error]}`);
    return;
  }
  await say(yes ? 'Ты в клане!' : 'Приглашение отклонено');
  await over(yes ? `${em('yes')} Ты вступил в клан <b>${esc(r.clan)}</b>. Удачных игр!` : `${em('no')} Ты отказался от приглашения в <b>${esc(r.clan)}</b>.`);
}

/** /start clan_<code>: the invitation waits in the app, also for somebody who has not registered yet. */
export async function clanStart(env: Env, h: HubStub, host: string, from: { id: number }, code: string): Promise<void> {
  const r = await h.clanByCode(from.id, code), token = env.BOT_TOKEN!;
  if (!r.ok) {
    const T: Record<string, string> = { bad_link: 'Эта ссылка больше не работает. Попроси в клане новую.', in_this_clan: 'Ты уже в этом клане.' };
    await dm(token, host, from.id, `${em('clan')} ${T[r.error] || ERR[r.error] || 'Не получилось, попробуй ещё раз.'}`, { text: 'Открыть Clutch', icon: 'game' });
    return;
  }
  if (r.reg) { await sendClanInv(env, host, from.id, r.clan, ''); return; }
  await dm(token, host, from.id, clanInvText(r.clan, '') + `\n\nСначала пройди регистрацию, это пара минут. Приглашение подождёт тебя в приложении ${em('down')}`, { text: 'Пройти регистрацию', icon: 'shield' });
}
