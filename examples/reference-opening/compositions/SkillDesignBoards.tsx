import {Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {CardEntrance, ContentCollapse} from '../../../packages/animations/src';
import {clamp, during, mix} from '../../../packages/animations/src/reference-opening/motion';

const ink = '#292c36';
const paper = '#fafbf7';
const shadow = '0 10px 21px #2b303c26';
const fullImage = {width: '100%', height: '100%', display: 'block'} as const;
const asset = (name: string) => staticFile(`skill-design/${name}`);
const faces = [
  {frame: 13130, still: asset('flip-0.jpg')},
  {frame: 13149, still: asset('flip-1.jpg')},
  {frame: 13170, still: asset('flip-2.jpg')},
  {frame: 13192, still: asset('flip-3.jpg')},
  {frame: 13206, still: asset('flip-6.jpg')},
  {frame: 13220, still: asset('flip-4.jpg')},
  {frame: 13238, still: asset('flip-5.jpg')},
  {frame: 13259, still: staticFile('subtitle-timing/tutorial-preview.jpg')},
];
const turns = [13130, 13149, 13170, 13192, 13220, 13238, 13259];

export const SkillTutorialWindow = ({frame}: {frame: number}) => {
  const spinning = frame >= 13126 && frame < 13260;
  const returning = frame >= 13507;
  const replayIn = during(frame, 13507, 13517);
  const face = faces.reduce((active, {frame: cut}, index) => frame >= cut ? index : active, -1);
  const nearbyTurn = turns.findIndex(cut => frame >= cut - 5 && frame < cut + 7);
  const turnAt = turns[nearbyTurn] ?? 0;
  const direction = nearbyTurn % 2 ? -1 : 1;
  // Change slides while the preview is edge-on, then rotate the new face into view.
  const yaw = nearbyTurn === -1 ? 6 * Math.sin(frame / 3.4) : direction * (frame < turnAt
    ? 84 * during(frame, turnAt - 5, turnAt)
    : -82 * (1 - during(frame, turnAt - 1, turnAt + 7)));
  const still = faces[face]?.still ?? asset('tutorial-recap.jpg');
  return <CardEntrance data-skill-tutorial-window data-skill-window-face={frame < 13126 ? 'recap' : returning ? 'return' : face}
    progress={1} x={returning ? 316 : 316.7} y={returning ? 61 : 62.5} width={returning ? 437 : 434} height={returning ? 245.8 : 243.75}
    borderRadius={7} background="#f4f3f9" boxShadow="0 12px 22px #31374329, 0 0 0 1px #999dab35" style={{
      opacity: returning ? replayIn : 1 - during(frame, 13264, 13274),
      transform: spinning ? `perspective(770px) rotateY(${yaw}deg) rotateZ(${3.8 * Math.sin((frame - 13129) / 3.6)}deg) scale(1.025)`
        : returning ? `translate(${mix(-72, 0, replayIn)}px, ${mix(27, 0, replayIn)}px) scale(${mix(.62, 1, replayIn)})` : undefined,
    }}>
    {frame < 13126 ? <Sequence from={12681} durationInFrames={445} layout="none" showInTimeline={false}>
      <OffthreadVideo muted src={asset('tutorial-recap.mp4')} style={fullImage}/>
    </Sequence> : returning && frame >= 13517 ? <Sequence from={13517} durationInFrames={49} layout="none" showInTimeline={false}>
      <OffthreadVideo muted src={asset('tutorial-return.mp4')} style={fullImage}/>
    </Sequence> : <Img src={returning ? asset('tutorial-return.jpg') : still} alt="" style={fullImage}/>}
  </CardEntrance>;
};

const tags = [
  {text: '转场 ≤ 0.5 s', x: 307.5, y: 48.8, drift: 17, spin: 31, dropAt: 13345},
  {text: '每屏最多 3 张卡', x: 478.4, y: 105.5, drift: 61, spin: -28, dropAt: 13347},
  {text: '只用 2 种颜色', x: 478.4, y: 218.8, drift: 55, spin: 24, dropAt: 13348},
  {text: '禁止旋转', x: 307.5, y: 275.4, drift: 18, spin: -18, dropAt: 13350},
  {text: '统一 ease-in-out', x: 137, y: 218.8, drift: -32, spin: 20, dropAt: 13350},
  {text: '标题 48 px', x: 137, y: 105.5, drift: -35, spin: 10, dropAt: 13352},
];

export const OpusDesignBoard = ({frame}: {frame: number}) => {
  const opacity = 1 - during(frame, 13506, 13517);
  return <div data-opus-board style={{position: 'absolute', inset: 0, opacity}}>
    <svg width="800" height="450" aria-hidden="true" style={{position: 'absolute', inset: 0}}>
      {tags.map(({text, x, y, dropAt}, index) => <line key={text} x1="366.4" y1="174.5" x2={x + 58.75} y2={y + 12.8}
        stroke="#4b4c57" strokeWidth="1.6" strokeDasharray="4 3"
        opacity={during(frame, 13286 + index * 3.5, 13293 + index * 3.5) * (1 - during(frame, dropAt - 1, dropAt + 6))}/>)}
    </svg>
    <CardEntrance data-opus-title progress={during(frame, 13262, 13271)} x={257.5} y={111.8} width={218} height={126}
      borderRadius={13} fromScale={.91} offset={{x: 0, y: 7}} background={paper} boxShadow={shadow}>
      <div style={{position: 'absolute', left: '50%', top: 34, transform: 'translateX(-50%)', width: 38, height: 4.5, borderRadius: 10, background: '#ce6c59'}}/>
      <div style={{position: 'absolute', top: 47, width: '100%', textAlign: 'center', fontSize: 41, lineHeight: '48px', fontFamily: 'Arial, sans-serif', fontWeight: 800, letterSpacing: '-1.6px', color: ink}}>Opus 5.5</div>
    </CardEntrance>
    {tags.map(({text, x, y, drift, spin, dropAt}, index) => {
      const appears = 13286 + index * 3.5;
      if (frame < appears || frame >= dropAt + 24) return null;
      const drop = clamp((frame - dropAt) / 22);
      return <ContentCollapse key={text} data-opus-constraint={text} progress={drop ** 2}
        from={{x, y, scale: 1}} to={{x: x + drift, y: y + 510, scale: 1}}>
        <CardEntrance progress={during(frame, appears, appears + 8)} x={0} y={0} width={117.5} height={25.7}
          rotation={spin * drop * 1.35} offset={{x: 0, y: 5}} borderRadius={6.8} background={ink} boxShadow="none"
          style={{display: 'grid', placeItems: 'center', color: '#fff', fontSize: 11.2, fontWeight: 800}}>
          {text}
        </CardEntrance>
      </ContentCollapse>;
    })}
    {frame >= 13383 && <>
      <CardEntrance data-opus-background progress={during(frame, 13383, 13394)} x={567} y={61} width={186} height={105}
        borderRadius={7} background="#f2f2f0" boxShadow={shadow} offset={{x: 18, y: 0}} style={{overflow: 'visible', outline: '1px solid #cdcfc966'}}>
        <div style={{position: 'absolute', top: '100%', marginTop: 3, color: '#737681', fontFamily: 'Consolas, monospace', fontSize: 9}}>背景图-灰.png</div>
      </CardEntrance>
      {frame >= 13468 && <CardEntrance data-opus-type-sample progress={during(frame, 13468, 13479)} x={568} y={178.7} width={185} height={74.5}
        borderRadius={7} background={paper} boxShadow={shadow} offset={{x: 15, y: 0}}>
        <div style={{margin: '4px 12px 0', lineHeight: '49px', color: ink, fontSize: 43, fontWeight: 900, letterSpacing: -1}}>Aa 永</div>
        <div style={{marginLeft: 12, color: '#737681', fontFamily: 'Consolas, monospace', fontSize: 8.7}}>Plus Jakarta Sans · Noto Sans SC</div>
      </CardEntrance>}
    </>}
  </div>;
};
