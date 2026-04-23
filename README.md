# Monster Travel MVP (2026 New MVP)

本项目采用“代码实现与内容源分离 + 地图域集中”的结构。

- `Codes`：只放应用实现目录。
- `Sources`：只放地图原始数据（CSV、文案、素材来源）。
- `Map`：所有地图相关能力集中管理，避免分散在多个功能目录中。

## 设计原则

- Show, Don't Tell：优先图标、标签、色块、路线，不依赖大段文字。
- KISS：先保证结构稳定，再逐步细化实现。
- 单一职责：一个目录只做一类事情，避免同一语义被拆到多个平级目录。

## 当前目录结构（MVP v1.5）

```text
Codes/
  App/
    GlobalConfig/
    Map/
      Level1_MasterMap/
        POI/
          Variants/
            Single/
            Cluster/
        Vibe_Popup/
          Components/
            Button_GO/
          Actions/
            GO_To_ZoneMap/
      Level2_ZoneMap/
        Modes/
          Route/
            Click_Actions/
              RoutePOI_To_BottomSheet/
              NonRoute_DialogueBox/
        Overlays/
          Utility_Switch/
      Level3_POI_BottomSheet/
        Pages/
          Decision/
            Basic_Info/
            Recommendation_Cards/
              Card_Paging/
              POI_Note_In_Card/
          Reserved/
    More/
      Contacts/

Assets/
  Chengdu/
    csv/
      chengdu-1st.csv
      chengdu-2nd.csv
      chengdu-2nd-detail.csv
    photo/
      level1/
      level2/
      level3/
```

## 结构说明（对应本轮修正）

- `POI/Shared` 已移除：当前没有稳定复用资产，保留会造成“空抽象”。后续若出现可复用 POI 渲染契约，再按需恢复。
- `GO` 的结构已统一为“组件 + 动作”：
  - `Vibe_Popup/Components/Button_GO`
  - `Vibe_Popup/Actions/GO_To_ZoneMap`
  与二级 `Route/Click_Actions` 的组织方式保持一致。
- `POI single/cluster` 已合并为同构：统一在 `POI/Variants` 下，`Cluster` 仅表示多点聚合的变体。
- `Pure` 模式已移除：二级地图默认就是 `Route` 视图。
- `Utility` 改为 `overlay switch`：放在 `Overlays/Utility_Switch`，表达为可开关叠加层。
- 二级 `Interactions` 已合并进 `Modes/Route/Click_Actions`：这些行为只在 Route 语境下成立，独立成平级目录会增加理解成本。
- `Recommendation_Cards` 已承载点位 Note：通过卡片翻页进入 `POI_Note_In_Card`，不再单独维护 `Monster_Note` 目录。

## 维护约定

- 任何地图功能目录变更，优先在 `Codes/App/Map` 内完成，不再分散新增平级菜单根目录。
- 任何内容数据与素材变更，统一进入 `Assets/Chengdu`（`csv` + `photo`），不要混入 `Codes`。

## 前端构建（React）

应用在 `Codes/monster-travel-react`。在**仓库根目录**可直接执行：

- `npm run dev` / `npm run build` / `npm run preview` / `npm run lint`

根目录 `package.json` 会通过 `npm --prefix` 转发到子项目；依赖仍需在子目录安装：`cd Codes/monster-travel-react && npm install`。
