import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {PaperBackground, Subtitle} from './OpeningScene';
import {SubtitleTimingFilm, subtitleTimingEndFrame} from './SubtitleTimingScene';
import {MaterialAgent} from './compositions/MaterialCollection';
import {OpusDesignBoard, SkillTutorialWindow} from './compositions/SkillDesignBoards';
import {RemotionBadge, SkillSampleArc, SkillSampleOrbit} from './compositions/SkillSampleMotion';

export const skillDesignEndFrame = 13566;

const captions = [
  [subtitleTimingEndFrame, '但我知道大家更关心的是'],
  [12739, '有没有动画模板或者设计风格的'],
  [12814, 'Skill推荐'],
  [12838, '先说我上期视频的做法'],
  [12893, '没有叠加Remotion以外的其他Skill'],
  [12965, '主要两个原因'],
  [12996, '一是我对讲解视频的要求'],
  [13051, '就是清晰明了，不需要炫技'],
  [13119, '而很多Skill会过度设计动画'],
  [13184, '每个转场秀一下，卡片飞来飞去'],
  [13260, '二是Opus 5.5模型本身够强'],
  [13337, '并不需要过度约束它'],
  [13383, '所以我只给了它一个灰色背景图'],
  [13465, '并且要求字体'],
  [13498, '其他都交给模型来导演规划'],
] as const;

export const SkillDesignFilm = ({captionOverrides}: {captionOverrides?: Readonly<Record<number, string>>} = {}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  if (frame < subtitleTimingEndFrame) return <SubtitleTimingFilm/>;

  const time = frame / fps;
  const tablet = frame >= 13503 && frame < 13558;
  let text: string = captions[0][1];
  for (const [start, caption] of captions) {
    if (frame < start) break;
    text = captionOverrides?.[start] ?? caption;
  }
  return <AbsoluteFill style={{background: '#f5f6ef', overflow: 'hidden', fontFamily: '"Microsoft YaHei", "Noto Sans CJK SC", sans-serif'}}>
    <div data-skill-design-scene style={{position: 'absolute', width: 800, height: 450, transformOrigin: '0 0', transform: `scale(${width / 800},${height / 450})`}}>
      <div style={{position: 'absolute', inset: 0, filter: 'brightness(.68) contrast(2.9) saturate(.43) brightness(.996)'}}><PaperBackground time={time}/></div>
      {(frame < 13275 || frame >= 13507) && <SkillTutorialWindow frame={frame}/>}
      {frame >= 13262 && frame < 13517 && <OpusDesignBoard frame={frame}/>}
      {frame >= 12686 && frame < 12935 && <SkillSampleArc frame={frame}/>}
      {frame >= 12899 && frame < 13272 && <RemotionBadge frame={frame}/>}
      {frame >= 13124 && frame < 13260 && <SkillSampleOrbit frame={frame}/>}
      <div style={{position: 'absolute', left: 94, top: 348, width: 82, height: 4.5, borderRadius: '50%', background: '#252631', filter: 'blur(1.7px)', opacity: .44}}/>
      <MaterialAgent time={(frame - 12506) / fps} x={135} y={352} height={tablet ? 91 : 87} tablet={tablet} shadow={false}/>
      <div style={{position: 'absolute', inset: 0, transform: 'translate3d(0, -1.6px, 0)'}}>
        <Subtitle time={time} text={text} style={{fontSize: 17, borderRadius: 6}}/>
      </div>
    </div>
  </AbsoluteFill>;
};
