// Achievements: tasks that give Clutch Coins and banners (src/achievements.json), and the level banners.
// A player who finished calibration owns the banner of their level from the current season set; it is swapped
// when the level changes (up or down). The level 10 banner of any season stays forever.
// Pure helpers here; the counters come from the Hub tables (Hub.achStats).
import A from './achievements.json';
import C from './catalog.json';
import { CALIB_MATCHES, levelOf } from './elo';

export type Tier = 'c' | 'r' | 'e' | 'l';
export interface AchDef { id: string; cat: string; tier: Tier; bn: number | null; rw: string; t: string; c: string; goal: number; pt?: string; lv?: number }
interface AchFile { tiers: Record<Tier, { name: string; coins: number }>; cats: [string, string][]; first: number; banners: [string, string, number][]; levelSets: number[][]; list: AchDef[] }

export const ACH = A as unknown as AchFile;
if (ACH.first !== C.banners.length) throw new Error('achievements.json: first banner must follow the shop banners');
/** Every banner index there is: shop banners, then achievement and level banners. */
export const BANNERS_TOTAL = ACH.first + ACH.banners.length;
export const LEVEL_SET = ACH.levelSets[ACH.levelSets.length - 1];
export const LEVEL_ALL = new Set(ACH.levelSets.flat());
export const LEVEL_TEN = new Set(ACH.levelSets.map((s) => s[9]));
export const isLevelBanner = (i: number) => LEVEL_ALL.has(i);

/** The level banner a player should own now (null before calibration ends). */
export function levelBanner(elo: number, played: number): number | null {
  return played >= CALIB_MATCHES ? LEVEL_SET[levelOf(elo) - 1] : null;
}

export function bannerInfo(idx: number): { name: string; rarity: string } | null {
  if (idx >= 0 && idx < C.banners.length) return { name: C.banners[idx][0] as string, rarity: C.banners[idx][1] as string };
  const b = ACH.banners[idx - ACH.first];
  return b ? { name: b[0], rarity: b[1] } : null;
}
export const bannerFocus = (idx: number): number | undefined => ACH.banners[idx - ACH.first]?.[2];

/** The patches in the order they stand on the profile: letters of design/assets/patch_<letter>.webp. */
export const PATCHES = ACH.list.filter((d) => d.pt).map((d) => [d.id, d.pt!] as const);

/** What the counters of one player are (Hub.achStats fills it). maps = wins on the 7 maps, at most 5 of each; clan = days in the present clan;
 *  mates = different people in my parties; k30 / kd2 / kd3 = matches like that. */
export interface AchStats {
  played: number; wins: number; calibrated: boolean; calWins: number; calFail: boolean; maxElo: number;
  streak: number; kills: number; assists: number; maxK: number; k30: number; kd2: number; kd3: number; zen: boolean; mvp: number;
  maps: number; close: number; clean: number; day: number; week: number; night: number;
  friends: number; clan: number; party: number; mates: number; cap: number; host: number;
  cases: number; lucky: boolean; daily: number; spins: number;
}

export function achHave(id: string, S: AchStats): number {
  const b = (x: boolean) => (x ? 1 : 0);
  switch (id) {
    case 'cal': return Math.min(S.played, CALIB_MATCHES);
    case 'cal10': return S.calFail ? 0 : S.calWins;
    case 'lv5': case 'lv8': case 'lv10': return S.calibrated ? S.maxElo : 0;
    case 'm1': case 'm25': case 'm100': case 'm500': return S.played;
    case 'w1': case 'w100': return S.wins;
    case 's5': case 's10': return S.streak;
    case 'maps': return S.maps;
    case 'close': return S.close;
    case 'clean': return S.clean;
    case 'day5': return S.day;
    case 'week7': return S.week;
    case 'night': return S.night;
    case 'k100': case 'k500': case 'k1000': case 'k2500': case 'k5000': return S.kills;
    case 'k30': return S.k30;
    case 'k40': return S.maxK;
    case 'kd2': return S.kd2;
    case 'kd3': return S.kd3;
    case 'zen': return b(S.zen);
    case 'mvp1': case 'mvp10': case 'mvp50': return S.mvp;
    case 'fr5': return S.friends;
    case 'clan': return S.clan;
    case 'party': return S.party;
    case 'cap': return S.cap;
    case 'host': return S.host;
    case 'case10': case 'case50': return S.cases;
    case 'lucky': return b(S.lucky);
    case 'daily7': return S.daily;
    case 'spin25': case 'pt_w': return S.spins;
    // the patches (pt): shown small on the profile once the task is claimed
    case 'pt_k': return S.kills;
    case 'pt_h': return S.assists;
    case 'pt_t': return S.party;
    case 'pt_l': return S.mates;
  }
  return 0;
}

export type AchSt = 'got' | 'ready' | 'prog' | 'lock' | 'fail';
export interface AchItem { id: string; cat: string; tier: Tier; t: string; c: string; goal: number; have: number; st: AchSt; coins: number; bn: number | null; rw: string; note: string; at: number; pt?: string }
export interface AchState { list: AchItem[]; done: number; total: number; ready: number; coins: number; lv: { cur: number; level: number; set: number[]; ten: boolean } }

export function achList(S: AchStats, claimed: Map<string, number>): AchItem[] {
  return ACH.list.map((d) => {
    const have = achHave(d.id, S), at = claimed.get(d.id) ?? 0;
    let st: AchSt = at ? 'got' : have >= d.goal ? 'ready' : have > 0 ? 'prog' : 'lock';
    let note = '';
    if (!at && d.id === 'cal10' && S.calFail) { st = 'fail'; note = 'Уже не получить: в калибровке было поражение'; }
    if (!at && d.id.startsWith('lv') && !S.calibrated) note = 'После калибровки';
    return { id: d.id, cat: d.cat, tier: d.tier, t: d.t, c: d.c, goal: d.goal, have: Math.min(have, d.goal), st, coins: ACH.tiers[d.tier].coins, bn: d.bn, rw: d.rw, note, at, ...(d.pt ? { pt: d.pt } : {}) };
  });
}

/** Longest run of consecutive numbers in a sorted list of distinct days. */
export function longestRun(days: number[]): number {
  let best = 0, run = 0, prev = NaN;
  for (const d of days) { run = d === prev + 1 ? run + 1 : 1; prev = d; if (run > best) best = run; }
  return best;
}

export const MSK = 3 * 3600_000;
export const mskDayNo = (t: number) => Math.floor((t + MSK) / 86_400_000);
export const mskHour = (t: number) => new Date(t + MSK).getUTCHours();
