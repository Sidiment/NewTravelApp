export type TabKey = 'map' | 'more'

export type PoiVariant = 'single' | 'cluster'

export type PoiItem = {
  id: string
  name: string
  localName: string
  variant: PoiVariant
  iconUrl: string
  x: number
  y: number
  count?: number
  vibeTags: string[]
  quickNote: string
}
