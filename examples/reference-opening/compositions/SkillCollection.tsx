import {Img, interpolate, staticFile} from 'remotion';
import {CardEntrance, ContentCollapse} from '../../../packages/animations/src';
import {clamp, during, mix} from '../../../packages/animations/src/reference-opening/motion';
import {MaterialAgent} from './MaterialCollection';
import {Sample, Terminal} from './SkillShowcase';

export const skillSummaryStartFrame = 17705;
export const gearCollectionStartFrame = 18016;
const absolute = {position: 'absolute', inset: 0} as const;
const clampEnds = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const collectedAsset = (name: string) => staticFile(`skill-collection/${name}`);
const covers = Array.from({length: 5}, (_, index) => `skill-collection/cover-${index}.jpg`);

const diagrams = [
  {id: 'watch', range: [17570, 17705], x: 52.5, y: 81.25, width: 365, height: 311, first: 17560, settled: 17570},
  {id: 'factory', range: [17651, 17705], x: 454, y: 123.5, width: 305, height: 194, first: 17637, settled: 17651},
] as const;

const BlueprintRail = ({frame}: {frame: number}) => {
  const strike = during(frame, 17516, 17528);
  return <div data-blueprint-disabled-timeline style={{position: 'absolute', left: 230, top: 174, width: 340, height: 76,
    opacity: during(frame, 17499, 17508) * (1 - during(frame, 17557, 17564)), borderRadius: 6,
    background: '#121720', boxShadow: '0 5px 9px #0b17243b'}}>
    <div style={{position: 'absolute', inset: 9, display: 'grid', gridTemplateColumns: 'repeat(6,minmax(0, 1fr))', gap: 3.3}}>
      {Array.from({length: 6}, (_, index) => <div key={index} style={{borderRadius: 2, background: '#27313e'}}/>)}
    </div>
    {strike > 0 && <svg width="354" height="78" viewBox="0 0 354 78" style={{position: 'absolute', left: -7, top: 0}}>
      <line x1={177 - 173 * strike} y1={40 + 26 * strike} x2={177 + 173 * strike} y2={40 - 26 * strike}
        stroke="#e45c45" strokeWidth="4.2" strokeLinecap="round"/>
    </svg>}
  </div>;
};

export const AnatomyBlueprint = ({frame}: {frame: number}) => {
  const appear = during(frame, 17468, 17476);
  const fade = 1 - during(frame, 17705, 17716);
  return <div data-anatomy-blueprint style={{...absolute, opacity: appear * fade, backgroundColor: '#233b5c',
    backgroundImage: 'linear-gradient(#b6d1ea12 1px,transparent 1px),linear-gradient(90deg,#b6d1ea12 1px,transparent 1px),linear-gradient(#9cbbdb08 1px,transparent 1px),linear-gradient(90deg,#9cbbdb08 1px,transparent 1px),linear-gradient(130deg,#192c4770,transparent 62%)',
    backgroundSize: '79px 79px,79px 79px,19.75px 19.75px,19.75px 19.75px,100% 100%'}}>
    <Terminal name="anatomy" frame={frame} at={17470} dark/>
    {frame >= 17499 && frame < 17564 && <BlueprintRail frame={frame}/>}
    {diagrams.map(({id, range, x, y, width, height, first, settled}) => {
      if (frame < first) return null;
      const entrance = during(frame, first, settled);
      const hover = id === 'factory'
        ? interpolate(frame, [17650, 17668, 17679, 17694, 17705], [-.6, .1, 3.2, 1.65, .4], clampEnds)
        : 0;
      return <CardEntrance key={id} data-anatomy-view={id} x={x} y={y} width={width} height={height}
        progress={entrance} offset={{x: id === 'factory' ? 15 : -8, y: 9}} fromScale={.95}
        rotation={mix(-2.2, hover, entrance)} borderRadius={8} background="#f7f7f6" boxShadow="0 7px 15px #11182432">
        <Sample name={id} frame={frame} range={range} resolveAsset={collectedAsset} objectFit="fill"/>
      </CardEntrance>;
    })}
    {frame >= 17632 && frame < 17651 && <div aria-hidden="true" style={{position: 'absolute', width: 12, height: 16,
      background: '#fffdf7', filter: 'drop-shadow(1px 1px 1px #1f2131)',
      clipPath: 'polygon(0 0, 4% 87%, 32% 66%, 54% 100%, 72% 90%, 55% 58%, 94% 54%)',
      left: mix(528, 514, during(frame, 17632, 17649)), top: mix(325, 242, during(frame, 17632, 17649))}}/>}
  </div>;
};

const rain = [
  {src: covers[0], x: 135, y: 240, angle: 8, at: 17713},
  {src: covers[4], x: 496, y: 270, angle: 11, at: 17721},
  {src: covers[1], x: 578, y: 108, angle: -12, at: 17726},
  {src: 'director-samples/handdraw-first.jpg', x: 480, y: 80, angle: -12, at: 17729},
  {src: covers[2], x: 588, y: 150, angle: -13, at: 17732},
  {src: 'skill-collection/count-cover.jpg', x: 166, y: 166, angle: -14, at: 17736},
  {src: 'template-showcase/shot-deck.jpg', x: 185, y: 70, angle: -8, at: 17740},
  {src: covers[3], x: 292, y: 72, angle: 3, at: 17745},
] as const;

const tags = [
  {text: 'huashu-art-motion', x: 113, y: 172, angle: 10},
  {text: 'lemo-opuscar', x: 368, y: 134, angle: -14},
  {text: 'vox-director', x: 424, y: 78, angle: 13},
  {text: 'srt-whiteboard-animation', x: 112, y: 109, angle: -20},
  {text: 'stickman-video-director', x: 149, y: 216, angle: -1.5},
  {text: 'sweety-handdraw-video', x: 483, y: 166, angle: 3},
  {text: 'video-shotcraft', x: 430, y: 226, angle: -5},
  {text: 'mg-styles-15', x: 426, y: 267, angle: -14},
  {text: 'anatomy', x: 93, y: 278, angle: -7},
] as const;

const imageFill = {width: '100%', height: '100%', display: 'block', objectFit: 'cover'} as const;

const SkillRain = ({frame}: {frame: number}) => <div data-skill-rain style={{...absolute, opacity: 1 - during(frame, 17822, 17835)}}>
  {rain.map(({src, x, y, angle, at}, index) => {
    if (frame < at) return null;
    const p = clamp((frame - at) / 12);
    const settle = 1 - (1 - p) ** 2.7;
    return <CardEntrance key={src} x={x} y={y} width={97} height={57} offset={{x: index % 2 ? 10 : -9, y: -y - 71}}
      progress={settle} rotation={angle + (1 - settle) * 12} borderRadius={3.5} boxShadow="0 7px 12px #25262826">
      <Img src={staticFile(src)} alt="" style={imageFill}/>
    </CardEntrance>;
  })}
  {tags.map(({text, x, y, angle}, index) => {
    const at = 17750 + index * 3.5;
    if (frame < at) return null;
    const p = during(frame, at, at + 13);
    return <div key={text} data-skill-name={text} style={{position: 'absolute', left: x, top: y, padding: '3px 9px',
      color: '#272933', background: '#fffefa', borderRadius: 3, font: '700 11.8px Consolas, monospace',
      opacity: during(frame, at, at + 3), transform: `translateY(${mix(-y - 40, 0, p)}px) rotate(${angle + (1 - p) * 15}deg)`}}>{text}</div>;
  })}
</div>;

const engines = [
  {name: 'Remotion', dependency: 'TypeScript'},
  {name: 'Motion Canvas', dependency: 'Node.js'},
  {name: 'Revideo', dependency: 'FFmpeg'},
  {name: 'GSAP', dependency: 'Chromium'},
] as const;
const engineSnippet = ['<Sequence from={30}>', 'tween(0.0, t, x → y)', 'interpolate(t, …)'];

const ToolchainCards = ({frame}: {frame: number}) => {
  const support = during(frame, 17938, 17951);
  return <div data-toolchain style={{...absolute, opacity: 1 - during(frame, 18012, 18022)}}>
    {engines.map(({name, dependency}, index) => {
      const x = 95 + index * 138;
      const at = 17817 + index * 9;
      const light = index > 0;
      const line = during(frame, 17954 + index * 2, 17965 + index * 2);
      return <div key={name}>
        <CardEntrance data-engine-card={name} x={x} y={78} width={125} height={84} progress={during(frame, at, at + 12)}
          offset={{x: 4, y: 11}} borderRadius={7} background={light ? '#fffef8' : '#292c3a'} boxShadow="0 5px 9px #31333e18">
          <div style={{padding: '9px 9px', color: light ? '#272a32' : '#fffaf0'}}>
            <div style={{fontSize: 14.5, fontWeight: 900}}>{name}</div>
            {engineSnippet.map((text, j) => <div key={text}
              style={{font: '700 6.6px/11px Consolas, monospace', opacity: (light ? .63 : .86) * during(frame, 17895 + index * 3 + j * 10, 17912 + index * 3 + j * 10)}}>{text}</div>)}
          </div>
        </CardEntrance>
        <div style={{position: 'absolute', left: x + 61.5, top: 162, width: 2.15, height: 73 * line,
          background: '#cc5a49', opacity: during(frame, 17950, 17963)}}/>
        <div style={{position: 'absolute', left: x, top: 244, width: 125, textAlign: 'center', color: '#2f313d',
          font: '750 14px Consolas, monospace', zIndex: 1, opacity: support}}>{dependency}</div>
      </div>;
    })}
    <div style={{position: 'absolute', left: 95, top: 233, width: 540, height: 44, borderRadius: 9, opacity: support,
      background: '#eaece6a6', boxShadow: '0 5px 8px #2c313613'}}/>
  </div>;
};

export const AgentOnFloor = ({frame, x, y, height = 88, facing = 1, squash = 0, shadowOpacity = .28}: {
  frame: number; x: number; y: number; height?: number; facing?: number; squash?: number; shadowOpacity?: number;
}) => {
  const lift = Math.max(0, 352 - y);
  return <>
    <div aria-hidden="true" style={{position: 'absolute', left: x - 29, top: 350, width: 58, height: 6, borderRadius: '50%',
      background: '#242739', opacity: mix(shadowOpacity, .11, clamp(lift / 38)), filter: `blur(${2.8 + lift * .065}px)`}}/>
    <MaterialAgent time={frame / 30} x={x} y={y} height={height} facing={facing} shadow={false} squash={squash}/>
  </>;
};

const summaryHops = [17810, 17822, 17833, 17841];
export const SkillToolchain = ({frame}: {frame: number}) => {
  const move = during(frame, 17811, 17834);
  const hop = summaryHops.reduce((lift, start) => lift + (frame >= start && frame < start + 11
    ? 21 * Math.sin((frame - start) / 11 * Math.PI) : 0), 0);
  return <div data-skill-toolchain style={{...absolute, opacity: during(frame, 17705, 17715)}}>
    {frame < 17835 && <SkillRain frame={frame}/>}
    {frame >= 17817 && <ToolchainCards frame={frame}/>}
    {frame < gearCollectionStartFrame && <AgentOnFloor frame={frame} x={mix(398, 706, move)} y={352 - hop}/>}
  </div>;
};

const actorPoses = [
  [18016, 705, 352], [18020, 630, 322], [18024, 320, 316], [18028, 151, 345], [18031, 104, 352],
  [18036, 139, 325], [18043, 206, 350], [18047, 212, 349], [18051, 263, 325], [18059, 326, 348],
  [18065, 329, 353], [18070, 396, 321], [18075, 448, 339], [18080, 455, 353], [18085, 485, 325],
  [18090, 549, 322], [18097, 581, 351], [18101, 591, 331], [18106, 654, 322], [18113, 704, 351],
  [18146, 714, 352], [18148, 704, 345],
] as const;
const gearFlights = [
  {cue: 18054, end: 18058, samples: [[18049, 213, 263, .94], [18050, 222, 220, .88], [18052, 250, 103, .7], [18054, 275, 63, .51]]},
  {cue: 18072, end: 18076, samples: [[18067, 332, 224, .89], [18068, 333, 168, .81], [18069, 334, 107, .7], [18070, 334, 73, .59], [18072, 335, 62, .46]]},
  {cue: 18088, end: 18094, samples: [[18083, 450, 264, .94], [18084, 443, 221, .89], [18085, 433, 163, .81], [18086, 418, 103, .7], [18087, 403, 71, .59], [18089, 385, 62, .46]]},
  {cue: 18106, end: 18112, samples: [[18101, 569, 269, .94], [18102, 554, 226, .89], [18103, 533, 167, .81], [18104, 502, 106, .7], [18105, 472, 73, .59], [18107, 436, 62, .46]]},
  {cue: 18125, end: 18130, samples: [[18118, 687, 264, .95], [18119, 665, 221, .89], [18120, 632, 163, .81], [18121, 586, 102, .7], [18122, 541, 70, .6], [18123, 508, 62, .51], [18125, 473, 61, .43]]},
] as const;
export const gearSlotLeft = (index: number) => 274.6 + index * 42.8;
type GearPose = readonly [frame: number, x: number, y: number, scale: number];
const gearPose = ([, x, y, scale]: GearPose) => ({x: x - 42.5 * scale, y: y - 28 * scale, scale});

export const GearInventory = ({frame, selectedSlot}: {frame: number; selectedSlot?: number}) => <>
    {Array.from({length: 6}, (_, index) => <div data-gear-slot={index} key={index} style={{position: 'absolute', left: gearSlotLeft(index),
      top: 45, width: 36, height: 35, boxSizing: 'border-box', opacity: during(frame, 18016, 18024),
      background: '#d9ddd6ac', border: '1px solid #a3a6a0', borderRadius: 5}}/>)}
    {gearFlights.map(({end, samples}, index) => {
      if (index === selectedSlot) return null;
      const motion: readonly GearPose[] = [
        [samples[0][0] - 1, 206.5 + index * 125.7, 318 - [0, 3, 4, 3, 0][index], 1],
        ...samples, [end, gearSlotLeft(index) + 18, 62.5, .385],
      ];
      const next = motion.findIndex(([at]) => frame < at);
      const target = next < 0 ? motion.length - 1 : next;
      const before = motion[Math.max(0, target - 1)];
      const after = motion[target];
      const progress = clamp((frame - before[0]) / Math.max(1, after[0] - before[0]));
      return <ContentCollapse data-gear-cover={index} key={index} progress={progress} opacity={during(frame, 18019 + index * .6, 18026 + index * .6)}
        from={gearPose(before)} to={gearPose(after)}>
        <div style={{width: 85, height: 56, borderRadius: 6, overflow: 'hidden', boxSizing: 'border-box',
          boxShadow: '0 6px 11px #282a3326', border: `1.3px solid ${['#4e68a4', '#8468b6', '#6c88b2', '#c78956', '#ae8c9e'][index]}`}}>
          <Img src={staticFile(covers[index])} alt="" style={imageFill}/>
        </div>
      </ContentCollapse>;
    })}
  </>;

export const GearCollection = ({frame}: {frame: number}) => {
  const positions = actorPoses.map(([at]) => at);
  const x = interpolate(frame, positions, actorPoses.map(([, center]) => center), clampEnds);
  const y = interpolate(frame, positions, actorPoses.map(([, , bottom]) => bottom), clampEnds);
  return <div data-gear-collection style={absolute}>
    <div style={{position: 'absolute', left: 48, right: 48, top: 370, height: 1, background: '#7d827c99',
      opacity: during(frame, 18020, 18027)}}/>
    <GearInventory frame={frame}/>
    <AgentOnFloor frame={frame} x={x} y={y} facing={frame < 18031 || frame >= 18146 ? -1 : 1}/>
    {gearFlights.map(({cue}, index) => <div key={cue} style={{position: 'absolute', left: x - 48,
      top: y - 83 - 21 * during(frame, cue - 1, cue + 7), opacity: during(frame, cue - 1, cue + 2) * (1 - during(frame, cue + 4, cue + 9)),
      color: index === 3 ? '#d9a451' : '#7391d1', font: '700 18px Consolas, monospace'}}>+1</div>)}
  </div>;
};
