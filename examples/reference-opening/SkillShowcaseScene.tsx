import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {EffectBriefFilm, effectBriefEndFrame} from './EffectBriefScene';
import {PaperBackground, Subtitle} from './OpeningScene';
import {HuashuShowcase, huashuStartFrame, LemoShowcase} from './compositions/SkillShowcase';

export const skillShowcaseEndFrame = 16031;

const captions = [
  [effectBriefEndFrame, 'lemo-opuscar收录了66种动画风格'],
  [15361, '涵盖剪辑纪实、手绘与绘画'],
  [15440, '立体书、3D等，11个类别'],
  [15523, '每个风格都有演示成片和对应的制作方法'],
  [huashuStartFrame, 'huashu-art-motion'],
  [15664, '主打艺术风格动画'],
  [15714, '有36种风格，比如像素'],
  [15785, '梵高油画、莫奈睡莲等等'],
  [15848, '另外还有9种解说动画语法'],
  [15924, '比如Vox、白板'],
  [15972, '数学动画、动态文字等等'],
] as const;

export const SkillShowcaseFilm = ({captionOverrides}: {captionOverrides?: Readonly<Record<number, string>>} = {}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  if (frame < effectBriefEndFrame) return <EffectBriefFilm/>;

  const time = frame / fps;
  let caption: string = captions[0][1];
  for (const [at, text] of captions) {
    if (frame < at) break;
    caption = captionOverrides?.[at] ?? text;
  }
  return <AbsoluteFill style={{background: '#f5f6ef', overflow: 'hidden', fontFamily: '"Microsoft YaHei", "Noto Sans CJK SC", sans-serif'}}>
    <div data-skill-showcase-scene style={{position: 'absolute', width: 800, height: 450, overflow: 'hidden',
      transformOrigin: '0 0', transform: `scale(${width / 800}, ${height / 450})`}}>
      <div style={{position: 'absolute', inset: 0, filter: 'brightness(.68) contrast(2.9) saturate(.43) brightness(.996)'}}>
        <PaperBackground time={time}/>
      </div>
      {frame < huashuStartFrame + 9 && <LemoShowcase frame={frame}/>}
      {frame >= huashuStartFrame && <HuashuShowcase frame={frame}/>}
      {caption && <div style={{position: 'absolute', inset: 0, transform: 'translateY(-1.6px)'}}>
        <Subtitle time={time} text={caption} style={{fontSize: 17, borderRadius: 6}}/>
      </div>}
    </div>
  </AbsoluteFill>;
};
