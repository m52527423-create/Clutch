// Уровни 1–10 по ELO (как на фейсите). Цвета — от серого к красному.
export const LEVELS = [
  { level: 1, min: 0, color: '#9a9aa6' },
  { level: 2, min: 501, color: '#3ddc84' },
  { level: 3, min: 751, color: '#3ddc84' },
  { level: 4, min: 901, color: '#f5c518' },
  { level: 5, min: 1051, color: '#f5c518' },
  { level: 6, min: 1201, color: '#f5c518' },
  { level: 7, min: 1351, color: '#f5c518' },
  { level: 8, min: 1531, color: '#ff8a1f' },
  { level: 9, min: 1751, color: '#ff8a1f' },
  { level: 10, min: 2001, color: '#ff2e4d' },
] as const

export function levelOf(elo: number) {
  let cur: (typeof LEVELS)[number] = LEVELS[0]
  for (const l of LEVELS) if (elo >= l.min) cur = l
  const next = LEVELS.find((l) => l.min > elo)
  const progress = next ? (elo - cur.min) / (next.min - cur.min) : 1
  return { ...cur, next, progress, toNext: next ? next.min - elo : 0 }
}
