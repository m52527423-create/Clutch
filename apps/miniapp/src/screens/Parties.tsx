import { useState } from 'react'
import { Avatar, Icon, LevelBadge, Svg } from '../components/ui'
import { me, parties, type Party, type Slot } from '../mock'
import { haptic } from '../telegram'

type Filter = 'fit' | 'new' | 'almost'

export function Parties() {
  const [inSearch, setInSearch] = useState(false)
  const [filter, setFilter] = useState<Filter>('fit')

  const list = [...parties].sort((a, b) => {
    if (filter === 'new') return a.ago.localeCompare(b.ago)
    if (filter === 'almost') return filled(b) - filled(a)
    return (b.match ?? 0) - (a.match ?? 0)
  })

  return (
    <div className="screen">
      <header className="topbar">
        <div>
          <div className="h1">Поиск пати</div>
          <div className="muted xs">{parties.length} пати ищут игроков</div>
        </div>
      </header>

      {/* Моё пати */}
      <section className={`card my-party ${inSearch ? 'searching' : ''}`}>
        <div className="row between">
          <div className={`kicker ${inSearch ? 'accent' : ''}`}>{inSearch ? '● Ваше пати в поиске' : 'Ваше пати'}</div>
          {inSearch ? (
            <button className="btn-mini ghost" onClick={() => setInSearch(false)}>
              <Svg size={12}>{Icon.close}</Svg> Снять
            </button>
          ) : (
            <button
              className="btn-mini"
              onClick={() => {
                haptic.press()
                setInSearch(true)
              }}
            >
              В поиск
            </button>
          )}
        </div>
        <div className="slots mt-12">
          <SlotView slot={{ kind: 'player', player: { nick: me.nick, elo: me.elo }, captain: true }} />
          <SlotView slot={{ kind: 'player', player: { nick: 'archive', elo: 1102 } }} />
          <SlotView slot={{ kind: 'open' }} label={inSearch ? 'ищем' : 'свободно'} />
          <SlotView slot={{ kind: 'locked' }} label="закрыто" />
          <SlotView slot={{ kind: 'locked' }} label="закрыто" />
        </div>
        <div className="muted xs mt-8">
          {inSearch ? 'Ищем 1 игрока · DEFAULT · RU' : 'Выйдите в поиск на 5 минут — пати увидят все игроки'}
        </div>
      </section>

      {/* Быстрый вход */}
      <button className="card quick-join" onClick={() => haptic.press()}>
        <div className="icon-box accent">
          <Svg size={20} fill>
            {Icon.bolt}
          </Svg>
        </div>
        <div className="grow left">
          <div className="bold upper">Быстрый вход</div>
          <div className="muted xs">
            Mirage_ · <span className="accent">совпадение 89%</span>
          </div>
        </div>
        <div className="mini-stack">
          {['Mirage_', 'tox1c', 'zeyn'].map((n) => (
            <Avatar key={n} nick={n} size={22} />
          ))}
          <span className="mini-empty" />
          <span className="mini-empty" />
        </div>
      </button>

      <div className="chips mt-12">
        <button className="chip">
          Лига <b>Все</b>
        </button>
        <button className="chip">
          Регион <b>Все</b>
        </button>
        <button className="chip">
          ELO <b>Любой</b>
        </button>
      </div>

      <div className="tabs mt-12">
        {(
          [
            ['fit', 'Подходят вам'],
            ['new', 'Новые'],
            ['almost', 'Почти собраны'],
          ] as const
        ).map(([id, label]) => (
          <button key={id} className={`tab ${filter === id ? 'on' : ''}`} onClick={() => setFilter(id)}>
            {label}
          </button>
        ))}
      </div>

      <section className="list mt-8">
        {list.map((p) => (
          <PartyCard key={p.id} party={p} />
        ))}
      </section>
    </div>
  )
}

const filled = (p: Party) => p.slots.filter((s) => s.kind === 'player').length

function PartyCard({ party }: { party: Party }) {
  const avg = Math.round(
    party.slots.reduce((s, x) => s + (x.kind === 'player' ? x.player.elo : 0), 0) / Math.max(1, filled(party)),
  )
  const qualLocked = party.league === 'QUAL'
  return (
    <div className={`card party ${party.match && party.match > 80 ? 'hot' : ''}`}>
      <div className="row gap-10">
        <Avatar nick={party.owner} size={36} />
        <div className="grow">
          <div className="row gap-6">
            <span className="clan accent">[{party.clan}]</span>
            <span className="bold">{party.owner}</span>
          </div>
          <div className="row gap-6 mt-2">
            <span className={`league ${party.league.toLowerCase()}`}>{party.league}</span>
            <span className="muted xs">
              {party.region} · {party.ago} назад
            </span>
          </div>
        </div>
        <div className="fill-bars">
          {party.slots.map((s, i) => (
            <span key={i} className={s.kind === 'player' ? 'on' : s.kind === 'locked' ? 'lock' : ''} />
          ))}
        </div>
      </div>
      <div className="slots mt-12">
        {party.slots.map((s, i) => (
          <SlotView key={i} slot={s} />
        ))}
      </div>
      {party.note ? (
        <div className="muted xs mt-8">ⓘ {party.note}</div>
      ) : (
        <div className="row gap-10 xs mt-8 meta">
          <span className={party.eloDiff >= 0 ? 'green' : 'red'}>
            ✓ ELO {party.eloDiff >= 0 ? '+' : ''}
            {party.eloDiff}
          </span>
          <span className="green">✓ {party.region}</span>
          <span className="green">✓ {party.version}</span>
          <span className="muted">
            AVG <b className="white">{avg}</b>
          </span>
        </div>
      )}
      {qualLocked && (
        <div className="qual-lock mt-8">
          <Svg size={14}>{Icon.lock}</Svg>
          <span className="grow">Нужен доступ к QUAL</span>
          <button className="btn-mini">Открыть</button>
        </div>
      )}
    </div>
  )
}

function SlotView({ slot, label }: { slot: Slot; label?: string }) {
  if (slot.kind === 'player')
    return (
      <div className="slot player">
        <div className="slot-avatar">
          <Avatar nick={slot.player.nick} size={42} />
          <span className="slot-level">
            <LevelBadge elo={slot.player.elo} size={18} />
          </span>
        </div>
        <div className="slot-nick">{slot.player.nick}</div>
        <div className="slot-elo">{slot.player.elo}</div>
      </div>
    )
  if (slot.kind === 'open')
    return (
      <button className="slot open" onClick={() => haptic.press()}>
        <span className="slot-btn">
          <Svg size={16}>{Icon.plus}</Svg>
        </span>
        <span className="slot-label">{label ?? 'Войти'}</span>
      </button>
    )
  if (slot.kind === 'request')
    return (
      <button className="slot open" onClick={() => haptic.press()}>
        <span className="slot-btn">
          <Svg size={15}>{Icon.send}</Svg>
        </span>
        <span className="slot-label">Заявка</span>
      </button>
    )
  return (
    <div className="slot locked">
      <Svg size={14}>{Icon.lock}</Svg>
      {label && <span className="slot-label muted">{label}</span>}
    </div>
  )
}
