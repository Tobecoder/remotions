import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {during} from '../../packages/animations/src/reference-opening/motion';
import {SoundSelectionStage, soundDecisionStart, soundVerdictStart} from './compositions/SoundSelection';
import {PaperBackground, Subtitle} from './OpeningScene';
import {SkillLessonsFilm, skillLessonsEndFrame} from './SkillLessonsScene';

export const soundSelectionEndFrame = 20142;
const captions = [
  [19522, '甚至部署了CLAP、AST这些音频理解模型'],
  [19642, '试图给Agent装上耳朵'],
  [19696, '看它合成的音效是否会好些'],
  [soundVerdictStart, '就一通操作下来时间和token消耗都不小'],
  [19855, '但实际效果还是很一般'],
  [soundDecisionStart, '所以我决定换个思路'],
  [19954, '与其费劲让AI合成好的音效'],
  [20027, ''],
  [20034, '不如让它找到合适的音效'],
  [20109, '去哪里找呢'],
] as const;

export const SoundSelectionFilm = ({captionOverrides}: {
  captionOverrides?: Readonly<Record<number, string>>;
} = {}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  if (frame < skillLessonsEndFrame) return <SkillLessonsFilm/>;
  const time = frame / fps;
  let caption: string = captions[0][1];
  for (const [at, original] of captions) {
    if (frame < at) break;
    caption = captionOverrides?.[at] ?? original;
  }
  const captionOpacity = 1 - during(frame, 20025, 20027) + during(frame, 20033, 20035);
  return <AbsoluteFill style={{background: '#f5f6ef', overflow: 'hidden', fontFamily: '"Microsoft YaHei", "Noto Sans CJK SC", sans-serif'}}>
    <div data-sound-selection-scene style={{position: 'absolute', width: 800, height: 450, overflow: 'hidden',
      transformOrigin: '0 0', transform: `scale(${width / 800}, ${height / 450})`}}>
      <div style={{position: 'absolute', inset: 0, filter: 'brightness(.68) contrast(2.9) saturate(.43) brightness(.996)'}}>
        <PaperBackground time={time}/>
      </div>
      <SoundSelectionStage frame={frame}/>
      {caption && <div style={{position: 'absolute', inset: 0, zIndex: 2, opacity: captionOpacity, transform: 'translateY(-1.6px)'}}>
        <Subtitle time={time} text={caption} style={{fontSize: 17, borderRadius: 6}}/>
      </div>}
    </div>
  </AbsoluteFill>;
};
