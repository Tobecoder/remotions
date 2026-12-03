# 音效平台、授权与文字筛选

第 26 段覆盖原片第 20142–21164 帧，独立时长 1023 帧，30 FPS。

| 原片帧区间 | 画面节奏 |
| --- | --- |
| 20142–20275 | 「找到」淡出，Envato 大卡入场，窗内列表滚动，订阅标签出现。 |
| 20276–20640 | Mixkit、Pixabay、Freesound 接力登场。前一张大卡缩入自己的格子，最后形成四宫格。 |
| 20641–20721 | Freesound 亮红边，CC0、CC BY、CC BY-NC 分别于第 20646、20651、20656 帧起跳，快速放大后轻回弹。 |
| 20722–20888 | 授权与平台卡退场，搜索录屏在左侧出现并滚动，问题和「也未必」先后揭示。 |
| 20889–21164 | 模型标签和青色波形出现，波形随后变灰，再依次点亮文件名、标签和说明文字。 |

[SoundPlatformsScene.tsx](SoundPlatformsScene.tsx) 和 [SoundPlatforms.tsx](compositions/SoundPlatforms.tsx) 同时用于分段和三个范例。平台窗内由[素材脚本](prepare-sound-platforms-assets.py)裁取原片录屏与静帧，搜索窗被原字幕盖住的角落用邻近画面补齐。卡片位置、授权叠加、波形与字段均由代码驱动。平台数量、授权文案和模型描述沿用原片口径，预览沿用无声模式。

[Studio 分段](http://127.0.0.1:3004/26-Sound-Platforms) · [原片与导出逐帧对照](http://127.0.0.1:3006/sound-platforms-review/) · [素材库完整范例](http://127.0.0.1:3000/#examples)
