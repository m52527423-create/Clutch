// ELO, levels and calibration. Pure functions: the server and tests use the same code.
//
// Rules (agreed with the owner, see claude/elo.md in the project docs):
// - Everyone starts at 1000 ELO. The first 10 matches are calibration: the level is hidden,
//   changes are doubled, and ELO is capped at 1530, so calibration ends at level 7 at most.
// - After calibration: ±25 for a match between equal teams, more for beating a stronger team,
//   less for beating a weaker one (Elo expectation by team average ELO).
// - A small personal bonus from (kills - deaths): up to ±5 (±10 in calibration).
//   A win always gives at least +5, a loss always takes at least -5.
// - After calibration one match changes ELO by at most +30 / -25 (owner's rule, 20.12).

export const START_ELO = 1000;
export const CALIB_MATCHES = 10;
export const CALIB_CAP = 1530; // top of level 7
export const MIN_ELO = 100;
export const MAX_GAIN = 30; // after calibration: a match gives at most +30
export const MAX_LOSS = 25; // and takes at most -25

// Lower bound of each level (level 1 is everything below 501).
const LEVEL_FROM = [0, 501, 751, 901, 1051, 1201, 1351, 1531, 1751, 2001];

export function levelOf(elo: number): number {
  let lv = 1;
  for (let i = 0; i < LEVEL_FROM.length; i++) if (elo >= LEVEL_FROM[i]) lv = i + 1;
  return lv;
}

/** ELO needed for the next level, or null at level 10. */
export function nextLevelAt(elo: number): number | null {
  const lv = levelOf(elo);
  return lv >= 10 ? null : LEVEL_FROM[lv];
}

export interface EloPlayer {
  key: string;
  side: 'ct' | 't';
  elo: number;
  played: number; // registered matches before this one
  k: number;
  a: number;
  d: number;
  real: boolean; // demo players take part in team averages but get no change
}

export interface EloChange {
  key: string;
  win: boolean;
  calib: boolean;
  before: number;
  after: number;
  delta: number;
  bonus: number;
}

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

/** winner: the side the winning team STARTED the match on. */
export function matchChanges(players: EloPlayer[], winner: 'ct' | 't'): EloChange[] {
  const avg = (s: 'ct' | 't') => {
    const p = players.filter((x) => x.side === s);
    return p.length ? p.reduce((n, x) => n + x.elo, 0) / p.length : START_ELO;
  };
  const avgCt = avg('ct'), avgT = avg('t');
  return players.filter((p) => p.real).map((p) => {
    const calib = p.played < CALIB_MATCHES;
    const win = p.side === winner;
    const mine = p.side === 'ct' ? avgCt : avgT;
    const theirs = p.side === 'ct' ? avgT : avgCt;
    const expected = 1 / (1 + Math.pow(10, (theirs - mine) / 400));
    const K = calib ? 100 : 50;
    const base = K * ((win ? 1 : 0) - expected);
    const bonus = calib ? clamp(Math.round((p.k - p.d) / 2), -10, 10) : clamp(Math.round((p.k - p.d) / 3), -5, 5);
    let delta = Math.round(base + bonus);
    if (win) delta = Math.max(delta, 5);
    else delta = Math.min(delta, -5);
    if (!calib) delta = clamp(delta, -MAX_LOSS, MAX_GAIN);
    let after = Math.max(MIN_ELO, p.elo + delta);
    if (calib) after = Math.min(after, CALIB_CAP);
    return { key: p.key, win, calib, before: p.elo, after, delta: after - p.elo, bonus };
  });
}
