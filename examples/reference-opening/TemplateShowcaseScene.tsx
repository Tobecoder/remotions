import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {during} from '../../packages/animations/src/reference-opening/motion';
import {DirectorSamplesFilm, directorSamplesEndFrame} from './DirectorSamplesScene';
import {DrawingDirectorSamples} from './compositions/DirectorSamples';
import {MgStylesGallery, mgStylesStartFrame, MotionTemplates, ShotcraftGallery, shotcraftStartFrame} from './compositions/TemplateShowcase';
import {PaperBackground, Subtitle} from './OpeningScene';

export const templateShowcaseEndFrame = 17466;
const captions = [
  [directorSamplesEndFrame, '如果你想找真人出镜的视频模板'],
  [16771, '可以看看这个motiontemplates'],
  [16835, '里面有专门针对口播讲解设计的模板'],
  [16922, '有横屏和竖屏的版本'],
  [shotcraftStartFrame, 'video-shotcraft'],
  [17012, '对比前面动画风格模板'],
  [17073, '这个Skill更偏产品宣传片的镜头工具箱'],
  [17176, '目前收录了150张镜头卡'],
  [mgStylesStartFrame, 'mg-styles-15'],
  [17282, '这个项目收录了15种MG动画风格'],
  [17373, '从插画、2.5D、3D到图形'],
  [17435, '动态排版拼贴等等'],
] as const;

export const TemplateShowcaseFilm = ({captionOverrides}: {captionOverrides?: Readonly<Record<number, string>>} = {}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  if (frame < directorSamplesEndFrame) return <DirectorSamplesFilm/>;

  const time = frame / fps;
  let caption: string = captions[0][1];
  for (const [at, text] of captions) {
    if (frame < at) break;
    caption = captionOverrides?.[at] ?? text;
  }
  return <AbsoluteFill style={{background: '#f5f6ef', overflow: 'hidden', fontFamily: '"Microsoft YaHei", "Noto Sans CJK SC", sans-serif'}}>
    <div data-template-showcase-scene style={{position: 'absolute', width: 800, height: 450, overflow: 'hidden',
      transformOrigin: '0 0', transform: `scale(${width / 800}, ${height / 450})`}}>
      <div style={{position: 'absolute', inset: 0, filter: 'brightness(.68) contrast(2.9) saturate(.43) brightness(.996)'}}>
        <PaperBackground time={time}/>
      </div>
      {frame < 16699 && <div style={{position: 'absolute', inset: 0, opacity: 1 - during(frame, 16692, 16699)}}>
        <DrawingDirectorSamples frame={directorSamplesEndFrame - 1}/>
      </div>}
      {frame < 16982 && <MotionTemplates frame={frame}/>}
      {frame >= 16976 && frame < 17256 && <ShotcraftGallery frame={frame}/>}
      {frame >= 17247 && <MgStylesGallery frame={frame}/>}
      {caption && <div style={{position: 'absolute', inset: 0, transform: 'translateY(-1.6px)'}}>
        <Subtitle time={time} text={caption} style={{fontSize: 17, borderRadius: 6}}/>
      </div>}
    </div>
  </AbsoluteFill>;
};
