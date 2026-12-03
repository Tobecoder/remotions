# 蓝图结构图、工具链与 Agent 捡装备

原片第 17466–18148 帧，30 FPS，共 683 帧。第 18149 帧首次出现「不过装备捡回来未必就趁手」。

| 原片区间 | 动作 |
| --- | --- |
| 17466–17704 | 拼贴窗退去，切蓝图纸。红线从中央向两头划过时间轴，手表剖视和设备结构图随字幕、指针先后进入。 |
| 17705–18015 | 样片与名称标签先后落下，Agent 跳去右边。四张框架卡出现，底层依赖条及四根红线随后出现。 |
| 18016–18148 | Agent 先从右跳回左边，随后沿五张装备卡跳着收集。装备依次进入上方六格中的前五格。 |

结构图窗内的机械细节与光标用原片局部裁片。蓝图、划线、工具链、跳跃和装备入槽由代码控制。五张装备按原片的逐帧位置和缩放收进上方槽位。小卡部分素材沿用就近裁片。画面待用户确认。

三个完整范例复用 [SkillCollection](./compositions/SkillCollection.tsx)，分别保留窗口入场、卡片与连线编排和拾取入槽。代码中可以替换窗内素材、标签、槽位及各次拾取时间。

```powershell
python -B examples/reference-opening/prepare-skill-collection-assets.py <原片路径>
node examples/reference-opening/render.mjs --segment 22-Skill-Collection
python examples/component-examples/reference-motions/publish-previews.py --clip anatomy-blueprint-structure skill-rain-toolchain-links agent-gear-collection
```
