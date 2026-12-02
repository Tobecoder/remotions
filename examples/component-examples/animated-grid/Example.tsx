import type {CSSProperties, ReactNode} from 'react';
import {AbsoluteFill, Html5Video, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  AudioPulseBadge, FanCardDeck, FilmstripProgress, ProgressRow, RisingCurve, StampImpact, TextFlip, TypewriterComparison,
} from '../../../packages/animations/src';
import {during} from '../../../packages/animations/src/reference-opening/motion';
import {FormatGallery} from '../../reference-opening/compositions/FormatGallery';

const tileDefaults = {
  wave: {label: '声波脉冲', text: '音频信号', color: '#70dec8', background: '#183235'},
  typing: {label: '逐字对比', text: '同一段话，两种写法', color: '#845bcb', background: '#eee8f7'},
  curve: {label: '曲线展开', text: '趋势变化', color: '#238467', background: '#eef5e9'},
  flip: {label: '文字翻转', text: '调整', color: '#faad7b', background: '#573a39'},
  fan: {label: '卡片展开', text: '方案', color: '#7276d7', background: '#262949'},
  progress: {label: '进度推进', text: '处理', color: '#4577cd', background: '#ebf1fa'},
  stamp: {label: '盖章回弹', text: '通过', color: '#be442b', background: '#f4e7cc'},
  strip: {label: '缩略图进度轴', text: '分镜预览', color: '#27716e', background: '#e6f1eb'},
} satisfies Record<string, {label: string; text: string; color: string; background: string}>;

type TileId = keyof typeof tileDefaults;
type TileOptions = {label?: string; text?: string; color?: string; video?: string};

export type AnimatedGridExampleProps = {
  title?: string;
  tiles?: Partial<Record<TileId, TileOptions>>;
};

const tileIds = Object.keys(tileDefaults) as TileId[];
const absolute = {position: 'absolute', inset: 0} as const;
const centered = {...absolute, display: 'grid', placeItems: 'center'} as const;
const tileHeading = {position: 'absolute', top: 20, left: 24, right: 20, fontSize: 20, fontWeight: 850} as const;

const swatch = (color: string, index: number): CSSProperties => ({
  ...absolute,
  background: `linear-gradient(${32 + index * 30}deg, #ffffff45, transparent), ${color}`,
  border: '1px solid #ffffff32',
  boxSizing: 'border-box',
});

const tileArt: Record<TileId, (frame: number, text: string, color: string) => ReactNode> = {
  wave: (frame, text, color) => <>
    <div style={{...tileHeading, color}}>{text}</div>
    <AudioPulseBadge x={160} y={106} size={81} time={frame / 19} color={color}/>
  </>,
  typing: (frame, text, color) => <>
    <div style={{...tileHeading, color}}>{text}</div>
    <div style={{position: 'absolute', left: -2, top: -9, width: 800, height: 450, transform: 'scale(.45)', transformOrigin: '0 0'}}>
      <TypewriterComparison time={(frame % 86) / 30} compact={false}
        left={{label: '初稿', text: '我们将开始试运行。', typing: {startAt: 0, duration: 1.15}}}
        right={{label: '改写', text: '先试一小段，再决定。', typing: {startAt: .7, duration: 1.7}}}/>
    </div>
  </>,
  curve: (frame, text, color) => <>
    <div style={{...tileHeading, color}}>{text}</div>
    <div style={{position: 'absolute', left: -29, top: -197, width: 800, height: 450, transform: 'scale(.93)', transformOrigin: '0 0'}}>
      <RisingCurve label="" title="" color={color} progress={during(frame % 72, 1, 60)}/>
    </div>
  </>,
  flip: (frame, text, color) => <div style={{...centered, color: '#fff4e7', fontSize: 60, fontWeight: 900}}>
    <TextFlip frame={frame % 66 - 30} before={text} after="完成" afterStyle={{color}}/>
  </div>,
  fan: (frame, text, color) => <>
    <div style={{...tileHeading, color: '#e1e3ff'}}>{text}</div>
    <FanCardDeck x={51} y={53} cardWidth={79} cardHeight={100} spread={69} angle={10}
      progress={.16 + .84 * during(frame % 78, 0, 58)}
      cards={['A', 'B', 'C'].map((id, index) => ({
        id, caption: id, content: <div style={{position: 'relative', height: '100%'}}><div style={swatch(color, index)}/></div>,
      }))}/>
  </>,
  progress: (frame, text, color) => <>
    <div style={{...tileHeading, color}}>{text}</div>
    {[0, 1].map(index => <ProgressRow key={index} x={22} y={65 + index * 45} width={276}
      label={['音频', '字幕'][index]} progress={during((frame + index * 16) % 89, 0, 74)} color={color}
      status="waiting" time={frame / 22}/>)}
  </>,
  stamp: (frame, text, color) => <>
    <div style={{position: 'absolute', inset: '23px 53px', borderRadius: 8, background: '#fffaf0', boxShadow: '0 4px 15px #5e362326'}}>
      {[126, 146, 108].map((width, index) => <div key={width}
        style={{height: 5, width, margin: `${index === 0 ? 28 : 15}px 21px 0`, borderRadius: 4, background: '#dfd1bb'}}/>)}
    </div>
    <StampImpact x={102} y={64} width={116} height={51} color={color}
      progress={during(frame % 71, 13, 25)} opacity={during(frame % 71, 10, 16)}>{text}</StampImpact>
  </>,
  strip: (frame, text, color) => {
    const local = frame % 98;
    return <>
      <div style={{...tileHeading, color}}>{text}</div>
      <div style={{position: 'absolute', left: 22, top: 59, width: 276, height: 94, overflow: 'hidden'}}>
        <FilmstripProgress x={0} y={0} width={276} progress={during(local, 0, 90)} firstTime="00:00" lastTime=""
          scroll={129 * during(local, 12, 90)} color={color}
          items={Array.from({length: 10}, (_, index) => ({
            id: String(index),
            checked: during(local, index * 11 + 7, index * 11 + 13),
            content: <div style={swatch(color, index)}/>,
          }))}/>
      </div>
    </>;
  },
};

const AnimatedTile = ({id, index, frame, options}: {id: TileId; index: number; frame: number; options?: TileOptions}) => {
  const defaults = tileDefaults[id];
  if (options?.video) {
    return <Html5Video muted loop src={staticFile(options.video)} style={{width: '100%', height: '100%', objectFit: 'cover'}}/>;
  }
  const local = frame + index * 13;
  return <div data-code-tile={id} style={{position: 'absolute', width: 320, height: 180, overflow: 'hidden',
    transform: 'scale(.525, .52556)', transformOrigin: '0 0', background: defaults.background}}>
    {tileArt[id](local, options?.text ?? defaults.text, options?.color ?? defaults.color)}
  </div>;
};

export const AnimatedGridExample = ({title = '八格动效展示', tiles}: AnimatedGridExampleProps) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  return <AbsoluteFill style={{background: '#191c23', fontFamily: '"Microsoft YaHei", "Noto Sans CJK SC", sans-serif'}}>
    <div style={{position: 'absolute', width: 800, height: 450, overflow: 'hidden', transformOrigin: '0 0',
      transform: `scale(${width / 800}, ${height / 450})`, background: 'radial-gradient(ellipse at 50% 38%, #303640, #191c23 79%)'}}>
      <div style={{position: 'absolute', left: 51.67, top: 52, color: '#f8f8f5', fontSize: 27, fontWeight: 850}}>{title}</div>
      <FormatGallery frame={frame} cards={tileIds.map((id, index) => ({
        id,
        label: tiles?.[id]?.label ?? tileDefaults[id].label,
        content: <AnimatedTile id={id} index={index} frame={frame} options={tiles?.[id]}/>,
      }))}/>
    </div>
  </AbsoluteFill>;
};
