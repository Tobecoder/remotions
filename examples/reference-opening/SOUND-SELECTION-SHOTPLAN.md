# Agent 双耳接入与音效选择

第 25 段覆盖原片第 19526–20141 帧，独立时长 616 帧，30 FPS。

| 原片帧区间 | 画面节奏 |
| --- | --- |
| 19526–19641 | 前两格承接第 24 段的已完成状态。Agent 出现，CLAP 与 AST 从两侧错峰进入。 |
| 19642–19752 | 两卡向内贴合后亮青边。右侧出现「合成 → 听 → 打分」，轮次、时间和 Token 上涨。 |
| 19753–19916 | 角色和评测卡整组收进顶部第三格。中央浮出消耗说明与「实际效果很一般」，随后亮两颗金星。 |
| 19908–20141 | 「合成」浅色卡翻到「找到」深色卡，下方浮出「去哪里找呢？」。 |

[SoundSelectionScene.tsx](SoundSelectionScene.tsx) 和 [SoundSelection.tsx](compositions/SoundSelection.tsx) 同时用于成片与三个范例。双面卡翻转由组件包的 `CardFlip` 提供，第 19 段样片翻成 STYLE.md 也调用同一实现。轮次和进度条依画面重建，预览沿用无声模式。

[Studio 分段](http://127.0.0.1:3004/25-Sound-Selection) · [原片与导出逐帧对照](http://127.0.0.1:3006/sound-selection-review/) · [素材库组件与范例](http://127.0.0.1:3000/#library)
