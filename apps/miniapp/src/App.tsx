import { useState } from 'react'
import { BottomNav, type Tab } from './components/BottomNav'
import { Home } from './screens/Home'
import { Parties } from './screens/Parties'
import { Soon } from './screens/Soon'

export default function App() {
  const [tab, setTab] = useState<Tab>('home')
  return (
    <div className="app">
      {tab === 'home' && <Home />}
      {tab === 'play' && <Home />}
      {tab === 'parties' && <Parties />}
      {tab === 'ladder' && (
        <Soon title="Рейтинг" items={['Топ игроков по ELO', 'Ladder points за месяц', 'Призы за топ-места', 'Топ по голде']} />
      )}
      {tab === 'profile' && (
        <Soon title="Профиль" items={['Статистика и история матчей', 'График ELO', 'Рамки, фоны, нашивки', 'Привязка игрового ID']} />
      )}
      <BottomNav tab={tab} onChange={setTab} />
    </div>
  )
}
