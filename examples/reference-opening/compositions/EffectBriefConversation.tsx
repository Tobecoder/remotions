import {Img, OffthreadVideo, Sequence, interpolate, staticFile} from 'remotion';
import {CardEntrance} from '../../../packages/animations/src';
import {clamp, during, mix} from '../../../packages/animations/src/reference-opening/motion';
import {MaterialAgent} from './MaterialCollection';
import {PilotCost} from './PilotCallouts';
import {PilotTimeline} from './PilotTimeline';

export const effectBriefAsset = (name: string) => staticFile(`effect-brief/${name}`);
const ink = '#282a35';
const mediaStyle = {display: 'block', width: '100%', height: '100%', objectFit: 'cover'} as const;

const BriefQuestion = ({frame}: {frame: number}) => {
  const move = during(frame, 14516, 14530);
  const initial = during(frame, 14440, 14451) * (1 - during(frame, 14570, 14581));
  const returnProgress = during(frame, 14702, 14714);
  const opacity = Math.max(initial, returnProgress * (1 - during(frame, 14763, 14768)));
  return <CardEntrance data-effect-question x={mix(306, 490, Math.max(move, returnProgress))} y={43}
    width={186} height={110} progress={opacity} fromScale={.88} offset={{x: 0, y: 7}}
    borderRadius={56} background="#f8f8fb" boxShadow="0 7px 11px #30343c29">
    <Img src={effectBriefAsset('question-art.jpg')} alt="" style={{...mediaStyle, scale: '1.03', filter: 'blur(1.1px)'}}/>
    <div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', color: '#57616b', font: '900 53px Arial'}}>?</div>
  </CardEntrance>;
};

const Approver = ({frame}: {frame: number}) => {
  const enter = during(frame, 14516, 14525);
  const frown = during(frame, 14640, 14647);
  return <svg data-effect-approver width="69" height="106" viewBox="0 0 69 106" aria-label={frown > .5 ? '不满意' : '微笑'}
    style={{position: 'absolute', left: 620, top: 141, opacity: enter, transform: `scale(${mix(.12, 1, enter)})`}}>
    <circle cx="34.5" cy="24" r="24" fill="#f1d0b7"/>
    <path d="M10.8 21Q34.5 -6 58.2 21Q35 -1 10.8 21Z" fill={ink}/>
    <circle cx="26" cy="26" r="2.7" fill={ink}/><circle cx="43" cy="26" r="2.7" fill={ink}/>
    <path d={`M27 37Q34.5 ${mix(43, 31, frown)} 42 37`} fill="none" stroke={ink} strokeWidth="2.4" strokeLinecap="round"/>
    <path d="M0 106C0 75 14 55 34.5 55S69 75 69 106Z" fill={ink}/>
    <path d="M34.5 57l5.1 6.1-5.1 29.3-5.2-29.3Z" fill="#cf4d33"/>
  </svg>;
};

const ReviewCross = ({frame, at}: {frame: number; at: number}) => {
  const first = during(frame, at, at + 5);
  const second = during(frame, at + 4, at + 10);
  return <svg data-effect-rejection width="88" height="88" viewBox="0 0 88 88" aria-label="打叉"
    style={{position: 'absolute', left: 356, top: 159, opacity: during(frame, at, at + 7)}}>
    <g stroke="#ca4147" strokeWidth="11.5" strokeLinecap="round" fill="none">
      <path d="M13 13L75 75" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - first}/>
      <path d="M75 13L13 75" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - second}/>
    </g>
  </svg>;
};

const DraftClapper = ({frame}: {frame: number}) => {
  const arrival = 1 - (1 - clamp((frame - 14767) / 12)) ** 3;
  const clap = during(frame, 14780, 14786);
  return <svg data-effect-clapper width="244" height="168" viewBox="0 0 244 168" aria-label="DRAFT 样片"
    style={{position: 'absolute', left: 278, top: 129, overflow: 'visible', transform: `translateY(${mix(-302, 0, arrival)}px)`, filter: 'drop-shadow(0 9px 9px #282a352f)'}}>
    <rect x="5" y="29" width="234" height="136" rx="5" fill="#20232a"/>
    <g transform={`rotate(${mix(-12, 0, clap)} 6 27)`}>
      <rect x="4" y="4" width="236" height="23" rx="2" fill="#24262f"/>
      {Array.from({length: 8}, (_, index) => <path key={index} d={`M${4 + index * 29} 27l7-23h12l-7 23Z`} fill="#fafbf4"/>)}
    </g>
    <text x="22" y="80" fill="#fafbf4" fontFamily="Arial" fontSize="30" fontWeight="800">DRAFT</text>
    <text x="22" y="126" fill="#bdc1c9" fontFamily="Consolas, monospace" fontSize="17">v0.1 · 01:30</text>
  </svg>;
};

const DraftSliders = ({frame}: {frame: number}) => {
  const frames = [14789, 14791, 14795, 14800, 14804, 14808, 14812, 14816, 14820, 14825];
  const positions = [
    [94, 61, 105, 156, 191, 217, 235, 239, 232, 86],
    [197, 211, 226, 237, 239, 234, 220, 201, 178, 86],
    [224, 217, 216, 194, 173, 151, 119, 92, 70, 170],
  ];
  const rows = [10, 27, 46];
  return <svg data-effect-sliders width="301" height="58" viewBox="0 0 301 58" aria-label="三条样片调整滑杆"
    style={{position: 'absolute', left: 250, top: 297, opacity: during(frame, 14787, 14793)}}>
    {positions.map((samples, index) => {
      const y = rows[index];
      const x = interpolate(frame, frames, samples, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      return <g key={index}>
        <path d={`M2 ${y}h295`} stroke="#c4c8c0" strokeWidth="2.3" strokeLinecap="round"/>
        <circle cx={x} cy={y} r="7.6" fill="#fafbf4" stroke="#bd5a48" strokeWidth="1.3"/>
      </g>;
    })}
  </svg>;
};

export const effectGalleryStartFrame = 14827;

export const EffectBriefConversation = ({frame, instruction = '你看着办～'}: {frame: number; instruction?: string}) => {
  const review = frame >= 14614 && frame < 14767;
  const second = frame >= 14678;
  const draft = frame >= 14787;
  const outgoing = 1 - during(frame, 14438, 14449);
  return <>
    {outgoing > 0 && <div style={{position: 'absolute', inset: 0, opacity: outgoing}}>
      <PilotTimeline frame={14437}/><PilotCost frame={frame}/>
    </div>}
    <div style={{position: 'absolute', left: 78, top: 347.5, width: 84, height: 7, borderRadius: '50%', background: '#27263466', filter: 'blur(2.8px)'}}/>
    <MaterialAgent time={(frame - 12506) / 30} x={131.5} y={353} height={91} tablet={frame >= 14579 && frame < 14625} shadow={false}/>
    <BriefQuestion frame={frame}/>
    <Approver frame={frame}/>
    {frame >= 14576 && frame < 14711 && <CardEntrance x={501.5} y={77} width={119} height={42.5}
      progress={during(frame, 14576, 14585)} offset={{x: 0, y: 5}} borderRadius={8} background="#fdfdf8"
      style={{display: 'grid', placeItems: 'center', color: ink, fontSize: 18, fontWeight: 900, opacity: during(frame, 14576, 14585) * (1 - during(frame, 14702, 14711))}}>
      {instruction}
    </CardEntrance>}
    {(review || draft) && <CardEntrance data-effect-review={draft ? 'draft' : second ? 'second' : 'first'}
      x={230.5} y={draft ? 93.3 : 106.5} width={339} height={190.5} borderRadius={7} offset={{x: 0, y: 3}} fromScale={.95}
      progress={review ? during(frame, 14614, 14622) : during(frame, 14786, 14791)}
      background="#f1f1f7" boxShadow="0 13px 22px #30343c31, 0 0 0 1px #83849245">
      {draft && frame >= 14791 ? <Sequence from={14791} durationInFrames={effectGalleryStartFrame - 14791} layout="none" showInTimeline={false}>
        <OffthreadVideo muted src={effectBriefAsset('draft.mp4')} style={mediaStyle}/>
      </Sequence> : <Img src={effectBriefAsset(draft ? 'draft-first.jpg' : second ? 'second-review.jpg' : 'first-review.jpg')} alt="" style={mediaStyle}/>}
    </CardEntrance>}
    {review && <ReviewCross frame={frame} at={second ? 14683 : 14636}/>}
    {frame >= 14767 && frame < 14787 && <DraftClapper frame={frame}/>}
    {draft && <DraftSliders frame={frame}/>}
  </>;
};
