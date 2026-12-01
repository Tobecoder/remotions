import {Img, OffthreadVideo, Sequence, interpolate, staticFile} from 'remotion';
import {CardEntrance, ContentCollapse} from '../../../packages/animations/src';
import {clamp, during, mix} from '../../../packages/animations/src/reference-opening/motion';

const ink = '#292c36';
const red = '#c84651';
const mono = 'Consolas, monospace';
const mediaStyle = {width: '100%', height: '100%', display: 'block'} as const;
const asset = (name: string) => staticFile(`pilot/${name}`);

export const PilotOutgoing = ({frame}: {frame: number}) => <CardEntrance progress={1} x={316} y={61} width={437} height={245.8}
  borderRadius={7} boxShadow="0 12px 22px #31374329" style={{opacity: 1 - during(frame, 13570, 13578)}}>
  <Img src={asset(frame < 13569 ? 'outgoing-0.jpg' : 'outgoing-1.jpg')} alt="" style={mediaStyle}/>
</CardEntrance>;

export const TemperatureAndStamp = ({frame}: {frame: number}) => {
  const heat = clamp((frame - 13754) / 50);
  const impact = during(frame, 13866, 13875);
  const retract = 1 - during(frame, 13921, 13930);
  return <>
    <div data-pilot-temperature style={{position: 'absolute', left: 607.5, top: 220.5, opacity: during(frame, 13752, 13765) * retract}}>
      <svg width="27" height="120" viewBox="0 0 27 120" aria-hidden="true">
        <rect x="8" y="1" width="11" height="102" rx="5.5" fill="#fdfefa" stroke="#4d505d" strokeWidth="1.65"/>
        <path d={`M13.5 ${91 - 62 * heat}V101`} stroke={red} strokeWidth="5" strokeLinecap="round"/>
        <circle cx="13.5" cy="106.5" r="12.6" fill={red} stroke="#4d505d" strokeWidth="1.65"/>
      </svg>
      <div style={{position: 'absolute', left: 38, top: 42, color: red, font: `800 28px ${mono}`, whiteSpace: 'nowrap'}}>{(36.5 + 2.1 * heat).toFixed(1)}°</div>
    </div>
    {frame >= 13866 && <div data-pilot-stamp style={{position: 'absolute', left: 316, top: 234, width: 146, height: 68, display: 'grid', placeItems: 'center',
      color: '#d54834', border: '3.3px solid #d54834', borderRadius: 7, fontSize: 36, fontWeight: 900,
      boxSizing: 'border-box', opacity: during(frame, 13866, 13869) * retract,
      transform: `rotate(-8deg) scale(${1 + .47 * (1 - impact) - .08 * Math.sin(impact * Math.PI)})`,
    }}>一次过</div>}
  </>;
};

const Confirmed = ({progress, palette}: {progress: number; palette: boolean}) => <div style={{display: 'flex', alignItems: 'center', gap: 8, opacity: progress, transform: `translate3d(0, ${8 * (1 - progress)}px, 0)`}}>
  <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true" style={{borderRadius: 9, background: '#fdfefa', boxShadow: '0 4px 8px #30343a13'}}>
    {palette ? ['#d74c36', '#edbf53', '#775bcc', '#32a76e'].map((color, index) => <circle key={color} cx={13 + 10 * (index % 2)} cy={13 + 10 * Math.floor(index / 2)} r="5" fill={color}/> ) : <>
      <path d="M9 25c7 0 6-12 18-14" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round"/>
      <circle cx="27" cy="11" r="2.6" fill="#d54834"/>
    </>}
  </svg>
  <svg width="22" height="22" viewBox="0 0 22 22" aria-label="已确认">
    <circle cx="11" cy="11" r="11" fill="#32a76e"/>
    <path d="m6.3 11.5 3.5 4 6-9" fill="none" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
</div>;

export const PilotPreview = ({frame}: {frame: number}) => {
  const returnToStrip = 1 - during(frame, 14133, 14146);
  const move = during(frame, 13942, 13959) * returnToStrip;
  const expand = 1 - (1 - clamp((frame - 13943) / 18)) ** 2.25;
  const scale = mix(.316, 1, expand * returnToStrip);
  const opacity = during(frame, 13943, 13953) * (1 - during(frame, 14138, 14146));
  const adjust = during(frame, 14100, 14121);
  return <>
    <ContentCollapse data-pilot-preview progress={move} opacity={opacity} from={{x: 42, y: 94.5, scale}}
      to={{x: 231.25, y: 195.4, scale}}>
      <CardEntrance progress={1} x={0} y={0} width={320.8} height={180.8} borderRadius={7}
        background="#f4f3f9" boxShadow="0 12px 20px #31374326, 0 0 0 1px #999dab50">
        {frame >= 13962 && frame < 14133 ? <Sequence from={13962} durationInFrames={171} layout="none" showInTimeline={false}>
          <OffthreadVideo muted src={asset('pilot.mp4')} style={mediaStyle}/>
        </Sequence> : <Img src={asset(frame < 13962 ? 'pilot-first.jpg' : 'pilot-last.jpg')} alt="" style={mediaStyle}/>}
        <svg width="82.6" height="16" viewBox="0 0 82.6 16" style={{position: 'absolute', left: 5.8, top: 4.6, transform: 'translateZ(0)'}}>
          <rect width="82.6" height="16" rx="3" fill="#35373c" fillOpacity=".8"/>
          <text x="41.3" y="11.6" textAnchor="middle" fontFamily={mono} fontSize="11" fontWeight="800" fill="white">00:00 – 01:30</text>
        </svg>
      </CardEntrance>
    </ContentCollapse>
    {frame >= 13998 && <div data-pilot-checks style={{position: 'absolute', left: 568.5, top: 199.7, display: 'grid', gap: 11, opacity}}>
      <Confirmed progress={during(frame, 13998, 14006)} palette/>
      <Confirmed progress={during(frame, 14042, 14054)} palette={false}/>
      {frame >= 14099 && <svg data-pilot-adjustment width="162" height="39" viewBox="0 0 162 39" aria-label="调整样片" style={{opacity: during(frame, 14099, 14107)}}>
        <path d="M2 12h158M2 29h158" fill="none" stroke="#cbcfc9" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx={mix(39, 113, adjust)} cy="12" r="7" fill="#fdfefa" stroke="#cf513f" strokeWidth="1.6"/>
        <circle cx={mix(122, 29, adjust)} cy="29" r="7" fill="#fdfefa" stroke="#cf513f" strokeWidth="1.6"/>
      </svg>}
    </div>}
  </>;
};

const tokenSamples = [
  [14200, 0], [14203, 41928], [14216, 237590], [14237, 545060], [14261, 894458],
  [14285, 1243855], [14309, 1593253], [14333, 1956627], [14365, 2417831],
  [14381, 2655422], [14416, 3172530], [14436, 3466024], [14437, 3480000],
] as const;

export const PilotCost = ({frame}: {frame: number}) => {
  const count = Math.round(interpolate(frame, tokenSamples.map(([at]) => at), tokenSamples.map(([, value]) => value), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const elapsed = Math.max(0, frame - 14200);
  const concern = during(frame, 14369, 14379);
  return <div data-pilot-cost style={{position: 'absolute', inset: 0, opacity: during(frame, 14199, 14207)}}>
    <svg width="92" height="92" viewBox="0 0 92 92" aria-label="计时" style={{position: 'absolute', left: 233.5, top: 219.3}}>
      <circle cx="46" cy="46" r="44" fill="#fcfdf9" stroke={ink} strokeWidth="3.3"/>
      {Array.from({length: 12}, (_, index) => <path key={index} d="M46 6v5" stroke="#515662" strokeWidth="1.8" transform={`rotate(${index * 30} 46 46)`}/>)}
      <path d="M46 46V13" stroke="#d54834" strokeWidth="3.2" strokeLinecap="round" transform={`rotate(${elapsed * 27.3} 46 46)`}/>
      <path d="M46 46V23" stroke={ink} strokeWidth="4.3" strokeLinecap="round" transform={`rotate(${elapsed * 2.276} 46 46)`}/>
    </svg>
    <div style={{position: 'absolute', left: 233.5, top: 319, width: 92, textAlign: 'center', font: `800 19px ${mono}`, color: ink}}>1 h</div>
    <div data-pilot-token-count style={{position: 'absolute', left: 357.5, top: 232, color: `rgb(${mix(41, 198, concern)},${mix(44, 70, concern)},${mix(54, 81, concern)})`,
      font: `800 43px ${mono}`, whiteSpace: 'nowrap'}}>{count.toLocaleString('en-US')}</div>
    <div style={{position: 'absolute', left: 358.2, top: 281.5, color: '#858894', font: `800 15px ${mono}`}}>tokens</div>
  </div>;
};
