import { useState } from 'react'
import { BottomMenu } from '../components/BottomMenu'
import {
  LEVEL2_MAP_IMAGE,
  LEVEL2_POI_A,
  LEVEL2_POI_B,
  LEVEL2_POI_C,
  LEVEL2_PUBLIC_INFRA_ICON,
  LEVEL2_PUBLIC_INFRA_MARKERS,
  LEVEL2_RETURN_ICON,
  LEVEL2_ROUTE_IMAGE,
  LEVEL2_STAR_ICON,
} from '../data/level2Map'
import type { TabKey } from '../types/map'

type Level2MapPageProps = {
  activeTab: TabKey
  onTabChange: (tab: TabKey) => void
  onBack: () => void
  onOpenLevel3: () => void
}

export function Level2MapPage({
  activeTab,
  onTabChange,
  onBack,
  onOpenLevel3,
}: Level2MapPageProps) {
  const [utilityEnabled, setUtilityEnabled] = useState(false)

  return (
    <section
      className={`map-screen level2-map ${utilityEnabled ? 'utility-mode' : ''}`}
      aria-label="Monster Travel Level 2 Zone Map"
    >
      <img className="map-background level2-bg" src={LEVEL2_MAP_IMAGE} alt="Zone map" />
      <img className="route-overlay" src={LEVEL2_ROUTE_IMAGE} alt="" />

      <button type="button" className="return-button" onClick={onBack} aria-label="Back to level 1">
        <img src={LEVEL2_RETURN_ICON} alt="" />
      </button>

      <div className="utility-switch">
        <div className="utility-label">
          <span>Public</span>
          <span>Infra</span>
        </div>
        <button
          type="button"
          className={`switch-track ${utilityEnabled ? 'on' : ''}`}
          onClick={() => setUtilityEnabled((prev) => !prev)}
          aria-label="Toggle public infra overlay"
        >
          <span className="switch-thumb" />
        </button>
      </div>

      <img className="hotspot-star" src={LEVEL2_STAR_ICON} alt="" />

      <div className="zone-polygon zone-a" />
      <div className="zone-polygon zone-b" />
      <div className="zone-polygon zone-c" />

      <button
        type="button"
        className="level2-poi poi-a"
        aria-label="Route poi one"
        onClick={onOpenLevel3}
      >
        <img src={LEVEL2_POI_A} alt="" />
      </button>
      <button
        type="button"
        className="level2-poi poi-b"
        aria-label="Route poi two"
        onClick={onOpenLevel3}
      >
        <img src={LEVEL2_POI_B} alt="" />
      </button>
      <button
        type="button"
        className="level2-poi poi-c"
        aria-label="Route poi three"
        onClick={onOpenLevel3}
      >
        <img src={LEVEL2_POI_C} alt="" />
      </button>

      {utilityEnabled ? (
        <div className="public-infra-layer" aria-label="Public infrastructure markers">
          {LEVEL2_PUBLIC_INFRA_MARKERS.map((marker) => (
            <img
              key={marker.id}
              src={LEVEL2_PUBLIC_INFRA_ICON}
              alt=""
              className="public-infra-marker"
              style={{ left: `${marker.x}px`, top: `${marker.y}px` }}
            />
          ))}
        </div>
      ) : null}

      <BottomMenu activeTab={activeTab} onTabChange={onTabChange} />
    </section>
  )
}
