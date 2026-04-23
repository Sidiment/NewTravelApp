# Home Page Contract (Level1 Master Map)

## Figma Source

- fileKey: `EuVYniPfdU0ItiRE1ijgHe`
- nodeId: `4828:2507`
- frameName: `Home`

## Page Goal

- 呈现成都大地图（Level 1）。
- 呈现 POI 点位（单点 + 聚合点）。
- 呈现底部一级菜单（Map / More）。
- 为后续 `Vibe_Popup` 和 `GO_To_ZoneMap` 留出交互入口。

## Component Tree

```text
HomePage
  MapBackground
  POILayer
    POIItem.Single[]
    POIItem.Cluster[]
  BottomMenu
    MenuTab.Map (active)
    MenuTab.More (inactive)
```

## Directory Mapping

- `POI` 基础目录
  - `Codes/App/Map/Level1_MasterMap/POI/Variants/Single`
  - `Codes/App/Map/Level1_MasterMap/POI/Variants/Cluster`
- `Vibe Popup` 目录
  - `Codes/App/Map/Level1_MasterMap/Vibe_Popup/Components/Button_GO`
  - `Codes/App/Map/Level1_MasterMap/Vibe_Popup/Actions/GO_To_ZoneMap`

## State Model (MVP)

- `activeTab`: `'map' | 'more'`，默认 `'map'`。
- `selectedPoiId`: `string | null`，当前选中的点位。
- `isPopupOpen`: `boolean`，是否显示 `Vibe_Popup`。
- `mapCenter`: `{ lat: number; lng: number }`（后续地图 SDK 接入时启用）。
- `mapZoom`: `number`（后续地图 SDK 接入时启用）。

## POI Data Shape (MVP)

```ts
type POIType = "single" | "cluster";

type POIItem = {
  id: string;
  type: POIType;
  name: string;
  iconKey: string;
  position: {
    x: number; // MVP 阶段允许使用相对像素坐标
    y: number;
  };
  count?: number; // cluster 专用，single 不填
};
```

## Interaction Rules (MVP)

- 点击 `POIItem.Single`：
  - 设置 `selectedPoiId`
  - 打开 `Vibe_Popup`
- 点击 `POIItem.Cluster`：
  - 设置 `selectedPoiId`
  - 打开 `Vibe_Popup`
  - 在弹窗内支持左右切换该 cluster 的点位内容（下一阶段）
- 点击 `Button_GO`：
  - 触发 `GO_To_ZoneMap` action
  - 跳转到 Level2（具体路由下一阶段确定）
- 点击 `MenuTab.More`：
  - 切换到底部 `More` 模块

## Implementation Notes

- 当前 Figma 里 POI 图标多为切图资源，先按“资源驱动”渲染，不先做复杂分类。
- 对 `Single` 与 `Cluster` 保持同构渲染接口，只在 `count` 与轮播行为上分支。
- `Vibe_Popup` 当前可先实现骨架（标题、tags、一句话、GO 按钮），内容字段后续从 `Assets/Chengdu/csv` 接入。

## Next Step

- 产出 `HomePage` 的最小代码骨架（可渲染背景、POI、底部菜单、点击打开空弹窗）。
