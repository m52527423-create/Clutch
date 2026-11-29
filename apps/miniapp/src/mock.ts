// Тестовые данные. На следующем этапе заменим на запросы к базе.

export type Player = { nick: string; elo: number; tag?: string }

export const me = {
  nick: 'Oldfrager',
  tag: 'CLT',
  elo: 1184,
  gold: 514.7,
  matches: 87,
  winrate: 58,
  kd: 1.31,
  avgKills: 19.4,
  streak: ['W', 'W', 'L', 'W', 'W'] as const,
}

export type MatchStatus = 'confirmed' | 'pending' | 'disputed'

export const recentMatches: {
  id: number
  map: string
  score: [number, number]
  win: boolean
  elo: number
  kda: string
  status: MatchStatus
  ago: string
}[] = [
  { id: 21431, map: 'Sandstone', score: [13, 9], win: true, elo: 0, kda: '21/14/4', status: 'pending', ago: '12 мин' },
  { id: 21420, map: 'Dune', score: [13, 11], win: true, elo: 23, kda: '23/10/3', status: 'confirmed', ago: '2 ч' },
  { id: 21388, map: 'Rust', score: [7, 13], win: false, elo: -18, kda: '12/16/5', status: 'confirmed', ago: 'вчера' },
  { id: 21360, map: 'Province', score: [13, 6], win: true, elo: 19, kda: '17/9/7', status: 'confirmed', ago: 'вчера' },
]

export type Slot =
  | { kind: 'player'; player: Player; captain?: boolean }
  | { kind: 'open' }
  | { kind: 'request' }
  | { kind: 'locked' }

export type Party = {
  id: number
  owner: string
  clan: string
  league: 'DEFAULT' | 'QUAL' | 'PRO'
  region: 'RU' | 'EU' | 'AS'
  ago: string
  slots: Slot[]
  eloDiff: number
  version: string
  match?: number
  note?: string
}

const p = (nick: string, elo: number): Slot => ({ kind: 'player', player: { nick, elo } })

export const parties: Party[] = [
  {
    id: 1, owner: 'Mirage_', clan: 'VRT', league: 'DEFAULT', region: 'RU', ago: '1 мин', match: 89,
    slots: [p('Mirage_', 905), p('tox1c', 880), p('zeyn', 812), { kind: 'open' }, { kind: 'open' }],
    eloDiff: 132, version: '0.28.0',
  },
  {
    id: 2, owner: 'Kaito', clan: 'APX', league: 'DEFAULT', region: 'RU', ago: '7 мин', match: 64,
    slots: [p('Kaito', 640), { kind: 'request' }, { kind: 'request' }, { kind: 'locked' }, { kind: 'locked' }],
    eloDiff: -94, version: '0.28.0', note: 'по заявке',
  },
  {
    id: 3, owner: 'Arctic', clan: 'ICE', league: 'DEFAULT', region: 'EU', ago: '5 мин', match: 41,
    slots: [p('Arctic', 1215), { kind: 'open' }, { kind: 'open' }, { kind: 'open' }, { kind: 'open' }],
    eloDiff: 481, version: '0.28.0',
  },
  {
    id: 4, owner: 'Raven7', clan: 'RVN', league: 'DEFAULT', region: 'AS', ago: '6 мин',
    slots: [p('Raven7', 955), p('sora', 990), p('Wolf', 870), p('Hex', 1040), { kind: 'open' }],
    eloDiff: 0, version: '0.28.0', note: 'Ваше пати (2) не поместится',
  },
  {
    id: 5, owner: 'Saint', clan: 'FURY', league: 'QUAL', region: 'RU', ago: '9 мин',
    slots: [p('Saint', 1590), p('vexxy', 1390), { kind: 'open' }, { kind: 'locked' }, { kind: 'locked' }],
    eloDiff: 0, version: '0.28.0', note: 'Нужно ELO от 1 400',
  },
]
