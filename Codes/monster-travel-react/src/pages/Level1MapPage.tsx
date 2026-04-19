import { useMemo, useState } from 'react'
import { LEVEL1_MAP_IMAGE, LEVEL1_POI_ITEMS } from '../data/level1Poi'
import { BottomMenu } from '../components/BottomMenu'
import type { PoiItem, TabKey } from '../types/map'

type Level1MapPageProps = {
  activeTab: TabKey
  onTabChange: (tab: TabKey) => void
  onGoToLevel2: () => void
}

export function Level1MapPage({ activeTab, onTabChange, onGoToLevel2 }: Level1MapPageProps) {
  const [selectedPoiId, setSelectedPoiId] = useState<string | null>(null)
  const [isPopupOpen, setIsPopupOpen] = useState(false)

  const selectedPoi = useMemo(
    () => LEVEL1_POI_ITEMS.find((item) => item.id === selectedPoiId) ?? null,
    [selectedPoiId],
  )

  const handlePoiClick = (poi: PoiItem) => {
    setSelectedPoiId(poi.id)
    setIsPopupOpen(true)
  }

  return (
    <section
      className={`map-screen ${activeTab === 'map' && isPopupOpen ? 'popup-open' : ''}`}
      aria-label="Monster Travel Home Map"
    >
      <img className="map-background" src={LEVEL1_MAP_IMAGE} alt="Chengdu map" />

      {activeTab === 'map' && isPopupOpen && selectedPoi ? (
        <button
          type="button"
          className="popup-backdrop"
          aria-label="关闭预览"
          onClick={() => setIsPopupOpen(false)}
        />
      ) : null}

      <div className="poi-layer">
        {LEVEL1_POI_ITEMS.map((poi) => (
          <button
            key={poi.id}
            type="button"
            className={`poi-item ${poi.variant}`}
            style={{ left: `${poi.x * 100}%`, top: `${poi.y * 100}%` }}
            onClick={() => handlePoiClick(poi)}
            aria-label={poi.name}
          >
            <img src={poi.iconUrl} alt="" />
            {poi.variant === 'cluster' && poi.count ? (
              <span className="cluster-badge">{poi.count}</span>
            ) : null}
          </button>
        ))}
      </div>

      {activeTab === 'map' && isPopupOpen && selectedPoi ? (
        <aside className="vibe-popup" aria-label="POI preview popup">
          <div className="popup-detail-row">
            <div className="popup-poi-meta">
              <img src={selectedPoi.iconUrl} alt="" />
              <span>{selectedPoi.localName}</span>
            </div>
            <div className="popup-text">
              <strong>{selectedPoi.name}</strong>
              <p className="tags">#{selectedPoi.vibeTags.join(' #')}</p>
            </div>
            <button type="button" className="go-button" onClick={onGoToLevel2}>
              GO
            </button>
          </div>
          {[1, 0.9, 0.8, 0.7].map((opacity, index) => (
            <p key={index} className="rolling-comment" style={{ opacity }}>
              {selectedPoi.quickNote}
            </p>
          ))}
        </aside>
      ) : null}

      {activeTab === 'more' ? (
        <aside className="more-panel" aria-label="More contact panel">
          <h2>More</h2>
          <p>WeChat / WhatsApp 接入下一步补齐。</p>
        </aside>
      ) : null}

      <BottomMenu activeTab={activeTab} onTabChange={onTabChange} />
    </section>
  )
}
