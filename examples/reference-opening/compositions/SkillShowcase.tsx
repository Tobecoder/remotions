import type {CSSProperties, ReactNode} from 'react';
import {Img, interpolate, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {CardEntrance, ContentCollapse} from '../../../packages/animations/src';
import {during, mix} from '../../../packages/animations/src/reference-opening/motion';
import {effectBriefAsset} from './EffectBriefConversation';
import {FormatGallery} from './FormatGallery';

export const huashuStartFrame = 15624;
const asset = (file: string) => staticFile(`skill-showcase/${file}`);
const absolute = {position: 'absolute', inset: 0} as const;
const mediaStyle = {display: 'block', width: '100%', height: '100%'} as const;
const clip = {
  documentary: [15378, 15411],
  'ink-roof': [15428, 15443],
  'ink-roof-framed': [15483, 15519],
  'pop-up-book': [15456, 15523],
  moon: [15533, 15566],
  'pixel-art': [15725, 15778],
  'oil-painting': [15793, 15814],
  'water-lilies': [15821, 15847],
} as const;

export const Sample = ({name, frame, range, resolveAsset = asset, objectFit}: {
  name: string; frame: number; range: readonly [number, number]; resolveAsset?: (file: string) => string;
  objectFit?: CSSProperties['objectFit'];
}) => {
  const [start, end] = range;
  const style = objectFit === undefined ? mediaStyle : {...mediaStyle, objectFit};
  if (frame < start || frame >= end) {
    return <Img src={resolveAsset(`${name}-${frame < start ? 'first' : 'last'}.jpg`)} alt="" style={style}/>;
  }
  return <Sequence from={start} durationInFrames={end - start} layout="none" showInTimeline={false}>
    <OffthreadVideo muted src={resolveAsset(`${name}.mp4`)} style={style}/>
  </Sequence>;
};

export const Terminal = ({name, frame, at, dark = false}: {name: string; frame: number; at: number; dark?: boolean}) => {
  const command = `skill add ${name}`;
  const length = Math.min(command.length, Math.max(0, Math.floor((frame - at) * 1.2)));
  return <div data-skill-install={name} style={{position: 'absolute', left: 45, top: 37, font: '700 16.5px Consolas, monospace',
    color: dark ? '#faf4eb' : '#25252b', opacity: during(frame, at - 2, at + 2)}}>
    <span style={{color: '#d65c47', marginRight: 9}}>$</span>{command.slice(0, length)}
    <span style={{display: 'inline-block', marginLeft: 1.6, width: 1.5, height: 17, verticalAlign: '-3px',
      background: '#d65c47', opacity: length < command.length || frame % 32 < 17 ? 1 : 0}}/>
  </div>;
};

const Counter = ({count, children, style, dark = false, digits = 66}: {
  count: number; children: ReactNode; style: CSSProperties; dark?: boolean; digits?: number;
}) =>
  <div style={{position: 'absolute', color: dark ? '#f9f6ec' : '#25252b', whiteSpace: 'nowrap', fontWeight: 900, fontSize: 16, ...style}}>
    <span style={{color: '#cb4b3b', font: `800 ${digits}px/0.86 Arial, sans-serif`, marginRight: digits / 10, letterSpacing: -2}}>{count}</span>
    {children}
  </div>;

const tileStyle = (file: string, index: number, cols: number, rows: number): CSSProperties => ({
  backgroundImage: `url(${file})`, backgroundSize: `${cols * 100}% ${rows * 100}%`,
  backgroundPosition: `${index % cols / (cols - 1) * 100}% ${Math.floor(index / cols) / (rows - 1) * 100}%`,
});

const LemoGrid = ({frame}: {frame: number}) => <div data-lemo-wall style={{...absolute,
  opacity: 1 - .70 * during(frame, 15358, 15373)}}>
  <Img src={asset('lemo-styles.jpg')} alt="" aria-hidden="true" style={{position: 'absolute', width: 1, height: 1, opacity: 0}}/>
  {Array.from({length: 66}, (_, index) => {
    const col = index % 11;
    const row = Math.floor(index / 11);
    const x = 52.7 + col * 63.58;
    const y = 95.2 + row * 46.85;
    const at = 15269 + (Math.abs(col - 5) + Math.abs(row - 2.5)) * .68;
    const progress = 1 - (1 - during(frame, at, at + 18)) ** 1.55;
    return <CardEntrance key={index} x={x} y={y} width={59.1} height={42}
      offset={{x: 372 - x + (index % 3) * 4, y: 210 - y}} progress={progress} fromScale={.65}
      rotation={((index % 9) - 4) * 4.5 * (1 - progress)} boxShadow="0 2px 6px #29252522"
      borderRadius={4} style={tileStyle(asset('lemo-styles.jpg'), index, 11, 6)}>{null}</CardEntrance>;
  })}
</div>;

const Window = ({name, frame, style}: {name: keyof typeof clip; frame: number; style: CSSProperties}) =>
  <div data-showcase-window={name} style={{position: 'absolute', borderRadius: 6, overflow: 'hidden',
    background: '#27252a', boxShadow: '0 6px 16px #22202832', ...style}}>
    <Sample name={name} frame={frame} range={clip[name]}/>
  </div>;

const Recipe = ({frame}: {frame: number}) => {
  const enter = during(frame, 15523, 15533);
  const flip = during(frame, 15565, 15581);
  const back = flip >= .5;
  return <div data-lemo-recipe style={{position: 'absolute', left: 215.8, top: 111.7, width: 368.4, height: 208,
    opacity: enter, transform: `perspective(710px) scale(${mix(.77, 1, enter)}) rotateY(${(flip - (back ? 1 : 0)) * 180}deg)`}}>
    {back ? <div style={{...absolute, borderRadius: 7, boxShadow: '0 9px 26px #2b28242b', background: '#fdfdf9',
      padding: '23px 27px', color: '#292b32'}}>
      <div style={{font: '800 21px Consolas, monospace', color: '#b9483d'}}>STYLE.md</div>
      <div style={{height: 1.4, background: '#dddcd6', margin: '12px 0 11px'}}/>
      {['画面', '节奏与转场', '字体与配色', '提示词'].map((label, index) =>
        <div key={label} style={{display: 'flex', alignItems: 'center', gap: 13, marginTop: 9, fontSize: 12.5, fontWeight: 750}}>
          <span style={{width: 64}}>{label}</span>
          <span style={{height: 2.5, width: [172, 206, 148, 186][index], background: '#d6d7d2', borderRadius: 2}}/>
        </div>)}
    </div> : <Window name="moon" frame={frame} style={absolute}/>}
  </div>;
};

export const LemoShowcase = ({frame}: {frame: number}) => {
  const count = Math.round(interpolate(frame, [15274, 15285, 15291, 15297, 15303], [0, 33, 58, 65, 66],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const book = during(frame, 15441, 15456);
  const ink = during(frame, 15409, 15428);
  return <div style={{...absolute, opacity: 1 - during(frame, huashuStartFrame, huashuStartFrame + 9)}}>
    <LemoGrid frame={frame}/>
    <Terminal name="lemo-opuscar" frame={frame} at={15269}/>
    {count > 0 && <Counter count={count} style={{left: 599, top: 28}}>种风格</Counter>}
    {frame >= 15360 && frame < 15463 && <ContentCollapse data-lemo-documentary progress={during(frame, 15360, 15378)}
      opacity={during(frame, 15360, 15365) * (1 - during(frame, 15454, 15463))}
      from={{x: 54, y: 94, scale: .15}} to={{x: 107, y: 91, scale: 1}}>
      <Window name="documentary" frame={frame} style={{left: 0, top: 0, width: 368, height: 207}}/>
    </ContentCollapse>}
    {frame >= 15409 && frame < 15523 && <Window name="ink-roof" frame={frame} style={{left: 416.7, top: 124.6, width: 326.7, height: 184,
      opacity: 1 - during(frame, 15510, 15523), clipPath: `polygon(0 0, ${Math.min(100, ink * 120)}% 0, ${Math.max(0, ink * 120 - 20)}% 100%, 0 100%)`}}/>}
    {frame >= 15482 && frame < 15523 && <Window name="ink-roof-framed" frame={frame} style={{left: 568.8, top: 124.6,
      width: 174.6, height: 184, borderRadius: '0 6px 6px 0', boxShadow: 'none', opacity: 1 - during(frame, 15510, 15523)}}/>}
    {frame >= 15441 && frame < 15527 && <Window name="pop-up-book" frame={frame} style={{left: 232.5, top: 195.8, width: 335, height: 188.5,
      opacity: book * (1 - during(frame, 15521, 15527)), transformOrigin: '50% 95%',
      transform: `perspective(620px) translateY(${mix(68, 0, book)}px) rotateX(${mix(76, 0, book)}deg)`}}/>}
    {frame >= 15477 && <Counter count={Math.round(mix(1, 11, during(frame, 15477, 15488)))} digits={39}
      style={{left: 632, top: 347, fontSize: 9, opacity: during(frame, 15477, 15482)}}>个类别</Counter>}
    {frame >= 15523 && <Recipe frame={frame}/>}
  </div>;
};

const artFrames = [0, 35, 47, 59, 71, 83];
const artAtlas = effectBriefAsset('style-tiles.jpg');
const wallStyle: CSSProperties = {background:
  'radial-gradient(ellipse at 48% 51%, transparent 8%, #14121191 100%), repeating-linear-gradient(90deg, #292623 0 94px, #322e2a 95px 183px, #24211f 184px 257px)'};

const AntiqueReel = ({frame}: {frame: number}) => {
  const x = interpolate(frame, [15631, 15642, 15664, 15675, 15701, 15714, 15754], [-42, 6, -242, -476, -731, -826, -1002],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const blur = during(frame, 15709, 15725);
  return <div data-huashu-art-reel style={{...absolute, filter: `blur(${blur * 5}px)`,
    opacity: during(frame, 15624, 15634) * (1 - .63 * blur) * (1 - during(frame, 15842, 15857))}}>
    <Img src={artAtlas} alt="" aria-hidden="true" style={{position: 'absolute', width: 1, height: 1, opacity: 0}}/>
    {artFrames.map((index, i) => <div key={index} style={{position: 'absolute', left: x + i * 267, top: [124, 141, 158, 124, 141, 158][i],
      width: 238, height: 154, padding: 6, boxSizing: 'border-box', border: '2px solid #9b8055',
      background: 'linear-gradient(135deg, #d2b783, #5e4524 30%, #b89961 58%, #735333 87%, #cba772)',
      boxShadow: '0 7px 14px #161310a8, inset 0 0 0 1px #e9d0a3'}}>
      <div style={{width: '100%', height: '100%', ...tileStyle(artAtlas, index, 12, 7)}}/>
    </div>)}
  </div>;
};

const ArtPreviews = ({frame}: {frame: number}) => {
  const pop = during(frame, 15713, 15725);
  const spin = during(frame, 15776, 15787);
  const oil = during(frame, 15785, 15795);
  const wash = during(frame, 15813, 15822);
  const leave = during(frame, 15845, 15854);
  const rect = {left: 132, top: 82.5, width: 536, height: 302};
  return <>
    {frame >= 15713 && frame < 15787 && <Window name="pixel-art" frame={frame} style={{...rect,
      opacity: pop * (1 - spin), transform: `scale(${mix(.2, 1, pop) * mix(1, .65, spin)}) rotate(${spin * 16}deg)`}}/>}
    {frame >= 15785 && frame < 15823 && <Window name="oil-painting" frame={frame} style={{...rect, opacity: oil,
      transform: `scale(${mix(.94, 1, oil)})`}}/>}
    {frame >= 15813 && frame < 15854 && <Window name="water-lilies" frame={frame} style={{...rect, opacity: 1 - leave,
      clipPath: `polygon(0 0, ${wash * 100}% 0, ${wash ** .8 * 100}% 24%, ${wash ** 1.3 * 100}% 53%, ${wash ** .85 * 100}% 79%, ${wash * 100}% 100%, 0 100%)`}}/>}
  </>;
};

const formats = ['Vox', '白板', '数学动画', '动态文字', 'Kurzgesagt', '发布会', '财经图表', 'Storytime'];

export const HuashuShowcase = ({frame}: {frame: number}) => {
  const enter = during(frame, huashuStartFrame, huashuStartFrame + 9);
  const exit = during(frame, 16027, 16032);
  const formatCount = during(frame, 15848, 15866);
  const styleCount = Math.round(interpolate(frame, [15713, 15717, 15723, 15729], [0, 23, 33, 36],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  return <div style={{...absolute, opacity: enter}}>
    <div style={{...absolute, ...wallStyle}}/>
    {frame < 15857 && <AntiqueReel frame={frame}/>}
    <Terminal name="huashu-art-motion" frame={frame} at={15624} dark/>
    {frame < 15854 && <ArtPreviews frame={frame}/>}
    {frame >= 15848 && <FormatGallery frame={frame} startFrame={15848} cards={formats.map((label, index) => ({
      id: label, label, content: <Sample name={`format-${index}`} frame={frame} range={[15868, 16027]}/>,
    }))}/>}
    {styleCount > 0 && <Counter count={Math.round(mix(styleCount, 9, formatCount))} dark
      style={{right: 50, top: 34, opacity: during(frame, 15713, 15721), fontSize: 13}}>
      {frame < 15854 ? '种风格' : '种解说语法'}
    </Counter>}
    {exit > 0 && <div style={{...absolute, background: '#f3f3ec', opacity: .82 * exit}}/>}
  </div>;
};
