# Level2 Page Contract (Zone Map)

## Figma Source

- fileKey: `EuVYniPfdU0ItiRE1ijgHe`
- nodeId: `4828:2985`
- frameName: `Level 2 Map`
- publicInfra nodeId: `4828:3142`（Public Infra 开启态）

## MVP Framework Scope

- 提供 Level1 -> Level2 的页面切换骨架。
- 提供 Level2 顶部返回按钮（回 Level1）。
- 提供 Route 主视图容器（默认显示）。
- 提供 Utility overlay switch 容器（开关叠加层）。
- Public Infra 开启时，地图主层降噪并显示公共设施 icon 覆盖点位。
- 底部菜单保持与 Level1 共用组件。

## Component Tree

```text
Level2MapPage
  Header
    ReturnButton
    UtilitySwitch
  RouteMapLayer
    BaseMap
    RouteOverlay
    ZonePolygons[]
    RoutePOI[]
    HighlightStar
  PublicInfraLayer (toggle)
  BottomMenu
```

## State Model

- `utilityEnabled: boolean`：公共设施 overlay 是否开启。
- `activeTab: 'map' | 'more'`：底部菜单态（由上层 App 统一管理）。

## Interaction Rules (MVP)

- 点击 `ReturnButton`：回 Level1 页面。
- 点击 `UtilitySwitch`：切换 `utilityEnabled`。
- `utilityEnabled = true` 时：
  - 地图、路线、区块、既有 POI 降低透明度
  - 渲染公共设施 marker（厕所/ATM/出口等）
- 点击 Route 点位：下一步接 `BottomSheet`（本阶段先保留占位）。

## Mapping Notes

- Route click 相关目录映射：
  - `Codes/App/Map/Level2_ZoneMap/Modes/Route/Click_Actions`
- Utility 目录映射：
  - `Codes/App/Map/Level2_ZoneMap/Overlays/Utility_Switch`
