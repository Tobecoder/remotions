import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {during} from '../../packages/animations/src/reference-opening/motion';
import {DrawingDirectorSamples, handDrawSamplesStartFrame, VoxDirectorSamples} from './compositions/DirectorSamples';
import {HuashuShowcase} from './compositions/SkillShowcase';
import {PaperBackground, Subtitle} from './OpeningScene';
import {SkillShowcaseFilm, skillShowcaseEndFrame} from './SkillShowcaseScene';

export const directorSamplesEndFrame = 16692;

const captions = [
  [skillShowcaseEndFrame, 'vox-director'],
  [16070, '专门做Vox风格的解说视频'],
  [16150, '从脚本，分镜，到视频生成'],
  [16229, '配音'],
  [16244, 'BGM和字幕都可以自动化完成'],
  [handDrawSamplesStartFrame, '这两个是手绘讲解视频的Skill'],
  [16407, ''],
  [16425, 'stickman-video-director'],
  [16469, '主打火柴人风格的动画Skill'],
  [16541, '除了经典的黑白火柴人'],
  [16598, '还有彩色、洞穴壁画'],
  [16652, '卡通等不同风格'],
] as const;

export const DirectorSamplesFilm = ({captionOverrides}: {captionOverrides?: Readonly<Record<number, string>>} = {}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  if (frame < skillShowcaseEndFrame) return <SkillShowcaseFilm/>;

  const time = frame / fps;
  let caption: string = captions[0][1];
  for (const [at, text] of captions) {
    if (frame < at) break;
    caption = captionOverrides?.[at] ?? text;
  }
  return <AbsoluteFill style={{background: '#f5f6ef', overflow: 'hidden', fontFamily: '"Microsoft YaHei", "Noto Sans CJK SC", sans-serif'}}>
    <div data-director-samples-scene style={{position: 'absolute', width: 800, height: 450, overflow: 'hidden',
      transformOrigin: '0 0', transform: `scale(${width / 800}, ${height / 450})`}}>
      <div style={{position: 'absolute', inset: 0, filter: 'brightness(.68) contrast(2.9) saturate(.43) brightness(.996)'}}>
        <PaperBackground time={time}/>
      </div>
      {frame < 16037 && <div style={{position: 'absolute', inset: 0, opacity: 1 - during(frame, 16031, 16037)}}>
        <HuashuShowcase frame={skillShowcaseEndFrame - 1}/>
      </div>}
      {frame < handDrawSamplesStartFrame + 4 && <VoxDirectorSamples frame={frame}/>}
      {frame >= handDrawSamplesStartFrame && <DrawingDirectorSamples frame={frame}/>}
      {caption && <div style={{position: 'absolute', inset: 0, transform: 'translateY(-1.6px)'}}>
        <Subtitle time={time} text={caption} style={{fontSize: 17, borderRadius: 6}}/>
      </div>}
    </div>
  </AbsoluteFill>;
};
