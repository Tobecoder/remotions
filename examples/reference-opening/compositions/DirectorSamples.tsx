import type {CSSProperties} from 'react';
import {Img, interpolate, staticFile} from 'remotion';
import {CardEntrance, ContentCollapse, HighlightBox} from '../../../packages/animations/src';
import {during, mix} from '../../../packages/animations/src/reference-opening/motion';
import {Sample, Terminal} from './SkillShowcase';
import stickmanFlightPoses from '../stickman-flight-poses.json';

export const handDrawSamplesStartFrame = 16322;
const stickmanStartFrame = 16413;
const voxAsset = (file: string) => staticFile(`director-samples/${file}`);
const absolute = {position: 'absolute', inset: 0} as const;
const ranges = {
  'vox-tang': [16038, 16150],
  'vox-result': [16178, 16270],
  handdraw: [16338, 16413],
  whiteboard: [16350, 16413],
  'stickman-stage': [16417, 16598],
  'stickman-main': [16612, 16693],
  'stickman-color': [16613, 16693],
  'stickman-cave': [16634, 16693],
  'stickman-cartoon': [16668, 16693],
} as const;
const portraitRange = [16269, 16322] as const;
const portraitPoseFrames = [16269, 16270, 16271, 16273, 16275, 16278, 16280, 16286, 16296, 16315, 16321];
const clampPose = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Window = ({asset, frame, style}: {asset: keyof typeof ranges; frame: number; style: CSSProperties}) =>
  <div data-director-preview={asset} style={{position: 'absolute', overflow: 'hidden', borderRadius: 6,
    background: '#f3f0eb', boxShadow: '0 6px 14px #302c2925', ...style}}>
    <Sample name={asset} frame={frame} range={ranges[asset]} resolveAsset={voxAsset}/>
  </div>;

const steps = [
  {name: '脚本', at: 16154, icon: 'script'},
  {name: '分镜', at: 16188, icon: 'storyboard'},
  {name: '视频', at: 16205, icon: 'video'},
  {name: '配音', at: 16230, icon: 'wave'},
  {name: 'BGM', at: 16248, icon: 'music'},
  {name: '字幕', at: 16267, icon: 'caption'},
] as const;

const StepIcon = ({kind}: {kind: typeof steps[number]['icon']}) => {
  if (kind === 'video') return <Img src={voxAsset('video-icon.jpg')} alt="" style={{...absolute, width: '100%', height: '100%', objectFit: 'cover'}}/>;
  return <svg width="58" height="66" viewBox="0 0 58 66" aria-hidden="true">
    {kind === 'script' && [31, 34, 28, 22, 15].map((width, index) =>
      <rect key={index} x="11" y={20 + index * 5.5} width={width} height="2.75" rx="1" fill="#c9cbc7"/>)}
    {kind === 'storyboard' && ['#edd4cb', '#d7ddf2', '#d8e8df', '#f1e6c9'].map((color, index) =>
      <rect key={color} x={10 + index % 2 * 21} y={17 + Math.floor(index / 2) * 16} width="19" height="13" rx="1" fill={color}/>)}
    {kind === 'wave' && [9, 14, 24, 14, 17, 8, 22, 13, 19, 9, 15, 25, 11].map((height, index) =>
      <rect key={index} x={6 + index * 3.6} y={33 - height / 2} width="1.8" height={height} rx=".7" fill="#303342"/>)}
    {kind === 'music' && <path d="M31 21v21c-3-2-9 0-9 4 0 5 10 3 11-2V28c4 2 7 5 7 9 4-7-2-11-9-16Z" fill="#c84633"/>}
    {kind === 'caption' && <rect x="7" y="27" width="45" height="9" rx="1.4" fill="#303747"/>}
  </svg>;
};

const ProcessRail = ({frame}: {frame: number}) => {
  const active = steps.filter(step => step.at <= frame).length - 1;
  const markerAt = active < 0 ? steps[0].at : steps[active].at;
  const red = '#d45341';
  const nextAt = steps[active + 1]?.at;
  const hop = active < steps.length - 1 ? during(frame, markerAt + 5, Math.min(markerAt + 27, nextAt - 1)) : 0;
  const markerX = mix(62 + 66.4 * Math.max(0, active), 446, hop);
  return <div data-vox-process style={absolute}>
    <div style={{position: 'absolute', left: 38.5, top: 267, width: 403 * during(frame, 16153, 16161), height: 10,
      borderRadius: 5.5, background: 'repeating-linear-gradient(90deg, #303341 0 10px, #404453 10px 19px)'}}/>
    {steps.map(({name, at, icon}, index) => {
      const enter = during(frame, at, at + 5);
      const focus = index === active ? enter : 0;
      return <div data-vox-step={name} key={name} style={{position: 'absolute', left: 42.2 + index * 66.4,
        top: 174 - focus * 6, width: 58, height: 66}}>
        <CardEntrance x={0} y={0} width={58} height={66} progress={enter} offset={{x: 0, y: 8}}
          borderRadius={7} background="#fffef9" boxShadow="0 4px 8px #332f2618">
          <StepIcon kind={icon}/>
        </CardEntrance>
        {focus > 0 && <HighlightBox x={-.7} y={-.7} width={59.4} height={67.4} progress={focus} radius={7.7}
          color={red} strokeWidth={1.3} shadowColor="transparent" style={{transform: 'translateZ(0)'}}/>}
        <div style={{position: 'absolute', top: 72, left: 0, right: 0, textAlign: 'center', color: focus > 0 ? red : '#2d3038',
          fontSize: 11.7, fontWeight: 850, opacity: enter}}>{name}</div>
      </div>;
    })}
    {active >= 0 && (hop < 1 || active === steps.length - 1) && <div style={{position: 'absolute',
      left: markerX, top: 263 - 43 * Math.sin(Math.PI * hop), width: 10.5, height: 10.5, borderRadius: 4,
      opacity: during(frame, 16155, 16162), background: '#e95b40', boxShadow: '0 0 9px #da493c9f'}}/>}
  </div>;
};

export const VoxDirectorSamples = ({frame}: {frame: number}) => {
  const arrive = during(frame, 16031, 16038);
  const dock = during(frame, 16149, 16165);
  return <div style={{...absolute, opacity: 1 - during(frame, 16321, 16326)}}>
    <Terminal frame={frame} at={16034} name="vox-director"/>
    {frame >= 16153 && <ProcessRail frame={frame}/>}
    {frame < 16178 ? <ContentCollapse data-vox-window-dock progress={dock} opacity={arrive}
      from={{x: 130.7, y: 82, scale: 1}} to={{x: 441.7, y: 137, scale: .595}}>
      <Window asset="vox-tang" frame={frame} style={{left: 0, top: 0, width: 538.6, height: 303,
        transform: `rotate(${3.6 * Math.sin(Math.PI * dock)}deg)`}}/>
    </ContentCollapse> : <>
      <Window asset="vox-result" frame={frame} style={{left: 441.7, top: 137, width: 320, height: 179.5}}/>
      {frame >= 16316 && <Img src={voxAsset('vox-silk-left.jpg')} alt="" style={{position: 'absolute', left: 441.7, top: 137,
        width: 184, height: 179.5, borderRadius: '6px 0 0 6px'}}/>}
    </>}
    {frame >= portraitRange[0] && <VoxPortraitSample frame={frame}/>}
  </div>;
};

const VoxPortraitSample = ({frame}: {frame: number}) => {
  const size = interpolate(frame, portraitPoseFrames, [.2, .4, .54, .77, .92, 1.01, 1.02, .966, .977, .945, .93], clampPose);
  const angle = interpolate(frame, portraitPoseFrames, [13, 10.1, 8.7, 5.5, 4.2, 2.93, 2.79, 3.68, 3.77, 3.76, 4.22], clampPose);
  return <div data-vox-portrait-output style={{position: 'absolute', left: 625.5, top: 70, width: 133, height: 233,
    overflow: 'hidden', borderRadius: 13, border: '4px solid #30302f', background: '#b7754a', boxSizing: 'border-box',
    boxShadow: '0 6px 12px #201b1875', transform: `scale(${size}) rotate(${angle}deg)`}}>
    <Sample name="vox-phone" frame={frame} range={portraitRange} resolveAsset={voxAsset}/>
  </div>;
};

const paperReveal = (progress: number) => {
  const edge = [1, .77, 1, .82, 1, .78, 1];
  const points = edge.map((weight, index) => `${Math.max(0, progress * 100 - 15 * (1 - weight) * Math.sin(progress * Math.PI))}% ${index / (edge.length - 1) * 100}%`);
  return `polygon(0 0, ${points.join(', ')}, 0 100%)`;
};

const HandDrawingSamples = ({frame}: {frame: number}) => <div style={{...absolute, opacity: 1 - during(frame, 16412, 16418)}}>
  {([
    {asset: 'handdraw', label: 'sweety-handdraw-video', left: 42, top: 94.1, width: 379, height: 213, at: 16324},
    {asset: 'whiteboard', label: 'srt-whiteboard-animation', left: 442, top: 137, width: 320, height: 179.5, at: 16336},
  ] as const).map(({asset, label, at, ...rect}) => {
    const reveal = during(frame, at, at + 13);
    return <div key={asset} style={{opacity: during(frame, at, at + 5)}}>
      <Window asset={asset} frame={frame} style={{...rect, boxShadow: 'none', clipPath: paperReveal(reveal)}}/>
      <div style={{position: 'absolute', left: rect.left, top: rect.top + rect.height + 10, color: '#292b32',
        font: '700 13.1px Consolas, monospace', opacity: during(frame, at + 8, at + 15)}}>{label}</div>
    </div>;
  })}
</div>;

const stickStyles = [
  {asset: 'stickman-color', label: '彩色', poses: stickmanFlightPoses.color},
  {asset: 'stickman-cave', label: '洞穴壁画', poses: stickmanFlightPoses.cave},
  {asset: 'stickman-cartoon', label: '卡通', poses: stickmanFlightPoses.cartoon},
] as const;

const StickmanSamples = ({frame}: {frame: number}) => {
  const collapse = during(frame, 16599, 16612);
  return <div style={{...absolute, opacity: during(frame, stickmanStartFrame, 16418)}}>
    <Terminal frame={frame} name="stickman-video-director" at={16419}/>
    {frame < 16612 ? <ContentCollapse data-stickman-shrink progress={collapse}
      from={{x: 62.5, y: 77.5, scale: 1}} to={{x: 45, y: 102.5, scale: .475}}>
      <Window asset="stickman-stage" frame={frame} style={{left: 0, top: 0, width: 675, height: 374,
        boxShadow: 'none', transform: `rotate(${-5 * Math.sin(Math.PI * collapse)}deg)`}}/>
    </ContentCollapse> : <Window asset="stickman-main" frame={frame} style={{left: 45, top: 102.5, width: 322, height: 180}}/>}
    {stickStyles.map(({asset, label, poses}) => {
      const times = poses.map(([at]) => at);
      if (frame < times[0]) return null;
      const centerX = interpolate(frame, times, poses.map(pose => pose[1]), clampPose);
      const centerY = interpolate(frame, times, poses.map(pose => pose[2]), clampPose);
      const angle = interpolate(frame, times, poses.map(pose => pose[3]), clampPose);
      const landing = times[times.length - 1];
      return <div data-stickman-flight={asset} key={asset}
        style={{position: 'absolute', left: centerX - 92.5, top: centerY - 52, width: 185, height: 104,
          transform: `rotate(${angle}deg)`}}>
        <Window asset={asset} frame={frame} style={{...absolute, boxShadow: '0 4px 10px #28231c22'}}/>
        <div style={{position: 'absolute', top: 107, color: '#303036', fontSize: 9.8, fontWeight: 800,
          opacity: during(frame, landing - 3, landing + 2)}}>{label}</div>
      </div>;
    })}
  </div>;
};

export const DrawingDirectorSamples = ({frame}: {frame: number}) => <>
  {frame < 16418 && <HandDrawingSamples frame={frame}/>}
  {frame >= stickmanStartFrame && <StickmanSamples frame={frame}/>}
</>;
