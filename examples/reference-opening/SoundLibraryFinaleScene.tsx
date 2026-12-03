import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {during} from '../../packages/animations/src/reference-opening/motion';
import {SoundLibraryFinaleStage, finalDeckStart, shareWallStart} from './compositions/SoundLibraryFinale';
import {PaperBackground, Subtitle} from './OpeningScene';
import {SoundPlatformsFilm, soundPlatformsEndFrame} from './SoundPlatformsScene';

const captions = [
  [soundPlatformsEndFrame, '所以我也建议大家'],
  [21202, '搭建一个自己常用的音效库'],
  [21271, '其实解说视频里常用的音效'],
  [21337, '来来回回就那么些'],
  [21375, '可以整理到一个文件夹里'],
  [21433, '让Agent帮你整理标注好'],
  [21493, '以后制作视频就可以优先从自己的'],
  [21569, '音效库里挑选'],
  [21601, '不用每次重新找或者从头生成'],
  [21685, '效果更可控，成本也更低'],
  [shareWallStart, '另外社交媒体有不少剪辑师分享'],
  [21824, '自己挑选的音效'],
  [21862, '翻一翻就能搜刮到一批音效了'],
  [finalDeckStart, '那这期依旧很啰嗦的分享'],
  [22003, '就先到这里'],
] as const;

export const SoundLibraryFinaleFilm = ({captionOverrides}: {
  captionOverrides?: Readonly<Record<number, string>>;
} = {}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  if (frame < soundPlatformsEndFrame) return <SoundPlatformsFilm/>;

  const time = frame / fps;
  let caption: string = captions[0][1];
  for (const [at, original] of captions) {
    if (frame < at) break;
    caption = captionOverrides?.[at] ?? original;
  }
  return <AbsoluteFill style={{background: '#f5f6ef', overflow: 'hidden', fontFamily: '"Microsoft YaHei", "Noto Sans CJK SC", sans-serif'}}>
    <div data-sound-library-finale-scene style={{position: 'absolute', width: 800, height: 450, overflow: 'hidden',
      transformOrigin: '0 0', transform: `scale(${width / 800}, ${height / 450})`}}>
      <div style={{position: 'absolute', inset: 0, filter: 'brightness(.68) contrast(2.9) saturate(.43) brightness(.996)'}}>
        <PaperBackground time={time}/>
      </div>
      <SoundLibraryFinaleStage frame={frame}/>
      {caption && <div style={{position: 'absolute', inset: 0, zIndex: 8,
        opacity: 1 - .48 * during(frame, 22035, 22036), transform: 'translateY(-1.6px)'}}>
        <Subtitle time={time} text={caption} style={{fontSize: 17, borderRadius: 6}}/>
      </div>}
    </div>
  </AbsoluteFill>;
};
