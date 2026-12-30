// Clans: prices, limits and input checks. The data and the actions live in the Hub (hub.ts, «clans»).
import { ncById } from './nickcolor';

/** Prices in Clutch Coins and limits (owner's decision, 21.12.2026). */
export const CLAN = {
  create: 2500, // creating a clan
  slot: 250, // one more place
  startSlots: 10,
  maxSlots: 50,
  rename: 1000, // each change of the name or the tag
  color: 1500, // one gradient for the tag, the clan keeps it forever
  descrMax: 120,
  maxReqs: 5, // open requests one player may have
  deputies: 3, // 30.12: helpers of the leader, they answer requests and invite
  invDays: 7, // an invitation waits this long
  invPerDay: 40, // invitations a clan may send in 24 hours
  invAgain: 3 * 24 * 3600_000, // after a refusal the same clan may not call him again for this long
} as const;

export interface ClanBrief {
  id: number;
  name: string;
  tag: string;
  color: string; // gradient id ('' = white)
  av: number; // avatar version (0 = no avatar): /api/av/c<id>?v=<av>
  members: number;
  slots: number;
  elo: number; // sum of the members' ELO, the clan top is sorted by it
  open: boolean; // open recruiting: join with a button; closed: requests
  minElo: number;
  rank: number;
  leader: number;
  bn: number; // banner: -1 = none, AB + id = the clan's own picture or film (abanner.ts)
  mv: boolean; // the film may move: the leader has Premium
}
/** An invitation as the invited player sees it. */
export type ClanInv = Pick<ClanBrief, 'id' | 'name' | 'tag' | 'color' | 'av' | 'bn' | 'members' | 'slots' | 'elo' | 'rank'> & { by: string };
/** What a member has done for the clan this week (Monday to Sunday, МСК) since joining it. */
export interface ClanWork { d: number; n: number; w: number; last: number }

/** Who may answer requests and invite. Everything else is the leader's alone. */
export const clanHelps = (role: string | undefined): boolean => role === 'leader' || role === 'deputy';
/** The secret part of the clan's link: t.me/<bot>?start=clan_<code>. */
export const clanCode = (): string => { const b = crypto.getRandomValues(new Uint8Array(9)); return btoa(String.fromCharCode(...b)).replace(/\+/g, 'A').replace(/\//g, 'B'); };

const TAG_RE = /^[A-Za-z0-9]{2,5}$/;

/** 2–5 English letters or digits. */
export function cleanTag(v: unknown): string | null {
  if (typeof v !== 'string') return null;
  const t = v.trim();
  return TAG_RE.test(t) ? t : null;
}

/** 3–20 characters: letters of any alphabet, digits, spaces, _ . - */
export function cleanClanName(v: unknown): string | null {
  if (typeof v !== 'string') return null;
  const s = v.replace(/\s+/g, ' ').trim();
  if (s.length < 3 || s.length > 20) return null;
  return /^[\p{L}\p{N} _.\-]+$/u.test(s) ? s : null;
}

export function cleanDescr(v: unknown): string | null {
  if (typeof v !== 'string') return null;
  // eslint-disable-next-line no-control-regex
  const s = v.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '').replace(/\n{3,}/g, '\n\n').trim();
  return s.length <= CLAN.descrMax ? s : null;
}

/** A gradient that may colour a tag: the nick gradients, '' = white. */
export function cleanColor(v: unknown): string | null {
  if (v === '' || v == null) return '';
  return typeof v === 'string' && ncById(v) ? v : null;
}

export const clanKey = (s: string) => s.normalize('NFKC').toLowerCase();
