// Qualification League (QUAL): its own lobbies, ELO, statistics and top. Bought once for Stars for 30 days;
// whoever keeps the standard (games with a good average rating before the term ends) gets the next 30 days for free,
// whoever doesn't loses the league and can buy the way in again. FPL opens QUAL for good, without a standard.
export type League = '' | 'q';
export const DAY = 86_400_000;
export const QUAL = { days: 30, games: 20, rate: 0.9, grace: 2 * DAY, warn: 3 * DAY };
export const leagueName = (lg: League | string | undefined): string => (lg === 'q' ? 'Qual League' : 'Default');

export interface QualStd { from: number; end: number; games: number; need: number; rate: number; min: number; ok: boolean }
/** The standard counts in the last 30 days of the term (a longer term given by the staff starts counting later). */
export const stdFrom = (from: number, end: number): number => Math.max(from, end - QUAL.days * DAY);
export const stdOk = (games: number, rate: number): boolean => games >= QUAL.games && Math.round(rate * 100) >= Math.round(QUAL.rate * 100);

/** Everything the app shows about a player in the league. */
export interface QualProfile {
  on: boolean; fpl: boolean; until: number; std: QualStd | null;
  elo: number; played: number; wins: number; kills: number; deaths: number; assists: number; rate: number;
  rank: number | null; ranked: number; toNext: number | null;
  hist: import('./hub').MatchHist[]; chart: [number, number][]; maps: { m: string; n: number; w: number; k: number; d: number }[];
}
