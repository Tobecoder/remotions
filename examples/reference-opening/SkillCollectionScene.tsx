import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {during} from '../../packages/animations/src/reference-opening/motion';
import {AnatomyBlueprint, GearCollection, gearCollectionStartFrame, skillSummaryStartFrame, SkillToolchain} from './compositions/SkillCollection';
import {MgStylesGallery} from './compositions/TemplateShowcase';
import {PaperBackground, Subtitle} from './OpeningScene';
import {TemplateShowcaseFilm, templateShowcaseEndFrame} from './TemplateShowcaseScene';

export const skillCollectionEndFrame = 18149;
const captions = [
  [templateShowcaseEndFrame, 'anatomy'],
  [17494, '它不是专门制作视频的'],
  [17558, '而是擅长把机械设备复杂系统'],
  [17634, '转化成可以交互的立体结构图'],
  [skillSummaryStartFrame, 'Skill实在太多太多了'],
  [17768, '这里没法一一列举'],
  [17812, '有些虽然不是以Remotion为核心'],
  [17879, '但同样通过代码来制作动画'],
  [17941, '底层的技术栈和依赖高度相似'],
  [gearCollectionStartFrame, '我觉得找Skill还是蛮有乐趣的'],
  [18082, '就像在游戏里到处去捡装备'],
] as const;

export const SkillCollectionFilm = ({captionOverrides}: {captionOverrides?: Readonly<Record<number, string>>} = {}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  if (frame < templateShowcaseEndFrame) return <TemplateShowcaseFilm/>;

  const time = frame / fps;
  let caption: string = captions[0][1];
  for (const [at, text] of captions) {
    if (frame < at) break;
    caption = captionOverrides?.[at] ?? text;
  }
  return <AbsoluteFill style={{background: '#f5f6ef', overflow: 'hidden', fontFamily: '"Microsoft YaHei", "Noto Sans CJK SC", sans-serif'}}>
    <div data-skill-collection-scene style={{position: 'absolute', width: 800, height: 450, overflow: 'hidden',
      transformOrigin: '0 0', transform: `scale(${width / 800}, ${height / 450})`}}>
      <div style={{position: 'absolute', inset: 0, filter: 'brightness(.68) contrast(2.9) saturate(.43) brightness(.996)'}}>
        <PaperBackground time={time}/>
      </div>
      {frame < 17476 && <div style={{position: 'absolute', inset: 0, opacity: 1 - during(frame, 17468, 17476)}}>
        <MgStylesGallery frame={templateShowcaseEndFrame - 1}/>
      </div>}
      {frame < 17716 && <AnatomyBlueprint frame={frame}/>}
      {frame >= skillSummaryStartFrame && frame < 18022 && <SkillToolchain frame={frame}/>}
      {frame >= gearCollectionStartFrame && <GearCollection frame={frame}/>}
      {caption && <div style={{position: 'absolute', inset: 0, transform: 'translateY(-1.6px)'}}>
        <Subtitle time={time} text={caption} style={{fontSize: 17, borderRadius: 6}}/>
      </div>}
    </div>
  </AbsoluteFill>;
};
