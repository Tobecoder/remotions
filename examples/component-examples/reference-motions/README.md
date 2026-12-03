# 参考片第 1–27 段完整动效范例

在素材库顶部或素材列表右侧点击「完整范例」，可以按原片段号筛选，也可以按镜头名字和用途搜索。下表列出直接复用原片时间线的 67 个短镜头，其余范例有各自的使用说明。每个预览从当前镜头的第 0 秒开始。

| 完整范例 | 可替换内容 | 需要沿用的动作 |
| --- | --- | --- |
| 第 1 段 · 片头制作方法与透视分层 | 在 `OpeningScene.tsx` 的 `OpeningMethodVisual` 替换屏幕和图层素材，在 `PaperBackground` 替换虚化拼贴图片及纸底。 | 拼贴缓慢漂移并淡出，正面屏幕转斜视后依次展开各层。 |
| 第 1 段 · 音效徽章归位与三卡目录 | 在 `ContinuationScene.tsx` 的 `Miniature` 和 `ChapterCardRow` 调用处替换徽章、章节标题与缩略图。 | 徽章缩入第三张卡，三张卡再一起放大并排。 |
| 第 2 段 · 靶心归位与约束开关 | 在 `SecondPointScene.tsx` 所用的靶心和开关组件替换图示和文案。 | 偏心黑点先落下，准星再归位，两个开关依次关闭。 |
| 第 2 段 · 角色被绳索拦住并回拉 | 在 `SecondPointScene.tsx` 所用的绳索动作中替换角色跑步、撑住和回拉姿态。 | 角色被拉停，维持一段停顿，再逆向回拉。 |
| 第 2 段 · 趋势曲线与面积同步展开 | 在 `SecondPointScene.tsx` 的 `RisingCurve` 调用处用 `label`、`title` 和 `color` 替换文案和共用颜色。 | 端点贴住曲线，线条与面积同步揭开。 |
| 第 2 段 · 限制标签掉落，窗口显现并放大 | 在 `SecondPointScene.tsx` 的限制释放与小节收拢调用处替换标签、窗口内容和摘要。 | 标签逐张掉落，窗口显现内容后再放大，整组最后缩进顶部第 2 条摘要。 |
| 第 4 段 · 两张提问卡与素材墙展开 | 在 `ScriptQuestionCards.tsx` 替换问题和卡内示意，在 `ScriptNotesScene.tsx` 替换素材网格的缩略图。 | 两张卡依次进入并填充卡内示意，随后交接给素材墙。 |
| 第 4 段 · 脚本与素材连线确认 | 在 `ScriptNotesScene.tsx` 使用的文档和素材网格里替换脚本、文件名及缩略图，在 `ScriptMaterialNotes.tsx` 替换摘要与下一问。 | 匹配线和勾错峰出现，整组归入第 1 条摘要，再亮起第 2 个编号和下一问标题。 |
| 第 5 段 · 三张备注文档高亮与归位 | 在 `ScriptPitfallsScene.tsx` 调用的备注场景中替换文档和备注。 | 保留每张卡的浮入、高亮、归位，最后一张承接后续内容。 |
| 第 5 段 · 备注文档缩移与模型演示连线 | 在 `ScriptPlanningExcerpt.tsx` 替换文档和备注，在 `ModelComparisonPanel.tsx`、`ScriptPlanningScene.tsx` 替换标签和视频。 | 原文档缩向左侧后，右窗、虚线和标签依次接入。 |
| 第 5 段 · 提示卡收拢与终端对照 | 在 `ScriptPitfallsScene.tsx` 使用的对照场景里替换提示词、终端和文件结果。 | 两张提示卡依次入场收向左侧，虚线连向终端，再切到输出。 |
| 第 5 段 · 规则文档逐条显示并缩成摘要 | 在 `ScriptPrinciples.tsx` 替换规则、文档名与摘要。 | 面板进入后逐条显字，再与标题一起缩进顶部编号。 |
| 第 6 段 · 镜头卡铺开与计数 | 在 `ScriptClosingScene.tsx` 调用的镜头计数场景中替换缩略图和结论。 | 错峰铺卡、数字累计，接近计数结束时叠入结论。 |
| 第 6 段 · 长规划文档滚动与鲸鱼反应 | 在 `ScriptPlanningVerdict.tsx` 替换文档内容、鲸鱼插图和反馈文案。 | 长文档先上滚，并在气泡、角色和徽章依次出现时继续滚动。 |
| 第 7 段 · 吉祥物从上方落地回弹 | 在 `MaterialCollection.tsx` 替换 `MaterialAgent` 的角色素材和素材墙。 | 人物加速下落，触地后压缩回弹，影子保持贴地。 |
| 第 7 段 · MCP 接入与三窗口依次解锁 | 在 `MaterialCollection.tsx` 替换三个窗口的内容、工具名及描边色。 | 插头落下后按中、右、左顺序开锁，各自消失后显示绿边。 |
| 第 8 段 · 素材出篮入格与鼠标补位 | 在 `MaterialQuality.tsx` 替换候选图、篮中素材和手动补图。 | 原素材先飞入网格，鼠标再逐个补齐剩余空位。 |
| 第 8 段 · 大视频缩小与四窗错峰接力 | 在 `MaterialQuality.tsx` 的旧视频展示中替换主视频、四段小窗内容与徽章。 | 主视频缩小时小窗开始进场，各自持续播放。 |
| 第 9 段 · 五张素材卡错峰弹出与红边强调 | 在 `GreenScreenMaterials.tsx` 替换五张方形素材图、标题和需要强调的卡片。 | 从左到右错峰弹出并归位，短暂停留后强调第四张。 |
| 第 9 段 · 方法 A 大窗与透明底横向揭示 | 在 `GreenScreenMaterials.tsx` 替换方法卡文案和 `public/green-screen/agent-alpha.mp4`。横向切换保存在示例视频里。 | 角落三步摘要继续播放，大窗显现后在原位横向揭示透明底。 |
| 第 11 段 · 代码玩偶与模型视频交接 | 在 `AnimationSourcesScene.tsx` 的双卡对照里替换程序动画、视频、标题和卡内说明。 | 代码卡先入并停留片刻，模型视频出现时左卡淡化并保留。 |
| 第 11 段 · 三张展示卡错峰入场与独立播放 | 在 `AnimationSourcesGallery` 替换标题、三段视频和对应角标。 | 卡面错峰进入，卡内视频稍后出现并走各自的时间线。 |
| 第 12 段 · 标签描边、散开与话筒抖动 | 在 `NarrationScene.tsx` 使用的提问标签场景中替换标签文案、色点及话筒。 | 保留「是不是 TTS？」先亮红边、话筒绕底座摆动和标签分向散开。 |
| 第 12 段 · 吉祥物连跳与波形变绿 | 在 `NarrationScene.tsx` 调用的配音场景中替换角色姿态、波形配色和处理标签。 | 先展开灰色波形，再叠入降噪、均衡和压缩面板。保留每次起跳与落地、贴地影子和最后的绿色波形。 |
| 第 12 段 · 音色描述与文档飞入 Agent | 在 `NarrationScene.tsx` 使用的工具卡场景中替换音色文案、卡面及文档。 | 中卡放大逐字显示音色后复位，文档掠起并收进 Agent，最后工具卡从左向右翻出、Agent 向左离场。 |
| 第 13 段 · 波形逐句框选与时间戳浮现 | 在 `SrtSynchronization.tsx` 的波形与句卡配置中替换波形、对应句子和开始、结束时间。 | 播放头先扫过波形，波形框和句卡对应，时间戳稍后出现。 |
| 第 14 段 · Whisper 笔记本、模型表与终端交接 | 在 `WhisperScene.tsx` 使用的笔记本、模型表和终端场景中替换内容，在 `WhisperPrompt.tsx` 替换提示文字。 | 笔记本先缩向左侧，表格与终端交接保留重叠，随后提示词逐条出现，亮出校准要求再缩到左上。 |
| 第 14 段 · 字幕宽度与双行校正 | 在 `WhisperScene.tsx` 使用的字幕宽度场景中替换提示词、SRT 和视频画面。 | 先出现双行并标红，校正后回到单行。 |
| 第 15 段 · 播放头重播与动画轨道冲突 | 在 `SubtitleTiming.tsx` 替换轨道标签及时间码，用 `promptCopy` 和 `captionOverrides` 替换最后的提示与字幕。 | 播放头先重播，越界后重叠区闪红，再出现相向箭头及调整提示。 |
| 插入停顿 · 三轨同步 | `promptCopy` 按行替换提示词。字幕可用 `captionOverrides` 替换，章节标题与透视页素材可在 `VideoPreparationHandoff.tsx` 调整。 | 先看到动画段重叠，再插入停顿。三轨同步右移，时间码亮绿后，时间线短暂叠化到透视章节页。 |
| 四张素材卡交给 Agent | `handoffTitles` 从左到右替换卡名。插图和成片媒体在 `VideoPreparationHandoff.tsx` 传入。 | Agent 入场、卡片错峰落下、逐张收向平板、打开右侧成片窗口。 |
| 示例小卡成弧与下坠 | `public/skill-design/sample-0.jpg` 至 `sample-7.jpg` 可换成等比例缩略图。 | 小卡依次沿弧线出现，等读完再下坠。后续图标在下坠期间进入。 |
| 窗口翻转与绕窗飞卡 | 可替换 `SkillDesignBoards.tsx` 的窗口页，以及 `SkillSampleMotion.tsx` 读取的外围卡素材。 | 窗口转到侧面再换页，外围卡片避开主要阅读区。 |
| 六条约束松脱 | 可替换 `SkillDesignBoards.tsx` 中的主卡文字、六条标签、背景图、字体样张和教程窗口内容。 | 保留标签连接、松脱、下落与主卡停留，最后 Agent 拿起平板，教程窗口重新出现。 |
| 第 17 段 · 缩略图进度轴首次填充 | 在 `PilotTimeline.tsx` 替换缩略图和时间码，字幕可用 `captionOverrides` 替换。 | 先显示空槽。进度条向右推进，缩略图从右侧逐张填入，图带同步向左滚动。 |
| 温度计升温与盖章 | `stampLabel` 可直接替换文字。温度范围和单位在 `PilotCallouts.tsx` 调整。 | 温度先升，印章在原落点下压至略小于最终尺寸，再回弹。 |
| 样片放大、确认与回收 | 缩略图和样片媒体可在 `PilotTimeline.tsx`、`PilotCallouts.tsx` 替换。 | 同一个窗口从缩略图放大及缩回，先确认风格和动画，再做调整。 |
| 时间轴回退，成本继续累计 | 时间码和缩略图在 `PilotTimeline.tsx` 替换，计数采样和值域在 `PilotCallouts.tsx` 调整。 | 轨道回退时保留时钟和 token 计数，后段数字变红。 |
| 第 18 段 · 模糊需求、打叉反馈与样片调整 | 通过 `instruction` 和 `captionOverrides` 替换对白和字幕，预览媒体在 `EffectBriefConversation.tsx` 替换。 | 问号先移向需求方，两次红叉分开绘制，场记板出现后才切到样片和三条滑杆。 |
| 第 18 段 · 滚动素材窗口与九张风格推荐卡 | 在 `EffectBriefGallery.tsx` 可替换窗口视频、缩略图图集及九个推荐名称。 | 滚动窗口缩小露出全墙，再依次描边并从原槽抬出选中的九张卡。 |
| 第 19 段 · 66 张风格拼板与制作说明翻面 | 在 `SkillShowcase.tsx` 的 `LemoShowcase` 中替换图集、四段样片和 `Recipe` 文档条目。 | 拼板由叠放摊开，纪实、手绘、立体书依次起动。最后一扇窗口原位翻面。 |
| 第 19 段 · 艺术画廊与四张语法卡依次亮边 | 在 `SkillShowcase.tsx` 的 `HuashuShowcase` 中替换画框内容、像素与绘画样片、语法窗和名称。 | 画框从右向左经过，中央样片先后接入。两排语法窗落位后上排从左至右逐张提亮。 |
| 第 20 段 · 样片缩入右侧与六步制作流程 | 在 `DirectorSamples.tsx` 替换六步文案、图标和两个方向的样片。在 `captionOverrides` 替换字幕。 | 横版先缩到右侧，红点从当前步骤跃向结果，竖版弹出时同步播放窗内的星纸和碎片。 |
| 第 20 段 · 手绘双窗揭开与火柴人风格展开 | 在 `DirectorSamples.tsx` 替换左右手绘窗、火柴人主窗与三个风格窗。 | 手绘左窗先揭开，然后切黑白大窗。彩色、洞穴壁画、卡通卡从主窗同一区域依次飞出并转正落位。 |
| 第 21 段 · 真人模板横窗转竖版双窗 | 在 `TemplateShowcase.tsx` 的 `MotionTemplates` 替换横窗与两扇竖窗的内容。 | 横窗先倾转收窄，第一扇竖窗现身后向左让出第二扇窗。 |
| 第 21 段 · 镜头卡从牌堆展开与计数 | 在 `ShotcraftGallery` 替换十张卡、牌堆封面与计数配置。 | 牌堆先移右，十卡沿两排错峰铺开。计数推进时牌堆同时变厚。 |
| 第 21 段 · MG 风格样片连续斜切 | 在 `MgStylesGallery` 替换样片、角标和各次切换的起止帧。可单用 `DiagonalWipe` 替换前后内容、方向及斜度。 | 窗框保持落位，前后画面沿斜边交接。 |
| 第 22 段 · 蓝图底划掉时间轴与结构图入场 | 在 `SkillCollection.tsx` 的 `AnatomyBlueprint` 调整网格颜色、结构图素材和窗口时间。 | 红线先划过时间轴。左图先入，右图随光标接入。 |
| 第 22 段 · Skill 卡片雨接工具链连线 | 在 `SkillToolchain` 所用的列表替换下落样片、名称、框架卡与依赖标签。 | 样片先落、名称后落。框架卡出现后才画到依赖的红线。 |
| 第 22 段 · Agent 连跳捡装备与上方入槽 | 在 `GearCollection` 替换缩略图、Agent 轨迹及拾取时间。 | 保留落地、装备离地、进槽和 +1 提示的先后顺序。 |
| 第 23 段 · 装备出槽与模板效果对比 | 在 `SkillAdjustment.tsx` 的 `EquipmentFeedback` 替换样片及对比图。 | 第二格先离槽放大，之后双窗确认，最后四张重复结果依次落位。 |
| 第 23 段 · 样片放大、Token 计数与扳手拆解 | 在 `SkillCost` 替换样片、计数和拆解图标，在 `SkillFolders` 修改名称与连线。 | 先放大亮红边，再计数。样片缩回后由中心拆出目录。 |
| 第 23 段 · 动效样片与音效波形分栏入库 | 在 `SkillLibraries` 替换左右栏名称、三段独立视频、文件名和波形。 | 资料框先出现，再依次填入左侧动效与右侧音效。 |
| 第 24 段 · 文档逐行高亮与方法抽取 | 在 `SkillLessons.tsx` 的 `SkillNotes` 替换文档章节、行宽、条带和方法卡。 | 先高亮两组条目，条带再从原文飞到右侧卡。 |
| 第 24 段 · 音效章节与透视卡叠层 | 在 `SoundChapter` 替换标题、副标题和各透视层内容。 | 章节标题在左，主卡向左上方错位，保留底层和阴影。 |
| 第 24 段 · 代码与波形接入样片窗 | 在 `SynthDemo` 替换录屏、代码、波形、点评和标题。 | 右窗先开，接着写出代码和波形，再显示点评。退场时整组收进上方第一格「代码合成」。 |
| 第 24 段 · 音效工具录屏与标签入场 | 在 `SoundTools` 替换录屏、标题与三个标签，在 `SoundSteps` 替换进度槽。 | 先播录屏，再依次显示标签。窗口和标签收进上方第二格「开源工具 · Skill」。 |
| 第 25 段 · 双耳贴合、轮次计数与归位 | 在 `SoundSelection.tsx` 的 `AgentHearing` 替换角色和两张卡，在 `Evaluation` 替换评测字段和轮次。 | 双卡贴合后才亮边，评测结束时整组收进第三格。 |
| 第 25 段 · 评测收回与两星结论 | 在 `Verdict` 替换结论文案、强调部分和评分。 | 先完成收回，再显示中央结论，最后出现两颗金星。 |
| 第 25 段 · 合成翻到找到与提问浮现 | 在 `SoundDecision` 替换卡片两面及问题标签。单用 `CardFlip` 时提供两个 React 内容、进度、方向及可选的透视距离。 | 正反面共用同一张卡及中线，卡片放稳后再弹出问题。 |
| 第 26 段 · 四个音效平台依次归入宫格 | 在 `SoundPlatforms.tsx` 的 `platforms` 替换平台名称、大小标签、素材和落位坐标。 | 每次一个大卡居前。它归位时，后一个大卡才接入。 |
| 第 26 段 · 平台红框与三张授权卡错峰弹出 | 在 `PlatformGallery` 和 `licenses` 调整目标卡、标签、颜色及出现时间。 | 四卡归位后先描绘目标卡的红边，再依次弹出前景的三项授权。 |
| 第 26 段 · 波形转灰与搜索字段逐条亮边 | 在 `SearchEvidence` 和 `SearchWaveform` 替换搜索录屏、波形、模型和字段。 | 左侧保持录屏。右边波形退灰后，从上往下依次亮边。 |
| 第 27 段 · 音效标签绕圈与收进文件夹 | 在 `SoundLibraryFinale.tsx` 的 `tagData` 和 `Folder` 替换标签、文件夹及收纳节奏。 | 标签先成环，文件夹出现后再飞进开口。 |
| 第 27 段 · 音效条目逐行登记与三条收益 | 在 `SoundIndex` 替换索引条目与三条收益，可改强调行。 | 文件夹与索引保留左右排布，先成表再强调。 |
| 第 27 段 · 剪辑师清单七张竖卡错峰入场 | 在 `EditorShares` 替换竖版封面、位置、倾角及提示。 | 保留上下两排错峰和卡组落稳后才出现的提示。 |
| 第 27 段 · 五层透视卡与片尾回顾 | 在 `ClosingDeck` 和 `layers` 替换片尾标题、各层内容与标签。 | 从底到顶按层铺开，再显出与各层对齐的标签。 |

## 使用与导出

`clips.json` 记录每个镜头的 `clipId` 和原片帧区间。默认复用原镜头的内容与动作。第 15–27 段支持用 `captionOverrides` 替换字幕，键为原镜头字幕起始帧。前 14 段收录的镜头可按表中的入口调整原场景内容，也可从素材卡查看关联的通用动作参数。

```tsx
import {ReferenceMotionExample} from './examples/component-examples/reference-motions/Example';

<ReferenceMotionExample
  clipId="temperature-stamp"
  stampLabel="已验收"
  captionOverrides={{13866: '这次样片确认通过'}}
/>
```

[独立 Remotion 入口](./index.tsx)从案例时间线直接渲染。用以下命令在 Studio 打开这 67 个范例。

```powershell
npx remotion studio examples/component-examples/reference-motions/index.tsx --public-dir=examples/reference-opening/public
```

先使用 `node examples/reference-opening/render.mjs --segment <分段 ID>` 将源分段导出到 `.verification/reference-opening/segments/`，再运行 `python examples/component-examples/reference-motions/publish-previews.py`。脚本按帧裁切并校验 1280×720、30 FPS 的独立镜头和封面。只更新前 14 段时附加 `--through-segment 14`，只更新指定镜头时附加 `--clip <镜头 ID> [<镜头 ID> ...]`。

本批范例的视觉状态为待确认。
