import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {PaperBackground, Subtitle} from './OpeningScene';
import {SkillDesignFilm, skillDesignEndFrame} from './SkillDesignScene';
import {MaterialAgent} from './compositions/MaterialCollection';
import {PilotCost, PilotOutgoing, PilotPreview, TemperatureAndStamp} from './compositions/PilotCallouts';
import {PilotTimeline} from './compositions/PilotTimeline';

export const pilotEndFrame = 14438;

const captions = [
  [skillDesignEndFrame, '不过还是要特别提醒一下'],
  [13636, '无论模型多强'],
  [13670, '都不建议一上来就做完整的长视频'],
  [13752, '我上期一次成片'],
  [13801, '纯粹因为当时在感冒发热'],
  [13866, '无论它做成什么样我都认了'],
  [13922, '其实应该先让它做一两分钟的片段'],
  [14000, '然后确认风格'],
  [14042, '动画设计是否符合预期'],
  [14097, '调整好之后'],
  [14130, '再让它按这个标准制作整片'],
  [14199, '否则16分钟的视频'],
  [14247, '它能跑上一个小时'],
  [14287, '等全部做完才发现不喜欢推翻重来'],
  [14365, '那时间和token成本就消耗太大了'],
] as const;

export const PilotFilm = ({captionOverrides, stampLabel}: {captionOverrides?: Readonly<Record<number, string>>; stampLabel?: string} = {}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  if (frame < skillDesignEndFrame) return <SkillDesignFilm/>;

  const time = frame / fps;
  let text: string = captions[0][1];
  for (const [start, caption] of captions) {
    if (frame < start) break;
    text = captionOverrides?.[start] ?? caption;
  }
  return <AbsoluteFill style={{background: '#f5f6ef', overflow: 'hidden', fontFamily: '"Microsoft YaHei", "Noto Sans CJK SC", sans-serif'}}>
    <div data-pilot-scene style={{position: 'absolute', width: 800, height: 450, transformOrigin: '0 0', transform: `scale(${width / 800},${height / 450})`}}>
      <div style={{position: 'absolute', inset: 0, filter: 'brightness(.68) contrast(2.9) saturate(.43) brightness(.996)'}}><PaperBackground time={time}/></div>
      {frame < 13578 && <PilotOutgoing frame={frame}/>}
      {frame >= 13575 && <PilotTimeline frame={frame}/>}
      {frame >= 13752 && frame < 13930 && <TemperatureAndStamp frame={frame} stampLabel={stampLabel}/>}
      {frame >= 13943 && frame < 14146 && <PilotPreview frame={frame}/>}
      {frame >= 14199 && <PilotCost frame={frame}/>}
      <div style={{position: 'absolute', left: 94, top: 348, width: 82, height: 4.5, borderRadius: '50%', background: '#252631', filter: 'blur(1.7px)', opacity: .44}}/>
      <MaterialAgent time={(frame - 12506) / fps} x={135} y={352} height={87} shadow={false}/>
      <div style={{position: 'absolute', inset: 0, transform: 'translate3d(0, -1.6px, 0)'}}>
        <Subtitle time={time} text={text} style={{fontSize: 17, borderRadius: 6}}/>
      </div>
    </div>
  </AbsoluteFill>;
};
