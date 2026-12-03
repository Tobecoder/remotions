import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {during} from '../../packages/animations/src/reference-opening/motion';
import {SkillLessonsStage} from './compositions/SkillLessons';
import {PaperBackground, Subtitle} from './OpeningScene';
import {SkillAdjustmentFilm, skillAdjustmentEndFrame} from './SkillAdjustmentScene';

export const skillLessonsEndFrame = 19526;
const captions = [
  [skillAdjustmentEndFrame, '而且拆解别人的Skill还能偷师'],
  [18984, '看作者是怎么把踩过的坑和积累的'],
  [19059, '创作经验'],
  [19082, '梳理成可复用的方法'],
  [19131, ''],
  [19167, '最后来聊聊音效'],
  [19206, '我上期视频的雷霆音效都是Opus'],
  [19280, '用代码合成的'],
  [19323, '那些叮叮当当的电子音真的很让人烦躁'],
  [19414, ''],
  [19433, '这段时间我也测试了一些'],
  [19474, '开源音效工具和Skill'],
  [19522, '甚至部署了CLAP、AST这些音频理解模型'],
] as const;

export const SkillLessonsFilm = ({captionOverrides}: {
  captionOverrides?: Readonly<Record<number, string>>;
} = {}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  if (frame < skillAdjustmentEndFrame) return <SkillAdjustmentFilm/>;

  const time = frame / fps;
  let caption: string = captions[0][1];
  for (const [at, original] of captions) {
    if (frame < at) break;
    caption = captionOverrides?.[at] ?? original;
  }
  const chapterFade = 1 - during(frame, 19128, 19131) + during(frame, 19166, 19169);
  const demoFade = 1 - during(frame, 19411, 19414) + during(frame, 19432, 19435);
  return <AbsoluteFill style={{background: '#f5f6ef', overflow: 'hidden', fontFamily: '"Microsoft YaHei", "Noto Sans CJK SC", sans-serif'}}>
    <div data-skill-lessons-scene style={{position: 'absolute', width: 800, height: 450, overflow: 'hidden',
      transformOrigin: '0 0', transform: `scale(${width / 800}, ${height / 450})`}}>
      <div style={{position: 'absolute', inset: 0, filter: 'brightness(.68) contrast(2.9) saturate(.43) brightness(.996)'}}>
        <PaperBackground time={time}/>
      </div>
      <SkillLessonsStage frame={frame}/>
      {caption && <div style={{position: 'absolute', inset: 0, zIndex: 2, opacity: chapterFade * demoFade, transform: 'translateY(-1.6px)'}}>
        <Subtitle time={time} text={caption} style={{fontSize: 17, borderRadius: 6}}/>
      </div>}
    </div>
  </AbsoluteFill>;
};
