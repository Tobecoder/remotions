import {CardEntrance} from '../../../packages/animations/src';
import {during, mix} from '../../../packages/animations/src/reference-opening/motion';

const coral = '#c45038';
const green = '#339f70';
const ink = '#292c36';
const chapterX = 450.5;
const monospace = 'Consolas, monospace';
const waveformHeights = [
  40, 40, 41, 37, 34, 1, 13, 35, 42, 24, 32, 32, 29, 32, 26, 25, 24, 11, 41, 41,
  33, 34, 37, 32, 36, 36, 38, 32, 19, 28, 33, 26, 26, 30, 36, 5, 1, 36, 34, 34,
  36, 33, 35, 38, 34, 27, 36, 33, 29, 37, 27, 16, 36, 31, 33, 41, 35, 26, 21, 41,
  19, 1, 18, 41, 42, 34, 34, 35, 20, 38, 34, 24, 36, 39, 30, 35, 28, 34, 24, 15,
  32, 33, 32, 34, 36, 19, 32, 20, 20, 31, 29,
  1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 41, 36, 40, 34, 15, 4, 32, 39, 40, 20,
  5, 36, 37, 18, 22, 17, 14, 44, 40, 38, 29, 34, 38, 40, 37, 9, 35, 38, 36, 32,
  34, 34, 23, 23, 20, 1, 7, 40, 28, 41, 39, 39, 35, 34, 30, 28, 42, 34, 23, 43,
  36, 33, 37, 29, 26, 22, 1, 1, 44, 35, 30, 43, 40, 39, 39, 31, 33, 39, 40, 39,
];

const cues = [
  {number: 195, x: 120, width: 80},
  {number: 196, x: 208, width: 22},
  {number: 197, x: 236, width: 91},
  {number: 198, x: 334, width: 111},
  {number: 199, x: 452, width: 167, milliseconds: 431140},
  {number: 200, x: 625, width: 78, milliseconds: 436120},
  {number: 201, x: 709, width: 80, milliseconds: 438540},
];

const timecode = (milliseconds: number) => {
  const minutes = String(Math.floor(milliseconds / 60000)).padStart(2, '0');
  const seconds = String(Math.floor(milliseconds / 1000) % 60).padStart(2, '0');
  const fraction = String(milliseconds % 1000).padStart(3, '0');
  return `${minutes}:${seconds},${fraction}`;
};

const promptLines = [
  {start: 12192, text: '请根据视频的实际动画节奏，在章节切换或动画需要时，适当调整旁白停顿：'},
  {start: 12203, text: '- 同步调整后续旁白、动画时间轴及 SRT 时间戳。'},
  {start: 12212, text: '- 最后检查字幕与实际配音是否准确同步。'},
];

const TimingPrompt = ({frame, copy}: {frame: number; copy?: readonly string[]}) => <CardEntrance data-subtitle-timing-prompt
  progress={during(frame, 12179, 12192)} x={39.5} y={47} width={721} height={104} offset={{x: 0, y: -22}}
  borderRadius={12} background="#fafbf7" boxShadow="0 11px 23px #282c3822">
  <div style={{height: 25, padding: '6px 13px', boxSizing: 'border-box', borderBottom: '1px solid #d4d4cd', fontSize: 8.5, color: '#646976'}}>
    <span style={{color: coral, fontFamily: monospace, fontWeight: 800, letterSpacing: 1.5, marginRight: 5}}>PROMPT</span>提示词
  </div>
  <div style={{padding: '10px 8px 0', fontSize: 10.8, lineHeight: '18px', color: ink, whiteSpace: 'pre'}}>
    {promptLines.map(({start, text}, index) => <div key={start} style={{
      paddingLeft: 6, borderRadius: 3, opacity: during(frame, start, start + 8),
      background: index === 1 ? `rgba(218, 92, 77, ${.08 * during(frame, 12361, 12369)})` : undefined,
      boxShadow: index === 1 ? `inset 2px 0 rgba(196, 80, 56, ${during(frame, 12361, 12369)})` : undefined,
    }}>{copy?.[index] ?? text}</div>)}
  </div>
</CardEntrance>;

const playheadX = (frame: number, gap: number) => {
  if (frame < 12178) return 222 + ((frame - 11906) % 117) * 2.69;
  return 114 + (frame - 12178) * 1.21 + gap * during(frame, 12453, 12456);
};

export const SubtitleTiming = ({frame, promptCopy}: {frame: number; promptCopy?: readonly string[]}) => {
  const enter = during(frame, 11876, 11884);
  const exit = during(frame, 12468, 12477);
  const marker = during(frame, 11913, 11932);
  const extend = during(frame, 11982, 11997);
  const conflict = extend * (1 - during(frame, 12286, 12301));
  const conflictPulse = .56 + .44 * Math.cos((frame - 11991) * Math.PI / 12);
  const arrows = conflict * conflictPulse * during(frame, 12055, 12061);
  const pause = during(frame, 12287, 12305);
  const shift = 62.5 * pause;
  const greenFlash = during(frame, 12362, 12370) * (1 - during(frame, 12388, 12397));
  const timecodeShift = Math.round(720 * during(frame, 12361, 12370));
  const trackOffset = 67.8 * during(frame, 12179, 12197);
  const playhead = playheadX(frame, shift);
  return <div data-subtitle-timing style={{position: 'absolute', inset: 0, opacity: enter * (1 - exit)}}>
    <svg width="800" height="450" aria-label="配音、字幕和动画时间线" style={{
      position: 'absolute', inset: 0, transform: `translateY(${trackOffset}px)`, clipPath: 'inset(0 39.5px 0 0)',
    }}>
      <g fill="#686c7a" fontSize="11.6" fontWeight="800">
        <text x="40" y="167">配音</text>
        <text x="40" y="214">字幕</text>
        <text x="40" y="252">动画</text>
      </g>
      <g stroke={coral} strokeLinecap="round" strokeWidth="2.5">
        {waveformHeights.map((height, index) => {
          const x = 101.45 + 3.86 * index + (index >= 91 ? shift : 0);
          return <line key={index} x1={x} x2={x} y1={159.5 - height / 2} y2={159.5 + height / 2} strokeWidth={height === 1 ? 1 : undefined}/>;
        })}
      </g>
      <rect x="113" y="246.2" width="154" height="22" rx="4" fill="#bfc0c9"/>
      <rect data-subtitle-timing-animation-extension x="280" y="246.2" width={164 + 56 * extend} height="22" rx="4" fill="#596172"/>
      <rect x={495.5 + shift} y="246.2" width="154" height="22" rx="4" fill="#bfc0c9"/>
      <rect x={662.5 + shift} y="246.2" width="125" height="22" rx="4" fill="#bfc0c9"/>
      <rect data-subtitle-timing-conflict x={chapterX} y="246.2" width={49.5 * extend} height="22" fill="#cc4350" opacity={conflict * conflictPulse}/>
      <path d={`M${chapterX - mix(39, 34, arrows)} 288 h26 l-7 -6 m7 6 l-7 6 M${chapterX + mix(39, 34, arrows)} 288 h-26 l7 -6 m-7 6 l7 6`}
        stroke={coral} fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity={arrows}/>
      {pause > 0 && <g data-subtitle-timing-gap opacity={during(pause, 0, .2)}>
        <rect x={chapterX} y="132.5" width={shift * .96} height="139" rx="5" fill="#62c88d" fillOpacity=".11" stroke={green} strokeWidth="1.25"/>
        <text x={chapterX + shift / 2} y="290" fill={green} textAnchor="middle" fontFamily={monospace} fontSize="15" fontWeight="800">+{(pause * 1.8).toFixed(1)} s</text>
      </g>}
      <g opacity={marker} fill={coral} strokeLinecap="round">
        <text x={chapterX} y="100.5" textAnchor="middle" fontFamily={monospace} fontSize="13" fontWeight="900">03 | 04</text>
        <line x1={chapterX} x2={chapterX} y1="107" y2="275.5" stroke={coral} strokeWidth="1.5"/>
      </g>
      {cues.map(({number, x, width, milliseconds}) => <g key={number} data-subtitle-timing-cue={number} transform={`translate(${x + (milliseconds === undefined ? 0 : shift)} 0)`}>
        <rect y="195.5" width={width} height="22.2" rx="4" fill={ink}/>
        {milliseconds !== undefined && <rect data-subtitle-timing-cue-flash y="195.5" width={width} height="22.2" rx="4" fill={green} opacity={greenFlash}/>}
        <text x="5" y="209.5" fill="white" fontFamily={monospace} fontSize="10" fontWeight="800">{number}</text>
        {milliseconds !== undefined && <text y="228" fill={frame >= 12365 ? green : '#4e515e'} fontFamily={monospace} fontSize="9.4" fontWeight="700">{timecode(milliseconds + timecodeShift)}</text>}
      </g>)}
      {frame >= 11906 && <line data-subtitle-timing-playhead x1={playhead} x2={playhead}
        y1="124" y2="275.5" stroke={ink} strokeWidth="1.65" strokeLinecap="round"/>}
    </svg>
    {frame >= 12179 && <TimingPrompt frame={frame} copy={promptCopy}/>}
  </div>;
};
