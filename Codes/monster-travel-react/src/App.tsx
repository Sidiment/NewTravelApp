import { useState } from 'react'
import './App.css'
import { Level1MapPage } from './pages/Level1MapPage'
import { Level2MapPage } from './pages/Level2MapPage'
import { Level3MapPage } from './pages/Level3MapPage'
import type { TabKey } from './types/map'

function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('map')
  const [page, setPage] = useState<'level1' | 'level2' | 'level3'>('level1')

  return (
    <main className="home-page">
      {page === 'level1' ? (
        <Level1MapPage
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onGoToLevel2={() => setPage('level2')}
        />
      ) : page === 'level2' ? (
        <Level2MapPage
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onBack={() => setPage('level1')}
          onOpenLevel3={() => setPage('level3')}
        />
      ) : (
        <Level3MapPage onBack={() => setPage('level2')} />
      )}
    </main>
  )
}

export default App
