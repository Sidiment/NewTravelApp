import { useRef, useState } from 'react'
import { LEVEL2_POI_A, LEVEL2_POI_B, LEVEL2_POI_C } from '../data/level2Map'
import {
  LEVEL3_ACTION_ADDR_ICON,
  LEVEL3_ACTION_PHONE_ICON,
  LEVEL3_MAP_IMAGE,
  LEVEL3_POI_CARD_ICON,
  LEVEL3_REVIEW_IMAGE_A,
  LEVEL3_REVIEW_IMAGE_B,
  LEVEL3_RETURN_ICON,
  LEVEL3_ROUTE_IMAGE,
  LEVEL3_TOGGLE_IMAGE,
} from '../data/level3Map'

/** 抽屉收起：仅基本信息（与 Figma lv1 顶部信息区一致的量级） */
const SHEET_PEEK_PX = 200
/** 抽屉展开：露出说明 + Highlight，内部可纵向滚动查看更多 */
const SHEET_EXPANDED_PX = 637

type Level3MapPageProps = {
  onBack: () => void
}

export function Level3MapPage({ onBack }: Level3MapPageProps) {
  const [utilityEnabled, setUtilityEnabled] = useState(false)
  const [sheetHeight, setSheetHeight] = useState(SHEET_PEEK_PX)
  const [isDragging, setIsDragging] = useState(false)
  const dragRef = useRef<{ startY: number; startH: number } | null>(null)

  const clampHeight = (h: number) =>
    Math.round(Math.max(SHEET_PEEK_PX, Math.min(SHEET_EXPANDED_PX, h)))

  const snapHeight = (h: number) => {
    const mid = (SHEET_PEEK_PX + SHEET_EXPANDED_PX) / 2
    return h >= mid ? SHEET_EXPANDED_PX : SHEET_PEEK_PX
  }

  const onDragPointerDown = (e: React.PointerEvent) => {
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    dragRef.current = { startY: e.clientY, startH: sheetHeight }
    setIsDragging(true)
  }

  const onDragPointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current) return
    const dy = dragRef.current.startY - e.clientY
    setSheetHeight(clampHeight(dragRef.current.startH + dy))
  }

  const onDragPointerUp = (e: React.PointerEvent) => {
    if (dragRef.current) {
      dragRef.current = null
      try {
        ;(e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId)
      } catch {
        /* ignore */
      }
    }
    setIsDragging(false)
    setSheetHeight((h) => snapHeight(h))
  }

  const isExpanded = sheetHeight > SHEET_PEEK_PX + 24

  return (
    <section className="map-screen level3-map" aria-label="Monster Travel Level 3 POI sheet">
      <img className="map-background level3-bg" src={LEVEL3_MAP_IMAGE} alt="Level 3 map" />
      <img className="route-overlay" src={LEVEL3_ROUTE_IMAGE} alt="" />

      <button type="button" className="level3-backdrop" aria-label="关闭抽屉" onClick={onBack} />

      {utilityEnabled ? <div className="utility-overlay" /> : null}

      <aside
        className={`level3-sheet ${isDragging ? 'is-dragging' : ''} ${isExpanded ? 'is-expanded' : 'is-peek'}`}
        style={{ height: `${sheetHeight}px` }}
        aria-label="POI bottom sheet"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="sheet-drag-area"
          onPointerDown={onDragPointerDown}
          onPointerMove={onDragPointerMove}
          onPointerUp={onDragPointerUp}
          onPointerCancel={onDragPointerUp}
        >
          <div className="sheet-handle" />
          <div className="sheet-content">
            <img src={LEVEL3_POI_CARD_ICON} alt="" className="sheet-poi-icon" />
            <div className="sheet-text">
              <h3>Matching Corner</h3>
              <p className="sheet-time">9AM-6PM</p>
            </div>
            <div className="sheet-actions">
              <button type="button" aria-label="Open address">
                <img src={LEVEL3_ACTION_ADDR_ICON} alt="" />
              </button>
              <button type="button" aria-label="Call phone">
                <img src={LEVEL3_ACTION_PHONE_ICON} alt="" />
              </button>
            </div>
          </div>
        </div>

        <div className={`sheet-expanded-scroll ${isExpanded ? '' : 'is-collapsed'}`}>
          <p className="sheet-note">
            Still Single? Nothing beats a matching corner in People&apos;s Park.
          </p>
          <section className="sheet-review" aria-label="review section">
            <h4>Highlight</h4>
            <div className="review-cards">
              <article className="review-card">
                <img src={LEVEL3_REVIEW_IMAGE_A} alt="Review highlight 1" />
                <p>Pink paper is girl</p>
              </article>
              <article className="review-card">
                <img src={LEVEL3_REVIEW_IMAGE_B} alt="Review highlight 2" />
                <p>Pink paper is girl</p>
              </article>
            </div>
          </section>
        </div>
      </aside>

      <button type="button" className="return-button" onClick={onBack} aria-label="Back to level 2">
        <img src={LEVEL3_RETURN_ICON} alt="" />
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
          <img src={LEVEL3_TOGGLE_IMAGE} alt="" className="switch-image" />
          <span className="switch-thumb" />
        </button>
      </div>

      <button type="button" className="level2-poi poi-a" aria-label="Route poi one">
        <img src={LEVEL2_POI_A} alt="" />
      </button>
      <button type="button" className="level2-poi poi-b" aria-label="Route poi two">
        <img src={LEVEL2_POI_B} alt="" />
      </button>
      <button type="button" className="level2-poi poi-c" aria-label="Route poi three">
        <img src={LEVEL2_POI_C} alt="" />
      </button>
    </section>
  )
}
