# 已拆分组件的完整范例

按已拆分组件逐项补充，选择标准为完整效果是否方便复用。范例保留原组合实现、可替换内容说明、预览及代码入口；基础动作仍由组件包提供。AI 制片时先读相应范例说明，沿用完整效果，再替换内容。

| 动作 | 完整效果 | 说明与代码入口 | 新范例验收状态 |
| --- | --- | --- | --- |
| `ProgressRow` · 单条进度 | 进度对比 | [使用说明](./progress-row/README.md) · [入口](./progress-row/index.tsx) | 待用户确认 |
| `DocumentWindow` / `HighlightBox` / `CollapsingTitle` · 文档窗口、区域高亮、标题收拢 | 脚本文档讲解 | [使用说明](./script-document/README.md) · [入口](./script-document/index.tsx) | 待用户确认 |
| `CardSpotlight` · 卡片放大回位 | 卡片放大回位 | [使用说明](./card-spotlight/README.md) · [入口](./card-spotlight/index.tsx) | 待用户确认 |
| `CardEntrance` / `FocusLayer` · 卡片入场、前景聚焦 | 文档聚焦 | [使用说明](./document-focus/README.md) · [入口](./document-focus/index.tsx) | 待用户确认 |
| `ContentCollapse` / `BranchingPaths` · 内容收拢、多路径演示 | 小节收束 | [使用说明](./content-collapse/README.md) · [入口](./content-collapse/index.tsx) | 待用户确认 |
| `ContentCollapse` / `ChapterHeading` / `FanCardDeck` · 内容收拢、章节标题切换、扇形卡组 | 章节缩略卡 | [使用说明](./scene-thumbnail/README.md) · [入口](./scene-thumbnail/index.tsx) | 待用户确认 |
| `CardEntrance` / `ContentCollapse` / `AgentPipeline` · 卡片入场、内容收拢、Agent 成片流程 | 素材准备卡 | [使用说明](./preparation-cards/README.md) · [入口](./preparation-cards/index.tsx) | 待用户确认 |
| `TypewriterComparison` · 打字对照 | 自己写与 AI 写 | [使用说明](./writing-comparison/README.md) · [入口](./writing-comparison/index.tsx) | 待用户确认 |
| `UsageMeter` · 计数与分格电量 | 用量与电量切换 | [使用说明](./usage-meter/README.md) · [入口](./usage-meter/index.tsx) | 待用户确认 |
| `CardEntrance` / `ContentCollapse` · 卡片入场、内容收拢 | 三步流程与角落摘要 | [使用说明](./three-step-flow/README.md) · [入口](./three-step-flow/index.tsx) | 待用户确认 |
| `CardEntrance` · 卡片入场 | 方法切换与操作步骤 | [使用说明](./tutorial-walkthrough/README.md) · [入口](./tutorial-walkthrough/index.tsx) | 待用户确认 |
| `TokenBowl` / `CardEntrance` · 落篮收集、卡片入场 | 落篮收集与额度说明 | [使用说明](./resource-credits/README.md) · [入口](./resource-credits/index.tsx) | 待用户确认 |
| `FileIntoContainer` · 素材飞入容器 | 素材墙与网页缩略图归档 | [使用说明](./material-filing/README.md) · [入口](./material-filing/index.tsx) | 待用户确认 |
| `DropCard` · 错峰落卡回弹 | 三张工具卡错峰落位 | [使用说明](./drop-cards/README.md) · [入口](./drop-cards/index.tsx) | 待用户确认 |
| `ImpactRecoil` · 撞击后回摆 | 三路波形撞击与回摆 | [使用说明](./impact-recoil/README.md) · [入口](./impact-recoil/index.tsx) | 待用户确认 |
| `HighlightBox` / `CardEntrance` · 区域高亮、卡片入场 | SRT 字幕与时间线同步 | [使用说明](./srt-sync/README.md) · [入口](./srt-sync/index.tsx) | 待用户确认 |
| `CardEntrance` · 卡片入场 | 文字三路入卡 | [使用说明](./transcript-routing/README.md) · [入口](./transcript-routing/index.tsx) | 待用户确认 |
| `TextFlip` · 文字翻转替换 | 脚本扫过与三处错词校正 | [使用说明](./script-correction/README.md) · [入口](./script-correction/index.tsx) | 待用户确认 |

第 1–23 段可按段号在素材库查找。直接取自成片时间线的 53 个镜头见[完整动效范例](./reference-motions/README.md)及[独立入口](./reference-motions/index.tsx)。

当前 72 个完整范例均具备独立入口、预览和替换说明。其中 46 个来自前 14 段。32 张组件卡均已关联至少一个范例。新增和延长的范例待用户视觉确认。

[八格动效展示 · 自带动画](./animated-grid/README.md)沿用第 19 段的错峰入场和逐格亮边。八格都有内置代码动画，支持逐格替换文字、颜色和视频。

本站完整范例预览产物位于 `apps/catalog/public/examples/`，由对应案例的导出脚本生成。素材站仅引用范例元数据和预览文件，不另写案例动画，也不将固定组合重新导出为通用组件。

多个动作可共享同一份完整范例，例如文档窗口、区域高亮、标题收拢都关联到脚本文档讲解。各目录的 `render.mjs` 使用共享的 `render-example.mjs` 导出流程，保持尺寸、帧数及解码检查一致。
