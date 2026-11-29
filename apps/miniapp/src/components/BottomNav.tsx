import { haptic } from '../telegram'
import { Icon, Svg } from './ui'

export type Tab = 'home' | 'parties' | 'play' | 'ladder' | 'profile'

const items: { id: Tab; label: string; icon: React.ReactNode; fill?: boolean }[] = [
  { id: 'home', label: 'Главная', icon: Icon.home },
  { id: 'parties', label: 'Пати', icon: Icon.party },
  { id: 'play', label: 'Играть', icon: Icon.play, fill: true },
  { id: 'ladder', label: 'Рейтинг', icon: Icon.trophy },
  { id: 'profile', label: 'Профиль', icon: Icon.user },
]

export function BottomNav({ tab, onChange }: { tab: Tab; onChange: (t: Tab) => void }) {
  return (
    <nav className="bottom-nav">
      {items.map((it) => (
        <button
          key={it.id}
          className={`nav-item ${tab === it.id ? 'active' : ''} ${it.id === 'play' ? 'nav-play' : ''}`}
          onClick={() => {
            haptic.select()
            onChange(it.id)
          }}
        >
          <span className="nav-icon">
            <Svg size={it.id === 'play' ? 22 : 21} fill={it.fill}>
              {it.icon}
            </Svg>
          </span>
          <span className="nav-label">{it.label}</span>
        </button>
      ))}
    </nav>
  )
}
