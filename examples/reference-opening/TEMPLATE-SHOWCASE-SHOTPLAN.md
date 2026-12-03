# 真人模板、镜头卡与 MG 斜切

原片第 16692–17465 帧，30 FPS，共 774 帧。第 17466 帧首次出现 anatomy 字幕。

| 原片区间 | 动作 |
| --- | --- |
| 16692–16924 | 火柴人卡退场，口播横窗淡入。深色样片出现百万计数，再切到浅色口播模板。 |
| 16925–16974 | 横窗倾转收窄，在第 16933 帧直接切成倾斜的竖窗。首个竖窗向左让位，第二扇从右侧接入。 |
| 16975–17249 | 牌堆先居中，再缩向右边。十张镜头卡错峰飞出并各自播放，计数升至 150，右侧牌堆加厚。 |
| 17250–17465 | MG 玻璃态样片先播放，插画、2.5D、3D、图形、动态排版、拼贴依次沿斜边切入。 |

窗内内容用原片局部裁片，横版样片里的百万计数随裁片播放。镜头卡的红色计数、牌堆厚度和卡片路径由 Remotion 控制。短转场期间，部分窗内素材沿用裁片的首尾帧。画面待用户确认。

[TemplateShowcase](./compositions/TemplateShowcase.tsx) 与三个范例共用场景。可从「版式转场」打开「斜切换场」，用 `from` 和 `to` 传入内容，用 `progress` 控制快慢和停留。

```powershell
python -B examples/reference-opening/prepare-template-assets.py <原片路径>
node examples/reference-opening/render.mjs --segment 21-Template-Showcase
python examples/component-examples/reference-motions/publish-previews.py --clip motiontemplates-wide-to-portrait shotcraft-deck-and-count mg-gallery-diagonal-wipes
```
