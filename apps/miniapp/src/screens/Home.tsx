import { useEffect, useState } from 'react'
import { Avatar, Gold, Icon, LevelBadge, Svg } from '../components/ui'
import { levelOf } from '../levels'
import { me, recentMatches, type MatchStatus } from '../mock'
import { haptic, tgUser } from '../telegram'

type Search = { state: 'idle' } | { state: 'searching'; since: number } | { state: 'found'; at: number }

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

export function Home() {
  const nick = tgUser?.username ?? me.nick
  const lvl = levelOf(me.elo)
  const [search, setSearch] = useState<Search>({ state: 'idle' })
  const [now, setNow] = useState(Date.now())
  const [region, setRegion] = useState('RU')

  useEffect(() => {
    if (search.state === 'idle') return
    const t = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(t)
  }, [search.state])

  // Демо: через 9 секунд поиска «находим» матч
  useEffect(() => {
    if (search.state === 'searching' && now - search.since > 9000) {
      haptic.success()
      setSearch({ state: 'found', at: Date.now() })
    }
    if (search.state === 'found' && now - search.at > 15000) setSearch({ state: 'idle' })
  }, [now, search])

  const elapsed = search.state === 'searching' ? Math.floor((now - search.since) / 1000) : 0
  const acceptLeft = search.state === 'found' ? Math.max(0, 15 - Math.floor((now - search.at) / 1000)) : 0

  return (
    <div className="screen">
      <header className="topbar">
        <div className="logo">
          CLUTCH<span className="logo-dot" />
        </div>
        <Gold value={me.gold} />
      </header>

      {/* Профиль */}
      <section className="card profile-card">
        <div className="row gap-12">
          <Avatar nick={nick} size={56} ring={lvl.color} />
          <div className="grow">
            <div className="row gap-6">
              <span className="clan">[{me.tag}]</span>
              <span className="nick">{nick}</span>
            </div>
            <div className="row gap-6 mt-4">
              {me.streak.map((r, i) => (
                <span key={i} className={`streak ${r === 'W' ? 'w' : 'l'}`}>
                  {r}
                </span>
              ))}
            </div>
          </div>
          <div className="elo-block">
            <LevelBadge elo={me.elo} size={46} />
            <div>
              <div className="elo-value">{me.elo}</div>
              <div className="muted xs">ELO</div>
            </div>
          </div>
        </div>
        <div className="progress mt-12">
          <div className="progress-fill" style={{ width: `${lvl.progress * 100}%`, background: lvl.color }} />
        </div>
        <div className="row between muted xs mt-4">
          <span>Уровень {lvl.level}</span>
          {lvl.next && <span>+{lvl.toNext} до уровня {lvl.next.level}</span>}
        </div>
        <div className="stats mt-12">
          <Stat label="Матчи" value={me.matches} />
          <Stat label="Винрейт" value={`${me.winrate}%`} />
          <Stat label="K/D" value={me.kd.toFixed(2)} good />
          <Stat label="AVG" value={me.avgKills} />
        </div>
      </section>

      {/* Поиск матча */}
      <section className={`card play-card ${search.state}`}>
        {search.state === 'idle' && (
          <>
            <div className="row between">
              <div>
                <div className="h2">Матч 5×5</div>
                <div className="muted xs">Драфт капитанов · бан карт · 0.28.0</div>
              </div>
              <div className="chips">
                {['RU', 'EU', 'AS'].map((r) => (
                  <button key={r} className={`chip ${region === r ? 'on' : ''}`} onClick={() => setRegion(r)}>
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <button
              className="btn-primary big mt-12"
              onClick={() => {
                haptic.press()
                setSearch({ state: 'searching', since: Date.now() })
                setNow(Date.now())
              }}
            >
              <Svg size={18} fill>
                {Icon.play}
              </Svg>
              НАЙТИ МАТЧ
            </button>
            <div className="row between muted xs mt-8">
              <span>
                <span className="live-dot" /> 143 в поиске
              </span>
              <span>~ 1:20 ожидание</span>
            </div>
          </>
        )}

        {search.state === 'searching' && (
          <>
            <div className="row between">
              <div>
                <div className="kicker accent">● Идёт поиск · {region}</div>
                <div className="timer">{fmt(elapsed)}</div>
              </div>
              <div className="radar">
                <span />
                <span />
                <span />
              </div>
            </div>
            <div className="queue-slots mt-12">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
                <span key={i} className={`qslot ${i < 3 + Math.min(6, elapsed) ? 'on' : ''}`} />
              ))}
            </div>
            <button className="btn-ghost mt-12" onClick={() => setSearch({ state: 'idle' })}>
              Отменить поиск
            </button>
          </>
        )}

        {search.state === 'found' && (
          <>
            <div className="kicker accent">Матч найден</div>
            <div className="h1 mt-4">Подтверди участие</div>
            <div className="progress mt-12">
              <div className="progress-fill accent" style={{ width: `${(acceptLeft / 15) * 100}%` }} />
            </div>
            <div className="row gap-8 mt-12">
              <button className="btn-ghost grow" onClick={() => setSearch({ state: 'idle' })}>
                Отклонить
              </button>
              <button
                className="btn-primary grow"
                onClick={() => {
                  haptic.success()
                  setSearch({ state: 'idle' })
                  alert('Дальше будет драфт: выбор капитанов → бан карт → пик игроков')
                }}
              >
                Принять · {acceptLeft}
              </button>
            </div>
          </>
        )}
      </section>

      {/* Последние матчи */}
      <div className="section-title">Последние матчи</div>
      <section className="list">
        {recentMatches.map((m) => (
          <div key={m.id} className={`match-row ${m.win ? 'win' : 'loss'}`}>
            <div className="map-thumb">{m.map.slice(0, 2)}</div>
            <div className="grow">
              <div className="row gap-6">
                <span className="bold">{m.map}</span>
                <StatusTag status={m.status} />
              </div>
              <div className="muted xs mt-2">
                #{m.id} · {m.kda} · {m.ago} назад
              </div>
            </div>
            <div className="right">
              <div className={`score ${m.win ? 'green' : 'red'}`}>
                {m.score[0]}:{m.score[1]}
              </div>
              {m.status === 'confirmed' ? (
                <div className={`xs bold ${m.elo >= 0 ? 'green' : 'red'}`}>
                  {m.elo >= 0 ? '+' : ''}
                  {m.elo} ELO
                </div>
              ) : (
                <div className="xs muted">ELO после проверки</div>
              )}
            </div>
          </div>
        ))}
      </section>

      {/* Загрузка результата */}
      <section className="card upload-card">
        <div className="row gap-12">
          <div className="icon-box">
            <Svg size={20}>{Icon.upload}</Svg>
          </div>
          <div className="grow">
            <div className="bold">Сыграл матч?</div>
            <div className="muted xs">Загрузи скрин итогов — модератор проверит и начислит ELO</div>
          </div>
        </div>
        <button className="btn-outline mt-12">Загрузить скрин</button>
      </section>
    </div>
  )
}

function Stat({ label, value, good }: { label: string; value: string | number; good?: boolean }) {
  return (
    <div className="stat">
      <div className={`stat-value ${good ? 'green' : ''}`}>{value}</div>
      <div className="muted xs">{label}</div>
    </div>
  )
}

function StatusTag({ status }: { status: MatchStatus }) {
  if (status === 'confirmed') return <span className="tag ok">✓ проверен</span>
  if (status === 'pending') return <span className="tag wait">на проверке</span>
  return <span className="tag bad">спорный</span>
}
