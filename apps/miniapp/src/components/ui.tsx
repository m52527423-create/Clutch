import { levelOf } from '../levels'

// Аватар-заглушка: градиент из ника + инициалы. Позже заменим на фото из Telegram.
export function Avatar({ nick, size = 44, ring }: { nick: string; size?: number; ring?: string }) {
  let h = 0
  for (const c of nick) h = (h * 31 + c.charCodeAt(0)) % 360
  return (
    <div
      className="avatar"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, hsl(${h} 70% 45%), hsl(${(h + 60) % 360} 70% 22%))`,
        boxShadow: ring ? `0 0 0 2px ${ring}` : undefined,
        fontSize: size * 0.36,
      }}
    >
      {nick.slice(0, 2).toUpperCase()}
    </div>
  )
}

// Значок уровня: кольцо прогресса до следующего уровня + цифра.
export function LevelBadge({ elo, size = 40 }: { elo: number; size?: number }) {
  const l = levelOf(elo)
  const r = size / 2 - 3
  const c = 2 * Math.PI * r
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="level-badge">
      <circle cx={size / 2} cy={size / 2} r={r} stroke="#ffffff14" strokeWidth="3" fill="#0d0d12" />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke={l.color}
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        strokeDasharray={`${c * l.progress} ${c}`}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text x="50%" y="54%" textAnchor="middle" dominantBaseline="middle" fill={l.color} fontSize={size * 0.38} fontWeight="800">
        {l.level}
      </text>
    </svg>
  )
}

export function Gold({ value }: { value: number }) {
  return (
    <span className="gold-pill">
      <span className="gold-coin">G</span>
      {value.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
    </span>
  )
}

export const Icon = {
  home: <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  party: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c.6-3.6 3.2-6 6.5-6s5.9 2.4 6.5 6" />
      <circle cx="17" cy="9" r="2.6" />
      <path d="M16.5 14.2c2.8.2 4.6 2.3 5 5.8" />
    </>
  ),
  play: <path d="M7 4.5v15l13-7.5z" />,
  trophy: (
    <>
      <path d="M7 4h10v5a5 5 0 0 1-10 0z" />
      <path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 21h8" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c.8-4.2 4-7 8-7s7.2 2.8 8 7" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  lock: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
  send: <path d="M21 3 3 10.5l7 2.5 2.5 7z M10 13l11-10" />,
  bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  upload: <path d="M12 16V4M6 10l6-6 6 6M4 20h16" />,
  shield: <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z" />,
  chevron: <path d="m6 9 6 6 6-6" />,
}

export function Svg({ children, size = 20, fill = false }: { children: React.ReactNode; size?: number; fill?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill ? 'currentColor' : 'none'}
      stroke={fill ? 'none' : 'currentColor'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  )
}
