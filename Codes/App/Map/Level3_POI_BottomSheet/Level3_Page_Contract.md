# Level3 Page Contract (POI Bottom Sheet lv1)

## Figma Source

- fileKey: `EuVYniPfdU0ItiRE1ijgHe`
- nodeId: `4828:3207`
- frameName: `Level 2 Map - POI Popup lv1`

## MVP Framework Scope

- 复用 Level2 地图底图与路线层。
- 顶部保留 Return + Public Infra switch。
- 底部为**单一** Bottom Sheet（不再拆成两个独立「级别页」）：点 POI 进入后先 **peek** 仅展示基本信息（把手 + 标题/时间/动作等）；**上拉把手区域**或松手吸附到 **expanded**，在展开区内 **纵向滚动** 查看说明与 Highlight 横滑卡。
- 点击抽屉外的 **dim 区域（backdrop）** 与 Return 一致：**返回 Level2**（关闭当前 POI 视图）。
- 当前先接单点内容，不做推荐卡翻页逻辑。

## Component Tree

```text
Level3MapPage
  Header
    ReturnButton
    UtilitySwitch
  RouteMapLayer
    BaseMap
    RouteOverlay
    RoutePOI[]
  Backdrop (tap -> onBack)
  BottomSheet (height: peek | expanded, drag on handle row)
    DragArea
      Handle
      POIIcon
      Title
      Time
      ActionButtons
    ExpandedScroll (overflow-y; note + Highlight section)
```

## Navigation Rules

- Level2 route 点位点击 -> 进入 Level3。
- Level3 `ReturnButton` -> 返回 Level2。
- 下一阶段：Level3 再向下进入 Decision 卡片页。
