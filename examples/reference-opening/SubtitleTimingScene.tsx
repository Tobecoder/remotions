import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {during} from '../../packages/animations/src/reference-opening/motion';
import {PaperBackground, Subtitle} from './OpeningScene';
import {WhisperFilm, whisperEndFrame} from './WhisperScene';
import {SubtitleTiming} from './compositions/SubtitleTiming';
import {ProductionChapter, VideoPreparationHandoff} from './compositions/VideoPreparationHandoff';
import {WhisperPrompt} from './compositions/WhisperPrompt';

export const subtitleTimingEndFrame = 12681;

const captions = [
  [whisperEndFrame, '还有一个小细节'],
  [11906, '比如章节之间想留一点停顿'],
  [11969, '或者某段动画需要多一点展示时间'],
  [12050, '但不可能我们一开始配音'],
  [12107, '就能精准留够停顿的'],
  [12160, '不用担心'],
  [12183, '制作视频的时候让Agent根据动画的'],
  [12256, '实际情况'],
  [12279, '来调整章节之间或语句之间的停顿'],
  [12360, '但要保证调整后SRT的时间戳也要同步'],
  [12501, '到这里脚本素材配音和SRT都准备好了'],
  [12612, '其实就可以让Agent制作视频了'],
] as const;

export const SubtitleTimingFilm = ({captionOverrides, promptCopy, handoffTitles}: {
  captionOverrides?: Readonly<Record<number, string>>;
  promptCopy?: readonly string[];
  handoffTitles?: readonly string[];
} = {}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  if (frame < whisperEndFrame) return <WhisperFilm/>;

  const time = frame / fps;
  const outgoing = 1 - during(frame, whisperEndFrame, 11877);
  const paperContrast = during(frame, 11872, 11883);
  const subtitleOpacity = frame < 12501 ? 1 - during(frame, 12451, 12466) : during(frame, 12500, 12502);
  let subtitle: string = captions[0][1];
  for (const [start, text] of captions) {
    if (frame < start) break;
    subtitle = captionOverrides?.[start] ?? text;
  }
  return <AbsoluteFill style={{background: '#f5f6ef', overflow: 'hidden', fontFamily: '"Microsoft YaHei", "Noto Sans CJK SC", sans-serif'}}>
    <div data-subtitle-timing-scene style={{position: 'absolute', width: 800, height: 450, transformOrigin: '0 0', transform: `scale(${width / 800},${height / 450})`}}>
      <div style={{position: 'absolute', inset: 0, filter: `brightness(${1 - .32 * paperContrast}) contrast(${1 + 1.9 * paperContrast}) saturate(${1 - .57 * paperContrast}) brightness(${1 - .004 * paperContrast})`}}>
        <PaperBackground time={time}/>
      </div>
      {outgoing > 0 && <div style={{position: 'absolute', inset: 0, opacity: outgoing}}><WhisperPrompt frame={whisperEndFrame - 1}/></div>}
      {frame < 12477 && <SubtitleTiming frame={frame} promptCopy={promptCopy}/>}
      {frame >= 12467 && frame < 12499 && <ProductionChapter frame={frame}/>}
      {frame >= 12506 && <VideoPreparationHandoff frame={frame} titles={handoffTitles}/>}
      <div style={{position: 'absolute', inset: 0, transform: 'translate3d(0, -1.6px, 0)', opacity: subtitleOpacity}}>
        <Subtitle time={time} text={subtitle} style={{fontSize: 17, borderRadius: 6}}/>
      </div>
    </div>
  </AbsoluteFill>;
};
