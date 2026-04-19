import type { PoiItem } from '../types/map'

const poiIconPurplePeople = 'https://www.figma.com/api/mcp/asset/6b1c74fd-a6bb-41bb-8539-79520debef06'
const poiIconPanda = 'https://www.figma.com/api/mcp/asset/0438c667-2b0b-4a64-927a-7bca35a33b37'
const poiIconTemple = 'https://www.figma.com/api/mcp/asset/1e5c6dae-cde5-4a07-9945-02379e35b05c'
const poiIconCenter = 'https://www.figma.com/api/mcp/asset/19364c41-8900-41d9-85ac-dbefec25ee10'
const poiIconBuilding = 'https://www.figma.com/api/mcp/asset/d938e691-d5dc-4bd1-92c9-c764fd9e2f9d'
const clusterIconQingyang = 'https://www.figma.com/api/mcp/asset/f2e85b89-4aa0-408d-95e9-04e2d7c53ad7'

export const LEVEL1_POI_ITEMS: PoiItem[] = [
  {
    id: 'jinli-market',
    name: 'Jinli Market',
    localName: '锦里',
    variant: 'single',
    iconUrl: poiIconTemple,
    x: 0.14,
    y: 0.54,
    vibeTags: ['snack', 'market'],
    quickNote: '晚饭后逛最有氛围，适合快速打卡。',
  },
  {
    id: 'panda-square',
    name: 'Chengdu Panda Research Base',
    localName: '熊猫基地',
    variant: 'single',
    iconUrl: poiIconPanda,
    x: 0.74,
    y: 0.31,
    vibeTags: ['Panda', 'Fluffy', 'Family', 'Crowd'],
    quickNote:
      'The #1 priority for most. Get here by 8 AM, or you’ll be looking at a queue of human heads instead of fluffy pandas.',
  },
  {
    id: 'wenshu-area',
    name: 'Wenshu Area',
    localName: '文殊院',
    variant: 'single',
    iconUrl: poiIconCenter,
    x: 0.66,
    y: 0.72,
    vibeTags: ['zen', 'tea'],
    quickNote: '适合慢节奏，建议预留 2 小时。',
  },
  {
    id: 'city-center',
    name: 'City Landmark',
    localName: '城市地标',
    variant: 'single',
    iconUrl: poiIconBuilding,
    x: 0.67,
    y: 0.62,
    vibeTags: ['citywalk'],
    quickNote: '交通便利，适合作为中转点。',
  },
  {
    id: 'qingyang-cluster',
    name: 'Qingyang Cluster',
    localName: '青羊片区',
    variant: 'cluster',
    iconUrl: clusterIconQingyang,
    x: 0.28,
    y: 0.51,
    count: 3,
    vibeTags: ['cluster', 'multi-poi'],
    quickNote: '该区域有 3 个可切换点位。',
  },
  {
    id: 'north-group',
    name: 'North Group',
    localName: '北门片区',
    variant: 'single',
    iconUrl: poiIconPurplePeople,
    x: 0.11,
    y: 0.18,
    vibeTags: ['history'],
    quickNote: '适合白天第一站。',
  },
]

export const LEVEL1_MAP_IMAGE =
  'https://www.figma.com/api/mcp/asset/c3a16c93-c2ad-483e-ba77-a33e0065b6fb'
