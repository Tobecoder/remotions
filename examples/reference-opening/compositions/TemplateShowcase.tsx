import type {CSSProperties, ReactNode} from 'react';
import {Img, interpolate, staticFile} from 'remotion';
import {CardEntrance, ContentCollapse, DiagonalWipe} from '../../../packages/animations/src';
import {clamp, during, mix} from '../../../packages/animations/src/reference-opening/motion';
import {Sample, Terminal} from './SkillShowcase';

export const shotcraftStartFrame = 16975;
export const mgStylesStartFrame = 17250;
const asset = (file: string) => staticFile(`template-showcase/${file}`);
const absolute = {position: 'absolute', inset: 0} as const;
const clampEnds = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const range = {
  'motion-wide': [16699, 16925],
  'motion-portrait-solo': [16933, 16949],
  'motion-portrait-left': [16954, 16977],
  'motion-portrait-right': [16954, 16977],
  'mg-glass': [17256, 17374],
  'mg-illustration': [17382, 17391],
  'mg-tiles': [17400, 17410],
  'mg-depth': [17415, 17422],
  'mg-geometry': [17429, 17437],
  'mg-type': [17446, 17453],
  'mg-collage': [17459, 17466],
} as const;

const ExampleMedia = ({name, frame}: {name: keyof typeof range; frame: number}) =>
  <Sample name={name} frame={frame} range={range[name]} resolveAsset={asset}
    objectFit={name === 'motion-portrait-solo' ? 'fill' : undefined}/>;

const SampleFrame = ({children, style}: {children: ReactNode; style: CSSProperties}) =>
  <div style={{position: 'absolute', overflow: 'hidden', borderRadius: 7, background: '#101018',
    boxShadow: '0 6px 15px #27253134', ...style}}>{children}</div>;

export const MotionTemplates = ({frame}: {frame: number}) => {
  const screenIn = during(frame, 16692, 16699);
  const wideTurnAt = [16924, 16927, 16930, 16932];
  const wideWidth = interpolate(frame, wideTurnAt, [540, 515, 441, 375.5], clampEnds);
  const wideAngle = interpolate(frame, wideTurnAt, [0, -2.1, -8.1, -13.39], clampEnds);
  const portraitTurnAt = [16933, 16934, 16936, 16938, 16940, 16943];
  const portraitWidth = interpolate(frame, portraitTurnAt, [336, 301, 246, 209, 187, 171.5], clampEnds);
  const portraitAngle = interpolate(frame, portraitTurnAt, [-13.39, -10.54, -6.1, -3.1, -1.3, 0], clampEnds);
  const split = during(frame, 16948, 16955);
  return <div data-motion-templates style={{...absolute, opacity: 1 - during(frame, shotcraftStartFrame, 16982)}}>
    <Terminal name="motiontemplates" at={16772} frame={frame}/>
    {frame < 16933 && <SampleFrame style={{left: 400 - wideWidth / 2, top: 90, width: wideWidth, height: 304, borderRadius: 7,
      border: '4.5px solid #23242d', boxSizing: 'border-box',
      opacity: screenIn, transform: `rotate(${wideAngle}deg)`}}>
      <ExampleMedia name="motion-wide" frame={frame}/>
    </SampleFrame>}
    {frame >= 16933 && <ContentCollapse data-motion-portrait-dock progress={split}
      from={{x: 400 - portraitWidth / 2, y: 90, scale: 1}} to={{x: 217.3, y: 90, scale: 1}}>
      <SampleFrame style={{left: 0, top: 0, width: portraitWidth, height: 304,
        borderRadius: 17, border: '4px solid #202128', boxSizing: 'border-box', transform: `rotate(${portraitAngle}deg)`}}>
        <ExampleMedia name={frame < 16952 ? 'motion-portrait-solo' : 'motion-portrait-left'} frame={frame}/>
      </SampleFrame>
    </ContentCollapse>}
    {frame >= 16948 && <SampleFrame style={{left: mix(384, 411.5, split), top: mix(99, 90, split), width: 171.5, height: 304,
      borderRadius: 17, border: '4px solid #27252b', boxSizing: 'border-box', opacity: split}}>
      <ExampleMedia name="motion-portrait-right" frame={frame}/>
    </SampleFrame>}
  </div>;
};

const shotStarts = [17017, 17025, 17031, 17037, 17044, 17051, 17059, 17066, 17073, 17080];
const shotMediaRange = [17094, 17247] as const;
const countFrames = [17173, 17176, 17181, 17186, 17191, 17194];
const countValues = [0, 34, 97, 131, 148, 150];

const ShotDeck = ({frame}: {frame: number}) => {
  const deckMove = 1 - (1 - clamp((frame - 17005) / 13)) ** 2.4;
  const grow = during(frame, 17173, 17219);
  return <ContentCollapse data-shot-deck progress={deckMove}
    from={{x: 314, y: 148, scale: 1}} to={{x: 689, y: mix(190, 117.5, grow), scale: .6}} opacity={during(frame, 16976, 16988)}>
    <div style={{width: 174, height: 115, position: 'relative', transform: `rotate(${mix(0, 2.5, grow)}deg)`}}>
      {Array.from({length: 13}, (_, index) => {
        const depth = 13 - index;
        return <div key={depth} style={{position: 'absolute', left: -depth * .6 * grow, top: depth * mix(1.5, 11.9, grow),
          width: 174, height: 115, borderRadius: 6, background: depth % 2 ? '#232735' : '#313645'}}/>;
      })}
      <Img src={asset('shot-deck.jpg')} alt="" style={{...absolute, width: '100%', height: '100%', borderRadius: 6, objectFit: 'cover'}}/>
    </div>
  </ContentCollapse>;
};

export const ShotcraftGallery = ({frame}: {frame: number}) => {
  const count = Math.round(interpolate(frame, countFrames, countValues, clampEnds));
  return <div data-shotcraft style={{...absolute, opacity: 1 - during(frame, 17247, 17256)}}>
    <Terminal name="video-shotcraft" at={16978} frame={frame}/>
    <ShotDeck frame={frame}/>
    {shotStarts.map((at, index) => {
      if (frame < at) return null;
      const p = 1 - (1 - clamp((frame - at + 1) / 11)) ** 2.5;
      const col = index % 5;
      const x = 36 + col * 129.3;
      const y = 97 + Math.floor(index / 5) * 136 + (col % 2) * 13;
      return <CardEntrance key={index} data-shot-slot={index} x={x} y={y} width={123} height={86}
        offset={{x: 689 - x, y: 190 - y}} fromScale={.84} progress={p} rotation={mix(17, col % 2 ? .8 : 1.4, p)}
        borderRadius={3.6} background="#e5e4df" boxShadow="0 4px 9px #3f392426">
        <Sample name={`shot-${index}`} frame={frame} range={shotMediaRange} resolveAsset={asset}/>
      </CardEntrance>;
    })}
    {frame >= countFrames[0] && <div data-shot-count={count} style={{position: 'absolute', left: 595, top: 27,
      whiteSpace: 'nowrap', opacity: during(frame, 17173, 17181), color: '#2c2d34', fontSize: 13.5, fontWeight: 900}}>
      <span style={{color: '#cb4934', font: '850 66px/.84 Arial, sans-serif', letterSpacing: -2, marginRight: 6}}>{count}</span>张镜头卡
    </div>}
  </div>;
};

const styleCuts = [
  {name: 'mg-glass', at: 17247, end: 17256, label: ''},
  {name: 'mg-illustration', at: 17374, end: 17382, label: '插画'},
  {name: 'mg-tiles', at: 17391, end: 17400, label: '2.5D'},
  {name: 'mg-depth', at: 17410, end: 17415, label: '3D'},
  {name: 'mg-geometry', at: 17422, end: 17429, label: '图形'},
  {name: 'mg-type', at: 17437, end: 17446, label: '动态排版'},
  {name: 'mg-collage', at: 17453, end: 17459, label: '拼贴'},
] as const;

export const MgStylesGallery = ({frame}: {frame: number}) => {
  const index = styleCuts.filter(cut => cut.at <= frame).length - 1;
  const current = styleCuts[index];
  const previous = styleCuts[index - 1];
  const dots = Math.round(mix(0, 15, during(frame, 17278, 17301)));
  return <div data-mg-styles style={absolute}>
    <Terminal name="mg-styles-15" at={17253} frame={frame}/>
    <div style={{position: 'absolute', top: 48, right: 38, display: 'flex', gap: 3}}>
      {Array.from({length: dots}, (_, index) => <span key={index} style={{width: 6, height: 6, borderRadius: '50%', background: '#c94e40'}}/>)}
    </div>
    <SampleFrame style={{left: 112.5, top: 68, width: 575, height: 324, opacity: during(frame, 17247, 17256)}}>
      {previous ? <DiagonalWipe data-style-cut={current.label} progress={clamp((frame - current.at) / (current.end - current.at))}
        slant={30} from={<ExampleMedia name={previous.name} frame={frame}/>} to={<ExampleMedia name={current.name} frame={frame}/>}/>
        : <ExampleMedia name={current.name} frame={frame}/>}
      {current.label && <div style={{position: 'absolute', left: 9, top: 9, padding: '2px 7px 3px', borderRadius: 4,
        background: '#282630e8', color: '#fff', fontSize: 15, fontWeight: 850}}>{current.label}</div>}
    </SampleFrame>
  </div>;
};
