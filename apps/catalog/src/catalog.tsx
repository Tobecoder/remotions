export type CategoryId = 'audio' | 'captions' | 'charts' | 'backgrounds' | 'effects' | 'layouts' | 'overlays' | 'storytelling' | 'text-effects';
export type CatalogCategory = {id: CategoryId; name: string};
export type MaterialId = 'perspective-panel' | 'exploded-layers' | 'fan-card-deck' | 'chapter-heading' | 'blurred-collage' | 'audio-pulse-badge' | 'chapter-card-row' | 'branching-paths' | 'content-collapse' | 'target-reticle' | 'constraint-switches' | 'card-entrance' | 'drop-card' | 'impact-recoil' | 'stamp-impact' | 'focus-layer' | 'tethered-motion' | 'rising-curve' | 'constraint-release' | 'agent-pipeline' | 'typewriter-comparison' | 'text-flip' | 'card-spotlight' | 'progress-row' | 'filmstrip-progress' | 'usage-meter' | 'token-bowl' | 'file-into-container' | 'document-window' | 'highlight-box' | 'collapsing-title' | 'diagonal-wipe' | 'card-flip';
export type CatalogItem = {id: MaterialId; category: CategoryId; name: string; component: string; description: string; usage: string; durationInFrames: number; posterFrame: number; code: string};

export const categories: CatalogCategory[] = [
  {id: 'audio', name: '音频动画'},
  {id: 'captions', name: '字幕动画'},
  {id: 'charts', name: '数据图表'},
  {id: 'backgrounds', name: '背景特效'},
  {id: 'effects', name: '视觉效果'},
  {id: 'layouts', name: '版式转场'},
  {id: 'overlays', name: '信息叠加'},
  {id: 'storytelling', name: '叙事动画'},
  {id: 'text-effects', name: '文字特效'},
];

export const catalog: CatalogItem[] = [
  {id:'card-flip',category:'layouts',name:'双面卡翻转',component:'CardFlip',description:'整张卡沿竖轴翻面，过中线时切换背面内容。支持独立设置两面、翻转方向、透视和进度',usage:'结论揭晓 · 样片翻成说明',durationInFrames:105,posterFrame:73,code:`import {CardFlip} from '@remotions/animations';

<CardFlip progress={progress} direction="left" perspective={710}
  style={{width:276,height:168}}
  front={<FrontCard/>} back={<BackCard/>} />`},
  {id:'diagonal-wipe',category:'layouts',name:'斜切换场',component:'DiagonalWipe',description:'新画面沿一条斜边接替旧画面。两个画面、切换进度、方向和斜度可独立设置',usage:'风格轮播 · 同窗换场',durationInFrames:105,posterFrame:47,code:`import {DiagonalWipe} from '@remotions/animations';

<DiagonalWipe progress={progress} slant={30} direction="left-to-right"
  from={<PreviousShot/>} to={<NextShot/>} />`},
  {id:'stamp-impact',category:'effects',name:'盖章回弹',component:'StampImpact',description:'印章压下时快速缩小，短暂压缩后回弹归位。文字、位置、颜色和进度可换',usage:'结果确认 · 章节结论',durationInFrames:105,posterFrame:66,code:`import {StampImpact} from '@remotions/animations';

{frame >= stampAt && <StampImpact progress={(frame - stampAt) / 8} x={327} y={191}
  color="#d54834">已验收</StampImpact>}`},
  {id:'filmstrip-progress',category:'charts',name:'缩略图进度轴',component:'FilmstripProgress',description:'随进度填充缩略图，可滚动、逐张打勾和回退重做。进度与每张卡的状态独立控制',usage:'样片验收 · 视频制作进度',durationInFrames:210,posterFrame:113,code:`import {FilmstripProgress} from '@remotions/animations';

<FilmstripProgress firstTime="00:00" lastTime="16:00" progress={progress}
  items={shots.map((shot, index) => ({
    id: shot.id,
    content: index < ready ? shot.preview : undefined,
    checked: index < confirmed ? 1 : 0,
  }))} />`},
  {id:'text-flip',category:'text-effects',name:'文字翻转替换',component:'TextFlip',description:'原文字纵向压扁，替换后展开。可设置替换时刻、前后内容和样式',usage:'错字校准 · 行内文字更新',durationInFrames:105,posterFrame:42,code:`import {TextFlip} from '@remotions/animations';

<p>根据<TextFlip frame={(frame - 54) / 3}
  before="实践戳" after="时间戳"
  beforeStyle={{color:'#bd4658', textDecoration:'underline wavy'}}
  afterStyle={{color:'#369870'}}
/>安排字幕</p>`},
  {id:'impact-recoil',category:'effects',name:'撞击后回摆',component:'ImpactRecoil',description:'受撞时先弹开，再逐渐回摆归位。可用作横向位移、绕支点旋转或其他方向的反馈',usage:'撞击反馈 · 物件摆动',durationInFrames:105,posterFrame:26,code:`import {ImpactRecoil} from '@remotions/animations';

<>
  <ImpactRecoil frame={frame - hitFrame} strength={12}>
    {x => <div style={{transform:'translateX(' + x + 'px)'}}>卡片内容</div>}
  </ImpactRecoil>
  <ImpactRecoil frame={frame - hitFrame} strength={9}>
    {angle => <div style={{transformOrigin:'50% 100%',
      transform:'rotate(' + angle + 'deg)'}}>有底座的物件</div>}
  </ImpactRecoil>
</>`},
  {id:'drop-card',category:'layouts',name:'错峰落卡回弹',component:'DropCard',description:'卡片从上方落下、略过落点并回弹归位。各卡可独立排入场帧、时长和倾斜方向',usage:'工具对比 · 卡片入场',durationInFrames:105,posterFrame:34,code:`import {DropCard} from '@remotions/animations';

{[-8.5, 0, 8.5].map((tilt, index) => (
  <DropCard key={index} frame={frame - (16 + index * 8)} durationInFrames={22}
    x={128 + index * 198} y={170} width={148} height={164} tilt={tilt}>
    {cards[index]}
  </DropCard>
))}`},
  {id:'file-into-container',category:'storytelling',name:'素材飞入容器',component:'FileIntoContainer',description:'素材缩小并抬到容器口上方，再向下落入。起点、落点、抬升高度与进度可调整',usage:'文件归档 · 素材整理',durationInFrames:108,posterFrame:45,code:`import {FileIntoContainer} from '@remotions/animations';

<div style={{position:'relative',width:800,height:450}}>
  <FileIntoContainer progress={progress}
    from={{x:96,y:122,width:160}} to={{x:400,y:312}}>
    <div style={{width:160,height:100}}>素材卡</div>
  </FileIntoContainer>
  <div style={{position:'absolute',left:320,top:279,width:160,height:85,
    background:'#81bff0',borderRadius:8}} aria-label="容器前板" />
</div>`},
  {id:'token-bowl',category:'storytelling',name:'落篮收集',component:'TokenBowl',description:'物件错峰下落、落稳并被容器前沿遮挡；时间、数量、节奏和物件内容可替换',usage:'资源积累 · 收集入篮',durationInFrames:150,posterFrame:100,code:`import {TokenBowl} from '@remotions/animations';

<TokenBowl time={frame / fps} startAt={0.3} count={20}
  x={260} y={110} width={280} interval={0.09} fallDuration={0.55} />`},
  {id:'usage-meter',category:'charts',name:'计数与分格电量',component:'UsageMeter',description:'数值、分格指示条和中间插图独立控制，可做用量或资源消耗示意',usage:'用量计数 · 资源消耗',durationInFrames:180,posterFrame:100,code:`import {UsageMeter} from '@remotions/animations';

<UsageMeter x={145} y={135} time={frame / fps} value={Math.round(progress * 100000)} label="用量"
  indicators={[{id:'remaining',x:275,y:80,segments:5,progress,color:'#3b9f79'}]}>
  <YourArtwork />
</UsageMeter>`},
  {id:'document-window',category:'layouts',name:'文档窗口',component:'DocumentWindow',description:'文档独立入场、滚动与停留，内容和进度由你提供',usage:'文档展示 · 教程演示',durationInFrames:180,posterFrame:105,code:`import {DocumentWindow} from '@remotions/animations';

<DocumentWindow title="操作指南" scrollProgress={progress} scrollDistance={240}>
  <YourDocument />
</DocumentWindow>`},
  {id:'highlight-box',category:'overlays',name:'区域高亮',component:'HighlightBox',description:'在任意画面区域展开高亮框，可独立控制位置和进度',usage:'重点标注 · 操作指引',durationInFrames:120,posterFrame:45,code:`import {HighlightBox} from '@remotions/animations';

<HighlightBox progress={progress} x={220} y={174} width={350} height={94}
  color="#409eff" shadowColor="#409eff22" />`},
  {id:'collapsing-title',category:'text-effects',name:'标题收拢',component:'CollapsingTitle',description:'同一标题连续缩小并移动到摘要位置，说明文字配合切换',usage:'观点归纳 · 标题转条目',durationInFrames:135,posterFrame:75,code:`import {CollapsingTitle} from '@remotions/animations';

<CollapsingTitle progress={progress} title="核心概念" lead="接下来说明"
  description="先展开讲清楚" compactDescription="归纳为一条要点"
  from={{x:140,y:220}} to={{x:100,y:120}} />`},
  {id:'typewriter-comparison',category:'text-effects',name:'打字对照',component:'TypewriterComparison',description:'两段内容先后输入并收为左右栏，提示、淡化和收拢均可选',usage:'文案对照 · 方案比较',durationInFrames:210,posterFrame:115,code:`import {TypewriterComparison} from '@remotions/animations';

<TypewriterComparison time={frame / fps} heading="两种方案，对照来看"
  left={{text:leftText,label:'方案 A',columnTitle:'方案 A',compactTitle:'问题出发'}}
  right={{text:rightText,label:'方案 B',columnTitle:'方案 B',compactTitle:'案例出发'}}
  check={false} dim={false} compact={{startAt:4.9,duration:0.6}} />

// 保持展开：compact={false}；可为 left/right.typing 指定输入时间。`},
  {id:'card-spotlight',category:'layouts',name:'卡片放大回位',component:'CardSpotlight',description:'用进度控制卡片在起终点间放大与回位，可替换内容和目标区域',usage:'案例展示 · 重点讲解',durationInFrames:150,posterFrame:72,code:`import {CardSpotlight} from '@remotions/animations';

// progress：0 在原位，1 在目标位置，回到 0 即归位。
<CardSpotlight progress={progress} from={{x:435,y:187,width:54,height:42}}
  to={{x:232,y:138,width:336,height:189}} fromRadius={3} content={<Preview />} />`},
  {id:'progress-row',category:'charts',name:'单条进度',component:'ProgressRow',description:'独立控制名称、进度和状态，可组合自己的流程与对比',usage:'任务进度 · 过程讲解',durationInFrames:180,posterFrame:115,code:`import {ProgressRow} from '@remotions/animations';

// progress 为 0–1，由你的数据或动画时间控制。
<ProgressRow label="素材准备" progress={progress} color="#409eff"
  status={progress >= 1 ? 'complete' : 'waiting'} time={frame / fps}
  caption="收集并整理画面素材" value={Math.round(progress * 100) + '%'} />`},
  {id:'agent-pipeline',category:'storytelling',name:'Agent 成片流程',component:'AgentPipeline',description:'Agent 显现，连接工具标签并展开成片窗口',usage:'工作流程 · 制作演示',durationInFrames:105,posterFrame:65,code:`import {AgentPipeline} from '@remotions/animations';

<AgentPipeline time={frame / fps} output={<VideoPreview />} toolLabel="Remotion" />`},
  {id:'target-reticle',category:'storytelling',name:'靶心归位',component:'TargetReticle',description:'先留下偏心落点，再让准星归位，可缩到指定位置或保持原位',usage:'试错讲解 · 先做后调',durationInFrames:180,posterFrame:54,code:`import {TargetReticle} from '@remotions/animations';

// 不移动：完成命中、抖动与准星归位后保持在中间。
<TargetReticle time={frame / fps} move={false} />

// 缩到任意目标中心，时间相对于组件 startAt。
<TargetReticle time={frame / fps} shotLabel="先开枪" aimLabel="再瞄准"
  move={{startAt:2.5,duration:1,to:{x:620,y:210,scale:0.65}}} />`},
  {id:'constraint-switches',category:'storytelling',name:'约束开关',component:'ConstraintSwitches',description:'开关依次关闭，并划掉暂时不加的约束',usage:'极简讲解 · 条件取舍',durationInFrames:210,posterFrame:185,code:`import {ConstraintSwitches} from '@remotions/animations';

<ConstraintSwitches time={frame / fps + 2.2}
  heading="极简主义先行" labels={['额外的 Skill','非必须的约束']} offLabel="先不加" />`},
  {id:'tethered-motion',category:'storytelling',name:'绳索牵回',component:'TetheredMotion',description:'角色逐帧跑动，牵住停顿后慢慢回拉',usage:'约束比喻 · 偏离提醒',durationInFrames:120,posterFrame:80,code:`import {TetheredMotion} from '@remotions/animations';

<TetheredMotion time={frame / fps}
  spriteSrc="/characters/runner-v2.png" label="跑偏了！" />`},
  {id:'rising-curve',category:'charts',name:'曲线上升',component:'RisingCurve',description:'橙色曲线与面积同步向右上展开，端点沿线移动',usage:'趋势示意 · 能力变化',durationInFrames:105,posterFrame:75,code:`import {RisingCurve} from '@remotions/animations';

// 概念趋势示意，不是实测数据图。
<RisingCurve progress={progress} label="模型能力" title="越来越聪明" />`},
  {id:'card-entrance',category:'layouts',name:'卡片入场',component:'CardEntrance',description:'每张卡片独立控制位置、尺寸、方向和进度，自由安排数量与顺序',usage:'资料陈列 · 卡片展示',durationInFrames:120,posterFrame:65,code:`import {CardEntrance} from '@remotions/animations';

<CardEntrance progress={progress} x={60} y={100} width={220} height={150}
  rotation={-3} offset={{x:0,y:12}}>
  <YourContent />
</CardEntrance>`},
  {id:'focus-layer',category:'layouts',name:'前景聚焦',component:'FocusLayer',description:'按进度突出任意前景内容，背景虚化与淡化可选',usage:'重点讲解 · 内容聚焦',durationInFrames:120,posterFrame:60,code:`import {FocusLayer} from '@remotions/animations';

<FocusLayer progress={progress} rect={{x:105,y:168,width:600,height:183}}
  foreground={<YourContent />} />`},
  {id:'constraint-release',category:'storytelling',name:'限制解除',component:'ConstraintRelease',description:'窗口旁的限制标签逐个掉落，内容显现并放大',usage:'条件解除 · 结果揭示',durationInFrames:165,posterFrame:120,code:`import {ConstraintRelease} from '@remotions/animations';

<ConstraintRelease time={frame / fps} content={<YourContent />}
  tags={['必须一步一步 …','禁止使用 …','严格按照模板 …','每一帧都要 …','不允许 …','只能用 …']}
  badge="惊喜" />`},
  {id:'content-collapse',category:'layouts',name:'内容收拢',component:'ContentCollapse',description:'任意内容移动缩小到指定位置，进度与显隐独立控制',usage:'画面收拢 · 内容归档',durationInFrames:150,posterFrame:45,code:`import {ContentCollapse} from '@remotions/animations';

// 800 × 450 设计坐标；编号、摘要条及字幕由调用方绘制。
<ContentCollapse progress={progress}
  from={{x:0,y:0,scale:1}} to={{x:60,y:45,scale:0.3}}>
  <YourContent />
</ContentCollapse>`},
  {id:'audio-pulse-badge',category:'overlays',name:'音效脉冲徽章',component:'AudioPulseBadge',description:'圆形波形图标与淡淡扩散的细圆环',usage:'音效说明 · 章节配图',durationInFrames:150,posterFrame:30,code:`import {AudioPulseBadge} from '@remotions/animations';

// 装饰图标，不读取音频；800 × 450 设计坐标。
<AudioPulseBadge time={frame / fps} x={400} y={225} size={96} />`},
  {id:'chapter-card-row',category:'storytelling',name:'章节卡总览',component:'ChapterCardRow',description:'章节缩略卡向画面中间移动、放大并排展示',usage:'内容目录 · 章节回顾',durationInFrames:135,posterFrame:90,code:`import {ChapterCardRow} from '@remotions/animations';

<ChapterCardRow progress={progress} cards={[
  {id:'method',title:'制作方法',description:'从脚本到成片',content:<MethodPreview />},
  {id:'skill',title:'Skill 推荐',description:'找素材 · 选零件',content:<SkillPreview />},
  {id:'sound',title:'音效处理',description:'合成，不如找到',content:<SoundPreview />},
]} />`},
  {id:'branching-paths',category:'storytelling',name:'多路径演示',component:'BranchingPaths',description:'可配置多条路线和关联卡片，高亮线与光点沿同一路径前进',usage:'思路讲解 · 方案对比',durationInFrames:240,posterFrame:165,code:`import {BranchingPaths} from '@remotions/animations';

// 800 × 450 设计画布；cardIds 将所选路线和卡片高亮关联。
<BranchingPaths time={frame / fps} cards={[
  {id:'a',x:355,y:154.5,content:<FirstImage />},
  {id:'b',x:355,y:314.5,content:<SecondImage />},
]} routes={[
  {id:'upper',path:'M100 260 Q400 100 700 260',cardIds:['a']},
  {id:'lower',path:'M100 260 Q400 420 700 260',cardIds:['b']},
]} selectedRoute="upper" fromLabel="问题" toLabel="结果"
  stamp={false} routeLabel="选定方案" resultLabel={false}
  timing={{selectAt:1.5,travelDuration:2}} />

// 不传 routes 时保留原版；stamp/routeLabel/resultLabel 可分别关闭。`},
  {id:'blurred-collage',category:'backgrounds',name:'虚化拼贴漂移',component:'BlurredCollage',description:'图片墙向左下缓慢漂移，淡出后留下静止纸纹',usage:'片头铺底 · 教程开场',durationInFrames:180,posterFrame:18,code:`import {BlurredCollage} from '@remotions/animations';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';

// 800 × 450 设计画布；与十秒案例共用默认运动和淡出节拍。
export const Background = () => <BlurredCollage
  time={useCurrentFrame() / useVideoConfig().fps}
  cards={[
    {id:'a',x:-32,y:24,width:137,height:111,rotation:-5,
      content:<Img src="/image-a.jpg" style={{width:'100%',height:'100%',objectFit:'cover'}} />},
    {id:'b',x:328,y:-53,width:217,height:140,rotation:-3,
      content:<Img src="/image-b.jpg" style={{width:'100%',height:'100%',objectFit:'cover'}} />},
  ]}
/>;`},
  {id:'perspective-panel',category:'layouts',name:'透视面板',component:'PerspectivePanel',description:'将正面内容转为倾斜的透视面板',usage:'截图展示 · 空间转场',durationInFrames:120,posterFrame:75,code:`import {PerspectivePanel} from '@remotions/animations';

<PerspectivePanel
  from={{x:220,y:114,ax:1,ay:0,bx:0,by:1}}
  to={{x:355,y:128,ax:.525,ay:.275,bx:-.489,by:.281}}
  progress={progress}
>
  <YourContent />
</PerspectivePanel>`},
  {id:'exploded-layers',category:'storytelling',name:'分层展开',component:'ExplodedLayers',description:'逐层展开内容，并用引线标注各层名称',usage:'流程拆解 · 结构讲解',durationInFrames:210,posterFrame:165,code:`import {ExplodedLayers} from '@remotions/animations';

<ExplodedLayers
  time={frame / fps}
  startAt={0}
  screen={<FinishedVideo />}
  layers={[
    {id:'captions',label:'字幕',content:<Captions />},
    {id:'script',label:'脚本',content:<Script />},
  ]}
/>`},
  {id:'fan-card-deck',category:'layouts',name:'扇形卡组',component:'FanCardDeck',description:'多张图片卡片依次展开成扇形',usage:'素材展示 · 工具推荐',durationInFrames:100,posterFrame:65,code:`import {FanCardDeck} from '@remotions/animations';

<FanCardDeck
  progress={progress}
  x={156} y={114} spread={94}
  cardWidth={112} cardHeight={166}
  cards={images.map(image => ({
    id:image.id,caption:image.name,
    content:<img src={image.src} style={{width:'100%',height:'100%',objectFit:'cover'}} />,
  }))}
/>`},
  {id:'chapter-heading',category:'text-effects',name:'章节标题切换',component:'ChapterHeading',description:'从片头大标题衔接到章节，再切换下一章节',usage:'片头标题 · 章节过渡',durationInFrames:180,posterFrame:18,code:`import {ChapterHeading} from '@remotions/animations';
import {useCurrentFrame, useVideoConfig} from 'remotion';

// 800 × 450 画布，6 秒演示
export const ChapterExample = () => {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const transition = (start: number, end: number) => {
    const p = Math.min(1, Math.max(0, (time - start) / (end - start)));
    return p * p * (3 - 2 * p);
  };
  return <ChapterHeading
    x={195} y={135}
    intro={{
      eyebrow:'REMOTION 教程 · 第二期',
      title:<>一条讲解视频的<br/>制作<span style={{color:'#ca6041'}}>全流程</span>拆解</>,
      description:'以上期16分钟的视频为例 · 从脚本到成片',
    }}
    introProgress={transition(1.2, 1.9)}
    from={{number:'01 / 03',title:'制作方法',description:'从脚本到成片'}}
    to={{number:'02 / 03',title:'Skill 推荐',description:'大家最关心的'}}
    progress={transition(3.2, 4)}
  />;
};`},
];
