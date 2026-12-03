import {Img, interpolate, staticFile} from 'remotion';
import {CardEntrance, ContentCollapse, HighlightBox} from '../../../packages/animations/src';
import {clamp, during, mix} from '../../../packages/animations/src/reference-opening/motion';
import {AgentOnFloor, GearInventory, gearSlotLeft} from './SkillCollection';
import {Sample} from './SkillShowcase';

export const skillCostStartFrame = 18339;
export const skillLibrariesStartFrame = 18615;

const absolute = {position: 'absolute', inset: 0} as const;
const imageStyle = {display: 'block', width: '100%', height: '100%', objectFit: 'cover'} as const;
const mono = 'Consolas, monospace';
const asset = (name: string) => staticFile(`skill-adjustment/${name}`);
const reviewCover = asset('review-cover.jpg');
const tangCover = staticFile('director-samples/vox-tang-first.jpg');
const sampleWidth = 218;
const sampleHeight = 136;
const samplePosition = {x: 291, y: 103, scale: 1};
const expandedPosition = {x: 190, y: -20, scale: 420 / sampleWidth};
const clampEnds = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const SampleArtwork = () => <Img src={reviewCover} alt="" style={{...imageStyle,
  width: sampleWidth, height: sampleHeight, borderRadius: 4, boxShadow: '0 5px 11px #27283425'}}/>;

const Comparison = ({frame}: {frame: number}) => <div data-template-comparison style={{...absolute,
  opacity: 1 - during(frame, 18293, 18299)}}>
  {[true, false].map((passed, index) => <CardEntrance key={String(passed)} x={94 + index * 302} y={95} width={268} height={151}
    offset={{x: index ? -13 : 13, y: 5}} borderRadius={7} progress={during(frame, 18218 + index, 18223 + index)}>
    <Img src={tangCover} alt="" style={{...imageStyle, transform: passed ? undefined : 'scale(1.04)',
      filter: passed ? undefined : 'grayscale(.96) blur(3.1px) brightness(.89)'}}/>
    {!passed && <div style={{...absolute, borderRadius: 7, boxShadow: 'inset 0 0 13px 5px #3c373a'}}/>}
    <span aria-label={passed ? '模板通过' : '实际效果未通过'} style={{position: 'absolute', top: 7, right: 7,
      width: 25, height: 25, borderRadius: '50%', color: 'white', textAlign: 'center', font: 'bold 21px/25px sans-serif',
      background: passed ? '#34a77b' : '#c53d50'}}>{passed ? '✓' : '×'}</span>
  </CardEntrance>)}
</div>;

const RepeatedResults = ({frame}: {frame: number}) => <div data-repeated-results style={{...absolute,
  opacity: 1 - during(frame, 18332, 18342)}}>
  {[0, 1, 2, 3].map(index => {
    const x = 60 + 175 * index;
    const at = 18292 + 3 * index;
    return <div key={index}>
      <CardEntrance x={x} y={124} width={142} height={91} offset={{x: 0, y: -19}} borderRadius={4}
        progress={during(frame, at, at + 9)}>
        <Img src={reviewCover} alt="" style={imageStyle}/>
      </CardEntrance>
      {index < 3 && <span aria-label="等于" style={{position: 'absolute', left: x + 153, top: 167,
        width: 10, height: 6, boxSizing: 'border-box', borderBlock: '1.5px solid #666872',
        opacity: during(frame, at + 6, at + 13)}}/>}
    </div>;
  })}
</div>;

export const EquipmentFeedback = ({frame}: {frame: number}) => <>
  {frame < 18223 && <ContentCollapse data-picked-sample
    progress={interpolate(frame, [18152, 18155, 18157, 18159, 18161, 18163, 18166], [0, .12, .33, .64, .85, .95, 1], clampEnds)}
    opacity={during(frame, 18149, 18152) * (1 - during(frame, 18217, 18223))}
    from={{x: gearSlotLeft(1) + 1, y: 50, scale: .16}} to={samplePosition}>
    <SampleArtwork/>
  </ContentCollapse>}
  {frame >= 18218 && frame < 18299 && <Comparison frame={frame}/>}
  {frame >= 18292 && frame < 18342 && <RepeatedResults frame={frame}/>}
</>;

const TokenMeter = ({frame}: {frame: number}) => {
  const value = Math.round(interpolate(frame, [18379, 18390, 18400, 18412, 18416, 18418, 18420],
    [0, 222778, 428333, 675000, 777778, 818889, 860000], clampEnds));
  const progress = value / 860000;
  return <div data-token-meter style={{position: 'absolute', left: 635, top: 124, width: 125, textAlign: 'center',
    opacity: during(frame, 18384, 18394) * (1 - during(frame, 18420, 18429))}}>
    <svg aria-hidden="true" viewBox="0 0 46 46" width="46" height="46">
      <circle cx="23" cy="23" r="19" fill="none" stroke="#aaabac" strokeWidth="5"/>
      <circle cx="23" cy="23" r="19" fill="none" stroke="#cb5145" strokeWidth="5" strokeLinecap="round"
        pathLength="100" strokeDasharray={`${mix(15, 29, progress)} 100`} transform={`rotate(${mix(-120, 0, progress)} 23 23)`}/>
    </svg>
    <div style={{marginTop: 6, color: '#ba4754', whiteSpace: 'nowrap', font: `800 24px ${mono}`}}>
      {value.toLocaleString('en-US')}
    </div>
    <div style={{marginTop: 9, color: '#777984', font: `12px ${mono}`}}>tokens</div>
  </div>;
};

const Wrench = ({frame}: {frame: number}) => <svg data-skill-wrench width={64} height={64} viewBox="0 0 64 64"
  aria-hidden="true" style={{position: 'absolute', left: 492, top: 88,
    opacity: during(frame, 18421, 18429) * (1 - during(frame, 18459, 18469)),
    transformOrigin: '12% 87%', transform: `rotate(${-15 + 26 * Math.sin((frame - 18425) * .39)}deg)`}}>
  <path fill="#464c5c" d="M5 61 2 55 38 24C34 16 38 6 47 3l5 9-4 8 7 7 8-2c-3 9-13 13-21 7L10 63Z"/>
</svg>;

export const SkillCost = ({frame}: {frame: number}) => {
  const shrinking = frame >= 18419;
  const focus = during(frame, 18342, 18353) * (1 - during(frame, 18420, 18431));
  return <>
    {frame < 18473 && <ContentCollapse data-cost-sample
      progress={shrinking ? during(frame, 18419, 18432) : during(frame, 18342, 18359)}
      from={shrinking ? expandedPosition : samplePosition}
      to={shrinking ? samplePosition : expandedPosition}
      opacity={during(frame, 18338, 18348) * (1 - during(frame, 18462, 18473))}>
      <SampleArtwork/>
      <HighlightBox x={0} y={0} width={sampleWidth} height={sampleHeight} radius={7} progress={focus}
        color="#c94859" shadowColor="transparent" strokeWidth={1.7}
        style={{transform: 'none', boxShadow: '0 0 15px #bd3e6260'}}/>
    </ContentCollapse>}
    {frame >= 18384 && frame < 18429 && <TokenMeter frame={frame}/>}
    {frame >= 18421 && frame < 18469 && <Wrench frame={frame}/>}
  </>;
};

const folderLabels = [
  {name: 'SKILL.md', x: 155, y: 61, at: 18462, end: 18920},
  {name: 'scripts/', x: 341, y: 44, at: 18463, end: 18618},
  {name: 'templates/', x: 526, y: 64, at: 18465, end: 18807},
  {name: 'references/', x: 131, y: 233, at: 18467, end: 18606},
  {name: 'sfx/', x: 551, y: 233, at: 18469, end: 18612},
] as const;

export const SkillFolders = ({frame}: {frame: number}) => <div data-skill-folders style={absolute}>
  {frame < 18624 && <svg width="800" height="450" aria-hidden="true" style={{...absolute,
    opacity: 1 - during(frame, 18609, 18624)}}>
    {folderLabels.map(({name, x, y, at}) => {
      const progress = during(frame, at + 1, at + 10);
      return <line key={name} x1={400} y1={170} x2={mix(400, x + 59, progress)} y2={mix(170, y + 17, progress)}
        stroke="#606472" strokeWidth=".85" strokeDasharray="2.4 3.2"/>;
    })}
  </svg>}
  {folderLabels.map(({name, x, y, at, end}, index) => {
    const enter = during(frame, at, at + 8);
    const leave = during(frame, end, end + 10);
    const opacity = enter * (1 - leave * (name === 'scripts/' ? .67 : 1));
    if (opacity === 0) return null;
    return <div key={name} data-skill-folder={name} style={{position: 'absolute', left: x, top: y, width: 118,
      height: 34, textAlign: 'center', borderRadius: 7, color: index ? '#272936' : '#fffdfa',
      background: index ? '#fdfdf7' : '#292c38', font: `bold 15px/34px ${mono}`, opacity,
      transform: `translate(${mix(400 - x - 59, 0, enter)}px, ${mix(153 - y, 0, enter)}px)`}}>{name}</div>;
  })}
</div>;

const motionClips = [
  {name: 'motion-0', start: 18809},
  {name: 'motion-1', start: 18814},
  {name: 'motion-2', start: 18820},
] as const;
const effects = ['whoosh-soft.wav', 'pop-in.wav', 'coin.wav'];
const peaks = [6, 12, 9, 4, 7, 10, 12, 5, 10, 6, 3, 7, 5, 11, 6, 4, 8, 4, 5, 3, 5, 8, 3, 5, 3, 2];

const Waveform = ({index}: {index: number}) => <svg aria-hidden="true" width={61} height={15} viewBox="0 0 61 15">
  {peaks.map((peak, line) => {
    const height = peak * (1 - .25 * (line / peaks.length)) * (line % (index + 2) ? 1 : .85);
    return <rect key={line} x={line * 2.35} y={(15 - height) / 2} width={1.45} height={height} rx=".65" fill="#b76354"/>;
  })}
</svg>;

export const SkillLibraries = ({frame}: {frame: number}) => <div data-skill-libraries style={{
  ...absolute, opacity: during(frame, 18614, 18622),
}}>
  {['我的动效库', '我的音效库'].map((title, index) => <div key={title} style={{position: 'absolute', left: 41 + index * 431,
    top: 234, width: 287, height: 126, border: '1px solid #a5a7a5', borderRadius: 10, boxSizing: 'border-box',
    background: '#eaece5eb', color: '#454759', fontSize: 13, fontWeight: 800, padding: '8px 10px'}}>{title}</div>)}
  {motionClips.map(({name, start}, index) => <CardEntrance key={name} data-motion-library-clip={name}
    x={52 + index * 90.4} y={270} width={85} height={48} offset={{x: 0, y: 7}} progress={during(frame, start - 7, start)}
    borderRadius={4}>
    <Sample name={name} frame={frame} range={[start, 18913]} resolveAsset={asset}/>
  </CardEntrance>)}
  {effects.map((name, index) => <CardEntrance key={name} data-sound-library-row={name} x={482} y={267 + index * 27.8}
    width={263} height={23} progress={during(frame, 18851 + index * 8, 18859 + index * 8)}
    offset={{x: 10, y: 0}} borderRadius={4} background="#fffef7" boxShadow="none">
    <div style={{height: '100%', display: 'flex', alignItems: 'center', gap: 9, padding: '0 8px',
      color: '#282b37', font: `700 12px ${mono}`}}><Waveform index={index}/>{name}</div>
  </CardEntrance>)}
</div>;

// Frame, horizontal center, and the bottom of the character's sprite.
const steps = [
  [18149, 671, 332], [18151, 640, 355], [18155, 551, 323], [18159, 463, 355],
  [18163, 412, 323], [18167, 395, 355], [18170, 396, 352],
  [18416, 400, 352], [18420, 388, 324], [18422, 360, 339], [18426, 264, 323], [18428, 210, 338],
  [18432, 141, 322], [18436, 125, 352], [18440, 122, 352], [18610, 122, 352],
  [18612, 130, 327], [18616, 208, 341], [18618, 263, 327], [18620, 318, 341],
  [18624, 387, 327], [18628, 402, 356], [18912, 402, 357],
  [18913, 403, 352], [18915, 396, 327], [18917, 360, 338], [18918, 341, 355], [18919, 318, 338],
] as const;
const keyframes = steps.map(([at]) => at);
const horizontal = steps.map(([, x]) => x);
const vertical = steps.map(([, , y]) => y);
const footfalls = [18151, 18159, 18167, 18918];

export const SkillAdjustmentStage = ({frame}: {frame: number}) => {
  const x = interpolate(frame, keyframes, horizontal, clampEnds);
  const y = interpolate(frame, keyframes, vertical, clampEnds);
  const strain = during(frame, 18348, 18361) * (1 - during(frame, 18416, 18427));
  const landing = footfalls.reduce((squash, at) => squash + Math.max(0, 1 - Math.abs(frame - at) / 1.5) * .16, 0);
  return <>
    <div style={{position: 'absolute', left: 48, right: 48, top: 370, height: 1, background: '#7d827c99',
      opacity: 1 - during(frame, 18421, 18430)}}/>
    {frame < 18354 && <div style={{...absolute, opacity: 1 - during(frame, 18340, 18354)}}>
      <GearInventory frame={18148} selectedSlot={1}/>
    </div>}
    {frame < 18342 && <EquipmentFeedback frame={frame}/>}
    {frame >= skillCostStartFrame - 1 && frame < 18473 && <SkillCost frame={frame}/>}
    {frame >= 18462 && <SkillFolders frame={frame}/>}
    {frame >= skillLibrariesStartFrame - 1 && <SkillLibraries frame={frame}/>}
    <AgentOnFloor frame={frame} x={x} y={y}
      height={mix(88, 71, during(frame, 18613, 18617) * (1 - during(frame, 18912, 18913)))}
      squash={clamp(strain * .20 + landing)} shadowOpacity={.52}/>
  </>;
};
