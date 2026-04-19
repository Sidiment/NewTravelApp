import type { TabKey } from '../types/map'

type BottomMenuProps = {
  activeTab: TabKey
  onTabChange: (tab: TabKey) => void
}

export function BottomMenu({ activeTab, onTabChange }: BottomMenuProps) {
  return (
    <nav className="bottom-menu">
      <button
        type="button"
        className={activeTab === 'map' ? 'active' : ''}
        onClick={() => onTabChange('map')}
      >
        Map
      </button>
      <button
        type="button"
        className={activeTab === 'more' ? 'active' : ''}
        onClick={() => onTabChange('more')}
      >
        More
      </button>
    </nav>
  )
}
