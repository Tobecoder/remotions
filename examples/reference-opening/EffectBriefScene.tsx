import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {during} from '../../packages/animations/src/reference-opening/motion';
import {PaperBackground, Subtitle} from './OpeningScene';
import {PilotFilm, pilotEndFrame} from './PilotScene';
import {EffectBriefConversation, effectGalleryStartFrame} from './compositions/EffectBriefConversation';
import {EffectBriefGallery} from './compositions/EffectBriefGallery';

export const effectBriefEndFrame = 15266;

const captions = [
  [pilotEndFrame, '而且很多时候我们自己也说不清楚'],
  [14516, '想要什么效果，跟你老板一个样'],
  [14576, '要什么的时候让你发挥'],
  [14629, '交付之后呢，这也不行'],
  [14681, '那也不对'],
  [14702, '既然你都说不清楚想要什么样的'],
  [14764, '就让它先打个板，再来调整'],
  [14822, ''],
  [14831, '当然'],
  [14842, '借助别人做好的Skill先跑起来'],
  [14917, '也是不错的选择'],
  [14953, 'GitHub上VibeMotion相关的Skill非常多'],
  [15041, '你可以根据喜欢的风格来选择'],
  [15110, '这里我不负责任地推荐一些'],
  [15166, '因为我自己比较少用Skill'],
  [15219, '没有逐个实测过'],
] as const;

export const EffectBriefFilm = ({captionOverrides, instruction}: {
  captionOverrides?: Readonly<Record<number, string>>;
  instruction?: string;
} = {}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  if (frame < pilotEndFrame) return <PilotFilm/>;

  const time = frame / fps;
  let caption: string = captions[0][1];
  for (const [at, text] of captions) {
    if (frame < at) break;
    caption = captionOverrides?.[at] ?? text;
  }
  return <AbsoluteFill style={{background: '#f5f6ef', overflow: 'hidden', fontFamily: '"Microsoft YaHei", "Noto Sans CJK SC", sans-serif'}}>
    <div data-effect-brief-scene style={{position: 'absolute', width: 800, height: 450, transformOrigin: '0 0', transform: `scale(${width / 800}, ${height / 450})`}}>
      <div style={{position: 'absolute', inset: 0, filter: 'brightness(.68) contrast(2.9) saturate(.43) brightness(.996)'}}><PaperBackground time={time}/></div>
      {frame < effectGalleryStartFrame ? <EffectBriefConversation frame={frame} instruction={instruction}/> : <EffectBriefGallery frame={frame}/>}
      {caption && <div style={{position: 'absolute', inset: 0, transform: 'translate3d(0, -1.6px, 0)',
        opacity: frame >= 14831 && frame < 14842 ? during(frame, 14830, 14834) : 1}}>
        <Subtitle time={time} text={caption} style={{fontSize: 17, borderRadius: 6}}/>
      </div>}
    </div>
  </AbsoluteFill>;
};
