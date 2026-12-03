# 装备效果对比、Skill 拆解与入库

第 23 段从原片第 18149 帧起，到第 18920 帧切入文档前结束。独立段长 25.7 秒，30 FPS。下表使用原片帧号。

| 帧区间 | 画面节奏 |
| --- | --- |
| 18149–18219 | Agent 从右侧连跳回中央。第二格装备离槽放大，槽位留空。 |
| 18220–18338 | 左侧模板打勾，右侧模糊的实际效果打叉。双窗淡出时四张相同样片错峰落到一行，等号跟随显现。 |
| 18339–18418 | 样片从中央放大到超出上边界，红色轮廓亮起，Agent 压低。右侧环形指示与 Token 计数出现。 |
| 18419–18614 | 样片缩回，扳手转动。Agent 连跳到左侧。五个目录标签从中心拆开，虚线逐渐牵引到各自位置。 |
| 18615–18919 | Agent 跳到两个资料框之间。三个动效小窗先后入库并独立播放，三条波形音效随后依次填入右栏。 |

分段、累计时间线和完整范例使用 [SkillAdjustmentScene.tsx](SkillAdjustmentScene.tsx) 和 [SkillAdjustment.tsx](compositions/SkillAdjustment.tsx)。`captionOverrides` 使用原片字幕起始帧。比较样片沿用原有封面，红色历史样片和三个动效小窗由 [素材脚本](prepare-skill-adjustment-assets.py) 裁取；右窗模糊、扳手、目录和波形在案例内重画。

[Studio 分段](http://127.0.0.1:3004/23-Skill-Adjustment) · [原片与导出逐帧对照](http://127.0.0.1:3006/skill-adjustment-review/) · [素材库完整范例](http://127.0.0.1:3000/#examples)
