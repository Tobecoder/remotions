# Vox 制作流程与手绘、火柴人样片

原片第 16031 帧至第 16691 帧，30 FPS，共 661 帧。第 16692 帧开始介绍真人模板。

| 原片帧 | 动作 |
| --- | --- |
| 16031–16149 | 上一组语法卡退去，盛唐样片淡入，左上角打出 vox-director。 |
| 16150–16321 | 横版窗缩至右侧，脚本、分镜、视频、配音、BGM、字幕陆续进入。红点沿左侧轨道跃向右侧结果窗。第 16269 帧起竖版弹出，红黄星纸和碎片在窗内散落。 |
| 16322–16412 | 左侧手绘先逐步揭开，右侧白板样片稍后接入，两个窗口分别播放。 |
| 16413–16598 | 大窗淡入火柴人，窗内有红色气泡、画框、黑色立柱和红锤。 |
| 16598–16691 | 黑白大窗缩至左侧。彩色、洞穴壁画和卡通卡在 16598、16621、16652 帧依次从主窗同一区域弹出，沿各自轨迹旋入右侧。 |

场景由 [DirectorSamplesScene](./DirectorSamplesScene.tsx) 和 [DirectorSamples](./compositions/DirectorSamples.tsx) 编排。范例入口直接复用场景。步骤图标、跳点、画窗转场和字幕由代码控制，窗内播放局部裁片。竖版逐帧取样并校正透视，保留窗内散落，外层按原片缩放和轻微回摆。三张风格卡的飞入使用原片量得的位置和角度，底层裁片在重叠处用相邻干净帧补齐。纸边和红点轨迹按参考重搭。画面待用户确认。

```powershell
python -B examples/reference-opening/prepare-director-samples.py <原片路径>
node examples/reference-opening/render.mjs --segment 20-Director-Samples
python examples/component-examples/reference-motions/publish-previews.py --clip vox-six-step-progression handdraw-stickman-style-handoff
```
