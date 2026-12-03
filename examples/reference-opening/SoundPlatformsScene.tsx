import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {during} from '../../packages/animations/src/reference-opening/motion';
import {SoundPlatformsStage, audioSearchStart} from './compositions/SoundPlatforms';
import {PaperBackground, Subtitle} from './OpeningScene';
import {SoundSelectionFilm, soundSelectionEndFrame} from './SoundSelectionScene';

export const soundPlatformsEndFrame = 21165;
const captions = [
  [soundSelectionEndFrame, 'Envato Elements收录了百万个音效'],
  [20235, '可惜是订阅制的'],
  [20276, '但它旗下免费素材平台Mixkit'],
  [20351, ''],
  [20357, '有3000多个音效可免费下载'],
  [20423, '也支持商用'],
  [20452, '同样免费可商用的音效库'],
  [20518, '还有Pixabay和Freesound'],
  [20580, '音效素材也相当丰富'],
  [20641, '注意Freesound是部分可商用'],
  [audioSearchStart, '不过把这些音效库甩给Agent'],
  [20800, '它就能找到最合适的音效吗'],
  [20868, '也未必'],
  [20889, '因为我们用Opus、Astra、DeepSeek这些模型'],
  [20980, '它们本身没有耳朵来听'],
  [21036, '它们是靠音效的文件名标签'],
  [21112, '说明文字等信息来筛选'],
] as const;

export const SoundPlatformsFilm = ({captionOverrides}: {
  captionOverrides?: Readonly<Record<number, string>>;
} = {}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  if (frame < soundSelectionEndFrame) return <SoundSelectionFilm/>;

  const time = frame / fps;
  let caption: string = captions[0][1];
  for (const [at, original] of captions) {
    if (frame < at) break;
    caption = captionOverrides?.[at] ?? original;
  }
  const captionOpacity = 1 - during(frame, 20348, 20351) + during(frame, 20356, 20359);
  return <AbsoluteFill style={{background: '#f5f6ef', overflow: 'hidden', fontFamily: '"Microsoft YaHei", "Noto Sans CJK SC", sans-serif'}}>
    <div data-sound-platforms-scene style={{position: 'absolute', width: 800, height: 450, overflow: 'hidden',
      transformOrigin: '0 0', transform: `scale(${width / 800}, ${height / 450})`}}>
      <div style={{position: 'absolute', inset: 0, filter: 'brightness(.68) contrast(2.9) saturate(.43) brightness(.996)'}}>
        <PaperBackground time={time}/>
      </div>
      <SoundPlatformsStage frame={frame}/>
      {caption && <div style={{position: 'absolute', inset: 0, zIndex: 2, opacity: captionOpacity, transform: 'translateY(-1.6px)'}}>
        <Subtitle time={time} text={caption} style={{fontSize: 17, borderRadius: 6}}/>
      </div>}
    </div>
  </AbsoluteFill>;
};
