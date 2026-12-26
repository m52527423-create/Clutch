// Paid services, sold for Telegram Stars (XTR): nick change, gradient nick, unwarn, stats reset.
// Flow: the app asks /api/shop/buy → order + invoice link → Telegram.WebApp.openInvoice →
// pre_checkout_query (checked again here) → successful_payment → the Hub applies the order.
// If an order can't be applied after payment (nick taken in between), the Stars are refunded.
import { botApi, webhookSecret, type TgUser } from './telegram';
import { dm } from './botui';
import { logPurchase } from './staff';
import type { Env } from './worker';
import type { Hub } from './hub';

type HubStub = DurableObjectStub<Hub>;

export { NICK_COLORS, ncById, ncGradient } from './nickcolor';
import { ncById } from './nickcolor';

import { C as CAT, type EconCfg } from './econ';
import { QUAL } from './qual';

export type ItemId = 'nick' | 'unwarn' | 'reset' | 'nc30' | 'nc90' | 'pr30' | 'pr90' | 'pr180' | 'ql30' | 'pack0' | 'pack1' | 'pack2' | 'pack3';
const fmt = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const PREM_DESC = 'Монеты за матч ×2, награда дня ×2, −10% в магазине за монеты, прокрутка рулетки каждый день, цветной ник, значок и капитан первым.';
export const ITEMS: Record<ItemId, { stars: number; title: string; desc: string; days?: number; coins?: number }> = {
  nick: { stars: 29, title: 'Смена никнейма', desc: 'Новый ник в Clutch Faceit.' },
  nc30: { stars: 29, title: 'Цветной ник · 30 дней', desc: 'Градиентный ник на 30 дней. Цвет меняешь сколько угодно, пока идёт срок.', days: 30 },
  nc90: { stars: 69, title: 'Цветной ник · 90 дней', desc: 'Градиентный ник на 90 дней. Цвет меняешь сколько угодно, пока идёт срок.', days: 90 },
  unwarn: { stars: 35, title: 'Снятие предупреждения', desc: 'Снимает одно активное предупреждение.' },
  reset: { stars: 99, title: 'Сброс статистики', desc: 'K/D, AVG, победы и винрейт — в ноль. Матчи, история, ELO и уровень остаются.' },
  pr30: { stars: 100, title: 'Premium · 30 дней', desc: PREM_DESC, days: 30 },
  pr90: { stars: 250, title: 'Premium · 90 дней', desc: PREM_DESC, days: 90 },
  pr180: { stars: 450, title: 'Premium · 180 дней', desc: PREM_DESC, days: 180 },
  ql30: { stars: 300, title: 'QUAL Лига · 30 дней', desc: `Доступ в высшую лигу: свои лобби, свой ELO и топ. Выполни стандарт (${QUAL.games} игр со средним рейтингом от ${QUAL.rate.toFixed(2)}), и следующий месяц бесплатный.`, days: QUAL.days },
  // Clutch Coins packs (catalog.json → packs: coins, stars, tag).
  ...(Object.fromEntries(CAT.packs.map(([coins, stars], i) => [`pack${i}`, { stars, title: `${fmt(coins)} Clutch Coins`, desc: `${fmt(coins)} Clutch Coins на баланс в Clutch Faceit.`, coins }])) as Record<'pack0' | 'pack1' | 'pack2' | 'pack3', { stars: number; title: string; desc: string; coins: number }>),
};
export const isItem = (v: unknown): v is ItemId => typeof v === 'string' && v in ITEMS;
type ItemInfo = { stars: number; title: string; desc: string; days?: number; coins?: number };
/** The items with the prices set in the admin panel (project settings). */
export function itemsFor(cfg: EconCfg): Record<ItemId, ItemInfo> {
  const out = {} as Record<ItemId, ItemInfo>;
  for (const k of Object.keys(ITEMS) as ItemId[]) {
    const base = ITEMS[k];
    if (k.startsWith('pack')) {
      const [coins, stars] = cfg.packs[Number(k.slice(4))];
      out[k] = { ...base, stars, coins, title: `${fmt(coins)} Clutch Coins`, desc: `${fmt(coins)} Clutch Coins на баланс в Clutch Faceit.` };
    } else out[k] = { ...base, stars: cfg.stars[k as 'nick'] };
  }
  return out;
}
export const prices = (cfg: EconCfg) => Object.fromEntries(Object.entries(itemsFor(cfg)).map(([k, v]) => [k, v.stars])) as Record<ItemId, number>;
/** Services a promo code can give for free («купон»): the next purchase of it costs nothing. */
export const VOUCHER_ITEMS: ItemId[] = ['nick', 'unwarn', 'reset'];

export const SHOP_ERR: Record<string, string> = {
  nick_taken: 'Этот ник уже занят',
  bad_nick: 'Ник: от 2 до 20 символов, минимум две буквы или цифры',
  nick_tag: 'Скобки в нике нельзя: тег клана ставится сам',
  nick_reserved: 'Такой ник занят: он похож на администрацию',
  nick_rude: 'Ник с матом или оскорблением не подойдёт',
  nick_wait: 'Дождись регистрации матча QUAL: до неё ник менять нельзя (правило 6.2)',
  same_nick: 'Это и так твой ник',
  no_warns: 'У тебя нет активных предупреждений',
  nothing_to_reset: 'Статистика и так пустая',
  bad_color: 'Выбери цвет',
  has_qual: 'QUAL у тебя уже открыта',
  not_registered: 'Сначала пройди регистрацию',
  banned: 'Аккаунт заблокирован',
  paid_already: 'Этот заказ уже оплачен',
  no_order: 'Заказ не найден, открой магазин снова',
};

/** Stars payments need pre_checkout_query in the webhook's update list; old setups only had message + callback_query. */
export async function ensurePayUpdates(env: Env, h: HubStub): Promise<void> {
  if ((await h.getSetting('wh_pay')) === '1') return;
  const token = env.BOT_TOKEN!;
  const info = await botApi<{ url: string; allowed_updates?: string[] }>(token, 'getWebhookInfo', {});
  if (!info.ok || !info.result!.url) return;
  const want = ['message', 'callback_query', 'pre_checkout_query'];
  const have = info.result!.allowed_updates || [];
  if (!want.every((u) => have.includes(u))) {
    const r = await botApi(token, 'setWebhook', { url: info.result!.url, secret_token: await webhookSecret(token), allowed_updates: want, max_connections: 40 });
    if (!r.ok) { console.warn('setWebhook for payments failed', r.description); return; }
  }
  await h.setSetting('wh_pay', '1');
}

export async function shopBuy(env: Env, h: HubStub, user: TgUser, b: Record<string, unknown>): Promise<Record<string, unknown>> {
  if (!isItem(b.item)) return { ok: false, error: 'bad_item' };
  const item = b.item, it = itemsFor((await h.getEconCfg()).cfg as EconCfg)[item];
  const arg = item === 'nick' ? String(b.nick ?? '') : item === 'nc30' || item === 'nc90' || item.startsWith('pr') ? String(b.nc ?? '') : item.startsWith('pack') ? String(it.coins) : '';
  // A free use from a promo code: applied right away, no invoice.
  if (VOUCHER_ITEMS.includes(item)) {
    const v = await h.voucherUse(user.id, item, arg);
    if (v.ok) {
      await logPurchase(env, h, user.id, it.title + ' · купон', 0, v.text.replace(/<[^>]+>/g, '').replace(/^✅ /, ''));
      return { ok: true, applied: true, text: v.text };
    }
    if (v.error !== 'no_voucher') return { ok: false, error: v.error };
  }
  const made = await h.orderNew(user.id, item, arg, it.stars);
  if (!made.ok) return { ok: false, error: made.error };
  await ensurePayUpdates(env, h);
  const link = await botApi<string>(env.BOT_TOKEN!, 'createInvoiceLink', {
    title: it.title,
    description: item === 'nick' ? `Новый ник: ${made.arg}` : item.startsWith('nc') ? `${it.desc} Цвет: ${ncById(made.arg)?.name || ''}` : it.desc,
    payload: 'o' + made.id,
    currency: 'XTR',
    prices: [{ label: it.title, amount: it.stars }],
  });
  if (!link.ok && env.DEV_OWNER) return { ok: true, link: 'dev', order: made.id }; // local test: no Telegram here, payment is simulated via /tg/webhook
  if (!link.ok) {
    console.error('createInvoiceLink failed', link.description);
    await h.orderMark(made.id, 'failed', link.description || '');
    return { ok: false, error: 'invoice' };
  }
  return { ok: true, link: link.result, order: made.id };
}

const orderId = (payload: string) => { const m = /^o(\d+)$/.exec(payload || ''); return m ? Number(m[1]) : 0; };

export interface PreCheckout { id: string; from: TgUser; currency: string; total_amount: number; invoice_payload: string }
export interface Paid { currency: string; total_amount: number; invoice_payload: string; telegram_payment_charge_id: string }

/** Telegram asks right before taking the Stars: must answer within 10 s. */
export async function onPreCheckout(env: Env, h: HubStub, q: PreCheckout): Promise<void> {
  const r = q.currency === 'XTR' ? await h.orderCheck(orderId(q.invoice_payload), q.from.id, q.total_amount) : { ok: false as const, error: 'bad_currency' };
  await botApi(env.BOT_TOKEN!, 'answerPreCheckoutQuery', r.ok
    ? { pre_checkout_query_id: q.id, ok: true }
    : { pre_checkout_query_id: q.id, ok: false, error_message: SHOP_ERR[r.error] || 'Заказ устарел, открой магазин и попробуй снова' });
}

/** Gives the Stars of a paid order back. True also when Telegram says they went back before. */
export async function refundStars(env: Env, tg: number, charge: string): Promise<{ ok: boolean; error?: string }> {
  const r = await botApi(env.BOT_TOKEN!, 'refundStarPayment', { user_id: tg, telegram_payment_charge_id: charge });
  return r.ok || /ALREADY_REFUNDED/i.test(r.description || '') ? { ok: true } : { ok: false, error: r.description };
}

/** Payments that a server failure left in the middle (cron): applied now, or refunded. */
export async function sweepOrders(env: Env, h: HubStub, host: string): Promise<void> {
  for (const o of await h.ordersStuck()) await onPaid(env, h, host, { id: o.tg }, { currency: 'XTR', total_amount: o.stars, invoice_payload: 'o' + o.id, telegram_payment_charge_id: o.charge });
}

/** Stars received: apply the order, or give the Stars back. */
export async function onPaid(env: Env, h: HubStub, host: string, from: TgUser, p: Paid): Promise<void> {
  const token = env.BOT_TOKEN!;
  const id = orderId(p.invoice_payload);
  const r = await h.orderPay(id, from.id, p.total_amount, p.telegram_payment_charge_id);
  if (r.ok) {
    if (!r.dup) {
      await dm(token, host, from.id, r.text, { text: 'Открыть Clutch', icon: 'game' });
      await logPurchase(env, h, from.id, r.title, p.total_amount, r.text.replace(/<[^>]+>/g, '').replace(/^✅ /, ''));
    }
    return;
  }
  console.warn('paid order not applied, refunding', id, r.error);
  const back = await refundStars(env, from.id, p.telegram_payment_charge_id);
  await h.orderMark(id, back.ok ? 'refunded' : 'refund_failed', r.error);
  await dm(token, host, from.id, back.ok
    ? `⚠️ Не удалось применить покупку (${SHOP_ERR[r.error] || r.error}). Звёзды вернулись на твой счёт.`
    : `⚠️ Не удалось применить покупку (${SHOP_ERR[r.error] || r.error}). Напиши в поддержку — вернём звёзды вручную. Заказ #${id}.`);
}
