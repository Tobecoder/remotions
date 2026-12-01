import {Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {CardEntrance, ContentCollapse, PerspectivePanel} from '../../../packages/animations/src';
import {clamp, during, mix} from '../../../packages/animations/src/reference-opening/motion';
import {CaptionsPage, ScriptPage, VoicePage} from '../OpeningScene';
import {MaterialAgent} from './MaterialCollection';

const videoCards = [
  {title: '脚本', artwork: 0},
  {title: '素材', artwork: 3, detail: '（截图 / 录屏 / 小动画）'},
  {title: '配音', artwork: 1},
  {title: 'SRT', artwork: 2},
];

const fullImage = {width: '100%', height: '100%', display: 'block'} as const;
const previewPlaybackFrame = 12673;

export const ProductionChapter = ({frame}: {frame: number}) => {
  const opacity = during(frame, 12467, 12477) * (1 - during(frame, 12489, 12499));
  const elapsed = (frame - 12467) / 30;
  const projection = {ax: .50, ay: .25, bx: -.42, by: .26};
  return <div data-production-chapter style={{position: 'absolute', inset: 0, opacity, background: '#f2f3edc9'}}>
    <div style={{position: 'absolute', top: 137, left: 58, color: '#292c36'}}>
      <div style={{color: '#c16f5f', fontFamily: 'Consolas, monospace', fontSize: 10, fontWeight: 700, letterSpacing: 2}}>CHAPTER 04 / 05</div>
      <div style={{marginTop: 2, fontSize: 50, lineHeight: '62px', fontWeight: 900, letterSpacing: -1}}>制作视频和 Skill</div>
      <div style={{marginTop: 32, color: '#888a96', fontSize: 15, fontWeight: 700}}>先打个板 · 捡装备 · 拆零件</div>
    </div>
    <PerspectivePanel from={{...projection, x: 538, y: 246}} width={318} height={203} style={{opacity: .45}}>
      <ScriptPage time={elapsed}/>
    </PerspectivePanel>
    <PerspectivePanel from={{...projection, x: 538, y: 215}} width={318} height={203} style={{opacity: .48}}>
      <VoicePage time={elapsed}/>
    </PerspectivePanel>
    <PerspectivePanel from={{...projection, x: 538, y: 181}} width={318} height={203} style={{opacity: .54}}>
      <CaptionsPage time={elapsed}/>
    </PerspectivePanel>
    <PerspectivePanel from={{...projection, x: 538, y: 122}} width={318} height={203} style={{opacity: .55}}>
      <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, height: '100%'}}>
        {['#d28472', '#d28472', '#7a7d85', '#d28472', '#7a7d85', '#d28472', '#7a7d85', '#d28472'].map((color, index) =>
          <span key={index} style={{width: 28, height: 23, background: color, borderRadius: 4}}/>)}
      </div>
    </PerspectivePanel>
    <PerspectivePanel from={{...projection, x: 430, y: 115}} width={318} height={203} radius={9} borderWidth={7} borderColor="#fffffb">
      <div style={{position: 'absolute', inset: 3, display: 'flex', flexDirection: 'column'}}>
        <Img src={staticFile('subtitle-timing/chapter-art.jpg')} style={{width: '100%', height: '79%', objectFit: 'cover'}}/>
        <div style={{position: 'relative', flex: 1, display: 'flex', justifyContent: 'space-around', alignItems: 'center'}}>
          <div style={{position: 'absolute', left: 6, right: 6, top: '50%', borderTop: '1px solid #a5a5a5'}}/>
          {Array.from({length: 6}, (_, index) => <span key={index} style={{width: 12, height: 8, zIndex: 1, background: index % 2 ? '#51535e' : '#d27766'}}/>)}
        </div>
      </div>
    </PerspectivePanel>
  </div>;
};

export const VideoPreparationHandoff = ({frame, titles}: {frame: number; titles?: readonly string[]}) => {
  const firstHop = clamp((frame - 12506) / 11);
  const secondHop = clamp((frame - 12517) / 12);
  const agentX = -54 + 133 * firstHop + 56 * secondHop;
  const lift = Math.sin(Math.PI * firstHop) * 24 + Math.sin(Math.PI * secondHop) * 14;
  const squash = .09 * (1 - during(Math.min(Math.abs(frame - 12517), Math.abs(frame - 12529)), 0, 3));
  const preview = 1 - (1 - clamp((frame - 12653) / 19)) ** 1.65;
  const hasTablet = frame >= 12621 && frame < 12677;
  return <div data-video-preparation-handoff style={{position: 'absolute', inset: 0}}>
    <div style={{position: 'absolute', left: agentX - 41, top: 348, width: 82, height: 4.5, borderRadius: '50%', background: '#252631', filter: 'blur(1.7px)', opacity: .44 - lift / 91}}/>
    <MaterialAgent time={(frame - 12506) / 30} x={agentX} y={352 - lift} height={hasTablet ? 91 : 87}
      tablet={hasTablet} shadow={false} squash={squash}/>
    {videoCards.map(({title, artwork, detail}, index) => {
      const entryFrame = 12507 + index * 11;
      const leaveFrame = 12615 + index * 8;
      if (frame < entryFrame || frame >= leaveFrame + 13) return null;
      const age = frame - entryFrame;
      const x = 278.75 + index * 120.8;
      const landing = index === 3 ? 12.5 * during(age, 4, 8) * (1 - during(age, 8, 16)) : 0;
      const y = 82.75 + landing;
      const enter = 1 - (1 - clamp(age / 14)) ** 3;
      const leave = clamp((frame - leaveFrame) / 13) ** 1.55;
      return <ContentCollapse key={title} data-handoff-card={title} progress={leave} from={{x, y, scale: 1}}
        to={{x: 149, y: 303, scale: .13}} opacity={1 - during(frame, leaveFrame + 9, leaveFrame + 13)}
        style={{top: -43 * Math.sin(Math.PI * leave)}}>
        <CardEntrance progress={enter} x={0} y={0} width={92.5} height={119.5} borderRadius={7.5}
          offset={{x: [9, -11, 19, 39][index], y: -96}} rotation={mix([-6, 7, -6, 9][index], 0, enter) + 21 * leave}
          fromScale={.97} background="#fbfafc" boxShadow="0 9px 17px #31374327, inset 0 0 0 1px #ffffffab"
          style={{transformOrigin: '50% 50%', overflow: 'visible'}}>
          <Img src={staticFile(`textures/preparation-${artwork}.jpg`)} alt="" style={{position: 'absolute', left: 7, top: 10, width: 79, height: 79, objectFit: 'contain', borderRadius: 6}}/>
          <div style={{position: 'absolute', top: 95, left: 0, width: '100%', textAlign: 'center', fontSize: 11, fontWeight: 900, color: '#292c36'}}>{titles?.[index] ?? title}</div>
          {detail && <div style={{position: 'absolute', top: 109, left: 0, width: '100%', textAlign: 'center', fontSize: 4.6, fontWeight: 700, color: '#292c36'}}>{detail}</div>}
        </CardEntrance>
      </ContentCollapse>;
    })}
    {frame >= 12653 && <CardEntrance data-handoff-video-preview progress={preview} x={316.7} y={62.5} width={433.3} height={243.75}
      offset={{x: -374, y: 100}} fromScale={.04} borderRadius={7} boxShadow="0 12px 22px #31374329, 0 0 0 1px #999dab35"
      background="#f5f5fb" style={{opacity: during(frame, 12653, 12658)}}>
      {frame < previewPlaybackFrame ? <Img src={staticFile('subtitle-timing/tutorial-preview.jpg')} style={fullImage}/> :
        <Sequence from={previewPlaybackFrame} layout="none" showInTimeline={false}>
          <OffthreadVideo muted src={staticFile('subtitle-timing/tutorial-preview.mp4')} style={fullImage}/>
        </Sequence>}
    </CardEntrance>}
  </div>;
};
