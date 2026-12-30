// Server-side economy: Clutch Coins, cases, the prize wheel, daily rewards, frames/banners/skins.
// The numbers come from src/catalog.json, which the design generator writes from the same tables the app shows.
// The app only animates what the server decided: it can't make coins or drops up.
import { bannerInfo } from './ach';
import CAT from './catalog.json';

export type Rarity = 'common' | 'rare' | 'epic' | 'legend';
export type ItemKind = 'coin' | 'frame' | 'banner' | 'skin' | 'case' | 'spins' | 'prem' | 'nc';
/** [kind, index or coin amount (prem, nc: days; case: which one opens for free), rarity] — the same shape the app uses. */
export type Drop = [ItemKind, number, Rarity];

interface Catalog {
  frames: [string, Rarity, number][]; banners: [string, Rarity, number][]; skins: [string, Rarity, string][];
  cases: [string, string, number][]; named: string[];
  rarityWeights: Record<Rarity, number>; coinMult: Record<Rarity, number>; dupCoins: number;
  wheel: { prizes: Drop[]; weights: number[] }; daily: number[]; packs: [number, number, string][];
  startBal: number; startSpins: number; importCap: number;
  noCase?: { frames: number[] }; // shop-only frames
  gone?: { frames: number[] }; // taken out of the project: the slot stays, nobody can get or wear it
  bannerFocus: number[]; // horizontal focus (%) of the shop banners' pictures
  premFrame: number; // comes with Premium, never sold or dropped
  week: { case: number; frame: number; banner: number; prizes: Drop[]; weights: number[] }; // the case of the 7th day: never sold, prizes and chances of its own
}
export const C = CAT as unknown as Catalog;
export const goneFrame = (i: unknown): boolean => ((C.gone && C.gone.frames) || []).includes(Number(i));
/** The case of the 7th day of the daily reward (30.12), and what only it gives. */
export const WCASE = C.week;
/** The banner only the prize wheel gives. */
export const WHEEL_BANNER = C.wheel.prizes.find((p) => p[0] === 'banner')?.[1] ?? -1;

const pickWeighted = (weights: number[], rnd: () => number) => {
  let r = rnd() * weights.reduce((a, b) => a + b, 0);
  for (let i = 0; i < weights.length; i++) { if (r < weights[i]) return i; r -= weights[i]; }
  return weights.length - 1;
};

/* ---------- project settings: prices, chances and rewards the owner can change from the admin panel ---------- */

/** Colour themes of the app. 0 is the standard orange, free; the rest are bought with coins. */
export const THEMES: [string, string][] = [['orange', 'Оранжевый'], ['red', 'Красный'], ['green', 'Зелёный'], ['blue', 'Синий'], ['yellow', 'Жёлтый'], ['violet', 'Фиолет'], ['pink', 'Розовый'], ['teal', 'Бирюза'], ['lime', 'Лайм'], ['bw', 'Ч/Б']];
export const THEME_PRICES = [0, 1000, 1000, 1000, 1000, 1500, 1500, 1500, 1500, 2500];

export type ServiceId = 'nick' | 'nc30' | 'nc90' | 'unwarn' | 'reset' | 'pr30' | 'pr90' | 'pr180' | 'ql30';
export const SERVICES: ServiceId[] = ['nick', 'nc30', 'nc90', 'unwarn', 'reset', 'pr30', 'pr90', 'pr180', 'ql30'];
/** Premium: coins for a match ×2, the daily reward ×2, 10% off everything sold for coins, a free wheel spin a day. */
export const PREM = { mult: 2, off: 10 };
export const premCfg = (c: EconCfg): EconCfg => {
  const cut = (a: number[]) => a.map((n) => Math.round((n * (100 - PREM.off)) / 100));
  return { ...c, frames: cut(c.frames), banners: cut(c.banners), cases: cut(c.cases), themes: cut(c.themes), daily: c.daily.map((n) => n * PREM.mult) };
};
export interface EconCfg {
  frames: number[]; banners: number[]; cases: number[]; themes: number[];
  weights: Record<Rarity, number>;
  week: number[]; // chances of the prizes of the weekly case, %
  daily: number[]; dupCoins: number; startBal: number;
  matchCoins: number; killCoins: number; // coins for a registered match and for every kill in it
  weekP: number; weekT: number; // the player of the week; each member of the party of the week (weekly.ts)
  stars: Record<ServiceId, number>;
  packs: [number, number][];
}

export function defaultCfg(): EconCfg {
  return {
    frames: C.frames.map((f) => f[2]), banners: C.banners.map((b) => b[2]), cases: C.cases.map((c) => c[2]), themes: THEME_PRICES.slice(),
    weights: { ...C.rarityWeights }, week: C.week.weights.slice(), daily: C.daily.slice(), dupCoins: C.dupCoins, startBal: C.startBal, matchCoins: 20, killCoins: 1, weekP: 5000, weekT: 3000,
    stars: { nick: 29, nc30: 29, nc90: 69, unwarn: 35, reset: 99, pr30: 100, pr90: 250, pr180: 450, ql30: 300 },
    packs: C.packs.map((p) => [p[0], p[1]] as [number, number]),
  };
}

const int = (v: unknown, lo: number, hi: number): number | null => {
  const n = Number(v);
  return Number.isInteger(n) && n >= lo && n <= hi ? n : null;
};

/** Stored settings over the defaults; anything broken in storage falls back to the default. */
export function mergeCfg(stored: unknown): EconCfg {
  const d = defaultCfg();
  const v = validateCfg(stored, true);
  return v.ok ? v.cfg : d;
}

/** Checks a whole settings object. `lenient` fills missing or broken parts from the defaults (for reading storage). */
export function validateCfg(raw: unknown, lenient = false): { ok: true; cfg: EconCfg } | { ok: false; error: string } {
  const d = defaultCfg();
  const o = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const list = (key: 'frames' | 'banners' | 'cases' | 'daily' | 'themes', lo: number, hi: number): number[] | string => {
    const a = Array.isArray(o[key]) ? (o[key] as unknown[]) : null;
    // A list added later (themes) may be missing in older saved settings: the defaults fill it.
    return d[key].map((def, i) => { const n = a ? (i < a.length ? int(a[i], lo, hi) : def) : null; if (n === null && !lenient && (a || key !== 'themes')) throw key; return n ?? def; });
  };
  try {
    const frames = list('frames', 0, 10_000_000) as number[], banners = list('banners', 0, 10_000_000) as number[];
    const cases = list('cases', 0, 10_000_000) as number[], daily = list('daily', 0, 1_000_000) as number[];
    const themes = (list('themes', 0, 10_000_000) as number[]).map((n, i) => (i === 0 ? 0 : n));
    const w = (o.weights && typeof o.weights === 'object' ? o.weights : {}) as Record<string, unknown>;
    const weights = {} as Record<Rarity, number>;
    for (const r of ['common', 'rare', 'epic', 'legend'] as Rarity[]) { const n = int(w[r], 0, 100); if (n === null && !lenient) throw 'weights'; weights[r] = n ?? d.weights[r]; }
    if (weights.common + weights.rare + weights.epic + weights.legend !== 100) { if (!lenient) throw 'weights_sum'; Object.assign(weights, d.weights); }
    // The weekly case came later (30.12): settings saved before it have no chances of it.
    const wk = Array.isArray(o.week) ? (o.week as unknown[]) : null;
    let week = d.week.map((def, i) => { const n = wk ? int(wk[i], 0, 100) : def; if (n === null && !lenient) throw 'week'; return n ?? def; });
    if (week.reduce((a, b) => a + b, 0) !== 100) { if (!lenient) throw 'week_sum'; week = d.week.slice(); }
    const one = (key: 'dupCoins' | 'startBal' | 'matchCoins' | 'killCoins' | 'weekP' | 'weekT', lo: number, hi: number) => { const n = int(o[key], lo, hi); if (n === null && !lenient) throw key; return n ?? d[key]; };
    const st = (o.stars && typeof o.stars === 'object' ? o.stars : {}) as Record<string, unknown>;
    const stars = {} as Record<ServiceId, number>;
    for (const k of SERVICES) { const n = int(st[k], 1, 100_000); if (n === null && !lenient && k !== 'ql30') throw 'stars'; stars[k] = n ?? d.stars[k]; }
    const pk = Array.isArray(o.packs) ? (o.packs as unknown[]) : [];
    const packs = d.packs.map((def, i) => {
      const p = Array.isArray(pk[i]) ? (pk[i] as unknown[]) : [];
      const c = int(p[0], 1, 100_000_000), s = int(p[1], 1, 100_000);
      if ((c === null || s === null) && !lenient) throw 'packs';
      return [c ?? def[0], s ?? def[1]] as [number, number];
    });
    return { ok: true, cfg: { frames, banners, cases, themes, weights, week, daily, dupCoins: one('dupCoins', 0, 1_000_000), startBal: one('startBal', 0, 1_000_000), matchCoins: one('matchCoins', 0, 100_000), killCoins: one('killCoins', 0, 10_000), weekP: one('weekP', 0, 1_000_000), weekT: one('weekT', 0, 1_000_000), stars, packs } };
  } catch (e) {
    return { ok: false, error: 'bad_' + String(e) };
  }
}

/** A case drop: rarity first, then an item of that rarity (or coins). Same rules as the app showed before. */
export function rollCase(ci: number, cfg: EconCfg, rnd: () => number = Math.random): Drop {
  if (ci === WCASE.case) return WCASE.prizes[pickWeighted(cfg.week, rnd)].slice() as Drop;
  const [key] = C.cases[ci], price = cfg.cases[ci];
  const named = C.named.includes(key);
  const rars: Rarity[] = ['common', 'rare', 'epic', 'legend'];
  const rar = rars[pickWeighted(rars.map((r) => cfg.weights[r]), rnd)];
  const pool: [ItemKind, number][] = [];
  const noCase = (C.noCase && C.noCase.frames) || [];
  if (!named) C.frames.forEach((f, i) => { if (f[1] === rar && !noCase.includes(i)) pool.push(['frame', i]); });
  C.banners.forEach((b, i) => { if (b[1] === rar) pool.push(['banner', i]); });
  C.skins.forEach((s, i) => { if (s[2] === key && s[1] === rar) { pool.push(['skin', i]); pool.push(['skin', i]); } });
  if (rar === 'common' || !pool.length || rnd() < 0.35) return ['coin', Math.round((price * C.coinMult[rar]) / 100) * 100, rar];
  const p = pool[Math.floor(rnd() * pool.length)];
  return [p[0], p[1], rar];
}

/** The prize wheel: a sector index and exactly what is drawn in it (owner, 27.12: the frame too). */
export function rollWheel(rnd: () => number = Math.random): { k: number; drop: Drop } {
  const k = pickWeighted(C.wheel.weights, rnd);
  return { k, drop: C.wheel.prizes[k].slice() as Drop };
}

/** The free spin comes back this long after the last free one. */
export const SPIN_FREE_MS = 86_400_000;

/** Daily reward for day n of the 7-day cycle: coins on days 1–6, the weekly case on day 7. */
export function dailyReward(n: number, cfg: EconCfg): Drop {
  return n >= 7 ? ['case', WCASE.case, 'epic'] : ['coin', cfg.daily[Math.max(1, n) - 1], 'common'];
}

export function itemName(kind: ItemKind, idx: number): string {
  if (kind === 'frame') return `Рамка «${C.frames[idx]?.[0] ?? '?'}»`;
  if (kind === 'banner') return `Баннер «${bannerInfo(idx)?.name ?? '?'}»`;
  if (kind === 'skin') return C.skins[idx]?.[0] ?? 'Скин';
  if ((kind as string) === 'theme') return `Цвет оформления «${THEMES[idx]?.[1] ?? '?'}»`;
  return kind;
}

export const RARITY_RU: Record<Rarity, string> = { common: 'обычный', rare: 'редкий', epic: 'эпический', legend: 'легендарный' };

/* ---------- rewards: promo codes and admin grants use the same list ---------- */

/** One reward line. coins/spins: n; case: ci + n; frame/banner/skin: i; nc: days + g (gradient id); v_*: a free service use. */
export interface Reward { t: 'coins' | 'spins' | 'case' | 'frame' | 'banner' | 'skin' | 'nc' | 'v_nick' | 'v_unwarn' | 'v_reset'; n?: number; ci?: number; i?: number; days?: number; g?: string }
export const VOUCHERS: Record<string, ServiceId> = { v_nick: 'nick', v_unwarn: 'unwarn', v_reset: 'reset' };

export function cleanReward(raw: unknown, ncOk: (id: string) => boolean): Reward | null {
  const o = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const t = String(o.t || '');
  if (t === 'coins') { const n = int(o.n, 1, 100_000_000); return n === null ? null : { t, n }; }
  if (t === 'spins') { const n = int(o.n, 1, 1000); return n === null ? null : { t, n }; }
  if (t === 'case') { const ci = int(o.ci, 0, C.cases.length - 1), n = int(o.n, 1, 100); return ci === null || n === null ? null : { t, ci, n }; }
  if (t === 'frame' || t === 'banner' || t === 'skin') {
    const max = (t === 'frame' ? C.frames : t === 'banner' ? C.banners : C.skins).length - 1;
    const i = int(o.i, 0, max); return i === null || (t === 'frame' && (i === C.premFrame || goneFrame(i))) ? null : { t, i };
  }
  if (t === 'nc') { const days = int(o.days, 1, 3650), g = String(o.g || ''); return days === null || (g && !ncOk(g)) ? null : { t, days, g }; }
  if (t in VOUCHERS) { const n = int(o.n, 1, 100); return n === null ? null : { t: t as Reward['t'], n }; }
  return null;
}

const fmtN = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
/** Plain text of a reward line, for logs and messages. */
export function rewardText(r: Reward, ncName: (id: string) => string = (x) => x): string {
  switch (r.t) {
    case 'coins': return `${fmtN(r.n!)} Clutch Coins`;
    case 'spins': return `${r.n} ${r.n === 1 ? 'попытка' : r.n! < 5 ? 'попытки' : 'попыток'} рулетки`;
    case 'case': return `Кейс ${C.cases[r.ci!]?.[1] ?? '?'}${r.n! > 1 ? ' ×' + r.n : ''}`;
    case 'frame': case 'banner': case 'skin': return itemName(r.t, r.i!);
    case 'nc': return `Цветной ник на ${r.days} дн.${r.g ? ' («' + ncName(r.g) + '»)' : ''}`;
    case 'v_nick': return `Смена ника${r.n! > 1 ? ' ×' + r.n : ''}`;
    case 'v_unwarn': return `Снятие варна${r.n! > 1 ? ' ×' + r.n : ''}`;
    case 'v_reset': return `Сброс статистики${r.n! > 1 ? ' ×' + r.n : ''}`;
  }
  return r.t;
}
