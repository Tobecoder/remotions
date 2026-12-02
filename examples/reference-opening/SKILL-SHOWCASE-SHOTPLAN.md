# 风格拼板、样片翻面与艺术画廊

原片第 15266 帧起，至第 16031 帧前，30 FPS，共 765 帧。第 16031 帧首次出现 `vox-director` 字幕。

| 原片起点 | 动作 |
| --- | --- |
| 15266 | 终端打出 lemo-opuscar。缩略图从中央叠放摊成 11×6 网格，数字升至 66。 |
| 15361 | 背景拼板变淡。纪实窗从左上缩略图附近放大，手绘窗斜向揭开，立体书从下方翻起，类别增至 11。 |
| 15523 | 前景三窗与拼板退出。中央样片出现，沿竖轴翻面露出 `STYLE.md`。 |
| 15624 | 纸底过渡到暗色展墙。古典画框错层向左横移。 |
| 15714 | 像素样片放大进场，计数升至 36，随后旋出。油画接入，再揭开睡莲。 |
| 15848 | 中央样片让给两排语法窗，计数变为 9。保留画面中可见的八张卡。 |
| 15925–16030 | Vox、白板、数学动画、动态文字先后提亮并亮边，随后转场淡出。 |

场景通过 [SkillShowcaseScene](./SkillShowcaseScene.tsx) 与 [SkillShowcase](./compositions/SkillShowcase.tsx) 共用完整实现。素材库范例分别使用第 15266–15623 帧和第 15624–16030 帧。两组范例沿用 `CardEntrance`、`ContentCollapse` 与 `HighlightBox`。

窗内画面取自原片的局部裁片，窗体运动、计数、展墙和亮边由 Remotion 合成。手绘窗被立体书遮挡后，右侧继续播放带木框的原片区域。古典画框和 `STYLE.md` 版式用现有缩略图和代码重搭。字幕、画廊与翻面待用户视觉确认。

```powershell
python -B examples/reference-opening/prepare-skill-showcase-assets.py <原片路径>
node examples/reference-opening/render.mjs --segment 19-Skill-Showcase
python examples/component-examples/reference-motions/publish-previews.py --clip lemo-style-board-to-recipe huashu-art-styles-and-focus
```
