import {Img, interpolate, interpolateColors, staticFile} from 'remotion';
import {CardEntrance, HighlightBox} from '../../../packages/animations/src';
import {during, mix} from '../../../packages/animations/src/reference-opening/motion';
import {Sample} from './SkillShowcase';
import {SoundDecision} from './SoundSelection';

export const audioSearchStart = 20722;
const absolute = {position: 'absolute', inset: 0} as const;
const ink = '#2a2d37';
const teal = '#218e92';
const muted = '#868b99';
const paper = '#fafbf6';
const red = '#bf4850';
const mono = 'Consolas, monospace';
const asset = (name: string) => staticFile(`sound-platforms/${name}`);

const platforms = [
  {id: 'envato', title: 'Envato Elements', size: '百万+ 音效', grid: [46, 94], enter: 20142,
    settle: 20274, badge: '订阅制', badgeAt: 20235, recording: [20154, 20274]},
  {id: 'mixkit', title: 'Mixkit', size: '3000+ 音效', grid: [408, 94], enter: 20276,
    settle: 20451, badge: '免费 · 可商用', badgeAt: 20423, recording: [20301, 20450]},
  {id: 'pixabay', title: 'Pixabay', size: '13 万+ 音效', grid: [46, 245], enter: 20452,
    settle: 20519, badge: '免费 · 可商用', badgeAt: 20458},
  {id: 'freesound', title: 'Freesound', size: '约 74 万音效', grid: [408, 245], enter: 20518,
    settle: 20620, badge: '部分可商用', badgeAt: 20646},
] as const;
type Platform = typeof platforms[number];

const PlatformCard = ({frame, platform}: {frame: number; platform: Platform}) => {
  const {id, title, size, grid, enter, settle, badge, badgeAt} = platform;
  const dock = during(frame, settle, settle + 15);
  const x = mix(157.5, grid[0], dock);
  const y = mix(99.5, grid[1], dock);
  const width = mix(485, 345, dock);
  const height = mix(259, 136, dock);
  const badgeColor = id === 'envato' || id === 'freesound' ? red : '#359574';
  const paneX = mix(8, 10, dock);
  const paneTop = mix(36, 31, dock);
  const rim = id === 'freesound' ? during(frame, 20636, 20645) : 0;
  return <CardEntrance data-sound-platform={id}
    x={x} y={y} width={width} height={height} progress={during(frame, enter, enter + 9)}
    offset={{x: 0, y: 8}} borderRadius={mix(10, 13, dock)} background={paper} boxShadow="0 11px 21px #262e382a">
    <div style={{position: 'absolute', left: mix(11, 12, dock), top: mix(7, 8, dock), display: 'flex', alignItems: 'baseline', gap: 8,
      whiteSpace: 'nowrap', color: ink, font: `800 ${mix(22, 16, dock)}px/1.2 Arial, "Microsoft YaHei", sans-serif`}}>
      {title}<span style={{color: teal, fontSize: mix(16, 12, dock)}}>{size}</span>
    </div>
    <div style={{position: 'absolute', top: mix(8, 7, dock), right: 12, padding: '3px 7px', borderRadius: 12,
      background: badgeColor + '15', color: badgeColor, fontSize: mix(11.5, 9, dock), fontWeight: 800,
      opacity: during(frame, badgeAt, badgeAt + 9)}}>{badge}</div>
    <div style={{position: 'absolute', top: paneTop, left: paneX, right: paneX, bottom: 8, overflow: 'hidden', borderRadius: 3}}>
      <div style={{width: '100%', aspectRatio: '854 / 390'}}>
        {'recording' in platform
          ? <Sample name={id} frame={frame} range={platform.recording} resolveAsset={asset}/>
          : <Img src={asset(`${id}.jpg`)} alt="" style={{display: 'block', width: '100%', height: '100%'}}/>}
      </div>
    </div>
    {rim > 0 && <HighlightBox progress={rim} x={0} y={0} width={width} height={height}
      color="#c35243" shadowColor="#c3514320" radius={13} strokeWidth={1.6} style={{transform: 'none'}}/>}
  </CardEntrance>;
};

const licenses = [
  {label: 'CC0', copy: '可商用 · 可再分发', color: '#359771', x: 46, at: 20646},
  {label: 'CC BY', copy: '可商用 · 需要署名', color: '#bf9231', x: 285, at: 20651},
  {label: 'CC BY-NC', copy: '不可商用', color: '#c14b58', x: 524, at: 20656},
] as const;

const LicenseCard = ({frame, license}: {frame: number; license: typeof licenses[number]}) => {
  const {label, copy, color, x, at} = license;
  const scale = interpolate(frame - at, [0, 1, 2, 3, 4, 5, 6, 8, 10], [.30, .54, .78, .96, 1.05, 1.07, 1.04, 1.01, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const enter = during(frame, at, at + 4);
  return <CardEntrance data-sound-license={label} x={x} y={266} width={230} height={94} progress={enter}
    offset={{x: 0, y: 5}} borderRadius={12} background={paper} boxShadow="0 9px 20px #282f351f"
    style={{border: `1px solid ${color}66`, boxSizing: 'border-box', scale,
      opacity: mix(.72, 1, enter) * (1 - during(frame, 20716, 20728))}}>
    <div style={{padding: '12px 13px', color: ink}}>
      <div style={{font: `800 25px ${mono}`}}>{label}</div>
      <div style={{marginTop: 9, color, fontSize: 14, fontWeight: 900}}>{copy}</div>
    </div>
  </CardEntrance>;
};

const PlatformGallery = ({frame}: {frame: number}) => <div data-sound-platform-gallery style={{
  ...absolute, opacity: 1 - during(frame, 20715, 20733),
}}>
  {platforms.filter(platform => frame >= platform.enter).map(platform => <PlatformCard key={platform.id} platform={platform} frame={frame}/>)}
  {licenses.map(license => frame >= license.at && <LicenseCard key={license.label} frame={frame} license={license}/>)}
</div>;

const models = [
  {name: 'Opus', color: '#ac694e', width: 50},
  {name: 'Astra', color: '#454757', width: 50},
  {name: 'DeepSeek', color: '#4b5094', width: 80},
] as const;
const fields = [
  {name: '文件名', value: 'whoosh_short_01.wav', highlightAt: 21038, monospace: true},
  {name: '标签', value: 'whoosh · swish · transition', highlightAt: 21078, monospace: false},
  {name: '说明文字', value: 'A short, airy whoosh for UI...', highlightAt: 21110, monospace: false},
] as const;

const waveBars = Array.from({length: 72}, (_, index) => {
  const envelope = Math.exp(-index / 38);
  const ripple = Math.abs(Math.sin(index * 2.27) + .42 * Math.cos(index * .78));
  return Math.min(25, 5 + 19 * envelope * ripple);
});

const SearchWaveform = ({frame}: {frame: number}) => {
  const color = interpolateColors(during(frame, 20980, 20991), [0, 1], ['#1c989d', '#b8bfca']);
  const group = during(frame, 20888, 20900);
  return <div data-sound-models style={{position: 'absolute', left: 459, top: 106, width: 297,
    height: 83, opacity: group, transform: `translateY(${mix(7, 0, group)}px)`}}>
    <div style={{display: 'flex', gap: 5}}>
      {models.map(({name, color, width}) => <span key={name} style={{display: 'inline-block', width, background: paper, borderRadius: 8,
        textAlign: 'center', lineHeight: '25px', color, font: `800 12px/25px Arial, sans-serif`, boxShadow: '0 2px 6px #32344410'}}>{name}</span>)}
    </div>
    <div style={{position: 'absolute', top: 36, left: 0, width: '100%', height: 47, borderRadius: 10, background: paper,
      boxShadow: '0 8px 16px #2d32401c', display: 'grid', placeItems: 'center'}}>
      <svg data-search-waveform width={278} height={28} viewBox="0 0 278 28" aria-hidden="true">
        {waveBars.map((height, index) => <rect key={index} x={index * 3.86} y={(28 - height) / 2} width={2.9}
          height={height} rx={1.45} fill={color}/>)}
      </svg>
    </div>
  </div>;
};

export const SearchEvidence = ({frame}: {frame: number}) => <div data-sound-search style={{...absolute, opacity: during(frame, 20723, 20738)}}>
  <div style={{position: 'absolute', left: 45, top: 103, color: muted, fontSize: 17, fontWeight: 800}}>甩给 Agent，就能找到最合适的？</div>
  <div style={{position: 'absolute', left: 44, top: 126, fontSize: 33, color: ink, lineHeight: '40px',
    fontWeight: 900, opacity: during(frame, 20868, 20880)}}>也未必</div>
  <CardEntrance data-sound-search-recording x={46} y={195} width={379} height={223} progress={during(frame, 20726, 20738)}
    borderRadius={10} offset={{x: 0, y: 8}} background="#fff">
    <Sample name="search" frame={frame} range={[20740, 21165]} resolveAsset={asset}/>
  </CardEntrance>
  {frame >= 20888 && <SearchWaveform frame={frame}/>}
  <div style={{position: 'absolute', left: 459, top: 195, color: red, fontSize: 12, fontWeight: 850,
    opacity: during(frame, 20981, 20991)}}>它们没有耳朵，听不到声音本身</div>
  <div style={{position: 'absolute', left: 459, top: 225, color: muted, fontSize: 10, fontWeight: 800,
    letterSpacing: 1}}>只能靠这些文字来筛选</div>
  {fields.map(({name, value, highlightAt, monospace}, index) => {
    const focus = during(frame, highlightAt, highlightAt + 13);
    return <CardEntrance key={name} data-metadata-row={name} x={459} y={244 + index * 37} width={298} height={33}
      progress={during(frame, 20730 + index * 2, 20742 + index * 2)} offset={{x: 3, y: 4}} borderRadius={8}
      boxShadow="none" background={`rgba(255,255,250,${mix(.39, .95, focus)})`}
      style={{overflow: 'visible'}}>
      <div style={{height: '100%', display: 'flex', alignItems: 'center', gap: 8, paddingLeft: 9, color: ink,
        opacity: mix(.29, 1, focus), fontSize: 11.5, whiteSpace: 'nowrap'}}>
        <b style={{width: 46, color: focus > .1 ? teal : '#717987'}}>{name}</b>
        <span style={{fontFamily: monospace ? mono : undefined}}>{value}</span>
      </div>
      {focus > 0 && <HighlightBox progress={focus} x={0} y={0} width={298} height={33} radius={8}
        color="#30979d" shadowColor="#35979d16" strokeWidth={1.35} style={{transform: 'none'}}/>}
    </CardEntrance>;
  })}
</div>;

export const SoundPlatformsStage = ({frame}: {frame: number}) => <>
  {frame < 20143 && <SoundDecision frame={frame}/>}
  {frame < 20733 && <PlatformGallery frame={frame}/>}
  {frame >= audioSearchStart && <SearchEvidence frame={frame}/>}
</>;
