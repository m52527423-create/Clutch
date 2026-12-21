// Server-side economy: Clutch Coins, cases, the prize wheel, daily rewards, frames/banners/skins.
// The numbers come from src/catalog.json, which the design generator writes from the same tables the app shows.
// The app only animates what the server decided: it can't make coins or drops up.
import CAT from './catalog.json';

export type Rarity = 'common' | 'rare' | 'epic' | 'legend';
export type ItemKind = 'coin' | 'frame' | 'banner' | 'skin' | 'case' | 'boost';
/** [kind, index or coin amount, rarity] — the same shape the app uses. */
export type Drop = [ItemKind, number, Rarity];

interface Catalog {
  frames: [string, Rarity, number][]; banners: [string, Rarity, number][]; skins: [string, Rarity, string][];
  cases: [string, string, number][]; named: string[];
  rarityWeights: Record<Rarity, number>; coinMult: Record<Rarity, number>; dupCoins: number;
  wheel: { prizes: Drop[]; weights: number[] }; daily: number[]; packs: [number, number, string][];
  startBal: number; startSpins: number; importCap: number;
}
export const C = CAT as unknown as Catalog;

const pickWeighted = (weights: number[], rnd: () => number) => {
  let r = rnd() * weights.reduce((a, b) => a + b, 0);
  for (let i = 0; i < weights.length; i++) { if (r < weights[i]) return i; r -= weights[i]; }
  return weights.length - 1;
};

/** A case drop: rarity first, then an item of that rarity (or coins). Same rules as the app showed before. */
export function rollCase(ci: number, rnd: () => number = Math.random): Drop {
  const [key, , price] = C.cases[ci];
  const named = C.named.includes(key);
  const rars: Rarity[] = ['common', 'rare', 'epic', 'legend'];
  const rar = rars[pickWeighted(rars.map((r) => C.rarityWeights[r]), rnd)];
  const pool: [ItemKind, number][] = [];
  if (!named) C.frames.forEach((f, i) => { if (f[1] === rar) pool.push(['frame', i]); });
  C.banners.forEach((b, i) => { if (b[1] === rar) pool.push(['banner', i]); });
  C.skins.forEach((s, i) => { if (s[2] === key && s[1] === rar) { pool.push(['skin', i]); pool.push(['skin', i]); } });
  if (rar === 'common' || !pool.length || rnd() < 0.35) return ['coin', Math.round((price * C.coinMult[rar]) / 100) * 100, rar];
  const p = pool[Math.floor(rnd() * pool.length)];
  return [p[0], p[1], rar];
}

/** The prize wheel: a sector index and its prize (a frame prize becomes a rare frame the player doesn't have yet). */
export function rollWheel(fOwn: boolean[], rnd: () => number = Math.random): { k: number; drop: Drop } {
  const k = pickWeighted(C.wheel.weights, rnd);
  let drop = C.wheel.prizes[k].slice() as Drop;
  if (drop[0] === 'frame') {
    const cand = C.frames.map((_, i) => i).filter((i) => !fOwn[i] && C.frames[i][1] === 'rare');
    drop = ['frame', cand.length ? cand[Math.floor(rnd() * cand.length)] : C.frames.findIndex((f) => f[1] === 'rare'), 'rare'];
  }
  return { k, drop };
}

/** Daily reward for day n of the 7-day cycle: coins on days 1–6, a free case on day 7. */
export function dailyReward(n: number): Drop {
  return n >= 7 ? ['case', 0, 'epic'] : ['coin', C.daily[Math.max(1, n) - 1], 'common'];
}

export function itemName(kind: ItemKind, idx: number): string {
  if (kind === 'frame') return `Рамка «${C.frames[idx]?.[0] ?? '?'}»`;
  if (kind === 'banner') return `Баннер «${C.banners[idx]?.[0] ?? '?'}»`;
  if (kind === 'skin') return C.skins[idx]?.[0] ?? 'Скин';
  return kind;
}

export const RARITY_RU: Record<Rarity, string> = { common: 'обычный', rare: 'редкий', epic: 'эпический', legend: 'легендарный' };
